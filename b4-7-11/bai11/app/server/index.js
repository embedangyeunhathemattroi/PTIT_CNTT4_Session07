import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const addDays = (isoDate, days) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
};
const today = () => new Date().toLocaleDateString('en-CA', {timeZone: 'Asia/Bangkok'});
const isPastBooking = (date, endTime) => date < today() || (date === today() && endTime <= new Date().toLocaleTimeString('en-GB', {timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', hour12: false}));
const isValidDate = (date) => /^\d{4}-\d{2}-\d{2}$/.test(date) && addDays(date, 0) === date;

const readJson = async (request) => {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  return JSON.parse(raw);
};

const BOOKING_SELECT = `
  SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.owner, b.title,
         b.date, b.start_time AS startTime, b.end_time AS endTime, b.series_id AS seriesId
  FROM bookings b
  JOIN rooms r ON r.id = b.room_id
`;

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const owner = url.searchParams.get('owner');
    const baseQuery = `${BOOKING_SELECT} WHERE b.cancelled_at IS NULL`;
    const rows = owner
      ? db.prepare(`${baseQuery} AND b.owner = ? ORDER BY b.date ASC, b.start_time ASC`).all(owner)
      : db.prepare(`${baseQuery} ORDER BY b.date ASC, b.start_time ASC`).all();
    return send(response, 200, rows);
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let body;
    try {
      body = await readJson(request);
    } catch {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const {roomId, owner, title, date, startTime, endTime, repeatWeeks = 1} = body || {};
    if (!roomId || !owner || !title || !isValidDate(date) || date < today() || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const weeks = Number(repeatWeeks);
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 12) {
      return send(response, 400, {error: 'Số tuần lặp phải từ 2 đến 12 (hoặc 1 nếu không lặp)'});
    }
    const dates = Array.from({length: weeks}, (_, index) => addDays(date, index * 7));
    const findClash = db.prepare('SELECT id FROM bookings WHERE room_id = ? AND date = ? AND cancelled_at IS NULL AND start_time < ? AND end_time > ?');
    const busy = dates.filter((day) => findClash.get(roomId, day, endTime, startTime));
    const available = dates.filter((day) => !busy.includes(day));
    if (busy.length > 0 && body?.conflictChoice !== 'available') {
      const list = busy.map((day) => day.split('-').reverse().join('/')).join(', ');
      return send(response, 409, {error: `Phòng đã có người đặt trong giờ này (${list})`, busyDates: busy, availableDates: available});
    }
    if (busy.length > 0 && available.length === 0) return send(response, 409, {error: 'Tất cả các tuần đều bị trùng', busyDates: busy, availableDates: []});
    const seriesId = weeks > 1 ? randomUUID() : null;
    const addBooking = db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, series_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
    db.exec('BEGIN');
    try {
      (body?.conflictChoice === 'available' ? available : dates).forEach((day) => addBooking.run(roomId, owner, title, day, startTime, endTime, seriesId));
      db.exec('COMMIT');
    } catch (error) { db.exec('ROLLBACK'); throw error; }
    return send(response, 201, {ok: true, createdCount: body?.conflictChoice === 'available' ? available.length : dates.length});
  }
  const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if (request.method === 'PATCH' && cancelMatch) {
    const id = Number(cancelMatch[1]);
    const current = db.prepare('SELECT series_id, date, end_time FROM bookings WHERE id = ? AND cancelled_at IS NULL').get(id);
    if (!current) return send(response, 404, {error: 'Không tìm thấy'});
    if (isPastBooking(current.date, current.end_time)) return send(response, 400, {error: 'Không thể hủy buổi đã qua'});
    const wholeSeries = url.searchParams.get('scope') === 'following' && current?.series_id;
    const result = wholeSeries
      ? db
          .prepare('UPDATE bookings SET cancelled_at = ? WHERE series_id = ? AND date >= ? AND cancelled_at IS NULL')
          .run(new Date().toISOString(), current.series_id, current.date)
      : db
          .prepare('UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL')
          .run(new Date().toISOString(), id);
    if (result.changes === 0) {
      return send(response, 404, {error: 'Không tìm thấy'});
    }
    return send(response, 200, {ok: true});
  }
  const rescheduleMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/reschedule$/);
  if (request.method === 'PATCH' && rescheduleMatch) {
    const id = Number(rescheduleMatch[1]);
    let body;
    try {
      body = await readJson(request);
    } catch {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const {startTime, endTime} = body || {};
    if (!startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const existing = db
      .prepare('SELECT id, room_id, owner, title, date, end_time, series_id FROM bookings WHERE id = ? AND cancelled_at IS NULL')
      .get(id);
    if (!existing) {
      return send(response, 404, {error: 'Không tìm thấy'});
    }
    if (isPastBooking(existing.date, existing.end_time)) return send(response, 400, {error: 'Không thể đổi giờ buổi đã qua'});
    const clash = db
      .prepare('SELECT id FROM bookings WHERE room_id = ? AND date = ? AND cancelled_at IS NULL AND id != ? AND start_time < ? AND end_time > ?')
      .get(existing.room_id, existing.date, id, endTime, startTime);
    if (clash) {
      return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    }
    let newId;
    db.exec('BEGIN');
    try {
      const updated = db
        .prepare('UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL')
        .run(new Date().toISOString(), id);
      if (updated.changes === 0) {
        db.exec('ROLLBACK');
        return send(response, 404, {error: 'Không tìm thấy'});
      }
      const inserted = db
        .prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, series_id) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(existing.room_id, existing.owner, existing.title, existing.date, startTime, endTime, existing.series_id);
      newId = Number(inserted.lastInsertRowid);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    const booking = db.prepare(`${BOOKING_SELECT} WHERE b.id = ?`).get(newId);
    return send(response, 200, {ok: true, booking});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(Number(process.env.PORT || 5191), () => console.log(`API: http://localhost:${process.env.PORT || 5191}`));

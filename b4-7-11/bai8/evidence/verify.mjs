import {spawn} from 'node:child_process';
import {DatabaseSync} from 'node:sqlite';
import {copyFileSync, existsSync, unlinkSync} from 'node:fs';

const dbPath = new URL('../app/server/data.db', import.meta.url);
const backup = new URL('../app/server/data.test-backup.db', import.meta.url);
if (existsSync(dbPath)) copyFileSync(dbPath, backup);
const server = spawn(process.execPath, ['server/index.js'], {cwd: new URL('../app/', import.meta.url), stdio: 'ignore', env: {...process.env, PORT: '46321'}});
const wait = async () => { for (let i = 0; i < 50; i++) { try { await fetch('http://localhost:46321/api/rooms'); return; } catch { await new Promise(r => setTimeout(r, 100)); } } throw Error('Server không chạy'); };
const api = async (path, method = 'GET', body) => { const response = await fetch('http://localhost:46321' + path, {method, body: body && JSON.stringify(body)}); return {status: response.status, body: await response.json()}; };
const assert = (condition, label) => { if (!condition) throw Error(label); console.log('ĐẠT:', label); };
try {
  await wait();
  const rooms = await api('/api/rooms');
  const before = new DatabaseSync(dbPath);
  const old = before.prepare('SELECT id, room_id, owner, title, date, start_time, end_time, cancelled_at, equipment FROM bookings WHERE id <= 3 ORDER BY id').all();
  assert(rooms.status === 200 && rooms.body.length === 3, 'màn Phòng họp có dữ liệu');
  assert(old.length === 3 && old.every(x => x.equipment === '[]'), 'ba lịch cũ nguyên trường và thiết bị rỗng');
  const base = {roomId: 1, owner: 'Nam', title: 'Kiểm thiết bị', date: '2027-01-20', startTime: '09:00', endTime: '10:00'};
  const made = await api('/api/bookings', 'POST', {...base, equipment: ['Micro', 'Máy chiếu']});
  assert(made.status === 201, 'API tạo lịch với hai thiết bị');
  const list = await api('/api/bookings?owner=Nam');
  const booking = list.body.find(x => x.title === base.title);
  console.log('Lịch nhận được:', booking);
  assert(JSON.stringify(booking.equipment) === JSON.stringify(['Máy chiếu', 'Micro']), 'GET trả đúng thứ tự');
  const changed = await api(`/api/bookings/${booking.id}/reschedule`, 'PATCH', {startTime: '10:00', endTime: '11:00'});
  assert(changed.status === 200 && JSON.stringify(changed.body.booking.equipment) === JSON.stringify(['Máy chiếu', 'Micro']), 'đổi giờ giữ thiết bị');
  const empty = await api('/api/bookings', 'POST', {...base, date: '2027-01-21'});
  assert(empty.status === 201, 'API tạo lịch không thiết bị');
  const rejected = await api('/api/bookings', 'POST', {...base, date: '2027-01-22', equipment: ['Tivi']});
  assert(rejected.status === 400, 'Tivi bị từ chối');
  const after = before.prepare('SELECT id, room_id, owner, title, date, start_time, end_time, cancelled_at, equipment FROM bookings WHERE id <= 3 ORDER BY id').all();
  assert(JSON.stringify(after) === JSON.stringify(old), 'dữ liệu cũ giữ nguyên');
  assert(!before.prepare("SELECT id FROM bookings WHERE date = '2027-01-22'").get(), 'Tivi không tạo dòng mới');
  before.close();
} finally { server.kill(); await new Promise(r => setTimeout(r, 200)); if (existsSync(backup)) { copyFileSync(backup, dbPath); unlinkSync(backup); } else if (existsSync(dbPath)) unlinkSync(dbPath); }

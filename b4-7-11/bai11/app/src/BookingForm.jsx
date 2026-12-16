import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00', repeatWeeks: '1'};

export default function BookingForm({initialRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoomId ? String(initialRoomId) : empty.roomId});
  const [message, setMessage] = useState('');
  const [pendingConflict, setPendingConflict] = useState(null);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setPendingConflict(null);
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await response.json();
    if (response.status === 409 && result.busyDates?.length) setPendingConflict({...form, busyDates: result.busyDates, availableDates: result.availableDates});
    setMessage(response.ok ? `Đã đặt ${result.createdCount} buổi` : result.error);
  };

  const bookAvailable = async () => {
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify({...pendingConflict, conflictChoice: 'available'})});
    const result = await response.json();
    setMessage(response.ok ? `Đã đặt ${result.createdCount} buổi còn trống` : result.error);
    setPendingConflict(null);
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <label>Lặp hằng tuần, số tuần (1 là không lặp) <input type="number" min="1" max="12" {...field('repeatWeeks')} /></label>
      <button>Đặt phòng</button>
      <p>{message}</p>
      {pendingConflict && <div role="alert"><p>Ngày trùng: {pendingConflict.busyDates.join(', ')}</p><button type="button" disabled={!pendingConflict.availableDates.length} onClick={bookAvailable}>Đặt các tuần còn trống</button><button type="button" onClick={() => setPendingConflict(null)}>Thôi</button></div>}
    </form>
  );
}

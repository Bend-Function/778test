import React, { useState } from 'react';
import { api } from '../api.js';

export default function Scheduler() {
  const [postId, setPostId] = useState('');
  const [datetime, setDatetime] = useState('');
  const [message, setMessage] = useState('');
  const [calendar, setCalendar] = useState([]);

  const schedule = async () => {
    const { data } = await api.post('/schedule/schedule', { postId, datetime });
    setMessage(data.message);
  };

  const publishNow = async () => {
    const { data } = await api.post('/schedule/publish', { postId });
    setMessage(data.message);
  };

  const loadCalendar = async () => {
    const { data } = await api.get('/schedule/calendar');
    setCalendar(data.posts);
  };

  return (
    <div className="card">
      <h2>Scheduling</h2>
      <div className="row">
        <input placeholder="Post ID" value={postId} onChange={(e) => setPostId(e.target.value)} />
        <input type="datetime-local" value={datetime} onChange={(e) => setDatetime(e.target.value)} />
        <button onClick={schedule}>Schedule</button>
        <button onClick={publishNow}>Publish Now</button>
        <button onClick={loadCalendar}>Load Calendar</button>
      </div>
      {message && <p className="muted">{message}</p>}
      <ul>
        {calendar.map((post) => (
          <li key={post._id}>{post.idea} - {new Date(post.scheduledFor).toLocaleString()}</li>
        ))}
      </ul>
    </div>
  );
}

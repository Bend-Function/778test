import React, { useState } from 'react';
import { api, getUserId } from '../api.js';

const tones = ['professional', 'casual', 'friendly', 'humorous'];

export default function Onboarding() {
  const [form, setForm] = useState({ businessName: '', description: '', industry: '', targetAudience: '', tone: tones[0], logoUrl: '' });
  const [message, setMessage] = useState('');

  const save = async (e) => {
    e.preventDefault();
    const userId = getUserId();
    try {
      await api.post('/brand/profile', { userId, brandProfile: form });
      setMessage('Brand profile saved. Connect social accounts next.');
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="card">
      <h2>Brand Profile Setup</h2>
      <form onSubmit={save} className="grid">
        {Object.entries(form).map(([key, value]) => (
          <label key={key} className="field">
            <span>{key}</span>
            {key === 'tone' ? (
              <select value={value} onChange={(e) => setForm({ ...form, tone: e.target.value })}>{tones.map((t) => <option key={t}>{t}</option>)}</select>
            ) : (
              <input value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            )}
          </label>
        ))}
        <button type="submit">Save</button>
      </form>
      {message && <p className="muted">{message}</p>}
    </div>
  );
}

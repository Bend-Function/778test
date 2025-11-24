import React, { useState } from 'react';
import { api, getUserId } from '../api.js';

const platforms = ['Instagram', 'Facebook', 'LinkedIn', 'Twitter'];

export default function SocialConnect() {
  const [handle, setHandle] = useState('');
  const [platform, setPlatform] = useState(platforms[0]);
  const [accounts, setAccounts] = useState([]);
  const [message, setMessage] = useState('');

  const connect = async () => {
    const userId = getUserId();
    const { data } = await api.post('/brand/connect', { userId, platform, handle });
    setAccounts(data.accounts);
    setMessage('OAuth simulated.');
  };

  return (
    <div className="card">
      <h2>Connect Social Accounts</h2>
      <div className="row">
        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>{platforms.map((p) => <option key={p}>{p}</option>)}</select>
        <input placeholder="@handle" value={handle} onChange={(e) => setHandle(e.target.value)} />
        <button onClick={connect}>Connect</button>
      </div>
      {message && <p className="muted">{message}</p>}
      <ul>
        {accounts.map((a, idx) => (
          <li key={`${a.platform}-${idx}`}>{a.platform} - {a.handle} ({a.status})</li>
        ))}
      </ul>
    </div>
  );
}

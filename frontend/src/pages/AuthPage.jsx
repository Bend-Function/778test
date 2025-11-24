import React, { useState } from 'react';
import { api, setUserId } from '../api.js';

export default function AuthPage({ mode = 'login' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload = mode === 'login' ? { email, password, rememberMe } : { email, password };
      const { data } = await api.post(endpoint, payload);
      if (data?.user?._id) setUserId(data.user._id);
      setMessage(data?.redirect || data?.onboardingRedirect || 'Success');
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="card">
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
        {mode === 'login' && (
          <label className="row">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember me
          </label>
        )}
        <button type="submit">Submit</button>
      </form>
      {mode === 'login' && <button onClick={() => api.post('/auth/reset', { email }).then(() => setMessage('Reset link sent'))}>Forgot password</button>}
      {message && <p className="muted">{message}</p>}
    </div>
  );
}

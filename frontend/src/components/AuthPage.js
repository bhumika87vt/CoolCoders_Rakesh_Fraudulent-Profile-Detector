import React, { useState } from 'react';
import { login, signup } from '../api';

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [values, setValues] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (mode === 'login') {
      const res = await login(values.username, values.password);
      if (res.message && res.message.toLowerCase().includes('login successful')) {
        onAuth(values.username);
      } else {
        setMessage(res.message || 'Login failed');
      }
    } else {
      const res = await signup(values.username, values.email, values.password);
      setMessage(res.message);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{ padding: '2rem', textAlign: 'center', maxWidth: 350, margin: 'auto' }}>
        {/* Colorful Toggle Button Row */}
        <div style={{
          marginBottom: 30,
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem'
        }}>
          <button
            onClick={() => setMode('login')}
            style={{
              background: mode === 'login' ? '#1976d2' : '#e5e8fa',
              color: mode === 'login' ? '#fff' : '#1976d2',
              fontWeight: 900,
              fontSize: 28,
              padding: "13px 38px",
              border: mode === 'login' ? '3px solid #1976d2' : '2px solid #90caf9',
              borderRadius: 15,
              boxShadow: mode === 'login' ? "0 5px 24px #1976d266" : "none",
              cursor: "pointer",
              outline: "none",
              transition: "all 0.19s"
            }}
          >Login</button>
          <button
            onClick={() => setMode('signup')}
            style={{
              background: mode === 'signup' ? '#12b6ae' : '#e5e8fa',
              color: mode === 'signup' ? '#fff' : '#1976d2',
              fontWeight: 900,
              fontSize: 28,
              padding: "13px 38px",
              border: mode === 'signup' ? '3px solid #0bd7c2' : '2px solid #90caf9',
              borderRadius: 15,
              boxShadow: mode === 'signup' ? "0 5px 24px #12c1b3a1" : "none",
              cursor: "pointer",
              outline: "none",
              transition: "all 0.19s"
            }}
          >Sign Up</button>
        </div>
        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
          <input placeholder="Username" value={values.username}
            onChange={e => setValues({ ...values, username: e.target.value })}
            style={{ width: '90%', padding: '13px', marginBottom: 14, fontSize: 17, borderRadius: 8, border: '1.8px solid #99bfff' }} /><br />
          {mode === 'signup' && (
            <input placeholder="Email" value={values.email}
              onChange={e => setValues({ ...values, email: e.target.value })}
              style={{ width: '90%', padding: '13px', marginBottom: 14, fontSize: 17, borderRadius: 8, border: '1.8px solid #99bfff' }} />
          )}<br />
          <input placeholder="Password" type="password" value={values.password}
            onChange={e => setValues({ ...values, password: e.target.value })}
            style={{ width: '90%', padding: '13px', marginBottom: 14, fontSize: 17, borderRadius: 8, border: '1.8px solid #99bfff' }} /><br />
          <button style={{ padding: '12px 32px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '18px', fontWeight: 700, fontSize: 20, boxShadow: "0 2px 10px #aad1fc44" }} type="submit">{mode === 'login' ? 'Login' : 'Sign Up'}</button>
        </form>
        <div style={{ color: 'red', marginTop: 10, fontWeight: 600, fontSize: 16 }}>{message}</div>
      </div>
    </div>
  );
}

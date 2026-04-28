import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginHeadAdmin } from '../../services/api';

export default function HeadAdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('headadmin@example.com');
  const [password, setPassword] = useState('secret');
  const [error, setError] = useState('');

  async function onSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const result = await loginHeadAdmin({ email, password });
      localStorage.setItem('session', JSON.stringify({ role: 'HeadAdmin', token: result.token, user: result.user }));
      navigate('/head-admin/dashboard');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h1>Head Admin Login</h1>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Sign in</button>
      {error ? <p>{error}</p> : null}
      <p><a href="/login/google">Admin/Manager Google login</a></p>
    </form>
  );
}

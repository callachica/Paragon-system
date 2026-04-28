import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginWithGoogle } from '../../services/api';

export default function GoogleLoginPage() {
  const navigate = useNavigate();
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const result = await loginWithGoogle(token);
      localStorage.setItem('session', JSON.stringify({ role: result.user.role, user: result.user }));

      if (result.user.role === 'Admin') navigate('/admin/dashboard');
      else navigate('/manager/dashboard');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h1>Admin/Manager Google Login</h1>
      <input
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Google OAuth access token"
      />
      <button type="submit">Continue</button>
      {error ? <p>{error}</p> : null}
    </form>
  );
}

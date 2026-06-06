import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { login as loginApi } from '../services/authService.js';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await loginApi(form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="bg-white p-8 rounded-lg shadow w-full max-w-sm space-y-4">
        <h2 className="text-2xl font-bold text-center text-indigo-600">Login</h2>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle}
          required className="w-full border rounded px-3 py-2 text-sm" />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle}
          required className="w-full border rounded px-3 py-2 text-sm" />
        <button disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded font-medium disabled:opacity-60">
          {loading ? 'Logging in…' : 'Login'}
        </button>
        <p className="text-sm text-center">
          No account? <Link to="/register" className="text-indigo-600 underline">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;

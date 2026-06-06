import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { register as registerApi } from '../services/authService.js';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6)
      return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      const { data } = await registerApi(form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="bg-white p-8 rounded-lg shadow w-full max-w-sm space-y-4">
        <h2 className="text-2xl font-bold text-center text-indigo-600">Register</h2>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <input name="name" placeholder="Name" value={form.name} onChange={handle}
          required className="w-full border rounded px-3 py-2 text-sm" />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle}
          required className="w-full border rounded px-3 py-2 text-sm" />
        <input name="password" type="password" placeholder="Password (min 6)" value={form.password} onChange={handle}
          required className="w-full border rounded px-3 py-2 text-sm" />
        <button disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded font-medium disabled:opacity-60">
          {loading ? 'Creating account…' : 'Register'}
        </button>
        <p className="text-sm text-center">
          Have an account? <Link to="/login" className="text-indigo-600 underline">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;

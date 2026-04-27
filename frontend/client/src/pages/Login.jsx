import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../utils/auth';

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await apiFetch('/auth/login', { method: 'POST', body: form });
    if (res.token) {
      onLogin(res.user, res.token);
    } else {
      setError(res.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-black/20 shadow-lg">
        <h2 className="text-3xl font-bold text-white mb-4">Welcome back</h2>
        <p className="text-slate-400 mb-6">Login to access your study dashboard.</p>
        {error ? <div className="rounded-xl bg-red-500/10 p-3 text-red-300 mb-4">{error}</div> : null}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-slate-300">
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-2 w-full px-4 py-3"
            />
          </label>
          <label className="block text-slate-300">
            Password
            <input
              required
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-2 w-full px-4 py-3"
            />
          </label>
          <button className="w-full rounded-2xl bg-brand px-4 py-3 font-semibold text-white hover:bg-indigo-500">Login</button>
        </form>
        <p className="text-sm text-slate-500 mt-5">
          New here? <Link to="/register" className="text-brand">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

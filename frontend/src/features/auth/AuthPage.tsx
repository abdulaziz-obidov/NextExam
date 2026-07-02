import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const response = await api.post(endpoint, form);
      const data = response.data?.data ?? response.data;

      const accessToken = data.accessToken ?? data.token ?? data.access;
      const user = data.user ?? null;

      if (accessToken) {
        localStorage.setItem('accessToken', accessToken);
      }
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }

      setMessage('Success');

      // redirect based on role
      const role = user?.role ?? 'STUDENT';
      if (role === 'ADMIN') navigate('/admin');
      else navigate('/student');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Request failed';
      setMessage(message);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-20 text-white">
      <div className="w-full max-w-md rounded-[24px] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 flex gap-2">
          <button className={`rounded-full px-4 py-2 ${mode === 'login' ? 'bg-cyan-500' : 'bg-slate-800'}`} onClick={() => setMode('login')}>
            Login
          </button>
          <button className={`rounded-full px-4 py-2 ${mode === 'register' ? 'bg-cyan-500' : 'bg-slate-800'}`} onClick={() => setMode('register')}>
            Register
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3"
            placeholder="Username"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
          />
          {mode === 'register' && (
            <input
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3"
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          )}
          <input
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
          <button className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950" type="submit">
            {mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>

        {message && <p className="mt-4 text-sm text-cyan-300">{message}</p>}
      </div>
    </main>
  );
}

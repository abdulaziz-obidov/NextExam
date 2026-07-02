import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ClipboardList } from 'lucide-react';
import api from '../../services/api';

interface AdminStats {
  users: number;
  subjects: number;
  tests: number;
  questions: number;
  attempts: number;
}

export function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/admin/stats').then((response) => {
      setStats(response.data.data);
      setLoading(false);
    }).catch((err) => {
      setError(err instanceof Error ? err.message : 'Failed to load stats');
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center text-white">Loading...</div>;
  if (error) return <div className="flex h-screen items-center justify-center text-red-500">{error}</div>;

  const statCards = [
    { label: 'Users', value: stats?.users ?? 0 },
    { label: 'Subjects', value: stats?.subjects ?? 0 },
    { label: 'Tests', value: stats?.tests ?? 0 },
    { label: 'Questions', value: stats?.questions ?? 0 },
    { label: 'Attempts', value: stats?.attempts ?? 0 },
  ];

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
      <p className="mt-2 text-slate-400">Platform overview and statistics</p>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-[20px] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <p className="text-sm text-slate-400">{card.label}</p>
            <p className="mt-2 text-3xl font-bold text-cyan-400">{card.value}</p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-[20px] border border-white/10 bg-white/10 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold">Management</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Link to="/admin/subjects" className="rounded-lg bg-slate-900/70 p-4 hover:bg-slate-900">
            <BookOpen className="mb-3 h-5 w-5 text-cyan-300" />
            <p className="font-semibold">Subjects</p>
            <p className="text-sm text-slate-400">Manage test subjects</p>
          </Link>
          <Link to="/admin/tests" className="rounded-lg bg-slate-900/70 p-4 hover:bg-slate-900">
            <ClipboardList className="mb-3 h-5 w-5 text-cyan-300" />
            <p className="font-semibold">Tests</p>
            <p className="text-sm text-slate-400">Manage tests and questions</p>
          </Link>
        </div>
      </section>
    </main>
  );
}

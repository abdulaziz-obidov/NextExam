import { useEffect, useState } from 'react';
import api from '../../services/api';

interface DashboardData {
  attempts: Array<{ id: string; testTitle: string; score: number; totalQuestions: number; completedAt: string | null }>;
  bookmarks: Array<{ id: string; questionId: string; question: { content: string } | null }>;
  settings: { notifications: boolean } | null;
}

export function StudentDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/user/dashboard').then((response) => {
      setData(response.data.data);
      setLoading(false);
    }).catch((err) => {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard');
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center text-white">Loading...</div>;
  if (error) return <div className="flex h-screen items-center justify-center text-red-500">{error}</div>;

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="text-3xl font-semibold">Student Dashboard</h1>
      <p className="mt-2 text-slate-400">Your exam progress and saved questions</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-[20px] border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h2 className="text-xl font-semibold">Recent Attempts</h2>
          <ul className="mt-4 space-y-3">
            {data?.attempts.length ? (
              data.attempts.map((attempt) => (
                <li key={attempt.id} className="rounded-lg bg-slate-900/70 p-3">
                  <p className="font-medium">{attempt.testTitle}</p>
                  <p className="text-sm text-slate-400">
                    Score: {attempt.score}/{attempt.totalQuestions}
                  </p>
                </li>
              ))
            ) : (
              <p className="text-slate-400">No attempts yet</p>
            )}
          </ul>
        </section>

        <section className="rounded-[20px] border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h2 className="text-xl font-semibold">Bookmarks</h2>
          <ul className="mt-4 space-y-3">
            {data?.bookmarks.length ? (
              data.bookmarks.map((bookmark) => (
                <li key={bookmark.id} className="rounded-lg bg-slate-900/70 p-3">
                  <p className="text-sm text-slate-300">{bookmark.question?.content || 'Question not found'}</p>
                </li>
              ))
            ) : (
              <p className="text-slate-400">No bookmarks yet</p>
            )}
          </ul>
        </section>
      </div>
    </main>
  );
}

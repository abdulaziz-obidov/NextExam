export function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-20 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <section className="rounded-[24px] border border-white/10 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-300">NextExam Platform</p>
          <h1 className="text-4xl font-semibold sm:text-6xl">Modern English testing, built for scale.</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            A production-ready architecture for exams, quizzes, analytics, and admin operations.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="/auth" className="rounded-lg bg-cyan-500 px-4 py-2 text-slate-900 font-semibold">Sign In / Register</a>
            <a href="/student" className="rounded-lg border border-white/10 px-4 py-2">Student Dashboard</a>
            <a href="/admin" className="rounded-lg border border-white/10 px-4 py-2">Admin Dashboard</a>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            ['Student Experience', 'Secure authentication, dashboards, and exam flows.'],
            ['Admin Operations', 'Manage subjects, levels, categories, tests, and questions.'],
            ['Scalable Foundation', 'Prisma, PostgreSQL, JWT, and clean modular services.'],
          ].map(([title, description]) => (
            <article
              key={title}
              className="rounded-[20px] border border-white/10 bg-slate-900/80 p-6 shadow-xl"
            >
              <h2 className="text-xl font-semibold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

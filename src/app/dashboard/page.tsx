export default function DashboardPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-6 py-12 lg:px-8">
      <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Dashboard</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          Your account is active. Use the navigation to browse students, return home, or manage your sign-in state.
        </p>
      </section>
    </main>
  );
}
export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Get hired for your skills
            </div>
            <h1 className="max-w-2xl text-5xl font-black tracking-tight text-slate-900 sm:text-6xl">
              Connect employers with skilled students ready to work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Hirence helps employers discover students by program, course, and hands-on experience so they can hire talent with confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/employers" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-700">
                Browse Students
              </a>
              <a href="/authentication" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
                Sign In
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-2xl font-black text-slate-900">2,400+</div>
                <div className="text-sm text-slate-500">Students</div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-2xl font-black text-slate-900">40+</div>
                <div className="text-sm text-slate-500">Programs</div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-2xl font-black text-slate-900">350+</div>
                <div className="text-sm text-slate-500">Employers</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-4xl bg-blue-100/70 blur-3xl" />
            <div className="rounded-4xl border border-slate-200 bg-linear-to-br from-white to-slate-50 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Explore by category</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">Browse skilled students</h2>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">Featured</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ['Healthcare', 'Medical, nursing, and health science programs', '15 programs'],
                  ['Services', 'Culinary, beauty, and personal service programs', '6 programs'],
                  ['Technology', 'Software, data, and digital technology programs', '8 programs'],
                  ['Trades', 'Automotive, welding, and construction programs', '12 programs'],
                ].map(([title, description, count]) => (
                  <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
                    <div className="mb-3 text-lg font-bold text-slate-900">{title}</div>
                    <p className="text-sm leading-6 text-slate-600">{description}</p>
                    <div className="mt-4 text-sm font-semibold text-blue-700">Browse programs {count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Simple process</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900">How it works</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Students create profiles', 'Students showcase their skills, certifications, and project portfolios from their programs.'],
            ['Employers browse by program', 'Filter and discover talent by program, skills, and experience level.'],
            ['Hire directly', 'Connect with students, review their work, and hire qualified candidates.'],
          ].map(([title, description], index) => (
            <div key={title} className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-lg font-black text-blue-700">0{index + 1}</div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="rounded-3xl bg-blue-700 px-8 py-10 text-white shadow-[0_30px_80px_rgba(29,78,216,0.22)] md:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Ready to find your next hire?</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Join employers using Hirence to connect with skilled students.</h2>
              <p className="mt-4 max-w-2xl text-blue-100">
                Search by program, review course backgrounds, and contact students who match your hiring needs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/employers" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">
                Browse Students
              </a>
              <a href="/authentication" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Create Account
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
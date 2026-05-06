'use client';

import { useMemo, useState } from 'react';
import { useAuth } from '../lib/AuthContext';

export default function DashboardPage() {
  const { isAuthenticated, userEmail, studentProfile, saveStudentProfile } = useAuth();
  const [firstName, setFirstName] = useState(studentProfile?.firstName ?? '');
  const [lastName, setLastName] = useState(studentProfile?.lastName ?? '');
  const [program, setProgram] = useState(studentProfile?.program ?? '');
  const [courses, setCourses] = useState((studentProfile?.courses ?? []).join(', '));
  const [bio, setBio] = useState(studentProfile?.bio ?? '');

  const previewProfile = useMemo(() => {
    return studentProfile ?? {
      firstName,
      lastName,
      email: userEmail ?? '',
      program,
      courses: courses
        .split(',')
        .map((course) => course.trim())
        .filter(Boolean),
      bio,
    };
  }, [bio, courses, firstName, lastName, program, studentProfile, userEmail]);

  const handleSave = () => {
    saveStudentProfile({
      firstName,
      lastName,
      email: userEmail ?? '',
      program,
      courses: courses
        .split(',')
        .map((course) => course.trim())
        .filter(Boolean),
      bio,
    });
  };

  if (!isAuthenticated) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-5xl px-6 py-12 lg:px-8">
        <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Dashboard</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">Sign in required</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Please sign in to create and manage your student card.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <section className="mb-8 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Dashboard</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">Create your student card</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          Fill out your profile so employers can see your name, program, and skills when they browse students.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Student profile</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="block text-sm font-semibold text-slate-700">First name</span>
              <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 focus:border-blue-500 focus:bg-white" />
            </label>
            <label className="space-y-2">
              <span className="block text-sm font-semibold text-slate-700">Last name</span>
              <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 focus:border-blue-500 focus:bg-white" />
            </label>
            <label className="space-y-2 sm:col-span-2">
              <span className="block text-sm font-semibold text-slate-700">Email</span>
              <input value={userEmail ?? ''} disabled className="w-full cursor-not-allowed rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 outline-none" />
            </label>
            <label className="space-y-2 sm:col-span-2">
              <span className="block text-sm font-semibold text-slate-700">Program</span>
              <input value={program} onChange={(e) => setProgram(e.target.value)} placeholder="Computer Science, Software Engineering, etc." className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 focus:border-blue-500 focus:bg-white" />
            </label>
            <label className="space-y-2 sm:col-span-2">
              <span className="block text-sm font-semibold text-slate-700">Courses</span>
              <input value={courses} onChange={(e) => setCourses(e.target.value)} placeholder="Web Development, Data Structures, Cloud Computing" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 focus:border-blue-500 focus:bg-white" />
            </label>
            <label className="space-y-2 sm:col-span-2">
              <span className="block text-sm font-semibold text-slate-700">Bio</span>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} placeholder="Tell employers about your skills, interests, and goals." className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 focus:border-blue-500 focus:bg-white" />
            </label>
          </div>

          <button onClick={handleSave} className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            Save student card
          </button>
        </section>

        <aside className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Card preview</h2>
          <div className="mt-6 rounded-4xl border border-slate-200 bg-linear-to-br from-white to-slate-50 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Student card</p>
            <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
              {previewProfile.firstName || 'First'} {previewProfile.lastName || 'Last'}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-500">{previewProfile.email || 'you@example.com'}</p>
            <p className="mt-4 text-slate-700"><span className="font-semibold text-slate-900">Program:</span> {previewProfile.program || 'Your program'}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{previewProfile.bio || 'Add a short bio to highlight your strengths.'}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {(previewProfile.courses.length > 0 ? previewProfile.courses : ['Web Development']).map((course) => (
                <span key={course} className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
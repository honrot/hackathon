'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../lib/AuthContext';

export default function AuthenticationPage() {
  const [state, setState] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { login, register } = useAuth();

  useEffect(() => {
    setState('login');
  }, []);

  function handleLoginTabClick() {
    setState('login');
  }

  function handleRegisterClick() {
    setState('register');
  }

  function handleSubmitLogin() {
    login(email);
    router.push('/dashboard');
  }

  function handleSubmitRegister() {
    register(email);
    router.push('/dashboard');
  }

  return (
    <main className='min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100 px-4 py-10 flex items-center justify-center'>
      <section className='w-full max-w-[460px]'>
        <div className='rounded-[28px] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.12)] ring-1 ring-slate-200 overflow-hidden'>
          <div className='px-8 pt-10 pb-8 text-center'>
            <div className='mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-700 shadow-lg shadow-blue-700/20'>
              <span className='text-4xl font-black tracking-tight text-cyan-300'>H</span>
            </div>

            <h1 className='text-3xl font-extrabold tracking-tight text-slate-900'>Welcome to HireHub</h1>
            <p className='mt-3 text-base font-medium text-slate-500'>Sign in to continue</p>

            <div className='mt-8 flex items-center rounded-full bg-slate-100 p-1 text-sm font-semibold'>
              <button
                type='button'
                onClick={handleLoginTabClick}
                className={`flex-1 rounded-full px-4 py-2 transition ${state === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Login
              </button>
              <button
                type='button'
                onClick={handleRegisterClick}
                className={`flex-1 rounded-full px-4 py-2 transition ${state === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Register
              </button>
            </div>
          </div>

          {state === 'login' ? (
            <div className='px-8 pb-10'>
              <button
                type='button'
                className='flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50'
              >
                <span className='text-2xl leading-none text-red-500'>G</span>
                Continue with Google
              </button>

              <div className='my-8 flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400'>
                <span className='h-px flex-1 bg-slate-200' />
                OR
                <span className='h-px flex-1 bg-slate-200' />
              </div>

              <form
                className='space-y-5'
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmitLogin();
                }}
              >
                <div>
                  <label className='mb-2 block text-center text-sm font-semibold text-slate-700'>Email</label>
                  <div className='flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20'>
                    <span className='text-slate-400'>✉</span>
                    <input
                      type='email'
                      placeholder='you@example.com'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className='w-full border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none'
                    />
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-center text-sm font-semibold text-slate-700'>Password</label>
                  <div className='flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20'>
                    <span className='text-slate-400'>🔒</span>
                    <input
                      type='password'
                      placeholder='••••••••'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className='w-full border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none'
                    />
                  </div>
                </div>

                <button
                  type='submit'
                  className='w-full rounded-2xl bg-slate-950 px-4 py-4 text-base font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:bg-slate-800'
                >
                  Sign in
                </button>
              </form>

              <div className='mt-6 flex items-center justify-between text-sm font-semibold text-slate-500'>
                <a href='#' className='hover:text-slate-700'>Forgot password?</a>
                <span>
                  Need an account?{' '}
                  <button type='button' onClick={handleRegisterClick} className='text-slate-900 hover:underline'>
                    Sign up
                  </button>
                </span>
              </div>
            </div>
          ) : (
            <div className='px-8 pb-10'>
              <div className='mb-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-medium text-slate-600'>
                Create your account to access the student hiring platform.
              </div>

              <form
                className='space-y-5'
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmitRegister();
                }}
              >
                <div>
                  <label className='mb-2 block text-center text-sm font-semibold text-slate-700'>Name</label>
                  <div className='flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20'>
                    <span className='text-slate-400'>👤</span>
                    <input
                      type='text'
                      placeholder='Your name'
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className='w-full border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none'
                    />
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-center text-sm font-semibold text-slate-700'>Email</label>
                  <div className='flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20'>
                    <span className='text-slate-400'>✉</span>
                    <input
                      type='email'
                      placeholder='you@example.com'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className='w-full border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none'
                    />
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-center text-sm font-semibold text-slate-700'>Password</label>
                  <div className='flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20'>
                    <span className='text-slate-400'>🔒</span>
                    <input
                      type='password'
                      placeholder='Create a password'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className='w-full border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none'
                    />
                  </div>
                </div>

                <button
                  type='submit'
                  className='w-full rounded-2xl bg-slate-950 px-4 py-4 text-base font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:bg-slate-800'
                >
                  Create account
                </button>
              </form>

              <div className='mt-6 text-center text-sm font-semibold text-slate-500'>
                Already have an account?{' '}
                <button type='button' onClick={handleLoginTabClick} className='text-slate-900 hover:underline'>
                  Sign in
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
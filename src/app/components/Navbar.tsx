'use client';

import { useAuth } from '../lib/AuthContext';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { isAuthenticated, userEmail, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/authentication');
  };

  const handleHomeClick = () => {
    router.push('/');
  };

  return (
    <nav className='sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
        <button
          type='button'
          onClick={handleHomeClick}
          className='flex items-center gap-3 text-left'
        >
          <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 text-lg font-black text-cyan-300 shadow-lg shadow-blue-700/20'>
            H
          </div>
          <div>
            <div className='text-lg font-extrabold tracking-tight text-slate-900'>Hirence</div>
            <div className='text-xs font-medium text-slate-500'>Student Hiring Platform</div>
          </div>
        </button>

        <div className='flex items-center gap-3'>
          <a href='/employers' className='hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex'>Browse Students</a>
          {!isAuthenticated && (
            <a href='/authentication' className='hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex'>Sign In</a>
          )}
          {isAuthenticated ? (
            <div className='flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2'>
              <span className='text-sm font-semibold text-slate-700'>Welcome, {userEmail}</span>
              <button
                onClick={handleLogout}
                className='rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700'
              >
                Logout
              </button>
            </div>
          ) : (
            <div className='hidden sm:block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600'>Employer access available</div>
          )}
        </div>
      </div>
    </nav>
  );
}

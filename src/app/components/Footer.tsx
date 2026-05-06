'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='mt-16 border-t border-slate-200 bg-white'>
      <div className='mx-auto max-w-7xl px-6 py-14'>
        <div className='mb-10 grid gap-10 md:grid-cols-4'>
          <div className='md:col-span-1'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 text-lg font-black text-cyan-300'>H</div>
              <div>
                <h3 className='text-lg font-extrabold tracking-tight text-slate-900'>Hirence</h3>
                <p className='text-sm text-slate-500'>Built for MTECH students</p>
              </div>
            </div>
            <p className='max-w-sm text-sm leading-6 text-slate-600'>
              Connecting employers with skilled students across technical programs and hands-on training paths.
            </p>
          </div>

          <div>
            <h4 className='mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-900'>Programs</h4>
            <ul className='space-y-3 text-sm text-slate-600'>
              <li><a href='/employers' className='transition hover:text-blue-700'>Technology</a></li>
              <li><a href='/employers' className='transition hover:text-blue-700'>Healthcare</a></li>
              <li><a href='/employers' className='transition hover:text-blue-700'>Services</a></li>
              <li><a href='/employers' className='transition hover:text-blue-700'>Trades</a></li>
            </ul>
          </div>

          <div>
            <h4 className='mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-900'>Company</h4>
            <ul className='space-y-3 text-sm text-slate-600'>
              <li><a href='/' className='transition hover:text-blue-700'>Home</a></li>
              <li><a href='/authentication' className='transition hover:text-blue-700'>Sign In</a></li>
              <li><a href='/employers' className='transition hover:text-blue-700'>Browse Students</a></li>
              <li><a href='/dashboard' className='transition hover:text-blue-700'>Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className='mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-900'>Legal</h4>
            <ul className='space-y-3 text-sm text-slate-600'>
              <li><a href='#' className='transition hover:text-blue-700'>Privacy Policy</a></li>
              <li><a href='#' className='transition hover:text-blue-700'>Terms of Service</a></li>
              <li><a href='#' className='transition hover:text-blue-700'>Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className='flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between'>
          <p>&copy; {currentYear} Hirence. All rights reserved.</p>
          <p>Connecting skilled trade school students with employers who value hands-on experience.</p>
        </div>
      </div>
    </footer>
  );
}

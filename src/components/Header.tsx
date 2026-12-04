import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';

export function Mark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#2D4FA0" />
      <path d="M19 54V22a13 13 0 0 1 26 0v32z" fill="#FBEACB" />
      <path d="M19 54V22a13 13 0 0 1 13-13v45z" fill="#E9A23B" />
      <circle cx="27.5" cy="35" r="2.2" fill="#161C2C" />
      <rect x="14" y="53" width="36" height="3.5" rx="1.75" fill="#FBEACB" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-porcelain shadow-[0_1px_0_#D9DEE6]' : 'bg-porcelain/0'}`}>
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
            <Mark />
            <span className="leading-tight">
              <span className="block font-serif text-xl text-ink">{site.short}</span>
              <span className="block text-[0.62rem] font-bold uppercase tracking-[0.22em] text-cobalt">{site.subline}</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.items.map((i) => (
              <NavLink key={i.to} to={i.to} className="relative py-2 font-semibold text-ink/80 transition-colors hover:text-cobalt aria-[current=page]:text-cobalt after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-1.5 after:w-1.5 after:scale-0 after:rounded-full after:bg-cobalt after:transition-transform aria-[current=page]:after:scale-100">
                {i.label}
              </NavLink>
            ))}
            <Link to={nav.help.to} className="font-semibold text-cobalt hover:underline">{nav.help.label}</Link>
            <Link to={nav.cta.to} className="btn-cobalt !py-3">{nav.cta.label}</Link>
          </nav>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-2xl text-porcelain lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            <i className={open ? 'ri-close-line' : 'ri-menu-3-line'} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-porcelain lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          {[{ label: 'Home', to: '/' }, ...nav.items, nav.help].map((i) => (
            <NavLink key={i.to} to={i.to} end className="border-b border-hairline py-4 font-serif text-3xl text-ink aria-[current=page]:italic aria-[current=page]:text-cobalt">
              {i.label}
            </NavLink>
          ))}
          <Link to={nav.cta.to} className="btn-cobalt mt-8 justify-center">{nav.cta.label}</Link>
        </nav>
      </div>
    </>
  );
}

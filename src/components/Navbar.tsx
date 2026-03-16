import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Tractor, Globe } from 'lucide-react';
import { useState } from 'react';
import { Language } from '@/i18n/translations';

const langLabels: Record<Language, string> = { en: 'English', hi: 'हिन्दी', kn: 'ಕನ್ನಡ' };

export const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const { user, logout, isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/equipment', label: t('nav.equipment') },
    { to: '/weather', label: t('nav.weather') },
    ...(isAuthenticated ? [
      { to: '/bookings', label: t('nav.bookings') },
      { to: '/dashboard', label: t('nav.dashboard') },
    ] : []),
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Tractor className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">AgriRent</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`font-body text-sm font-medium transition-colors ${isActive(l.to) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Language Switcher */}
          <div className="relative flex items-center gap-1 rounded-lg border border-border bg-muted px-2 py-1">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <select
              value={language}
              onChange={e => setLanguage(e.target.value as Language)}
              className="cursor-pointer appearance-none bg-transparent pr-1 text-sm font-medium text-foreground outline-none"
            >
              {Object.entries(langLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-foreground">{user?.name}</span>
              <button
                onClick={logout}
                className="rounded-lg bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-border"
              >
                {t('nav.logout')}
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                to="/login"
                className="rounded-lg bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-border"
              >
                {t('nav.login')}
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
              >
                {t('nav.register')}
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setOpen(!open)} className="p-2 md:hidden">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="animate-slide-up border-t border-border bg-card px-4 pb-4 md:hidden">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block py-3 text-base font-medium ${isActive(l.to) ? 'text-primary' : 'text-foreground'}`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <select
              value={language}
              onChange={e => { setLanguage(e.target.value as Language); setOpen(false); }}
              className="flex-1 appearance-none bg-transparent text-sm font-medium text-foreground outline-none"
            >
              {Object.entries(langLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {isAuthenticated ? (
              <button onClick={() => { logout(); setOpen(false); }} className="rounded-lg bg-muted py-3 text-center font-medium text-foreground">
                {t('nav.logout')}
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="rounded-lg bg-muted py-3 text-center font-medium text-foreground">{t('nav.login')}</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="rounded-lg bg-primary py-3 text-center font-medium text-primary-foreground">{t('nav.register')}</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

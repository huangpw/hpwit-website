import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Globe, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useAppStore, type Locale, type Theme } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

const LOCALE_OPTIONS: { value: Locale; label: string }[] = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'en', label: 'English' },
];

export const Navbar: React.FC = () => {
  const {
    locale,
    setLocale,
    theme,
    setTheme,
    mobileMenuOpen,
    setMobileMenuOpen,
    toggleMobileMenu,
  } = useAppStore();
  const t = siteContent[locale];
  const location = useLocation();
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState<'theme' | 'locale' | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const mobileActionsRef = useRef<HTMLDivElement | null>(null);

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.products, path: '/products' },
    { label: t.nav.services, path: '/services' },
    { label: t.nav.about, path: '/about' },
  ];

  const themeOptions: { value: Theme; label: string; icon: React.ReactNode }[] = [
    { value: 'system', label: t.nav.themeSystem, icon: <Monitor className="w-4 h-4" /> },
    { value: 'light', label: t.nav.themeLight, icon: <Sun className="w-4 h-4" /> },
    { value: 'dark', label: t.nav.themeDark, icon: <Moon className="w-4 h-4" /> },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }, [location.pathname, setMobileMenuOpen]);

  useEffect(() => {
    if (!openMenu) return;

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = actionsRef.current?.contains(target);
      const inMobile = mobileActionsRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  const handleConsultClick = () => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/about#contact');
  };

  const renderCurrentThemeIcon = () => {
    if (theme === 'dark') return <Moon className="w-4 h-4 text-blue-500 dark:text-blue-400" />;
    if (theme === 'light') return <Sun className="w-4 h-4 text-amber-500" />;
    return <Monitor className="w-4 h-4 text-slate-600 dark:text-slate-300" />;
  };

  const renderDropdownControls = () => (
    <>
      {/* Theme Dropdown (Icon Only) */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => (prev === 'theme' ? null : 'theme'))}
          title={t.nav.themeLabel}
          aria-label={t.nav.themeLabel}
          aria-expanded={openMenu === 'theme'}
          aria-haspopup="menu"
          className="inline-flex items-center justify-center w-9 h-9 text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200/80 hover:border-slate-300 bg-white hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          {renderCurrentThemeIcon()}
        </button>

        {openMenu === 'theme' && (
          <div
            role="menu"
            className="animate-dropdown absolute right-0 md:right-auto md:left-1/2 md:-translate-x-1/2 mt-[14px] w-40 rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_12px_32px_rgb(15,23,42,0.12)] dark:shadow-[0_12px_32px_rgb(0,0,0,0.45)] z-50"
          >
            {themeOptions.map((opt) => {
              const active = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setTheme(opt.value);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Language Dropdown (Icon Only, No Text) */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => (prev === 'locale' ? null : 'locale'))}
          title={t.nav.languageLabel}
          aria-label={t.nav.languageLabel}
          aria-expanded={openMenu === 'locale'}
          aria-haspopup="menu"
          className="inline-flex items-center justify-center w-9 h-9 text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200/80 hover:border-slate-300 bg-white hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <Globe className="w-4 h-4 text-slate-500 dark:text-slate-300" />
        </button>

        {openMenu === 'locale' && (
          <div
            role="menu"
            className="animate-dropdown absolute right-0 md:right-auto md:left-1/2 md:-translate-x-1/2 mt-[14px] w-36 rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_12px_32px_rgb(15,23,42,0.12)] dark:shadow-[0_12px_32px_rgb(0,0,0,0.45)] z-50"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const active = locale === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setLocale(opt.value);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/70 transition-colors">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label={t.brand.name}
        >
          <BrandLogo className="w-8 h-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold tracking-tight text-slate-900 leading-none">
              {t.brand.name}
            </span>
            <span className="text-[11px] font-medium text-slate-400 tracking-wide mt-0.5 hidden sm:inline-block">
              {t.brand.englishName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'text-blue-600 font-semibold'
                    : 'text-slate-500 font-medium hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1.5 h-[2px] rounded-full bg-blue-600 dark:bg-blue-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div ref={actionsRef} className="hidden md:flex items-center gap-2.5">
          {renderDropdownControls()}

          <button
            type="button"
            onClick={handleConsultClick}
            className="inline-flex items-center justify-center h-9 px-4 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            {t.nav.consultCta}
          </button>
        </div>

        {/* Mobile Right Actions */}
        <div ref={mobileActionsRef} className="flex md:hidden items-center gap-2">
          {renderDropdownControls()}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="inline-flex items-center justify-center w-9 h-9 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/70 bg-white px-6 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`block py-2.5 text-sm px-3 rounded-md transition-colors ${
                  isActive
                    ? 'text-blue-600 font-semibold bg-blue-50/50'
                    : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleConsultClick}
              className="w-full h-10 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              {t.nav.consultCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

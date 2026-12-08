import React from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { locale } = useAppStore();
  const t = siteContent[locale];

  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/50">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200/70">
          {/* Brand Summary */}
          <div className="md:col-span-6 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandLogo className="w-7 h-7" />
              <span className="text-base font-semibold tracking-tight text-slate-900">
                {t.brand.name}
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-md">
              {t.brand.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-600 hover:text-slate-900 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-slate-600 hover:text-slate-900 transition-colors">
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-slate-900 transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 hover:text-slate-900 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.legalTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="text-slate-600 hover:text-slate-900 transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-600 hover:text-slate-900 transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${t.contactSection.emailValue}`}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {t.contactSection.emailValue}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & ICP */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>{t.brand.copyright}</p>
          <p>{t.brand.icp}</p>
        </div>
      </div>
    </footer>
  );
};

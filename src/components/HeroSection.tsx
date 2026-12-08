import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Terminal } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';

export const HeroSection: React.FC = () => {
  const { locale } = useAppStore();
  const t = siteContent[locale];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-100">
      {/* Subtle architectural grid & soft radial glow */}
      <div className="absolute inset-0 bg-subtle-grid pointer-events-none" />
      <div
        className="absolute -top-32 right-0 w-[640px] h-[640px] rounded-full opacity-35 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(91,91,214,0.06) 45%, rgba(255,255,255,0) 75%)',
        }}
      />

      <div className="relative max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 min-h-[600px] lg:min-h-[680px] py-20 lg:py-28 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-7">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200/80 bg-white/90 text-xs font-medium text-slate-600 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              <span>{t.hero.badge}</span>
            </div>

            <div className="animate-fade-up animate-delay-1 space-y-4">
              <h1 className="type-hero-title text-slate-900">
                {t.hero.title}
              </h1>
              <p className="type-hero-subtitle bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                {t.hero.subtitle}
              </p>
            </div>

            <p className="animate-fade-up animate-delay-2 type-lead text-slate-500 max-w-xl">
              {t.hero.description}
            </p>

            <div className="animate-fade-up animate-delay-3 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('products')}
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all duration-150 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl transition-all duration-150 cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Minimalist Architectural / UI Preview */}
          <div className="lg:col-span-5 animate-fade-up animate-delay-2">
            <div className="animate-float-slow relative rounded-2xl border border-slate-200/80 bg-white/95 p-6 sm:p-7 shadow-[0_8px_30px_rgb(15,23,42,0.04)]">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-100">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-dot-load"
                    style={{ animationDelay: '0ms' }}
                  />
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-dot-load"
                    style={{ animationDelay: '180ms' }}
                  />
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-blue-400 dark:bg-sky-300 animate-dot-load"
                    style={{ animationDelay: '360ms' }}
                  />
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {t.hero.previewLabel}
                </span>
              </div>

              {/* Card Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>{t.hero.previewStatus}</span>
                  </div>
                  <h2 className="text-base font-semibold text-slate-900">
                    {t.hero.previewTitle}
                  </h2>
                </div>
                <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center text-slate-700">
                  <Layers className="w-4 h-4" />
                </div>
              </div>

              {/* Stack Items */}
              <div className="space-y-3">
                {t.hero.previewItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50/80 border border-slate-200/60"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="text-sm font-medium text-slate-700 truncate">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200/70 shrink-0">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

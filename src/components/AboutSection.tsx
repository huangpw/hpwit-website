import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { aboutDetailContent } from '../data/aboutDetail';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const { locale } = useAppStore();
  const t = siteContent[locale];
  const detail = aboutDetailContent[locale];

  const getIcon = (key: string) => {
    switch (key) {
      case 'Innovation':
        return <Compass className="w-5 h-5 text-blue-600" />;
      case 'Simplicity':
        return <Zap className="w-5 h-5 text-indigo-500" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-slate-700" />;
    }
  };

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-3xl space-y-2.5">
            <h2 className="type-main-title text-blue-600">
              {t.aboutSection.eyebrow}
            </h2>
            <p className="type-subtitle text-slate-700">
              {t.aboutSection.title}
            </p>
            <p className="type-lead text-slate-500">
              {t.aboutSection.description}
            </p>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors shrink-0"
          >
            <span>{t.ui.howWeWorkAndStack}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* 3 Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.aboutSection.values.map((val, idx) => (
            <Reveal key={val.key} delay={idx * 80} className="h-full">
              <div className="card-interactive h-full rounded-2xl border border-slate-200/80 bg-slate-50/40 hover:bg-white p-7 sm:p-8">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-5">
                  {getIcon(val.key)}
                </div>
                <div className="flex items-baseline gap-2 mb-2.5">
                  <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                    {val.title}
                  </h3>
                  <span className="text-sm font-medium text-slate-400">
                    · {val.subtitle}
                  </span>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {val.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Core Tech Stack Overview Strip */}
        <Reveal delay={120} className="mt-10 rounded-2xl border border-slate-200/80 bg-slate-50/40 p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="text-sm font-semibold text-slate-900">
              {detail.stackSection.title}
            </h3>
            <span className="text-xs text-slate-400">
              {detail.stackSection.summary}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.stackSection.items.map((group) => (
              <div
                key={group.id}
                className="card-interactive rounded-xl border border-slate-200/70 bg-white p-4 space-y-3"
              >
                <div className="text-sm font-semibold text-slate-800">{group.title}</div>
                <div className="flex flex-wrap gap-1.5">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

import React from 'react';
import {
  CheckCircle2,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  LayoutDashboard,
  Lightbulb,
  MessageSquare,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import {
  aboutDetailContent,
  type PrincipleIconName,
  type StackIconName,
} from '../data/aboutDetail';
import { ContactSection } from '../components/ContactSection';
import { Reveal } from '../components/Reveal';

const renderValueIcon = (key: string) => {
  switch (key) {
    case 'Innovation':
      return <Compass className="w-5 h-5 text-blue-600" />;
    case 'Simplicity':
      return <Zap className="w-5 h-5 text-indigo-500" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-slate-700" />;
  }
};

const renderPrincipleIcon = (iconName: PrincipleIconName) => {
  const cls = 'w-5 h-5 text-blue-600';
  switch (iconName) {
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'message':
      return <MessageSquare className={cls} />;
    case 'git-branch':
      return <GitBranch className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
};

const renderStackIcon = (iconName: StackIconName) => {
  const cls = 'w-5 h-5 text-blue-600';
  switch (iconName) {
    case 'layout':
      return <LayoutDashboard className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'check':
      return <CheckCircle2 className={cls} />;
  }
};

export const AboutPage: React.FC = () => {
  const { locale } = useAppStore();
  const site = siteContent[locale];
  const data = aboutDetailContent[locale];

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Page Header & Quick Anchors */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-100">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="animate-fade-up max-w-3xl space-y-2.5">
            <h1 className="type-main-title text-blue-600">
              {data.eyebrow}
            </h1>
            <p className="type-subtitle text-slate-700">
              {data.title}
            </p>
            <p className="type-lead text-slate-500">
              {data.subtitle}
            </p>
          </div>

          <div className="animate-fade-up animate-delay-1 mt-10 flex flex-wrap items-center gap-2.5">
            {data.anchors.map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => scrollToElement(anchor.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-blue-600 bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 hover:border-blue-200 transition-colors cursor-pointer"
              >
                <span className="text-xs font-mono text-slate-400">{anchor.index}</span>
                <span>{anchor.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01: Core Values */}
      <section id="values" className="py-20 lg:py-28 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600">
              <span>{data.valuesSection.index}</span>
              <span className="w-6 h-px bg-blue-200" />
            </div>
            <h2 className="type-section-title text-slate-900">
              {data.valuesSection.title}
            </h2>
            <p className="type-lead text-slate-500">
              {data.valuesSection.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {site.aboutSection.values.map((val, idx) => (
              <Reveal key={val.key} delay={idx * 80} className="h-full">
                <div className="card-interactive h-full rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center mb-5">
                    {renderValueIcon(val.key)}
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
        </div>
      </section>

      {/* 02: How We Work */}
      <section
        id="working-principles"
        className="py-20 lg:py-28 bg-white border-b border-slate-100"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600">
              <span>{data.principlesSection.index}</span>
              <span className="w-6 h-px bg-blue-200" />
            </div>
            <h2 className="type-section-title text-slate-900">
              {data.principlesSection.title}
            </h2>
            <p className="type-lead text-slate-500">
              {data.principlesSection.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.principlesSection.items.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 2) * 80} className="h-full">
                <article className="card-interactive h-full rounded-2xl border border-slate-200/80 bg-white p-7 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50/70 border border-blue-100/80 flex items-center justify-center">
                    {renderPrincipleIcon(item.iconName)}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03: Tech Stack & Engineering Capabilities */}
      <section id="tech-stack" className="py-20 lg:py-28 bg-slate-50/60">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600">
              <span>{data.stackSection.index}</span>
              <span className="w-6 h-px bg-blue-200" />
            </div>
            <h2 className="type-section-title text-slate-900">
              {data.stackSection.title}
            </h2>
            <p className="type-lead text-slate-500">
              {data.stackSection.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.stackSection.items.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 70} className="h-full">
                <div className="card-interactive h-full flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 space-y-5">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center">
                    {renderStackIcon(group.iconName)}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{group.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/60">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-white text-slate-600 border border-slate-200/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04: Merged Contact & Business Inquiry */}
      <ContactSection surface="white" />
    </>
  );
};

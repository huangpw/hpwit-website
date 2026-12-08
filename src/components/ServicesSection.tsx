import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Bot, Cloud, Code2, Smartphone } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { servicesDetailContent } from '../data/servicesDetail';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  hideTopBorder?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ hideTopBorder = false }) => {
  const { locale } = useAppStore();
  const t = siteContent[locale];
  const detail = servicesDetailContent[locale];

  const renderIcon = (iconName: 'bot' | 'code' | 'cloud' | 'smartphone') => {
    switch (iconName) {
      case 'bot':
        return <Bot className="w-5 h-5 text-blue-600" />;
      case 'code':
        return <Code2 className="w-5 h-5 text-slate-700" />;
      case 'cloud':
        return <Cloud className="w-5 h-5 text-indigo-500" />;
      case 'smartphone':
        return <Smartphone className="w-5 h-5 text-slate-700" />;
    }
  };

  return (
    <section
      id="services"
      className={`py-24 lg:py-32 bg-slate-50/70 border-b border-slate-100 ${
        hideTopBorder ? '' : 'border-t'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-3xl space-y-2.5">
            <h2 className="type-main-title text-blue-600">
              {t.servicesSection.eyebrow}
            </h2>
            <p className="type-subtitle text-slate-700">
              {t.servicesSection.title}
            </p>
            <p className="type-lead text-slate-500">
              {t.servicesSection.subtitle}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors shrink-0"
          >
            <span>{t.ui.exploreAllServices}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* 4 Core Services with Concrete Sub-Item Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.servicesSection.items.map((service, idx) => {
            const matchedCategory = detail.categories.find((c) => c.id === service.id);
            return (
              <Reveal key={service.id} delay={idx * 70} className="h-full">
                <Link
                  to={`/services#${service.id}`}
                  className="card-interactive group h-full flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
                        {renderIcon(service.iconName)}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {matchedCategory && (
                    <ul className="mt-5 pt-4 border-t border-slate-100 space-y-1.5">
                      {matchedCategory.items.map((sub) => (
                        <li
                          key={sub.id}
                          className="flex items-center gap-2 text-xs text-slate-500"
                        >
                          <span className="w-1 h-1 rounded-full bg-blue-500/70 shrink-0" />
                          <span className="truncate">{sub.title}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Compact 4-Step Delivery Process Strip */}
        <Reveal delay={120} className="mt-10 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="text-sm font-semibold text-slate-900">
              {detail.processTitle}
            </h3>
            <span className="text-xs text-slate-400">
              {detail.processSubtitle}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.processSteps.map((step) => (
              <div
                key={step.step}
                className="card-interactive flex items-start gap-3 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-100 p-4"
              >
                <span className="text-xs font-mono font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded shrink-0 mt-0.5">
                  {step.step}
                </span>
                <div className="space-y-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-800">{step.title}</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

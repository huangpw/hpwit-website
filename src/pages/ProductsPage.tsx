import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Layers,
  LayoutDashboard,
  ShoppingBag,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { productsDetailContent, type SolutionIconName } from '../data/productsDetail';
import { ContactSection } from '../components/ContactSection';
import { ProductIcon } from '../components/ProductIcon';
import { Reveal } from '../components/Reveal';

const renderSolutionIcon = (iconName: SolutionIconName) => {
  const cls = 'w-5 h-5 text-blue-600';
  switch (iconName) {
    case 'bot':
      return <Bot className={cls} />;
    case 'layout':
      return <LayoutDashboard className={cls} />;
    case 'shopping':
      return <ShoppingBag className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
};

export const ProductsPage: React.FC = () => {
  const { locale } = useAppStore();
  const site = siteContent[locale];
  const data = productsDetailContent[locale];
  const products = site.productsSection.items;

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Page Header & Quick Category Anchors */}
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

      {/* 01: Self-Developed Products (Detailed Cards) */}
      <section id="self-products" className="py-20 lg:py-28 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600">
                <span>{data.selfProducts.index}</span>
                <span className="w-6 h-px bg-blue-200" />
              </div>
              <h2 className="type-section-title text-slate-900">
                {data.selfProducts.title}
              </h2>
              <p className="type-lead text-slate-500">
                {data.selfProducts.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToElement('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>{data.selfProducts.consultCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {products.map((product, idx) => {
              const tags = data.selfProducts.tagsByProductId[product.id] ?? [];
              return (
                <Reveal key={product.id} delay={(idx % 2) * 80} className="h-full">
                  <article
                    className="card-interactive group h-full flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-9"
                  >
                  <div className="space-y-6">
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50/70 border border-blue-100/80 flex items-center justify-center">
                        <ProductIcon name={product.iconName} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                          {product.category}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
                          {product.status}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2.5">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                        {product.name}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-500 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2.5 pt-1">
                      {product.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Capability Tags */}
                    {tags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100/80 text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-6 mt-7 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToElement('contact')}
                      className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      {data.selfProducts.demoCta}
                    </button>

                    <Link
                      to={`/products/${product.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <span>{data.selfProducts.detailCta}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02: Scenario-Based Project Solutions */}
      <section
        id="solution-blueprints"
        className="py-20 lg:py-28 bg-white border-b border-slate-100"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600">
                <span>{data.solutions.index}</span>
                <span className="w-6 h-px bg-blue-200" />
              </div>
              <h2 className="type-section-title text-slate-900">
                {data.solutions.title}
              </h2>
              <p className="type-lead text-slate-500">
                {data.solutions.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToElement('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>{data.solutions.consultCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.solutions.items.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 2) * 80} className="h-full">
                <article
                  className="card-interactive h-full flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7"
                >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50/70 border border-blue-100/80 flex items-center justify-center">
                    {renderSolutionIcon(item.iconName)}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-5 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100/80 text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={item.serviceAnchor}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors shrink-0"
                  >
                    <span>{site.ui.relatedService}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03: Engineering & Product Standards */}
      <section id="engineering-standards" className="py-20 lg:py-28 bg-slate-50/60">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-600">
              <span>{data.standards.index}</span>
              <span className="w-6 h-px bg-blue-200" />
            </div>
            <h2 className="type-section-title text-slate-900">
              {data.standards.title}
            </h2>
            <p className="type-lead text-slate-500">
              {data.standards.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.standards.items.map((std, idx) => (
              <Reveal key={std.index} delay={idx * 70} className="h-full">
                <div className="card-interactive h-full rounded-2xl border border-slate-200/80 bg-white p-6 space-y-3">
                  <span className="inline-block text-xs font-mono font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                    {std.index}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900">{std.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{std.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection surface="white" />
    </>
  );
};

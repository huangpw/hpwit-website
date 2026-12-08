import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { productsDetailContent } from '../data/productsDetail';
import { ProductIcon } from './ProductIcon';
import { Reveal } from './Reveal';

export const ProductsSection: React.FC = () => {
  const { locale } = useAppStore();
  const t = siteContent[locale];
  const detail = productsDetailContent[locale];
  const products = t.productsSection.items;

  return (
    <section id="products" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-3xl space-y-2.5">
            <h2 className="type-main-title text-blue-600">
              {t.productsSection.eyebrow}
            </h2>
            <p className="type-subtitle text-slate-700">
              {t.productsSection.title}
            </p>
            <p className="type-lead text-slate-500">
              {t.productsSection.subtitle}
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors shrink-0"
          >
            <span>{t.ui.exploreProductsAndSolutions}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* 2-3 Column Adaptive Product Grid */}
        <div
          className={`grid grid-cols-1 gap-6 lg:gap-8 ${
            products.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {products.map((product, idx) => {
            const tags = detail.selfProducts.tagsByProductId[product.id] ?? [];
            return (
              <Reveal key={product.id} delay={(idx % 3) * 70} className="h-full">
                <article
                  className="card-interactive group h-full flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8"
                >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
                      <ProductIcon name={product.iconName} />
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                      {product.category}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                      {product.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-500 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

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

                <div className="pt-7 mt-7 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    {product.status}
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors"
                  >
                    <span>{t.productsSection.learnMore}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Scenario-Based Solution Blueprints Preview Strip */}
        <Reveal delay={120} className="mt-10 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-slate-900">
                {detail.solutions.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                {detail.solutions.summary}
              </p>
            </div>
            <Link
              to="/products#solution-blueprints"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors shrink-0"
            >
              <span>{t.ui.viewBlueprints}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {detail.solutions.items.map((solution) => (
              <Link
                key={solution.id}
                to="/products#solution-blueprints"
                className="card-interactive group rounded-xl border border-slate-200/70 bg-white px-4 py-3.5"
              >
                <div className="text-sm font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                  {solution.title}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {solution.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { siteContent } from '../data/siteContent';
import { ProductIcon } from '../components/ProductIcon';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { locale } = useAppStore();
  const t = siteContent[locale];

  const product =
    t.productsSection.items.find((item) => item.id === id) ??
    t.productsSection.items[0];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[920px] mx-auto px-6 sm:px-8 animate-fade-up">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.productsSection.backToProducts}</span>
        </Link>

        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
              <ProductIcon name={product.iconName} className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {product.category}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {product.status}
                </span>
              </div>
              <h1 className="type-main-title text-blue-600">
                {product.name}
              </h1>
            </div>
          </div>

          <p className="type-subtitle text-slate-600">
            {product.description}
          </p>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-7 sm:p-8 space-y-5">
            <h2 className="text-base font-semibold text-slate-900">
              {t.productsSection.highlightsTitle}
            </h2>
            <ul className="space-y-3.5">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 space-y-3">
            <h2 className="text-base font-semibold text-slate-900">
              {t.productsSection.architectureTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              {product.architectureNote}
            </p>
          </div>

          <div className="pt-4">
            <Link
              to="/about#contact"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
            >
              {t.productsSection.inquireProduct}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

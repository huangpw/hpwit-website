import React from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarCheck2,
  Layers,
  Sparkles,
  Webhook,
} from 'lucide-react';
import type { ProductIconName } from '../data/siteContent';

interface ProductIconProps {
  name: ProductIconName;
  className?: string;
}

export const ProductIcon: React.FC<ProductIconProps> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'sparkles':
      return <Sparkles className={`${className} text-blue-600`} />;
    case 'layers':
      return <Layers className={`${className} text-indigo-500`} />;
    case 'book-open':
      return <BookOpen className={`${className} text-blue-600`} />;
    case 'bar-chart':
      return <BarChart3 className={`${className} text-indigo-500`} />;
    case 'calendar-check':
      return <CalendarCheck2 className={`${className} text-blue-600`} />;
    case 'webhook':
      return <Webhook className={`${className} text-slate-700`} />;
  }
};

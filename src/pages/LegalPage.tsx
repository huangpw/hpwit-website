import React from 'react';
import { useAppStore, type Locale } from '../store/useAppStore';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

const legalContent: Record<
  Locale,
  {
    updated: string;
    privacy: { title: string; paragraphs: string[] };
    terms: { title: string; paragraphs: string[] };
  }
> = {
  'zh-CN': {
    updated: '最近更新：2026 年',
    privacy: {
      title: '隐私政策',
      paragraphs: [
        '智域星河工作室尊重并保护您的个人隐私。本网站仅在您主动通过联系表单或商务邮箱提交咨询时，收集您所填写的姓名、邮箱及咨询内容，用于回复您的业务或技术沟通需求。',
        '我们不会将您的联系信息出售、出租或共享给无关第三方。如需删除或更新您曾提交的联系信息，请发送邮件至 contact@hpwit.com。',
      ],
    },
    terms: {
      title: '用户协议',
      paragraphs: [
        '欢迎访问智域星河工作室官方网站。本网站展示的产品介绍与技术服务信息旨在为您提供合作与产品参考，具体项目合作内容、交付范围与服务条款以双方签署的正式合同或协议为准。',
        '本网站所包含的品牌标识、界面设计与文案内容归智域星河工作室所有。未经书面许可，请勿用于商业转载或仿冒用途。',
      ],
    },
  },
  'zh-TW': {
    updated: '最近更新：2026 年',
    privacy: {
      title: '隱私權政策',
      paragraphs: [
        '智域星河工作室尊重並保護您的個人隱私。本網站僅在您主動透過聯絡表單或商務信箱提交諮詢時，蒐集您所填寫的姓名、電子信箱及諮詢內容，用於回覆您的業務或技術溝通需求。',
        '我們不會將您的聯絡資訊出售、出租或分享給無關第三方。如需刪除或更新您曾提交的聯絡資訊，請寄信至 contact@hpwit.com。',
      ],
    },
    terms: {
      title: '使用者條款',
      paragraphs: [
        '歡迎造訪智域星河工作室官方網站。本網站展示的產品介紹與技術服務資訊旨在為您提供合作與產品參考，具體專案合作內容、交付範圍與服務條款以雙方簽署的正式合約或協議為準。',
        '本網站所包含的品牌標誌、介面設計與文案內容歸智域星河工作室所有。未經書面許可，請勿用於商業轉載或仿冒用途。',
      ],
    },
  },
  en: {
    updated: 'Last updated: 2026',
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'Zhiyu Galaxy Studio respects and protects your privacy. We only collect the name, email, and inquiry details you voluntarily submit when contacting us, solely for responding to your business or technical requests.',
        'We do not sell, rent, or share your contact information with unrelated third parties. To request deletion or updates to your submitted information, please email contact@hpwit.com.',
      ],
    },
    terms: {
      title: 'Terms of Service',
      paragraphs: [
        'Welcome to the official website of Zhiyu Galaxy Studio. Product and service descriptions on this site are for informational purposes; specific project scopes, deliverables, and terms are governed by formal written agreements.',
        'All brand marks, interface designs, and copy on this website belong to Zhiyu Galaxy Studio and may not be reproduced for commercial or misleading purposes without prior written consent.',
      ],
    },
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const { locale } = useAppStore();
  const dict = legalContent[locale];
  const doc = type === 'privacy' ? dict.privacy : dict.terms;

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 space-y-6 animate-fade-up">
        <h1 className="type-main-title text-blue-600">{doc.title}</h1>
        <p className="text-sm text-slate-400">{dict.updated}</p>

        <div className="space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed pt-4">
          {doc.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

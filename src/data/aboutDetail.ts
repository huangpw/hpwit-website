import type { Locale } from '../store/useAppStore';

export type PrincipleIconName = 'lightbulb' | 'message' | 'git-branch' | 'layers';
export type StackIconName = 'layout' | 'server' | 'cpu' | 'check';

export interface WorkingPrinciple {
  id: string;
  title: string;
  description: string;
  iconName: PrincipleIconName;
}

export interface TechStackGroup {
  id: string;
  title: string;
  description: string;
  tags: string[];
  iconName: StackIconName;
}

export interface AboutPageDictionary {
  eyebrow: string;
  title: string;
  subtitle: string;
  anchors: { id: string; index: string; label: string }[];
  valuesSection: {
    index: string;
    title: string;
    summary: string;
  };
  principlesSection: {
    index: string;
    title: string;
    summary: string;
    items: WorkingPrinciple[];
  };
  stackSection: {
    index: string;
    title: string;
    summary: string;
    items: TechStackGroup[];
  };
}

export const aboutDetailContent: Record<Locale, AboutPageDictionary> = {
  'zh-CN': {
    eyebrow: '关于我们',
    title: '专注软件创新，创造长期价值。',
    subtitle:
      '智域星河工作室是一支专注于软件研发与技术创新的团队，致力于通过现代化工程实践与产品思维，为个人与企业打造实用、高效、可持续的数字化解决方案。',
    anchors: [
      { id: 'values', index: '01', label: '核心理念' },
      { id: 'working-principles', index: '02', label: '工作方式' },
      { id: 'tech-stack', index: '03', label: '技术栈与能力' },
      { id: 'contact', index: '04', label: '联系与合作' },
    ],
    valuesSection: {
      index: '01',
      title: '核心理念',
      summary: '我们相信好软件源于克制的设计、扎实的工程与对真实场景的持续思考。',
    },
    principlesSection: {
      index: '02',
      title: '我们的工作方式',
      summary: '保持小而精的研发节奏，用透明沟通与工程纪律让每一个想法稳步落地。',
      items: [
        {
          id: 'product-thinking',
          title: '产品思维先行',
          description:
            '不只按需求文档堆砌代码，更关注核心业务目标、用户使用路径与投入产出比，帮助客户聚焦真正有价值的功能。',
          iconName: 'lightbulb',
        },
        {
          id: 'direct-communication',
          title: '小而精的直接沟通',
          description:
            '去除冗长的中间传话层级，由核心研发与设计成员直接对接沟通，确保需求理解准确、决策响应高效。',
          iconName: 'message',
        },
        {
          id: 'transparent-milestones',
          title: '透明的里程碑交付',
          description:
            '将项目拆分为清晰的阶段目标并持续提供可预览版本，让进度随时可见，及时校准细节，降低返工风险。',
          iconName: 'git-branch',
        },
        {
          id: 'long-term-craft',
          title: '面向长期的工程质量',
          description:
            '坚持规范的代码结构、模块化分层与完整文档沉淀，交付易于二次开发与长期演进的可靠软件资产。',
          iconName: 'layers',
        },
      ],
    },
    stackSection: {
      index: '03',
      title: '技术栈与工程能力',
      summary: '坚持采用成熟、主流且具备长期生态活力的技术体系，兼顾研发效率与系统稳定性。',
      items: [
        {
          id: 'frontend-cross',
          title: '前端与跨端体验',
          description: '打造现代极简的 Web、移动端与桌面端一致交互体验。',
          tags: [
            'React 19',
            'React Native',
            'Vue 3',
            'TypeScript',
            'Tailwind CSS',
            'Flutter',
            'uni-app',
            'Tauri',
          ],
          iconName: 'layout',
        },
        {
          id: 'backend-cloud',
          title: '后端与云端架构',
          description: '构建清晰分层、安全可控且易于扩展的服务端与数据底座。',
          tags: ['Java / Spring Boot', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
          iconName: 'server',
        },
        {
          id: 'ai-engineering',
          title: 'AI 与智能体工程',
          description: '将前沿大模型与知识检索能力转化为稳定可用的业务功能。',
          tags: ['LLM API', 'AI Agent', 'RAG 检索', 'Function Calling', '流式输出'],
          iconName: 'cpu',
        },
        {
          id: 'quality-delivery',
          title: '协作与质量保障',
          description: '标准化工程流程，确保每次交付都清晰、稳定、可追溯。',
          tags: ['Git 规范', 'CI/CD', 'API 文档', '响应式适配', '性能优化'],
          iconName: 'check',
        },
      ],
    },
  },
  'zh-TW': {
    eyebrow: '關於我們',
    title: '專注軟體創新，創造長期價值。',
    subtitle:
      '智域星河工作室是一支專注於軟體研發與技術創新的團隊，致力於透過現代化工程實踐與產品思維，為個人與企業打造實用、高效、永續的數位解決方案。',
    anchors: [
      { id: 'values', index: '01', label: '核心理念' },
      { id: 'working-principles', index: '02', label: '工作方式' },
      { id: 'tech-stack', index: '03', label: '技術棧與能力' },
      { id: 'contact', index: '04', label: '聯絡與合作' },
    ],
    valuesSection: {
      index: '01',
      title: '核心理念',
      summary: '我們相信好軟體源於克制的設計、紮實的工程與對真實場景的持續思考。',
    },
    principlesSection: {
      index: '02',
      title: '我們的工作方式',
      summary: '保持小而精的研發節奏，用透明溝通與工程紀律讓每一個想法穩步落地。',
      items: [
        {
          id: 'product-thinking',
          title: '產品思維先行',
          description:
            '不只按需求文件堆砌程式碼，更關注核心業務目標、使用者路徑與投入產出比，協助客戶聚焦真正有價值的功能。',
          iconName: 'lightbulb',
        },
        {
          id: 'direct-communication',
          title: '小而精的直接溝通',
          description:
            '去除冗長的中間傳話層級，由核心研發與設計成員直接對接溝通，確保需求理解準確、決策回應高效。',
          iconName: 'message',
        },
        {
          id: 'transparent-milestones',
          title: '透明的里程碑交付',
          description:
            '將專案拆分為清晰的階段目標並持續提供可預覽版本，讓進度隨時可見，及時校準細節，降低返工風險。',
          iconName: 'git-branch',
        },
        {
          id: 'long-term-craft',
          title: '面向長期的工程品質',
          description:
            '堅持規範的程式碼結構、模組化分層與完整文件沉澱，交付易於二次開發與長期演進的可靠軟體資產。',
          iconName: 'layers',
        },
      ],
    },
    stackSection: {
      index: '03',
      title: '技術棧與工程能力',
      summary: '堅持採用成熟、主流且具備長期生態活力的技術體系，兼顧研發效率與系統穩定性。',
      items: [
        {
          id: 'frontend-cross',
          title: '前端與跨端體驗',
          description: '打造現代極簡的 Web、行動端與桌面端一致互動體驗。',
          tags: [
            'React 19',
            'React Native',
            'Vue 3',
            'TypeScript',
            'Tailwind CSS',
            'Flutter',
            'uni-app',
            'Tauri',
          ],
          iconName: 'layout',
        },
        {
          id: 'backend-cloud',
          title: '後端與雲端架構',
          description: '建構清晰分層、安全可控且易於擴展的服務端與資料底座。',
          tags: ['Java / Spring Boot', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
          iconName: 'server',
        },
        {
          id: 'ai-engineering',
          title: 'AI 與智慧體工程',
          description: '將前沿大型模型與知識檢索能力轉化為穩定可用的業務功能。',
          tags: ['LLM API', 'AI Agent', 'RAG 檢索', 'Function Calling', '串流輸出'],
          iconName: 'cpu',
        },
        {
          id: 'quality-delivery',
          title: '協作與品質保障',
          description: '標準化工程流程，確保每次交付都清晰、穩定、可追溯。',
          tags: ['Git 規範', 'CI/CD', 'API 文件', '響應式適配', '效能最佳化'],
          iconName: 'check',
        },
      ],
    },
  },
  en: {
    eyebrow: 'About Us',
    title: 'Focused on software innovation and long-term value.',
    subtitle:
      'Zhiyu Galaxy Studio is a software engineering and innovation team dedicated to delivering practical, efficient, and sustainable digital solutions through modern craft and product thinking.',
    anchors: [
      { id: 'values', index: '01', label: 'Core Values' },
      { id: 'working-principles', index: '02', label: 'How We Work' },
      { id: 'tech-stack', index: '03', label: 'Tech Stack' },
      { id: 'contact', index: '04', label: 'Contact' },
    ],
    valuesSection: {
      index: '01',
      title: 'Core Values',
      summary:
        'We believe great software comes from restrained design, disciplined engineering, and deep respect for real workflows.',
    },
    principlesSection: {
      index: '02',
      title: 'How We Work',
      summary:
        'A focused, lean engineering rhythm built on transparent communication and dependable execution.',
      items: [
        {
          id: 'product-thinking',
          title: 'Product Thinking First',
          description:
            'We look beyond spec sheets to align on business outcomes, user flows, and ROI—building what genuinely matters.',
          iconName: 'lightbulb',
        },
        {
          id: 'direct-communication',
          title: 'Direct Engineer-to-Client Collaboration',
          description:
            'No telephone-game layers. You communicate directly with the engineers and designers building your product.',
          iconName: 'message',
        },
        {
          id: 'transparent-milestones',
          title: 'Transparent Milestone Delivery',
          description:
            'Clear sprint milestones with reviewable preview builds so progress stays visible and feedback happens early.',
          iconName: 'git-branch',
        },
        {
          id: 'long-term-craft',
          title: 'Engineered for Longevity',
          description:
            'Clean modular architecture, readable code, and thorough documentation that your team can evolve with confidence.',
          iconName: 'layers',
        },
      ],
    },
    stackSection: {
      index: '03',
      title: 'Tech Stack & Capabilities',
      summary:
        'We choose proven, mainstream technologies with healthy ecosystems to balance speed and long-term maintainability.',
      items: [
        {
          id: 'frontend-cross',
          title: 'Frontend & Cross-Platform',
          description: 'Fast, cohesive interfaces across Web, mobile, and desktop.',
          tags: [
            'React 19',
            'React Native',
            'Vue 3',
            'TypeScript',
            'Tailwind CSS',
            'Flutter',
            'uni-app',
            'Tauri',
          ],
          iconName: 'layout',
        },
        {
          id: 'backend-cloud',
          title: 'Backend & Cloud Architecture',
          description: 'Reliable, secure, and scalable APIs and data foundations.',
          tags: ['Java / Spring Boot', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
          iconName: 'server',
        },
        {
          id: 'ai-engineering',
          title: 'AI & Agent Engineering',
          description: 'Turning foundation models and retrieval into dependable features.',
          tags: ['LLM API', 'AI Agent', 'RAG', 'Function Calling', 'Streaming UX'],
          iconName: 'cpu',
        },
        {
          id: 'quality-delivery',
          title: 'Delivery & Quality Standards',
          description: 'Disciplined engineering workflows for predictable releases.',
          tags: ['Git Workflow', 'CI/CD', 'API Docs', 'Responsive UX', 'Performance'],
          iconName: 'check',
        },
      ],
    },
  },
};

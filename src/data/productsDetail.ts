import type { Locale } from '../store/useAppStore';

export type SolutionIconName = 'bot' | 'layout' | 'shopping' | 'layers';

export interface SolutionBlueprint {
  id: string;
  title: string;
  description: string;
  tags: string[];
  iconName: SolutionIconName;
  serviceAnchor: string;
}

export interface EngineeringStandard {
  index: string;
  title: string;
  description: string;
}

export interface ProductsPageDictionary {
  eyebrow: string;
  title: string;
  subtitle: string;
  anchors: { id: string; index: string; label: string }[];
  selfProducts: {
    index: string;
    title: string;
    summary: string;
    consultCta: string;
    detailCta: string;
    demoCta: string;
    tagsByProductId: Record<string, string[]>;
  };
  solutions: {
    index: string;
    title: string;
    summary: string;
    consultCta: string;
    items: SolutionBlueprint[];
  };
  standards: {
    index: string;
    title: string;
    summary: string;
    items: EngineeringStandard[];
  };
}

export const productsDetailContent: Record<Locale, ProductsPageDictionary> = {
  'zh-CN': {
    eyebrow: '项目产品',
    title: '以产品为核心，持续创造实用价值。',
    subtitle:
      '聚焦自主研发软件产品与可复用的场景化项目方案，将工程能力沉淀为稳定、易用、可持续演进的数字化产品。',
    anchors: [
      { id: 'self-products', index: '01', label: '自研软件产品' },
      { id: 'solution-blueprints', index: '02', label: '场景化项目方案' },
      { id: 'engineering-standards', index: '03', label: '产品研发标准' },
    ],
    selfProducts: {
      index: '01',
      title: '自研软件产品',
      summary: '由工作室独立设计与持续打磨的核心软件产品，注重克制的界面体验与真实的日常效率提升。',
      consultCta: '咨询产品合作',
      detailCta: '查看产品详情',
      demoCta: '预约演示',
      tagsByProductId: {
        'zhiyu-flow': ['AI Agent', '工作流编排', '多模型接入', '私有知识库'],
        'xinghe-workspace': ['多租户 SaaS', 'RBAC 权限', '标准 API', '跨端适配'],
        'xingmai-docs': ['RAG 检索', '文档解析', '原文溯源', '权限控制'],
        'zhixi-pulse': ['经营看板', '多源接入', '异常预警', '轻量 BI'],
        'xingjian-note': ['离线优先', '跨端同步', '笔记日程', '数据导出'],
        'zhilian-hub': ['API 网关', 'Webhook 监控', '失败重试', '密钥托管'],
      },
    },
    solutions: {
      index: '02',
      title: '场景化项目方案',
      summary: '结合工作室在 AI、企业系统与跨平台领域的技术积累，提供可快速定制落地的成熟项目方案。',
      consultCta: '咨询定制方案',
      items: [
        {
          id: 'ai-knowledge-assistant',
          title: '企业 AI 知识库与智能助手方案',
          description:
            '面向企业内部文档、制度与客服资料，构建支持权限隔离、原文溯源与多轮对话的私有化 AI 问答助手。',
          tags: ['RAG 检索', '文档溯源', '权限可控'],
          iconName: 'bot',
          serviceAnchor: '/services#ai-dev',
        },
        {
          id: 'business-operations-suite',
          title: '轻量化企业运营与业务管理方案',
          description:
            '围绕客户跟进、项目协作、审批流转与经营报表，打造贴合中小团队实际工作流的专属业务管理中台。',
          tags: ['CRM / OA', '数据看板', '流程审批'],
          iconName: 'layout',
          serviceAnchor: '/services#custom-software',
        },
        {
          id: 'social-commerce-miniprogram',
          title: '私域获客与多端小程序业务方案',
          description:
            '打通微信小程序、公众号 H5 与统一运营后台，覆盖在线预约、会员权益、内容展示与交易闭环。',
          tags: ['微信小程序', '公众号 H5', '会员体系'],
          iconName: 'shopping',
          serviceAnchor: '/services#cross-platform',
        },
        {
          id: 'multi-platform-sync-app',
          title: '多端协同工具与云端同步方案',
          description:
            '以统一云端架构支撑 Web、iOS / Android 与桌面客户端，确保数据实时同步与跨设备一致的交互体验。',
          tags: ['Web / App', '桌面端', '云端同步'],
          iconName: 'layers',
          serviceAnchor: '/services#saas-dev',
        },
      ],
    },
    standards: {
      index: '03',
      title: '产品研发与工程标准',
      summary: '无论是自研产品还是客户定制项目，我们都坚持一致的工程品质与长期可维护原则。',
      items: [
        {
          index: '01',
          title: '清晰的信息架构',
          description: '克制无意义的功能堆砌，注重交互直觉与低学习成本，让团队成员上手即用。',
        },
        {
          index: '02',
          title: '现代工程技术栈',
          description: '采用 TypeScript、React / Vue、云原生等主流稳定技术体系，避免小众黑盒依赖。',
        },
        {
          index: '03',
          title: '安全与权限可控',
          description: '从接口鉴权、租户隔离到数据备份全链路考量，保障业务系统稳定与数据安全。',
        },
        {
          index: '04',
          title: '源码规范易扩展',
          description: '模块化分层设计与清晰文档沉淀，方便后续业务增长时的二次开发与平滑演进。',
        },
      ],
    },
  },
  'zh-TW': {
    eyebrow: '專案產品',
    title: '以產品為核心，持續創造實用價值。',
    subtitle:
      '聚焦自主研發軟體產品與可複用的場景化專案方案，將工程能力沉澱為穩定、易用、可持續演進的數位產品。',
    anchors: [
      { id: 'self-products', index: '01', label: '自研軟體產品' },
      { id: 'solution-blueprints', index: '02', label: '場景化專案方案' },
      { id: 'engineering-standards', index: '03', label: '產品研發標準' },
    ],
    selfProducts: {
      index: '01',
      title: '自研軟體產品',
      summary: '由工作室獨立設計與持續打磨的核心軟體產品，注重克制的介面體驗與真實的日常效率提升。',
      consultCta: '諮詢產品合作',
      detailCta: '查看產品詳情',
      demoCta: '預約展示',
      tagsByProductId: {
        'zhiyu-flow': ['AI Agent', '工作流編排', '多模型接入', '私有知識庫'],
        'xinghe-workspace': ['多租戶 SaaS', 'RBAC 權限', '標準 API', '跨端適配'],
        'xingmai-docs': ['RAG 檢索', '文件解析', '原文溯源', '權限控管'],
        'zhixi-pulse': ['營運看板', '多源接入', '異常預警', '輕量 BI'],
        'xingjian-note': ['離線優先', '跨端同步', '筆記日程', '資料匯出'],
        'zhilian-hub': ['API 閘道', 'Webhook 監控', '失敗重試', '金鑰託管'],
      },
    },
    solutions: {
      index: '02',
      title: '場景化專案方案',
      summary: '結合工作室在 AI、企業系統與跨平台領域的技術累積，提供可快速客製落地的成熟專案方案。',
      consultCta: '諮詢客製方案',
      items: [
        {
          id: 'ai-knowledge-assistant',
          title: '企業 AI 知識庫與智慧助手方案',
          description:
            '面向企業內部文件、制度與客服資料，建構支援權限隔離、原文溯源與多輪對話的私有化 AI 問答助手。',
          tags: ['RAG 檢索', '文件溯源', '權限可控'],
          iconName: 'bot',
          serviceAnchor: '/services#ai-dev',
        },
        {
          id: 'business-operations-suite',
          title: '輕量化企業營運與業務管理方案',
          description:
            '圍繞客戶跟進、專案協作、審批流轉與營運報表，打造貼合中小團隊實際工作流的專屬業務管理中台。',
          tags: ['CRM / OA', '資料看板', '流程審批'],
          iconName: 'layout',
          serviceAnchor: '/services#custom-software',
        },
        {
          id: 'social-commerce-miniprogram',
          title: '私域獲客與多端小程式業務方案',
          description:
            '打通微信小程式、公眾號 H5 與統一營運後台，涵蓋線上預約、會員權益、內容展示與交易閉環。',
          tags: ['微信小程式', '公眾號 H5', '會員體系'],
          iconName: 'shopping',
          serviceAnchor: '/services#cross-platform',
        },
        {
          id: 'multi-platform-sync-app',
          title: '多端協同工具與雲端同步方案',
          description:
            '以統一雲端架構支撐 Web、iOS / Android 與桌面用戶端，確保資料即時同步與跨裝置一致的互動體驗。',
          tags: ['Web / App', '桌面端', '雲端同步'],
          iconName: 'layers',
          serviceAnchor: '/services#saas-dev',
        },
      ],
    },
    standards: {
      index: '03',
      title: '產品研發與工程標準',
      summary: '無論是自研產品還是客戶客製專案，我們都堅持一致的工程品質與長期可維護原則。',
      items: [
        {
          index: '01',
          title: '清晰的資訊架構',
          description: '克制無意義的功能堆砌，注重互動直覺與低學習成本，讓團隊成員上手即用。',
        },
        {
          index: '02',
          title: '現代工程技術棧',
          description: '採用 TypeScript、React / Vue、雲原生等主流穩定技術體系，避免小眾黑盒依賴。',
        },
        {
          index: '03',
          title: '安全與權限可控',
          description: '從介面驗證、租戶隔離到資料備份全鏈路考量，保障業務系統穩定與資料安全。',
        },
        {
          index: '04',
          title: '原始碼規範易擴展',
          description: '模組化分層設計與清晰文件沉澱，方便後續業務成長時的二次開發與平滑演進。',
        },
      ],
    },
  },
  en: {
    eyebrow: 'Products & Solutions',
    title: 'Product-driven engineering that delivers lasting practical value.',
    subtitle:
      'Focused on in-house software products and reusable project solution blueprints built for clarity, reliability, and long-term evolution.',
    anchors: [
      { id: 'self-products', index: '01', label: 'In-House Products' },
      { id: 'solution-blueprints', index: '02', label: 'Solution Blueprints' },
      { id: 'engineering-standards', index: '03', label: 'Engineering Standards' },
    ],
    selfProducts: {
      index: '01',
      title: 'In-House Software Products',
      summary:
        'Products independently designed and iterated by our studio, focusing on restrained UX and practical everyday productivity.',
      consultCta: 'Inquire About Products',
      detailCta: 'View Details',
      demoCta: 'Request Demo',
      tagsByProductId: {
        'zhiyu-flow': ['AI Agent', 'Workflows', 'Multi-LLM', 'Private RAG'],
        'xinghe-workspace': ['Multi-Tenant SaaS', 'RBAC', 'Standard API', 'Responsive'],
        'xingmai-docs': ['Hybrid RAG', 'Doc Parsing', 'Citations', 'Access Control'],
        'zhixi-pulse': ['KPI Boards', 'Multi-Source', 'Alerts', 'Light BI'],
        'xingjian-note': ['Local-First', 'Cloud Sync', 'Tasks & Notes', 'Open Export'],
        'zhilian-hub': ['API Gateway', 'Webhooks', 'Auto Retry', 'Key Vault'],
      },
    },
    solutions: {
      index: '02',
      title: 'Scenario-Based Solution Blueprints',
      summary:
        'Reusable project architectures combining our AI, custom software, and cross-platform engineering capabilities for faster delivery.',
      consultCta: 'Discuss a Custom Solution',
      items: [
        {
          id: 'ai-knowledge-assistant',
          title: 'Enterprise AI Knowledge Base & Assistant',
          description:
            'Turn internal docs, policies, and support guides into a permission-aware AI Q&A assistant with verifiable source citations.',
          tags: ['RAG Search', 'Citations', 'Access Control'],
          iconName: 'bot',
          serviceAnchor: '/services#ai-dev',
        },
        {
          id: 'business-operations-suite',
          title: 'Lightweight Operations & Business Suite',
          description:
            'Streamlined client tracking, approvals, project collaboration, and analytics tailored to growing teams.',
          tags: ['CRM / OA', 'Dashboards', 'Approvals'],
          iconName: 'layout',
          serviceAnchor: '/services#custom-software',
        },
        {
          id: 'social-commerce-miniprogram',
          title: 'Mini-Program & Social Ecosystem Solution',
          description:
            'Unify WeChat mini-programs, mobile H5, and an operations console for bookings, memberships, and online transactions.',
          tags: ['Mini-Program', 'Mobile H5', 'Membership'],
          iconName: 'shopping',
          serviceAnchor: '/services#cross-platform',
        },
        {
          id: 'multi-platform-sync-app',
          title: 'Cross-Platform Sync & Cloud App Solution',
          description:
            'One unified cloud foundation powering Web, iOS / Android, and desktop clients with real-time sync and consistent UX.',
          tags: ['Web / App', 'Desktop', 'Cloud Sync'],
          iconName: 'layers',
          serviceAnchor: '/services#saas-dev',
        },
      ],
    },
    standards: {
      index: '03',
      title: 'Product Engineering Standards',
      summary:
        'Whether building our own products or delivering client software, we apply the same disciplined engineering standards.',
      items: [
        {
          index: '01',
          title: 'Clear Information Architecture',
          description:
            'Avoid feature bloat in favor of intuitive flows and low onboarding friction.',
        },
        {
          index: '02',
          title: 'Modern, Proven Tech Stack',
          description:
            'Built with mainstream TypeScript, React / Vue, and cloud-native tooling for long-term stability.',
        },
        {
          index: '03',
          title: 'Security & Access Control',
          description:
            'Authentication, tenant isolation, and backup discipline built in from day one.',
        },
        {
          index: '04',
          title: 'Clean, Extensible Codebase',
          description:
            'Modular architecture and clear documentation that make future iteration effortless.',
        },
      ],
    },
  },
};

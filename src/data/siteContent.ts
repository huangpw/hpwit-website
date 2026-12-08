import type { Locale } from '../store/useAppStore';

export type ProductIconName =
  | 'sparkles'
  | 'layers'
  | 'book-open'
  | 'bar-chart'
  | 'calendar-check'
  | 'webhook';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  iconName: ProductIconName;
  highlights: string[];
  architectureNote: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'bot' | 'code' | 'cloud' | 'smartphone';
}

export interface ValueItem {
  key: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface SiteDictionary {
  brand: {
    name: string;
    englishName: string;
    tagline: string;
    icp: string;
    copyright: string;
  };
  nav: {
    home: string;
    products: string;
    services: string;
    about: string;
    contact: string;
    consultCta: string;
    themeLabel: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    languageLabel: string;
  };
  ui: {
    backToTop: string;
    exploreProductsAndSolutions: string;
    viewBlueprints: string;
    exploreAllServices: string;
    howWeWorkAndStack: string;
    relatedService: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    previewLabel: string;
    previewTitle: string;
    previewStatus: string;
    previewItems: { label: string; tag: string }[];
  };
  productsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    learnMore: string;
    backToProducts: string;
    inquireProduct: string;
    highlightsTitle: string;
    architectureTitle: string;
    items: ProductItem[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  aboutSection: {
    eyebrow: string;
    title: string;
    description: string;
    values: ValueItem[];
  };
  contactSection: {
    title: string;
    subtitle: string;
    emailLabel: string;
    emailValue: string;
    wechatLabel: string;
    wechatValue: string;
    cooperationTitle: string;
    cooperationDesc: string;
    copiedText: string;
    copyText: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successDesc: string;
      sendAnother: string;
      mailtoFallback: string;
      validationError: string;
    };
  };
  footer: {
    navTitle: string;
    legalTitle: string;
    privacy: string;
    terms: string;
  };
}

export const siteContent: Record<Locale, SiteDictionary> = {
  'zh-CN': {
    brand: {
      name: '智域星河工作室',
      englishName: 'Zhiyu Galaxy Studio',
      tagline: '专注软件研发与 AI 技术创新，打造简洁、高效、可靠的数字化产品。',
      icp: 'ICP 备案信息预留（如适用）',
      copyright: '© 2026 智域星河工作室. All rights reserved.',
    },
    nav: {
      home: '首页',
      products: '项目产品',
      services: '技术服务',
      about: '关于我们',
      contact: '联系我们',
      consultCta: '商务咨询',
      themeLabel: '切换主题',
      themeSystem: '跟随系统',
      themeLight: '明亮模式',
      themeDark: '暗黑模式',
      languageLabel: '切换语言',
    },
    ui: {
      backToTop: '回到顶部',
      exploreProductsAndSolutions: '查看全部项目与方案',
      viewBlueprints: '查看方案详情',
      exploreAllServices: '查看全部 16 项服务细项',
      howWeWorkAndStack: '了解工作方式与技术栈',
      relatedService: '对应技术服务',
    },
    hero: {
      badge: 'Software Engineering & AI Studio',
      title: '让技术创造价值，让创新改变未来。',
      subtitle: 'Building Software. Creating Possibilities.',
      description:
        '专注软件研发与 AI 技术创新，为个人和企业打造简单、高效、可靠的数字化产品与解决方案。',
      primaryCta: '探索我们的产品',
      secondaryCta: '联系我们',
      previewLabel: 'Zhiyu Architecture',
      previewTitle: '现代软件与 AI 工程实践',
      previewStatus: 'Active Build',
      previewItems: [
        { label: 'AI Agent 工作流编排', tag: 'LLM / RAG' },
        { label: '多租户 SaaS 云端底座', tag: 'Cloud Native' },
        { label: '跨平台一致体验', tag: 'Web / Mobile' },
      ],
    },
    productsSection: {
      eyebrow: '项目产品',
      title: '以产品为核心，持续创造实用价值。',
      subtitle:
        '聚焦自主研发软件产品与可复用的场景化方案，将 AI 与现代工程能力沉淀为稳定、易用、可持续演进的数字化产品。',
      learnMore: '了解更多',
      backToProducts: '返回产品列表',
      inquireProduct: '咨询此产品',
      highlightsTitle: '核心能力',
      architectureTitle: '技术与设计理念',
      items: [
        {
          id: 'zhiyu-flow',
          name: '智域智流 Zhiyu Flow',
          category: 'AI 应用 / 工作流工具',
          status: '持续迭代中',
          description:
            '面向个人与中小团队的轻量级 AI 工作流与 Agent 编排平台，帮助将大模型能力快速转化为可复用的日常生产力工具。',
          iconName: 'sparkles',
          highlights: [
            '可视化与结构化结合的 Prompt 与节点编排',
            '支持主流大模型接口接入与私有知识库检索',
            '清晰的执行日志与可控的自动化任务流转',
          ],
          architectureNote:
            '采用前后端分离与模块化插件架构，注重响应速度与低学习成本，避免冗余配置。',
        },
        {
          id: 'xinghe-workspace',
          name: '星河轻量云台 Xinghe Core',
          category: 'SaaS 产品 / 数字化底座',
          status: '预览版',
          description:
            '为成长型团队打造的简洁业务协作与数据管理 SaaS 套件，开箱即用，减少重复基础设施搭建成本。',
          iconName: 'layers',
          highlights: [
            '多租户隔离与细粒度权限管理体系',
            '响应式跨端界面，兼顾桌面端与移动端操作体验',
            '标准化 API 扩展能力，方便对接现有业务系统',
          ],
          architectureNote:
            '基于现代 TypeScript 全栈工程实践构建，追求界面克制、数据可靠与长期可维护性。',
        },
        {
          id: 'xingmai-docs',
          name: '星脉知识库 Xingmai Docs',
          category: 'AI 知识管理 / RAG',
          status: '持续迭代中',
          description:
            '面向个人与中小团队的私有知识库与智能检索工具，支持多格式文档结构化沉淀、语义问答与原文溯源引用。',
          iconName: 'book-open',
          highlights: [
            '支持 Markdown、PDF 与 Word 文档自动解析与向量索引',
            '基于原文片段溯源的精准语义问答，减少模型幻觉',
            '支持团队空间与文档级访问权限控制',
          ],
          architectureNote:
            '采用混合检索（关键词 + 向量）与轻量级文档解析管线，兼顾检索准确度与私有化部署成本。',
        },
        {
          id: 'zhixi-pulse',
          name: '智析看板 Zhixi Pulse',
          category: '数据分析 / 轻量 BI',
          status: '预览版',
          description:
            '为成长型业务打造的极简经营指标与数据看板工具，无需复杂建模即可快速汇聚多源数据并自动异常提醒。',
          iconName: 'bar-chart',
          highlights: [
            '直观的拖拽式指标卡片与趋势图表组合视图',
            '支持数据库、表格与标准 REST API 多数据源接入',
            '可配置关键指标阈值告警与定时摘要推送',
          ],
          architectureNote:
            '专注高频核心经营指标的轻量化可视化渲染，避免传统 BI 工具的冗重配置门槛。',
        },
        {
          id: 'xingjian-note',
          name: '星笺日程 Xingjian Note',
          category: '效率工具 / 跨端应用',
          status: '持续迭代中',
          description:
            '融合极简笔记、待办清单与习惯追踪的跨平台个人效率应用，强调极速启动、流畅交互与无干扰记录体验。',
          iconName: 'calendar-check',
          highlights: [
            '本地优先响应体验，支持 Web、移动端与桌面端云端同步',
            '将每日计划、灵感卡片与周期复盘整合在同一清晰视图',
            '支持数据标准格式导出，保障个人数据自主可控',
          ],
          architectureNote:
            '采用离线优先同步架构与统一设计语言，在多设备间保持一致且克制的交互手感。',
        },
        {
          id: 'zhilian-hub',
          name: '智联接口台 Zhilian Hub',
          category: '研发工具 / API 网关',
          status: '内测中',
          description:
            '面向研发与数字化团队的轻量级 API 编排、接口调试与 Webhook 监控平台，显著降低多系统集成联调成本。',
          iconName: 'webhook',
          highlights: [
            '统一的第三方接口密钥托管、鉴权转发与限流保护',
            '可视化 Webhook 事件日志追踪与失败自动重试机制',
            '开箱即用的环境切换与团队接口文档自动同步',
          ],
          architectureNote:
            '基于低延迟边缘与云原生网关理念设计，帮助小团队以极低运维成本管好外部系统集成。',
        },
      ],
    },
    servicesSection: {
      eyebrow: '技术服务',
      title: '从创意到落地，提供可靠的软件技术支持。',
      subtitle:
        '围绕 AI 应用、软件定制、SaaS 产品与跨平台开发四大方向，拆解为清晰可落地的专项研发服务，助力业务高效上线与持续演进。',
      items: [
        {
          id: 'ai-dev',
          title: 'AI 应用开发',
          description: '大模型集成、AI Agent、智能化应用开发。',
          iconName: 'bot',
        },
        {
          id: 'custom-software',
          title: '软件定制开发',
          description: '企业管理系统、业务平台、后台管理系统。',
          iconName: 'code',
        },
        {
          id: 'saas-dev',
          title: 'SaaS 产品开发',
          description: '多租户架构、云端应用、订阅式软件服务。',
          iconName: 'cloud',
        },
        {
          id: 'cross-platform',
          title: '跨平台应用开发',
          description: 'Web、移动端及多端应用开发。',
          iconName: 'smartphone',
        },
      ],
    },
    aboutSection: {
      eyebrow: '关于我们',
      title: '专注软件创新，创造长期价值。',
      description:
        '我们是一支专注于软件研发与技术创新的团队，致力于通过现代化技术与产品思维，为客户提供实用、高效、可持续的软件解决方案。',
      values: [
        {
          key: 'Innovation',
          title: 'Innovation',
          subtitle: '持续创新',
          description: '紧跟 AI 与现代软件工程演进，将前沿技术转化为真正好用的产品体验。',
        },
        {
          key: 'Simplicity',
          title: 'Simplicity',
          subtitle: '简单高效',
          description: '克制复杂功能堆砌，用清晰的信息结构与直觉交互降低使用门槛。',
        },
        {
          key: 'Reliability',
          title: 'Reliability',
          subtitle: '稳定可靠',
          description: '重视代码质量、系统可维护性与数据安全，交付经得起时间检验的软件。',
        },
      ],
    },
    contactSection: {
      title: '有想法？让我们一起实现。',
      subtitle: '无论是软件开发、产品合作还是技术咨询，我们都期待与你交流。',
      emailLabel: '商务联系邮箱',
      emailValue: 'contact@hpwit.com',
      wechatLabel: '微信联系方式',
      wechatValue: 'HPWIT_Studio',
      cooperationTitle: '商务合作入口',
      cooperationDesc: '支持产品定制评估、技术架构咨询与长期研发合作，通常在 1 个工作日内回复。',
      copiedText: '已复制',
      copyText: '复制',
      form: {
        nameLabel: '姓名',
        namePlaceholder: '请输入您的称呼',
        emailLabel: '邮箱',
        emailPlaceholder: 'name@company.com',
        messageLabel: '咨询内容',
        messagePlaceholder: '请简要描述您的项目需求、合作意向或问题...',
        submitBtn: '发送咨询',
        successTitle: '咨询信息已收到',
        successDesc: '感谢您的联系，我们会尽快通过邮箱与您取得沟通。',
        sendAnother: '继续发送一条',
        mailtoFallback: '或使用本地邮件客户端发送',
        validationError: '请填写完整的姓名、有效邮箱和咨询内容。',
      },
    },
    footer: {
      navTitle: '网站导航',
      legalTitle: '法律与合规',
      privacy: '隐私政策',
      terms: '用户协议',
    },
  },
  'zh-TW': {
    brand: {
      name: '智域星河工作室',
      englishName: 'Zhiyu Galaxy Studio',
      tagline: '專注軟體研發與 AI 技術創新，打造簡潔、高效、可靠的數位產品。',
      icp: 'ICP 備案資訊預留（如適用）',
      copyright: '© 2026 智域星河工作室. All rights reserved.',
    },
    nav: {
      home: '首頁',
      products: '專案產品',
      services: '技術服務',
      about: '關於我們',
      contact: '聯絡我們',
      consultCta: '商務諮詢',
      themeLabel: '切換主題',
      themeSystem: '跟隨系統',
      themeLight: '明亮模式',
      themeDark: '暗黑模式',
      languageLabel: '切換語言',
    },
    ui: {
      backToTop: '回到頂部',
      exploreProductsAndSolutions: '查看全部專案與方案',
      viewBlueprints: '查看方案詳情',
      exploreAllServices: '查看全部 16 項服務細項',
      howWeWorkAndStack: '了解工作方式與技術棧',
      relatedService: '對應技術服務',
    },
    hero: {
      badge: 'Software Engineering & AI Studio',
      title: '讓技術創造價值，讓創新改變未來。',
      subtitle: 'Building Software. Creating Possibilities.',
      description:
        '專注軟體研發與 AI 技術創新，為個人與企業打造簡單、高效、可靠的數位產品與解決方案。',
      primaryCta: '探索我們的產品',
      secondaryCta: '聯絡我們',
      previewLabel: 'Zhiyu Architecture',
      previewTitle: '現代軟體與 AI 工程實踐',
      previewStatus: 'Active Build',
      previewItems: [
        { label: 'AI Agent 工作流編排', tag: 'LLM / RAG' },
        { label: '多租戶 SaaS 雲端底座', tag: 'Cloud Native' },
        { label: '跨平台一致體驗', tag: 'Web / Mobile' },
      ],
    },
    productsSection: {
      eyebrow: '專案產品',
      title: '以產品為核心，持續創造實用價值。',
      subtitle:
        '聚焦自主研發軟體產品與可複用的場景化方案，將 AI 與現代工程能力沉澱為穩定、易用、可持續演進的數位產品。',
      learnMore: '了解更多',
      backToProducts: '返回產品列表',
      inquireProduct: '諮詢此產品',
      highlightsTitle: '核心能力',
      architectureTitle: '技術與設計理念',
      items: [
        {
          id: 'zhiyu-flow',
          name: '智域智流 Zhiyu Flow',
          category: 'AI 應用 / 工作流工具',
          status: '持續迭代中',
          description:
            '面向個人與中小團隊的輕量級 AI 工作流與 Agent 編排平台，協助將大型語言模型能力快速轉化為可複用的日常生產力工具。',
          iconName: 'sparkles',
          highlights: [
            '視覺化與結構化結合的 Prompt 與節點編排',
            '支援主流大型模型介面串接與私有知識庫檢索',
            '清晰的執行日誌與可控的自動化任務流轉',
          ],
          architectureNote:
            '採用前後端分離與模組化外掛架構，注重回應速度與低學習成本，避免冗餘設定。',
        },
        {
          id: 'xinghe-workspace',
          name: '星河輕量雲台 Xinghe Core',
          category: 'SaaS 產品 / 數位底座',
          status: '預覽版',
          description:
            '為成長型團隊打造的簡潔業務協作與資料管理 SaaS 套件，開箱即用，減少重複基礎設施建置成本。',
          iconName: 'layers',
          highlights: [
            '多租戶隔離與細粒度權限管理體系',
            '響應式跨端介面，兼顧桌面端與行動端操作體驗',
            '標準化 API 擴展能力，方便對接既有業務系統',
          ],
          architectureNote:
            '基於現代 TypeScript 全端工程實踐建構，追求介面克制、資料可靠與長期可維護性。',
        },
        {
          id: 'xingmai-docs',
          name: '星脈知識庫 Xingmai Docs',
          category: 'AI 知識管理 / RAG',
          status: '持續迭代中',
          description:
            '面向個人與中小團隊的私有知識庫與智慧檢索工具，支援多格式文件結構化沉澱、語意問答與原文溯源引用。',
          iconName: 'book-open',
          highlights: [
            '支援 Markdown、PDF 與 Word 文件自動解析與向量索引',
            '基於原文片段溯源的精準語意問答，減少模型幻覺',
            '支援團隊空間與文件級存取權限控管',
          ],
          architectureNote:
            '採用混合檢索（關鍵字 + 向量）與輕量級文件解析管線，兼顧檢索準確度與私有化部署成本。',
        },
        {
          id: 'zhixi-pulse',
          name: '智析看板 Zhixi Pulse',
          category: '資料分析 / 輕量 BI',
          status: '預覽版',
          description:
            '為成長型業務打造的極簡營運指標與資料看板工具，無需複雜建模即可快速匯聚多源資料並自動異常提醒。',
          iconName: 'bar-chart',
          highlights: [
            '直覺的拖曳式指標卡片與趨勢圖表組合視圖',
            '支援資料庫、試算表與標準 REST API 多資料源接入',
            '可設定關鍵指標門檻告警與定時摘要推播',
          ],
          architectureNote:
            '專注高頻核心營運指標的輕量化視覺化渲染，避免傳統 BI 工具的冗重設定門檻。',
        },
        {
          id: 'xingjian-note',
          name: '星箋日程 Xingjian Note',
          category: '效率工具 / 跨端應用',
          status: '持續迭代中',
          description:
            '融合極簡筆記、待辦清單與習慣追蹤的跨平台個人效率應用，強調極速啟動、流暢互動與無干擾記錄體驗。',
          iconName: 'calendar-check',
          highlights: [
            '本機優先回應體驗，支援 Web、行動端與桌面端雲端同步',
            '將每日計畫、靈感卡片與週期回顧整合在同一清晰視圖',
            '支援資料標準格式匯出，保障個人資料自主可控',
          ],
          architectureNote:
            '採用離線優先同步架構與統一設計語言，在多裝置間保持一致且克制的互動手感。',
        },
        {
          id: 'zhilian-hub',
          name: '智聯介面台 Zhilian Hub',
          category: '研發工具 / API 閘道',
          status: '內測中',
          description:
            '面向研發與數位團隊的輕量級 API 編排、介面除錯與 Webhook 監控平台，顯著降低多系統整合聯調成本。',
          iconName: 'webhook',
          highlights: [
            '統一的第三方介面金鑰託管、驗證轉發與限流保護',
            '視覺化 Webhook 事件日誌追蹤與失敗自動重試機制',
            '開箱即用的環境切換與團隊介面文件自動同步',
          ],
          architectureNote:
            '基於低延遲邊緣與雲原生閘道理念設計，協助小團隊以極低維運成本管好外部系統整合。',
        },
      ],
    },
    servicesSection: {
      eyebrow: '技術服務',
      title: '從創意到落地，提供可靠的軟體技術支援。',
      subtitle:
        '圍繞 AI 應用、軟體客製、SaaS 產品與跨平台開發四大方向，拆解為清晰可落地的專項研發服務，助力業務高效上線與持續演進。',
      items: [
        {
          id: 'ai-dev',
          title: 'AI 應用開發',
          description: '大型模型整合、AI Agent、智慧化應用開發。',
          iconName: 'bot',
        },
        {
          id: 'custom-software',
          title: '軟體客製開發',
          description: '企業管理系統、業務平台、後台管理系統。',
          iconName: 'code',
        },
        {
          id: 'saas-dev',
          title: 'SaaS 產品開發',
          description: '多租戶架構、雲端應用、訂閱式軟體服務。',
          iconName: 'cloud',
        },
        {
          id: 'cross-platform',
          title: '跨平台應用開發',
          description: 'Web、行動端及多端應用開發。',
          iconName: 'smartphone',
        },
      ],
    },
    aboutSection: {
      eyebrow: '關於我們',
      title: '專注軟體創新，創造長期價值。',
      description:
        '我們是一支專注於軟體研發與技術創新的團隊，致力於透過現代化技術與產品思維，為客戶提供實用、高效、永續的軟體解決方案。',
      values: [
        {
          key: 'Innovation',
          title: 'Innovation',
          subtitle: '持續創新',
          description: '緊跟 AI 與現代軟體工程演進，將前沿技術轉化為真正好用的產品體驗。',
        },
        {
          key: 'Simplicity',
          title: 'Simplicity',
          subtitle: '簡單高效',
          description: '克制複雜功能堆砌，用清晰的資訊結構與直覺互動降低使用門檻。',
        },
        {
          key: 'Reliability',
          title: 'Reliability',
          subtitle: '穩定可靠',
          description: '重視程式碼品質、系統可維護性與資料安全，交付經得起時間考驗的軟體。',
        },
      ],
    },
    contactSection: {
      title: '有想法？讓我們一起實現。',
      subtitle: '無論是軟體開發、產品合作還是技術諮詢，我們都期待與你交流。',
      emailLabel: '商務聯絡信箱',
      emailValue: 'contact@hpwit.com',
      wechatLabel: 'WeChat 聯絡方式',
      wechatValue: 'HPWIT_Studio',
      cooperationTitle: '商務合作入口',
      cooperationDesc: '支援產品客製評估、技術架構諮詢與長期研發合作，通常在 1 個工作日內回覆。',
      copiedText: '已複製',
      copyText: '複製',
      form: {
        nameLabel: '姓名',
        namePlaceholder: '請輸入您的稱呼',
        emailLabel: '電子信箱',
        emailPlaceholder: 'name@company.com',
        messageLabel: '諮詢內容',
        messagePlaceholder: '請簡要描述您的專案需求、合作意向或問題...',
        submitBtn: '送出諮詢',
        successTitle: '已收到您的諮詢',
        successDesc: '感謝您的聯絡，我們會盡快透過信箱與您聯繫。',
        sendAnother: '繼續傳送一則',
        mailtoFallback: '或使用本機郵件軟體傳送',
        validationError: '請填寫完整的姓名、有效信箱與諮詢內容。',
      },
    },
    footer: {
      navTitle: '網站導覽',
      legalTitle: '法律與合規',
      privacy: '隱私權政策',
      terms: '使用者條款',
    },
  },
  en: {
    brand: {
      name: 'Zhiyu Galaxy Studio',
      englishName: '智域星河工作室',
      tagline:
        'Focused on software engineering and AI innovation, building simple, efficient, and reliable digital products.',
      icp: 'ICP Filing Reserved (If Applicable)',
      copyright: '© 2026 Zhiyu Galaxy Studio. All rights reserved.',
    },
    nav: {
      home: 'Home',
      products: 'Products',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      consultCta: 'Get in Touch',
      themeLabel: 'Switch Theme',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      languageLabel: 'Switch Language',
    },
    ui: {
      backToTop: 'Back to top',
      exploreProductsAndSolutions: 'Explore products & solutions',
      viewBlueprints: 'View blueprints',
      exploreAllServices: 'Explore all 16 services',
      howWeWorkAndStack: 'How we work & tech stack',
      relatedService: 'Related Service',
    },
    hero: {
      badge: 'Software Engineering & AI Studio',
      title: 'Building Software. Creating Possibilities.',
      subtitle: '让技术创造价值，让创新改变未来。',
      description:
        'Focused on software engineering and AI innovation, crafting simple, efficient, and reliable digital products and solutions for individuals and businesses.',
      primaryCta: 'Explore Products',
      secondaryCta: 'Contact Us',
      previewLabel: 'Zhiyu Architecture',
      previewTitle: 'Modern Software & AI Engineering',
      previewStatus: 'Active Build',
      previewItems: [
        { label: 'AI Agent Workflow Orchestration', tag: 'LLM / RAG' },
        { label: 'Multi-tenant SaaS Foundation', tag: 'Cloud Native' },
        { label: 'Unified Cross-Platform UX', tag: 'Web / Mobile' },
      ],
    },
    productsSection: {
      eyebrow: 'Products & Solutions',
      title: 'Product-driven engineering that delivers lasting practical value.',
      subtitle:
        'Focused on in-house software products and reusable solution blueprints—turning AI and modern engineering into reliable, evolving digital tools.',
      learnMore: 'Learn More',
      backToProducts: 'Back to Products',
      inquireProduct: 'Inquire About Product',
      highlightsTitle: 'Key Capabilities',
      architectureTitle: 'Engineering & Design',
      items: [
        {
          id: 'zhiyu-flow',
          name: 'Zhiyu Flow',
          category: 'AI Application / Workflow',
          status: 'Iterating',
          description:
            'A lightweight AI workflow and agent orchestration tool for individuals and small teams, turning foundation models into reusable daily productivity.',
          iconName: 'sparkles',
          highlights: [
            'Clean visual and structured prompt & node orchestration',
            'Flexible LLM provider integration and private knowledge retrieval',
            'Transparent execution logs with controllable automation pipelines',
          ],
          architectureNote:
            'Built with a modular, decoupled architecture focused on fast response times and minimal configuration overhead.',
        },
        {
          id: 'xinghe-workspace',
          name: 'Xinghe Core',
          category: 'SaaS Product / Foundation',
          status: 'Preview',
          description:
            'A streamlined business collaboration and data management SaaS foundation designed for growing teams to launch digital workflows faster.',
          iconName: 'layers',
          highlights: [
            'Multi-tenant isolation with fine-grained access control',
            'Responsive interface crafted for both desktop and mobile',
            'Standardized APIs for seamless integration with existing systems',
          ],
          architectureNote:
            'Engineered with modern TypeScript full-stack practices, emphasizing visual restraint, data integrity, and long-term maintainability.',
        },
        {
          id: 'xingmai-docs',
          name: 'Xingmai Docs',
          category: 'AI Knowledge / RAG',
          status: 'Iterating',
          description:
            'A private knowledge base and semantic search tool for individuals and small teams, turning scattered docs into verifiable answers.',
          iconName: 'book-open',
          highlights: [
            'Automatic parsing and vector indexing for Markdown, PDF, and Word files',
            'Source-cited semantic Q&A designed to minimize hallucinations',
            'Workspace and document-level access permissions',
          ],
          architectureNote:
            'Combines hybrid keyword + vector retrieval with a lightweight ingestion pipeline for high accuracy and easy self-hosting.',
        },
        {
          id: 'zhixi-pulse',
          name: 'Zhixi Pulse',
          category: 'Analytics / Lightweight BI',
          status: 'Preview',
          description:
            'A minimalist business metrics and operational dashboard for growing teams—unifying multi-source data without heavy BI setup.',
          iconName: 'bar-chart',
          highlights: [
            'Clean KPI cards and trend charts built for instant readability',
            'Connects to databases, spreadsheets, and standard REST APIs',
            'Configurable threshold alerts and scheduled metric digests',
          ],
          architectureNote:
            'Purpose-built for fast, focused operational visibility without the configuration overhead of legacy BI suites.',
        },
        {
          id: 'xingjian-note',
          name: 'Xingjian Note',
          category: 'Productivity / Cross-Platform',
          status: 'Iterating',
          description:
            'A distraction-free cross-platform personal workspace combining quick notes, tasks, and habit tracking with instant launch speed.',
          iconName: 'calendar-check',
          highlights: [
            'Local-first responsiveness with cloud sync across Web, mobile, and desktop',
            'Unifies daily plans, quick capture, and weekly reflections in one calm view',
            'Open standard export so your personal data always remains yours',
          ],
          architectureNote:
            'Built on an offline-first sync architecture with a consistent minimalist UI across every device.',
        },
        {
          id: 'zhilian-hub',
          name: 'Zhilian Hub',
          category: 'DevTools / API Gateway',
          status: 'Beta',
          description:
            'A lightweight API orchestration, debugging, and Webhook monitoring console that simplifies third-party integrations for lean teams.',
          iconName: 'webhook',
          highlights: [
            'Centralized API credential vault, auth proxy, and rate limiting',
            'Visual Webhook event inspection with automatic retry policies',
            'Multi-environment switching and synced team endpoint docs',
          ],
          architectureNote:
            'Engineered for low-latency routing and clean observability so small teams can manage integrations effortlessly.',
        },
      ],
    },
    servicesSection: {
      eyebrow: 'Technical Services',
      title: 'Reliable software engineering support from concept to production.',
      subtitle:
        'Breaking down AI applications, custom software, SaaS platforms, and cross-platform engineering into clear, actionable deliverables that ship on time.',
      items: [
        {
          id: 'ai-dev',
          title: 'AI Application Development',
          description: 'LLM integration, AI Agents, and intelligent application engineering.',
          iconName: 'bot',
        },
        {
          id: 'custom-software',
          title: 'Custom Software Development',
          description: 'Enterprise management systems, business platforms, and admin consoles.',
          iconName: 'code',
        },
        {
          id: 'saas-dev',
          title: 'SaaS Product Development',
          description: 'Multi-tenant architecture, cloud applications, and subscription software.',
          iconName: 'cloud',
        },
        {
          id: 'cross-platform',
          title: 'Cross-Platform Development',
          description: 'Web, mobile, and multi-device application engineering.',
          iconName: 'smartphone',
        },
      ],
    },
    aboutSection: {
      eyebrow: 'About Us',
      title: 'Focused on software innovation and long-term value.',
      description:
        'We are a dedicated software engineering and technology innovation team committed to delivering practical, efficient, and sustainable software solutions through modern engineering and product thinking.',
      values: [
        {
          key: 'Innovation',
          title: 'Innovation',
          subtitle: 'Continuous Innovation',
          description: 'Bridging AI breakthroughs and modern software craft into genuinely useful products.',
        },
        {
          key: 'Simplicity',
          title: 'Simplicity',
          subtitle: 'Simple & Efficient',
          description: 'Resisting feature bloat with clear information hierarchy and intuitive interaction.',
        },
        {
          key: 'Reliability',
          title: 'Reliability',
          subtitle: 'Stable & Trustworthy',
          description: 'Prioritizing code quality, maintainability, and data security that stand the test of time.',
        },
      ],
    },
    contactSection: {
      title: 'Have an idea? Let’s build it together.',
      subtitle:
        'Whether it’s custom software, product collaboration, or technical consulting, we’d love to hear from you.',
      emailLabel: 'Business Email',
      emailValue: 'contact@hpwit.com',
      wechatLabel: 'WeChat',
      wechatValue: 'HPWIT_Studio',
      cooperationTitle: 'Business Inquiries',
      cooperationDesc:
        'Available for product scoping, architecture consulting, and long-term engineering partnerships. Typical response within 1 business day.',
      copiedText: 'Copied',
      copyText: 'Copy',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'name@company.com',
        messageLabel: 'Message',
        messagePlaceholder: 'Briefly describe your project, partnership idea, or question...',
        submitBtn: 'Send Inquiry',
        successTitle: 'Inquiry Received',
        successDesc: 'Thank you for reaching out. We will get back to you via email shortly.',
        sendAnother: 'Send another message',
        mailtoFallback: 'Or open your email client directly',
        validationError: 'Please enter your name, a valid email address, and your message.',
      },
    },
    footer: {
      navTitle: 'Navigation',
      legalTitle: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
  },
};

import type { Locale } from '../store/useAppStore';

export type SubServiceIconName =
  | 'cpu'
  | 'bot'
  | 'database'
  | 'sparkles'
  | 'building'
  | 'layout'
  | 'globe'
  | 'git-merge'
  | 'shield'
  | 'credit-card'
  | 'rocket'
  | 'server'
  | 'smartphone'
  | 'message-circle'
  | 'share'
  | 'monitor';

export interface SubServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  iconName: SubServiceIconName;
}

export interface ServiceCategoryDetail {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: SubServiceItem[];
}

export interface DeliveryStep {
  step: string;
  title: string;
  description: string;
}

export interface ServicesPageDictionary {
  eyebrow: string;
  title: string;
  subtitle: string;
  consultCta: string;
  categories: ServiceCategoryDetail[];
  processTitle: string;
  processSubtitle: string;
  processSteps: DeliveryStep[];
}

export const servicesDetailContent: Record<Locale, ServicesPageDictionary> = {
  'zh-CN': {
    eyebrow: '核心技术服务',
    title: '从创意到落地，提供可靠的软件技术支持。',
    subtitle:
      '围绕 AI 应用、软件定制、SaaS 产品与跨平台开发四大方向，拆解为清晰可落地的专项研发服务。',
    consultCta: '咨询此项服务',
    categories: [
      {
        id: 'ai-dev',
        index: '01',
        title: 'AI 应用开发',
        summary: '将大模型与智能体能力真正融入业务流程，打造可控、实用、可复用的智能化应用。',
        items: [
          {
            id: 'llm-integration',
            title: '大模型接口集成与私有化接入',
            description:
              '对接主流商业大模型 API 与开源模型私有部署，封装流式响应、多模型路由与安全限流能力。',
            tags: ['LLM API', '流式交互', '多模型路由'],
            iconName: 'cpu',
          },
          {
            id: 'ai-agent',
            title: 'AI Agent 智能体与工作流编排',
            description:
              '构建具备工具调用、上下文记忆与多步推理能力的业务 Agent，实现高频复杂任务自动化流转。',
            tags: ['AI Agent', 'Tool Use', '工作流'],
            iconName: 'bot',
          },
          {
            id: 'rag-knowledge',
            title: '企业私有知识库（RAG）问答系统',
            description:
              '支持多格式文档解析、向量检索与原文溯源引用，打造准确可控的内部知识检索与智能客服。',
            tags: ['RAG 检索', '文档解析', '精准溯源'],
            iconName: 'database',
          },
          {
            id: 'ai-upgrade',
            title: '现有业务系统 AI 能力升级',
            description:
              '在不推翻既有系统的前提下，嵌入智能摘要、表单抽取、辅助写作与数据分析等轻量化 AI 模块。',
            tags: ['智能摘要', '数据抽取', '渐进升级'],
            iconName: 'sparkles',
          },
        ],
      },
      {
        id: 'custom-software',
        index: '02',
        title: '软件定制开发',
        summary: '贴合企业真实业务流与管理需求，交付结构清晰、易于长期维护的专属软件系统。',
        items: [
          {
            id: 'enterprise-erp',
            title: '企业管理系统（ERP / OA / CRM）',
            description:
              '围绕审批流、进销存、客户跟进、财务对账等核心场景量身定制，消除通用软件的水土不服。',
            tags: ['ERP / CRM', '审批流程', '业务定制'],
            iconName: 'building',
          },
          {
            id: 'admin-platform',
            title: '业务中台与后台管理系统',
            description:
              '构建清晰的数据看板、细粒度角色权限（RBAC）与操作审计日志，提升团队日常运营效率。',
            tags: ['管理后台', 'RBAC 权限', '数据看板'],
            iconName: 'layout',
          },
          {
            id: 'brand-website',
            title: '企业官网与品牌门户建设',
            description:
              '打造现代极简、全端响应式且具备良好 SEO 基础的品牌官网、产品展示站与营销落地页。',
            tags: ['品牌官网', '响应式设计', 'SEO 优化'],
            iconName: 'globe',
          },
          {
            id: 'system-integration',
            title: '系统重构与第三方接口打通',
            description:
              '梳理老旧系统技术债完成前后端现代化升级，并打通支付、短信、企微、钉钉等外部生态接口。',
            tags: ['系统重构', 'API 集成', '生态对接'],
            iconName: 'git-merge',
          },
        ],
      },
      {
        id: 'saas-dev',
        index: '03',
        title: 'SaaS 产品开发',
        summary: '从架构设计到商业化能力建设，帮助产品团队打造可扩展、稳定可靠的云端订阅软件。',
        items: [
          {
            id: 'multi-tenant',
            title: '多租户架构与数据隔离体系',
            description:
              '设计清晰的企业租户空间、自定义配置、成员权限与数据隔离方案，兼顾安全性与扩展性。',
            tags: ['多租户', '数据隔离', '权限体系'],
            iconName: 'shield',
          },
          {
            id: 'billing-subscription',
            title: '订阅计费与商业化模块',
            description:
              '实现套餐权益分级、用量配额统计、在线支付与自动续费流程，助力软件产品快速完成商业闭环。',
            tags: ['订阅计费', '权益分级', '支付闭环'],
            iconName: 'credit-card',
          },
          {
            id: 'mvp-launch',
            title: 'MVP 快速原型与产品冷启动',
            description:
              '聚焦核心业务价值，帮助创业团队以可控周期和成本交付可上线验证的首版云端产品。',
            tags: ['0 到 1 落地', '敏捷验证', '快速迭代'],
            iconName: 'rocket',
          },
          {
            id: 'cloud-devops',
            title: '云原生部署与高可用运维',
            description:
              '搭建容器化部署架构、CI/CD 自动化发布与日志监控告警体系，保障线上服务持续稳定运行。',
            tags: ['容器部署', 'CI/CD', '监控告警'],
            iconName: 'server',
          },
        ],
      },
      {
        id: 'cross-platform',
        index: '04',
        title: '跨平台应用开发',
        summary: '覆盖移动端、小程序、Web 与桌面端，在控制研发成本的同时保持一致顺滑的用户体验。',
        items: [
          {
            id: 'mobile-app',
            title: '移动端 APP 开发（iOS / Android）',
            description:
              '基于 Flutter / React Native 等现代跨端技术栈，一套核心代码兼顾双端性能与原生交互手感。',
            tags: ['iOS / Android', 'Flutter', 'React Native'],
            iconName: 'smartphone',
          },
          {
            id: 'mini-program',
            title: '微信小程序与多端小程序开发',
            description:
              '面向微信等主流生态开发轻量应用，支持在线预约、会员服务、工具效率与私域交易闭环。',
            tags: ['微信小程序', 'uni-app', '轻量获客'],
            iconName: 'message-circle',
          },
          {
            id: 'wechat-h5',
            title: '公众号与移动端 H5 应用开发',
            description:
              '适配微信内浏览器与移动端场景，开发服务号业务入口、活动营销页、表单与轻量化 Web 应用。',
            tags: ['公众号接入', '移动 H5', '微信生态'],
            iconName: 'share',
          },
          {
            id: 'desktop-web',
            title: '桌面端与现代 Web 应用开发',
            description:
              '基于 React / Vue 与 Tauri / Electron 构建高性能 Web 应用及 macOS / Windows 跨平台桌面客户端。',
            tags: ['Web 应用', 'Tauri / Electron', 'PC 桌面端'],
            iconName: 'monitor',
          },
        ],
      },
    ],
    processTitle: '清晰透明的合作流程',
    processSubtitle: '每个阶段都有明确交付物与沟通节点，确保项目按质按期推进。',
    processSteps: [
      {
        step: '01',
        title: '需求沟通与评估',
        description: '明确业务目标、核心功能范围与技术选型，输出清晰的工作量与周期评估。',
      },
      {
        step: '02',
        title: '原型设计与架构',
        description: '确认交互原型、视觉规范与系统架构设计，降低开发过程中的返工风险。',
      },
      {
        step: '03',
        title: '敏捷研发与验收',
        description: '按里程碑分阶段交付可预览版本，透明同步进度并完成多端测试验收。',
      },
      {
        step: '04',
        title: '上线部署与维护',
        description: '协助生产环境部署、源码与文档交接，并提供后续迭代与技术支持。',
      },
    ],
  },
  'zh-TW': {
    eyebrow: '核心技術服務',
    title: '從創意到落地，提供可靠的軟體技術支援。',
    subtitle:
      '圍繞 AI 應用、軟體客製、SaaS 產品與跨平台開發四大方向，拆解為清晰可落地的專項研發服務。',
    consultCta: '諮詢此項服務',
    categories: [
      {
        id: 'ai-dev',
        index: '01',
        title: 'AI 應用開發',
        summary: '將大型模型與智慧體能力真正融入業務流程，打造可控、實用、可複用的智慧化應用。',
        items: [
          {
            id: 'llm-integration',
            title: '大型模型介面整合與私有化接入',
            description:
              '對接主流商業大型模型 API 與開源模型私有部署，封裝串流回應、多模型路由與安全限流能力。',
            tags: ['LLM API', '串流互動', '多模型路由'],
            iconName: 'cpu',
          },
          {
            id: 'ai-agent',
            title: 'AI Agent 智慧體與工作流編排',
            description:
              '建構具備工具呼叫、上下文記憶與多步推理能力的業務 Agent，實現高頻複雜任務自動化流轉。',
            tags: ['AI Agent', 'Tool Use', '工作流'],
            iconName: 'bot',
          },
          {
            id: 'rag-knowledge',
            title: '企業私有知識庫（RAG）問答系統',
            description:
              '支援多格式文件解析、向量檢索與原文溯源引用，打造準確可控的內部知識檢索與智慧客服。',
            tags: ['RAG 檢索', '文件解析', '精準溯源'],
            iconName: 'database',
          },
          {
            id: 'ai-upgrade',
            title: '既有業務系統 AI 能力升級',
            description:
              '在不推翻既有系統的前提下，嵌入智慧摘要、表單抽取、輔助寫作與資料分析等輕量化 AI 模組。',
            tags: ['智慧摘要', '資料抽取', '漸進升級'],
            iconName: 'sparkles',
          },
        ],
      },
      {
        id: 'custom-software',
        index: '02',
        title: '軟體客製開發',
        summary: '貼合企業真實業務流與管理需求，交付結構清晰、易於長期維護的專屬軟體系統。',
        items: [
          {
            id: 'enterprise-erp',
            title: '企業管理系統（ERP / OA / CRM）',
            description:
              '圍繞審批流、進銷存、客戶跟進、財務對帳等核心場景量身客製，消除通用軟體的水土不服。',
            tags: ['ERP / CRM', '審批流程', '業務客製'],
            iconName: 'building',
          },
          {
            id: 'admin-platform',
            title: '業務中台與後台管理系統',
            description:
              '建構清晰的資料看板、細粒度角色權限（RBAC）與操作稽核日誌，提升團隊日常營運效率。',
            tags: ['管理後台', 'RBAC 權限', '資料看板'],
            iconName: 'layout',
          },
          {
            id: 'brand-website',
            title: '企業官網與品牌入口建置',
            description:
              '打造現代極簡、全端響應式且具備良好 SEO 基礎的品牌官網、產品展示站與行銷落地頁。',
            tags: ['品牌官網', '響應式設計', 'SEO 最佳化'],
            iconName: 'globe',
          },
          {
            id: 'system-integration',
            title: '系統重構與第三方介面打通',
            description:
              '梳理老舊系統技術債完成前後端現代化升級，並打通支付、簡訊、企業通訊等外部生態介面。',
            tags: ['系統重構', 'API 整合', '生態對接'],
            iconName: 'git-merge',
          },
        ],
      },
      {
        id: 'saas-dev',
        index: '03',
        title: 'SaaS 產品開發',
        summary: '從架構設計到商業化能力建置，協助產品團隊打造可擴展、穩定可靠的雲端訂閱軟體。',
        items: [
          {
            id: 'multi-tenant',
            title: '多租戶架構與資料隔離體系',
            description:
              '設計清晰的企業租戶空間、自訂設定、成員權限與資料隔離方案，兼顧安全性與擴展性。',
            tags: ['多租戶', '資料隔離', '權限體系'],
            iconName: 'shield',
          },
          {
            id: 'billing-subscription',
            title: '訂閱計費與商業化模組',
            description:
              '實現方案權益分級、用量配額統計、線上支付與自動續費流程，助力軟體產品快速完成商業閉環。',
            tags: ['訂閱計費', '權益分級', '支付閉環'],
            iconName: 'credit-card',
          },
          {
            id: 'mvp-launch',
            title: 'MVP 快速原型與產品冷啟動',
            description:
              '聚焦核心業務價值，協助創業團隊以可控週期和成本交付可上線驗證的首版雲端產品。',
            tags: ['0 到 1 落地', '敏捷驗證', '快速迭代'],
            iconName: 'rocket',
          },
          {
            id: 'cloud-devops',
            title: '雲原生部署與高可用維運',
            description:
              '搭建容器化部署架構、CI/CD 自動化發佈與日誌監控告警體系，保障線上服務持續穩定運行。',
            tags: ['容器部署', 'CI/CD', '監控告警'],
            iconName: 'server',
          },
        ],
      },
      {
        id: 'cross-platform',
        index: '04',
        title: '跨平台應用開發',
        summary: '涵蓋行動端、小程式、Web 與桌面端，在控制研發成本的同時保持一致順滑的使用者體驗。',
        items: [
          {
            id: 'mobile-app',
            title: '行動端 APP 開發（iOS / Android）',
            description:
              '基於 Flutter / React Native 等現代跨端技術棧，一套核心程式碼兼顧雙端效能與原生互動手感。',
            tags: ['iOS / Android', 'Flutter', 'React Native'],
            iconName: 'smartphone',
          },
          {
            id: 'mini-program',
            title: '微信小程式與多端小程式開發',
            description:
              '面向微信等主流生態開發輕量應用，支援線上預約、會員服務、工具效率與私域交易閉環。',
            tags: ['微信小程式', 'uni-app', '輕量獲客'],
            iconName: 'message-circle',
          },
          {
            id: 'wechat-h5',
            title: '公眾號與行動端 H5 應用開發',
            description:
              '適配微信內瀏覽器與行動端場景，開發服務號業務入口、活動行銷頁、表單與輕量化 Web 應用。',
            tags: ['公眾號接入', '行動 H5', '微信生態'],
            iconName: 'share',
          },
          {
            id: 'desktop-web',
            title: '桌面端與現代 Web 應用開發',
            description:
              '基於 React / Vue 與 Tauri / Electron 建構高效能 Web 應用及 macOS / Windows 跨平台桌面用戶端。',
            tags: ['Web 應用', 'Tauri / Electron', 'PC 桌面端'],
            iconName: 'monitor',
          },
        ],
      },
    ],
    processTitle: '清晰透明的合作流程',
    processSubtitle: '每個階段都有明確交付物與溝通節點，確保專案按質按期推進。',
    processSteps: [
      {
        step: '01',
        title: '需求溝通與評估',
        description: '明確業務目標、核心功能範圍與技術選型，輸出清晰的工作量與週期評估。',
      },
      {
        step: '02',
        title: '原型設計與架構',
        description: '確認互動原型、視覺規範與系統架構設計，降低開發過程中的返工風險。',
      },
      {
        step: '03',
        title: '敏捷研發與驗收',
        description: '按里程碑分階段交付可預覽版本，透明同步進度並完成多端測試驗收。',
      },
      {
        step: '04',
        title: '上線部署與維護',
        description: '協助正式環境部署、原始碼與文件交接，並提供後續迭代與技術支援。',
      },
    ],
  },
  en: {
    eyebrow: 'Technical Services',
    title: 'Reliable software engineering support from concept to production.',
    subtitle:
      'Every core capability across AI applications, custom software, SaaS platforms, and cross-platform apps broken down into actionable engineering deliverables.',
    consultCta: 'Inquire About This',
    categories: [
      {
        id: 'ai-dev',
        index: '01',
        title: 'AI Application Development',
        summary:
          'Integrating foundation models and agent workflows into real operations with predictable, maintainable engineering.',
        items: [
          {
            id: 'llm-integration',
            title: 'LLM API Integration & Private Deployment',
            description:
              'Connect commercial LLM APIs or self-hosted open-source models with streaming UX, model routing, and guardrails.',
            tags: ['LLM API', 'Streaming', 'Model Routing'],
            iconName: 'cpu',
          },
          {
            id: 'ai-agent',
            title: 'AI Agents & Workflow Orchestration',
            description:
              'Build task-oriented agents with tool calling, memory, and multi-step reasoning to automate repetitive operations.',
            tags: ['AI Agent', 'Tool Use', 'Workflows'],
            iconName: 'bot',
          },
          {
            id: 'rag-knowledge',
            title: 'Private Knowledge Base (RAG) Systems',
            description:
              'Document parsing, vector search, and verifiable source citations for accurate internal Q&A and smart support.',
            tags: ['RAG', 'Vector Search', 'Citations'],
            iconName: 'database',
          },
          {
            id: 'ai-upgrade',
            title: 'AI Enhancement for Existing Software',
            description:
              'Embed summarization, structured extraction, and smart assistance directly into existing business platforms.',
            tags: ['Summarization', 'Extraction', 'Incremental'],
            iconName: 'sparkles',
          },
        ],
      },
      {
        id: 'custom-software',
        index: '02',
        title: 'Custom Software Development',
        summary:
          'Tailored business systems engineered around your real workflows with clean architecture and long-term maintainability.',
        items: [
          {
            id: 'enterprise-erp',
            title: 'Enterprise Systems (ERP / OA / CRM)',
            description:
              'Custom approval flows, inventory, client management, and reconciliation tools built around your actual process.',
            tags: ['ERP / CRM', 'Workflows', 'Tailored'],
            iconName: 'building',
          },
          {
            id: 'admin-platform',
            title: 'Operations Platforms & Admin Consoles',
            description:
              'Clean analytics dashboards, fine-grained RBAC permissions, and audit trails for efficient daily operations.',
            tags: ['Admin Console', 'RBAC', 'Dashboards'],
            iconName: 'layout',
          },
          {
            id: 'brand-website',
            title: 'Official Websites & Brand Portals',
            description:
              'Fast, minimalist, responsive, and SEO-ready company websites, product showcases, and landing pages.',
            tags: ['Web Portal', 'Responsive', 'SEO'],
            iconName: 'globe',
          },
          {
            id: 'system-integration',
            title: 'Legacy Modernization & API Integration',
            description:
              'Refactor legacy systems into modern architectures and connect payments, messaging, and third-party ecosystems.',
            tags: ['Refactoring', 'API Sync', 'Integrations'],
            iconName: 'git-merge',
          },
        ],
      },
      {
        id: 'saas-dev',
        index: '03',
        title: 'SaaS Product Development',
        summary:
          'From multi-tenant foundations to subscription monetization, engineered for reliability and smooth scaling.',
        items: [
          {
            id: 'multi-tenant',
            title: 'Multi-Tenant Architecture & Isolation',
            description:
              'Dedicated tenant workspaces, custom settings, role hierarchies, and strict data isolation built for scale.',
            tags: ['Multi-Tenant', 'Isolation', 'Permissions'],
            iconName: 'shield',
          },
          {
            id: 'billing-subscription',
            title: 'Subscription Billing & Plans',
            description:
              'Tiered plans, usage metering, payment gateways, and automated renewals to accelerate commercialization.',
            tags: ['Subscriptions', 'Metering', 'Payments'],
            iconName: 'credit-card',
          },
          {
            id: 'mvp-launch',
            title: 'MVP Prototyping & Rapid Launch',
            description:
              'Validate core product hypotheses quickly with a production-ready v1 built on solid engineering fundamentals.',
            tags: ['0-to-1 MVP', 'Fast Iteration', 'Validation'],
            iconName: 'rocket',
          },
          {
            id: 'cloud-devops',
            title: 'Cloud-Native Deployment & Observability',
            description:
              'Containerized deployments, CI/CD pipelines, monitoring, and alerting to keep services dependable.',
            tags: ['Containers', 'CI/CD', 'Observability'],
            iconName: 'server',
          },
        ],
      },
      {
        id: 'cross-platform',
        index: '04',
        title: 'Cross-Platform Development',
        summary:
          'Consistent, responsive user experiences across mobile apps, mini-programs, web, and desktop.',
        items: [
          {
            id: 'mobile-app',
            title: 'Mobile App Development (iOS / Android)',
            description:
              'Smooth cross-platform mobile apps engineered with Flutter or React Native for native-grade responsiveness.',
            tags: ['iOS / Android', 'Flutter', 'React Native'],
            iconName: 'smartphone',
          },
          {
            id: 'mini-program',
            title: 'WeChat & Multi-Platform Mini-Programs',
            description:
              'Lightweight mini-programs for booking, member portals, productivity tools, and seamless social commerce.',
            tags: ['Mini-Program', 'uni-app', 'Lightweight'],
            iconName: 'message-circle',
          },
          {
            id: 'wechat-h5',
            title: 'Official Account & Mobile H5 Apps',
            description:
              'Mobile-first H5 web apps, campaign pages, and member centers tailored for social and messaging ecosystems.',
            tags: ['Mobile H5', 'Social Ecosystem', 'Fast Load'],
            iconName: 'share',
          },
          {
            id: 'desktop-web',
            title: 'Modern Web & Desktop Applications',
            description:
              'High-performance web apps and cross-platform macOS / Windows desktop clients built with Tauri or Electron.',
            tags: ['Web Apps', 'Tauri / Electron', 'Desktop'],
            iconName: 'monitor',
          },
        ],
      },
    ],
    processTitle: 'Transparent Delivery Process',
    processSubtitle:
      'Clear milestones and deliverables at every stage so your project ships smoothly and predictably.',
    processSteps: [
      {
        step: '01',
        title: 'Discovery & Scoping',
        description:
          'Align on business goals, core feature scope, and technical stack with a clear effort and timeline estimate.',
      },
      {
        step: '02',
        title: 'Prototyping & Architecture',
        description:
          'Confirm interaction flows, visual language, and system architecture before writing production code.',
      },
      {
        step: '03',
        title: 'Agile Build & QA',
        description:
          'Deliver reviewable builds by milestone with transparent progress tracking and cross-device testing.',
      },
      {
        step: '04',
        title: 'Launch & Support',
        description:
          'Assist with production deployment, clean code & documentation handover, and ongoing technical support.',
      },
    ],
  },
};

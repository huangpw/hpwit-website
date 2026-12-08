# 智域星河工作室官方网站 (Zhiyu Galaxy Studio)

基于 **React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router v7 + Zustand** 构建的现代化科技工作室官网。

## 快速启动

```bash
npm install
npm run dev
```

## 构建生产版本

```bash
npm run build
npm run preview
```

## 目录结构

- `src/store/useAppStore.ts`: Zustand 全局状态管理（中英文语言切换持久化、移动端菜单、复制状态）
- `src/data/siteContent.ts`: 双语文案与产品/服务数据配置（方便后续扩展产品与页面）
- `src/components/`: 导航栏、Hero、产品、服务、关于我们、联系表单、页脚组件
- `src/pages/`: 首页、产品列表、产品详情、服务、关于我们、联系我们与法律条款页面

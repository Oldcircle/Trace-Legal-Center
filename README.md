# Trace Legal Center

这是一个为 **Trace** App 专门构建的法律条款托管网站，包含 **隐私政策 (Privacy Policy)** 和 **服务条款 (Terms of Service)**。

本项目采用 React + Tailwind CSS 构建，设计简洁、响应式，不仅符合 App Store / Google Play 的审核要求，也适合作为独立开发者的对外法律声明页面。

## 🚀 快速开始

这个项目结构非常简单，使用了 ES Modules，无需复杂的构建工具链即可在本地预览。

### 1. 本地运行

你需要一个简单的静态文件服务器。如果你安装了 VS Code：

1. 安装 **Live Server** 插件。
2. 右键点击 `index.html`，选择 "Open with Live Server"。

或者使用 Python：

```bash
python3 -m http.server 8000
# 然后访问 http://localhost:8000
```

## ⚙️ 配置与修改

所有核心信息都集中在 `constants.ts` 文件中，修改一处即可全局更新。

### 1. 修改基本信息
打开 `constants.ts`，修改以下字段：

```typescript
export const APP_NAME = "Trace";
export const COMPANY_NAME = "Bo Yuan"; // 个人开发者填写您的姓名
export const SUPPORT_EMAIL = "qsjzqdnr@gmail.com"; 
export const LAST_UPDATED = "October 26, 2023"; // 每次更新条款记得修改日期
export const COUNTRY = "United States"; 
```

### 2. 修改条款内容
*   **隐私政策**: 编辑 `pages/PrivacyPolicy.tsx`。
    *   已预置了针对日记/情绪追踪类 App 的敏感数据声明。
    *   如果不使用 Supabase 或 Analytics，请在第 11 节删除相关列表项。
*   **服务条款**: 编辑 `pages/TermsOfService.tsx`。
    *   包含健康免责声明和订阅条款。

## 📦 部署 (推荐 GitHub Pages)

这是最快上线并获取 URL 的方法：

1. 在 GitHub 上新建一个仓库（例如命名为 `trace-legal`）。
2. 将本项目所有文件推送到该仓库。
3. 进入仓库 **Settings** -> **Pages**。
4. 在 **Source** 下选择 `Deploy from a branch`，分支选择 `main` (或 `master`)，文件夹选择 `/ (root)`。
5. 点击 Save。

等待几分钟后，你将获得一个类似这样的网址：
`https://[你的GitHub用户名].github.io/trace-legal/`

## 🔗 App Store Connect 填写指南

由于本项目使用了 `HashRouter`（为了兼容静态托管且不配置重定向），你的最终链接格式如下：

*   **隐私政策 URL (Privacy Policy URL):**
    `https://[你的域名或GitHub Pages地址]/#/privacy`
    
*   **服务条款 URL (Terms of Service URL):**
    `https://[你的域名或GitHub Pages地址]/#/terms`

请将这两个链接直接填入 App Store Connect 的 App 信息页以及 App 内的设置页面。

## 🛠 技术栈

*   **React 18**: 用于构建 UI。
*   **React Router (HashRouter)**: 处理路由，确保在静态服务器上刷新不报错。
*   **Tailwind CSS (CDN)**: 快速样式开发。
*   **ES Modules (esm.sh)**: 无需 Webpack/Vite 打包配置，直接引入。

## 📝 License

MIT License. Free to use for your personal or commercial projects.

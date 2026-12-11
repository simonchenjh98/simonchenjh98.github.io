# Jihong Chen (陈计宏) — Academic Homepage

Live URL (once deployed): `https://simonchenjh98.github.io/`

零构建依赖的纯静态中英双语学术主页（HTML + CSS + JS），内置：
- **EN / 中文一键切换**（支持 URL 参数 `?lang=zh` 或 `?lang=en` 直接分享中文/英文视图）
- **浅色纸质期刊 / 深色阅读双主题切换**
- **论文 BibTeX 一键复制 + 摘要展开**
- **Schema.org JSON-LD (`Person` + `ScholarlyArticle`) 与 Open Graph SEO**，帮助 Google / Bing / AI 搜索准确关联 `Jihong Chen = 陈计宏 = Beijing Etown Academy = Fudan University = arXiv:2607.11437`，解决英文重名淹没问题
- **打印友好样式**（浏览器 `Ctrl+P` 可直接导出干净的学术简历 PDF）

---

## 3 分钟上线步骤（GitHub Pages）

### 方式一：命令行推送（推荐）
1. 登录 GitHub (`simonchenjh98`)，新建一个 **Public** 仓库，仓库名必须严格为：
   `simonchenjh98.github.io`
2. 在本文件夹打开终端执行：
   ```bash
   git init
   git add .
   git commit -m "Initial academic homepage"
   git branch -M main
   git remote add origin https://github.com/simonchenjh98/simonchenjh98.github.io.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**，确认 Source 为 **Deploy from a branch** → `main` / `/ (root)`，保存后 1–2 分钟即可访问 `https://simonchenjh98.github.io/`。

### 方式二：网页拖拽上传（无需命令行）
1. 在 GitHub 新建名为 `simonchenjh98.github.io` 的 Public 仓库。
2. 点击 **uploading an existing file**，把本目录下所有文件直接拖进去提交即可。

---

## 后续 3 处可选升级（随时改 1 行）

1. **挂载 Google Scholar & ORCID 链接**：建好账号后，在 `index.html` 中搜索 `Scholar`、`ORCID` 和 `sameAs`，把链接替换为你的真实主页 URL，并移除 `link-chip--muted` 样式类即可。
2. **替换为个人证件照/生活照（可选）**：把一张清晰的正方形个人照放到 `assets/avatar.jpg`，在 `index.html` 中取消 `<img src="assets/avatar.jpg" ...>` 注释并注释掉 `.monogram-seal` 即可。
3. **给《近地空间》文章加上知乎/公众号链接**：每同步一篇到知乎专栏，直接在 `index.html` 的 `§ 05 Selected Essays` 给标题套上 `<a href="...">` 即可。

> **双盲投稿提醒**：在投或拟投的匿名评审论文，在正式录用或会议规则允许公开前，请勿把论文标题写入 `index.html`。

---

## 配套全网统一简介（可直接复制更新）

### 1. `bonjour.bio`（中文搜索第一入口，建议立即更新）
- **身份抬头**：复旦大学历史学硕士｜北京亦庄实验中学 AI 教学与科研建设
- **简介**：
  > 具有历史学与计算机交叉背景，关注大模型机制可解释性、多轮人机交互对齐（AI Alignment）与 AI+教育。个人学术主页：https://simonchenjh98.github.io/ ｜专栏公众号：近地空间。

### 2. GitHub Profile (`simonchenjh98`) Bio
> AI Alignment & Mechanistic Interpretability Researcher | AI Education & Research at Beijing Etown Academy | M.A., Fudan University · https://simonchenjh98.github.io/

### 3. X / Twitter (`@simonchenjh98`) Bio
> Jihong Chen (陈计宏) · AI Alignment, Multi-Turn Interaction Dynamics & Mechanistic Interpretability · AI Education @ Beijing Etown Academy · M.A. Fudan Univ · https://simonchenjh98.github.io/

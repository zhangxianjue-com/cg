# 图形学笔记

由工作台（Workbench）「笔记」插件创建的 VitePress 笔记站点，使用 [markdown-it-tree](https://github.com/yushu-software/markdown-it-tree) 渲染知识树与 FAQ。

## 目录结构

```text
.
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.mts          # VitePress 配置（treePlugin / faqPlugin / sidebar）
│  │  └─ theme/index.js      # 主题入口：引入 markdown-it-tree 样式与 FAQ 弹窗
│  ├─ notes/                 # 笔记 Markdown（welcome.md 为示例）
│  ├─ public/diagrams/       # 笔记配图（SVG / 图片）
│  ├─ scripts/publish-site.mjs  # 构建后确保 dist/.nojekyll
│  └─ package.json           # npm run dev / npm run build
└─ README.md
```

## 本地开发

```bash
cd docs
npm install
npm run dev
npm run build
```

## 发布

在工作台「笔记」插件中点击本项目行的「发布」：会执行 `npm run build` 并把 `docs/.vitepress/dist` 强制推送到仓库的 `gh-pages` 分支（`main` 分支仅保留源文件）。

发布后在 GitHub 仓库 **Settings → Pages** 中将 **Source** 设为 **Deploy from a branch** → 分支 `gh-pages`、目录 `/ (root)` 并保存。

## 笔记规范

每篇笔记建议包含：

1. frontmatter：`title`
2. 一句话概述（引用块）
3. `# Markmap 知识体系` + `::: tree` 嵌套列表
4. `# FAQ 常见问题` + 有序问题列表，答案写在问题下方 `::: details 查看答案`

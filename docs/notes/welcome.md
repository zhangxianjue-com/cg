---
title: "欢迎使用 图形学笔记"
---

> 这是一篇示例笔记，演示本模版的页面结构：标题、一句话概述、Markmap 知识体系与 FAQ 常见问题。

# Markmap 知识体系

::: tree color index

- 图形学笔记
  - 快速开始
    - 阅读这篇示例笔记
    - 在 docs/notes 下新建 Markdown 文件
    - 在 docs/.vitepress/config.mts 的 sidebar 中登记页面
  - 发布
    - 在工作台「笔记」插件中点击「发布」
    - 构建产物推送到仓库的 gh-pages 分支
    - 在仓库 Settings → Pages 将 Source 设为 gh-pages 分支
- END

:::

# FAQ 常见问题

1. 如何新增一篇笔记？

   ::: details 查看答案
   在 `docs/notes/` 下新建 `.md` 文件并写 frontmatter（title）与正文；发布前在 `docs/.vitepress/config.mts` 的 `sidebar` 中登记链接即可在导航中显示。
   :::

2. 如何编写知识树和 FAQ？

   ::: details 查看答案
   知识树使用 `::: tree` 容器（可加 `color`、`index` 参数），内容是 Markdown 嵌套列表；FAQ 使用 `# FAQ 常见问题` 标题下的有序列表，问题独占一行、答案缩进并用 `::: details 查看答案` 折叠块包裹。知识树中与 FAQ 唯一匹配的节点会自动变成可点击的弹窗入口。
   :::

3. 如何发布站点？

   ::: details 查看答案
   在「工作台 → 笔记」插件中设置本项目的 GitHub 地址，然后点击「发布」：工作台会安装依赖、执行 `npm run build`，并把 `docs/.vitepress/dist` 推送到仓库的 `gh-pages` 分支。首次发布后请在仓库 Settings → Pages 把 Source 设为 gh-pages 分支（根目录）。
   :::

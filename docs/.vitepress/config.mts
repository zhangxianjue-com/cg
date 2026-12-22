import { defineConfig } from "vitepress";
import { treePlugin, faqPlugin } from "markdown-it-tree";

export default defineConfig({
  base: process.env.NOTE_BASE || "/cg/",
  lang: "zh-CN",
  title: "Computer Graphics",
  markdown: {
    math: true,
    config: (md) => {
      md.use(treePlugin);
      md.use(faqPlugin);
    },
  },
  themeConfig: {
    nav: [{ text: "Computer Graphics", link: "/" }],
    sidebar: {
      "/": [
        {
          text: "CPP",
          items: [
            {
              text: "Code Editor",
              link: "/notes/cpp/editor",
            },
            { text: "Compiler", link: "/notes/cpp/compiler" },
            {
              text: "Grammar",
              items: [
                { text: "Data", link: "/notes/cpp/data" },
                {
                  text: "Math",
                  link: "/notes/cpp/math/",
                  items: [
                    { text: "Scalar", link: "/notes/cpp/math/scalar" },
                    { text: "Vector", link: "/notes/cpp/math/vector" },
                    { text: "Matrix", link: "/notes/cpp/math/matrix" },
                  ],
                },
                { text: "Logic", link: "/notes/cpp/logic" },
                { text: "OOP", link: "/notes/cpp/oop" },
                { text: "Module", link: "/notes/cpp/module" },
              ],
            },
            { text: "CMake", link: "/notes/cpp/cmake" },
          ],
        },
      ],
    },
    outline: { label: "本页目录", level: [2, 3] },
    docFooter: { prev: "上一篇", next: "下一篇" },
    lastUpdated: { text: "最近更新" },
    search: { provider: "local" },
  },
});

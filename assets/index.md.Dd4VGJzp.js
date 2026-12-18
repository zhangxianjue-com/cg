import{C as e,o as m,c as i,E as t,w as d}from"./chunks/framework.B8TVRWo0.js";const h=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"index.md","filePath":"index.md","lastUpdated":null}'),n={name:"index.md"},P=Object.assign(n,{setup(r){const a=`---
mode: gitGraph
---

commit id: "CPP" desc: "C++ 编程语言"
branch CPP
checkout CPP
commit id: "Code Editor" desc: "代码编辑器" link: "/NOTE/notes/cpp/code-editor"
commit id: "Compiler" desc: "编译器" link: "/NOTE/notes/cpp/compiler"
commit id: "Grammar" desc: "语法约定" 
branch  CPPGrammar
checkout  CPPGrammar
commit id: "Data"
commit id: "Logic"
commit id: "OOP"
commit id: "Module"
checkout CPP
merge CPPGrammar id: "CMake" desc: "构建工具"
checkout main
merge CPP id: "Math"
branch Math
checkout Math
commit id: "Math" desc: "数学基础" link: "/NOTE/notes/math/"
commit id: "glm 数学库"
checkout main
merge Math id: "渲染器"
`;return(s,l)=>{const c=e("RoadmapGitGraph"),o=e("ClientOnly");return m(),i("div",null,[t(o,null,{default:d(()=>[t(c,{value:a})]),_:1})])}}});export{h as __pageData,P as default};

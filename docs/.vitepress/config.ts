import { defineConfig } from "vitepress";

// 默认仓库地址（后续可改为实际仓库 URL）
const githubRepo = "https://github.com/donut-claude-ai/donut-claude-ai";

// Donut Claude AI 文档站配置（默认主题）
export default defineConfig({
  lang: "zh-CN",
  title: "Donut Claude AI",
  description:
    "Donut Claude AI：Anthropic Academy「Building with the Claude API」课程中文整理与译者笔记，仅供学习交流。",
  themeConfig: {
    // 顶栏：指南入口 + 课程目录下拉
    nav: [
      { text: "首页", link: "/" },
      {
        text: "课程目录",
        items: [
          { text: "访问 Claude", link: "/accessing-claude/accessing-the-api" },
          { text: "提示评估", link: "/prompt-evaluation/" },
          { text: "提示工程", link: "/prompt-engineering/" },
          { text: "工具使用", link: "/tool-use/" },
          { text: "RAG", link: "/rag/" },
          { text: "Claude 功能", link: "/claude-features/" },
          { text: "MCP", link: "/mcp/" },
          { text: "Anthropic 应用", link: "/anthropic-apps/" },
          { text: "智能体与工作流", link: "/agents-and-workflows/" },
        ],
      },
    ],
    search: {
      provider: "local",
    },
    socialLinks: [{ icon: "github", link: githubRepo }],
    sidebar: [
      { text: "首页", link: "/" },
      {
        text: "访问 Claude",
        collapsed: false,
        items: [
          { text: "访问 API", link: "/accessing-claude/accessing-the-api" },
        ],
      },
      {
        text: "提示评估",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/prompt-evaluation/" }],
      },
      {
        text: "提示工程",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/prompt-engineering/" }],
      },
      {
        text: "工具使用",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/tool-use/" }],
      },
      {
        text: "RAG",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/rag/" }],
      },
      {
        text: "Claude 功能",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/claude-features/" }],
      },
      {
        text: "MCP",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/mcp/" }],
      },
      {
        text: "Anthropic 应用",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/anthropic-apps/" }],
      },
      {
        text: "智能体与工作流",
        collapsed: true,
        items: [{ text: "开始阅读", link: "/agents-and-workflows/" }],
      },
    ],
    footer: {
      message: "仅供学习交流，禁止商业用途。",
      copyright: "译者整理 · 基于 Anthropic Academy 课程内容",
    },
  },
});

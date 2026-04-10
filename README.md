# Donut Claude AI

> 对 Anthropic Academy「Building with the Claude API」课程的中文整理与译者笔记，仅供学习交流。

**开始阅读**：`docs/accessing-claude/accessing-the-api.md`  
**原始课程**：[Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api)

## 项目简介

本项目对 Anthropic Academy 的 **Building with the Claude API** 课程进行了整理，将关键内容翻译为中文呈现，并在相应位置补充译者的理解、踩坑记录与延伸阅读。更推荐将本文档与官方视频/实验环境对照学习。

## 内容目录（与课程主题对应）

文档按主题分章组织，便于按课表查阅：

- 访问 Claude
- 提示评估
- 提示工程
- 工具使用
- RAG
- Claude 功能
- MCP
- Anthropic 应用
- 智能体与工作流

（具体内容见 `docs/` 目录）

## 本地运行（VitePress）

本项目使用 VitePress 构建文档站点。

### 安装依赖

```bash
pnpm install
```

### 本地开发

```bash
pnpm docs:dev
```

### 构建

```bash
pnpm docs:build
```

### 预览构建产物

```bash
pnpm docs:preview
```

## 贡献

欢迎提交 Issue / PR 来修正错别字、改进排版结构、补充引用链接与勘误说明。  
为了避免对原始内容产生歧义，建议在 PR 描述中写清楚变更原因与依据来源。

## 声明

- 本项目**仅供学习交流使用**，**禁止用于商业用途**。
- API 与产品条款以 Anthropic 官方为准。

## 许可证（License）

本仓库使用 **CC BY-NC 4.0**（署名-非商业性使用）发布，详见 `LICENSE`。


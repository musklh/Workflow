# 配置指南

## API 密钥配置

本项目使用环境变量来管理 API 密钥，以确保安全性。

### 配置步骤

1. **复制环境变量模板**
   ```bash
   cp .env.example .env
   ```

2. **编辑 `.env` 文件**
   打开项目根目录下的 `.env` 文件，填入您的实际 API 密钥：
   
   ```env
   VITE_OPENAI_API_KEY=sk-your-actual-openai-api-key
   ```

3. **重启开发服务器**
   修改 `.env` 文件后，需要重启 Vite 开发服务器才能生效：
   ```bash
   pnpm dev
   ```

### 如何获取 API 密钥

- **OpenAI API**: https://platform.openai.com/api-keys
- **Anthropic (Claude)**: https://console.anthropic.com/
- **Google (Gemini)**: https://makersuite.google.com/

### 在代码中使用

在 TypeScript 代码中，可以通过以下方式访问环境变量：

```typescript
const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
```

### 安全提示

⚠️ **重要**: `.env` 文件已被添加到 `.gitignore` 中，不会被提交到 Git 仓库。请勿将包含真实 API 密钥的 `.env` 文件分享给他人或提交到版本控制系统。

### 示例代码

在 `LangGraphService` 中使用 API 密钥的示例：

```typescript
import { ChatOpenAI } from "@langchain/openai";

const llm = new ChatOpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  modelName: "gpt-4",
});
```


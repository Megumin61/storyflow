# Vercel 部署说明

## 🚀 快速部署

这个项目已经配置为可以直接部署到Vercel，无需额外的后端服务器。

## 🛠️ 开发环境

### 本地开发

```bash
# 方法1：同时启动API服务器和React应用
npm run start:dev

# 方法2：分别启动
npm run start:api  # 在端口3001启动API服务器
npm start          # 在端口3000启动React应用
```

### 开发环境特性
- 独立的API服务器运行在`http://localhost:3001`
- 自动加载Vercel API函数
- 支持热重载
- 完整的CORS支持

### 📋 环境变量配置

在Vercel项目设置中添加以下环境变量：

```bash
# Coze API 配置
COZE_API_KEY=pat_your_coze_api_key_here
COZE_BOT_ID=7537689196866158618

# LiblibAI 配置 (可选)
LIBLIB_API_KEY=your_liblib_api_key_here

# 有道翻译配置 (可选)
YOUDAO_APP_KEY=your_youdao_app_key_here
YOUDAO_APP_SECRET=your_youdao_app_secret_here

# FAL.AI 配置 (可选)
FAL_API_KEY=your_fal_ai_api_key_here
```

### 🔧 API 路由

项目使用Vercel的无服务器函数，API路由映射如下：

- `/api/coze/chat` → Coze聊天API
- `/api/coze/chat/retrieve` → 获取聊天状态
- `/api/coze/chat/message/list` → 获取消息列表
- `/api/coze/health` → 健康检查
- `/api/liblib/v1/ai/image/text2image` → LiblibAI图像生成
- `/api/youdao/api` → 有道翻译
- `/api/falai/proxy` → FAL.AI代理

### 📦 部署步骤

1. **Fork 项目到你的GitHub账号**

2. **连接到Vercel**
   - 登录 [Vercel](https://vercel.com)
   - 点击 "New Project"
   - 导入你的GitHub仓库

3. **配置环境变量**
   - 在Vercel项目设置中添加上述环境变量
   - 至少需要配置 `COZE_API_KEY`

4. **部署**
   - Vercel会自动构建和部署
   - 通常几分钟内就可以完成

### 🔍 故障排除

1. **API 404错误**
   - 确保`vercel.json`配置正确
   - 检查环境变量是否设置

2. **CORS错误**
   - 所有API函数都已配置CORS头
   - 如果仍有问题，检查Vercel控制台日志

3. **API超时**
   - Vercel免费版有10秒超时限制
   - Pro版本可以配置更长超时时间

### 📈 性能优化

- 使用Vercel的边缘缓存
- 考虑使用Vercel的Edge Functions对于简单API
- 监控使用量避免超出配额

### 🎯 功能特性

✅ **已支持的功能：**
- Coze AI聊天和对话管理
- 用户画像生成
- 多Agent支持
- 流式和非流式响应
- 健康检查

🔄 **可选功能：**
- LiblibAI图像生成
- 有道翻译
- FAL.AI图像处理

### 🔐 安全性

- 所有API密钥通过环境变量管理
- 不在前端暴露敏感信息
- 使用HTTPS加密传输 
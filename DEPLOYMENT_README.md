# StoryFlow 部署说明

## 🚀 本地开发 vs Vercel部署

### 本地开发环境
```bash
# 启动前端开发服务器
npm start

# 启动后端API服务器（端口3003）
npm run start:api

# 或者同时启动前后端
npm run start:dev
```

**本地开发特点**：
- 前端运行在 `http://localhost:3000`
- 后端API运行在 `http://localhost:3003`
- 前端通过 `http://localhost:3003/api/*` 访问后端

### Vercel部署环境
```bash
# 构建生产版本
npm run build

# 部署到Vercel
vercel --prod
```

**Vercel部署特点**：
- 前端和后端API都部署在同一个域名下
- 前端通过 `/api/*` 相对路径访问后端
- 不需要单独的端口配置

## 🔧 环境变量配置

### 在Vercel Dashboard中配置以下环境变量：

1. **Coze API配置**
   - `COZE_API_KEY`: 你的Coze API密钥
   - `COZE_BOT_ID`: 默认Bot ID (7537689196866158618)

2. **其他API配置**
   - `FALAI_API_KEY`: FAL.AI API密钥
   - `LIBLIB_API_KEY`: LiblibAI API密钥
   - `YOUDAO_APP_ID`: 有道翻译App ID
   - `YOUDAO_APP_SECRET`: 有道翻译App Secret

3. **环境标识**
   - `NODE_ENV`: production
   - `VERCEL`: 1

## 📁 项目结构

```
storyflow/
├── src/
│   ├── components/          # React组件
│   ├── services/           # 服务层
│   └── config/
│       └── apiConfig.js    # API配置（自动检测环境）
├── api/                    # Vercel API路由
│   ├── coze/              # Coze API
│   ├── falai/             # FAL.AI API
│   ├── liblib/            # LiblibAI API
│   └── youdao/            # 有道翻译API
├── scripts/                # 本地开发脚本
├── vercel.json            # Vercel配置
└── package.json
```

## 🔍 常见问题排查

### 1. "Failed to fetch" 错误
**原因**: 前端仍在尝试连接本地服务器
**解决**: 确保 `apiConfig.js` 正确检测环境，生产环境返回空字符串

### 2. "ERR_CONNECTION_REFUSED" 错误
**原因**: 尝试连接 `localhost:3003`
**解决**: 检查环境检测逻辑，确保Vercel部署时使用相对路径

### 3. API路由不工作
**原因**: Vercel配置问题或环境变量缺失
**解决**: 
- 检查 `vercel.json` 配置
- 确保环境变量正确设置
- 查看Vercel部署日志

## 🚀 部署步骤

1. **准备环境变量**
   ```bash
   # 在Vercel Dashboard中设置环境变量
   ```

2. **构建项目**
   ```bash
   npm run build
   ```

3. **部署到Vercel**
   ```bash
   vercel --prod
   ```

4. **验证部署**
   - 检查前端是否正常加载
   - 测试API接口是否响应
   - 查看Vercel函数日志

## 📝 调试技巧

### 本地调试Vercel函数
```bash
# 安装Vercel CLI
npm i -g vercel

# 本地运行Vercel函数
vercel dev
```

### 查看部署日志
```bash
# 查看最近的部署
vercel ls

# 查看特定部署的日志
vercel logs [deployment-url]
```

## 🔄 更新部署

每次代码更新后：
1. 提交到Git
2. 推送到主分支
3. Vercel自动触发新部署
4. 或手动部署：`vercel --prod` 
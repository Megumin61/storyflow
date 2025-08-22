# Vercel部署说明

## 项目结构
```
storyflow/
├── api/                    # Vercel无服务器函数
│   ├── coze/             # Coze AI API
│   │   ├── chat.js       # 聊天接口
│   │   ├── retrieve.js   # 对话详情
│   │   └── message-list.js # 消息列表
│   ├── falai/            # FalAI API
│   │   └── generate.js   # 图像生成
│   ├── youdao/           # 有道翻译API
│   │   └── translate.js  # 文本翻译
│   └── liblib/           # LiblibAI API
│       └── generate.js   # 图像生成
├── src/                   # React应用源码
├── public/                # 静态资源
├── vercel.json           # Vercel配置文件
└── package.json          # 项目依赖
```

## 部署步骤

### 1. 安装Vercel CLI
```bash
npm i -g vercel
```

### 2. 登录Vercel
```bash
vercel login
```

### 3. 配置环境变量
在Vercel项目设置中添加以下环境变量：

#### Coze API配置
- `COZE_API_KEY`: 您的Coze API密钥
- `COZE_BOT_ID`: 您的Coze机器人ID

#### FalAI API配置
- `FAL_API_KEY`: 您的FalAI API密钥
- `FAL_API_SECRET`: 您的FalAI API密钥

#### 有道翻译API配置
- `YOUDAO_APP_ID`: 您的有道翻译应用ID
- `YOUDAO_APP_KEY`: 您的有道翻译应用密钥

#### LiblibAI API配置
- `LIBLIB_API_KEY`: 您的LiblibAI API密钥

### 4. 部署项目
```bash
vercel
```

或者直接推送到GitHub，Vercel会自动部署：
```bash
git add .
git commit -m "准备Vercel部署"
git push origin main
```

## API端点

### Coze AI API
- `POST /api/coze/chat` - 聊天接口
- `GET /api/coze/retrieve` - 获取对话详情
- `GET /api/coze/message-list` - 获取消息列表

### FalAI API
- `POST /api/falai/generate` - 图像生成

### 有道翻译API
- `POST /api/youdao/translate` - 文本翻译

### LiblibAI API
- `POST /api/liblib/generate` - 图像生成

## 注意事项

1. **环境变量**: 确保在Vercel中正确设置所有API密钥
2. **CORS**: 所有API都支持跨域请求
3. **超时设置**: 图像生成API设置了较长的超时时间（60秒）
4. **日志**: 所有API都包含详细的日志记录
5. **错误处理**: 统一的错误处理和响应格式

## 故障排除

### 常见问题

1. **API调用失败**: 检查环境变量是否正确设置
2. **超时错误**: 图像生成可能需要较长时间，检查超时设置
3. **CORS错误**: 确保前端请求包含正确的请求头

### 查看日志
在Vercel仪表板中查看函数执行日志，或在代码中添加更多console.log进行调试。

## 本地开发

本地开发时仍可使用原有的Express服务器：
```bash
npm start
```

Vercel部署使用无服务器函数，本地开发使用Express代理，两者可以并存。 
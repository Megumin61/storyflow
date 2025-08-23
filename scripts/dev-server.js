// 开发环境API服务器
// 这个脚本会在开发时启动一个API服务器，模拟Vercel的API路由

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3003; // 使用不同的端口避免冲突

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 动态加载API函数
const loadApiFunction = (filePath) => {
  try {
    delete require.cache[require.resolve(filePath)]; // 清除缓存以支持热重载
    return require(filePath);
  } catch (error) {
    console.error(`❌ 加载API函数失败: ${filePath}`, error);
    return null;
  }
};

// 模拟Vercel的API处理
const handleApiRequest = (apiPath) => {
  return async (req, res) => {
    const functionPath = path.join(__dirname, '..', 'api', apiPath);
    const apiFunction = loadApiFunction(functionPath);
    
    if (apiFunction) {
      try {
        await apiFunction(req, res);
      } catch (error) {
        console.error(`❌ API执行错误: ${apiPath}`, error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    } else {
      res.status(404).json({ error: 'API Function Not Found' });
    }
  };
};

// 注册API路由
app.all('/api/coze/chat', handleApiRequest('coze/chat.js'));
app.all('/api/coze/chat/retrieve', handleApiRequest('coze/retrieve.js'));
app.all('/api/coze/chat/message/list', handleApiRequest('coze/message-list.js'));
app.all('/api/coze/health', handleApiRequest('coze/health.js'));
app.all('/api/liblib/v1/ai/image/text2image', handleApiRequest('liblib/v1/ai/image/text2image.js'));
app.all('/api/youdao/api', handleApiRequest('youdao/api.js'));
app.all('/api/falai/proxy', handleApiRequest('falai/proxy.js'));

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: '开发API服务器运行正常' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 开发API服务器启动在 http://localhost:${PORT}`);
  console.log(`📋 可用的API路由:`);
  console.log(`   - /api/coze/chat`);
  console.log(`   - /api/coze/chat/retrieve`);
  console.log(`   - /api/coze/chat/message/list`);
  console.log(`   - /api/coze/health`);
  console.log(`   - /api/liblib/v1/ai/image/text2image`);
  console.log(`   - /api/youdao/api`);
  console.log(`   - /api/falai/proxy`);
});

module.exports = app; 
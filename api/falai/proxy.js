// FAL.AI 代理API - Vercel无服务器函数
const axios = require('axios');

module.exports = async (req, res) => {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // 处理OPTIONS请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    const { path, ...otherParams } = req.query;
    const targetUrl = `https://api.fal.ai${path || ''}`;
    
    // 转发请求到FAL.AI
    const config = {
      method: req.method,
      url: targetUrl,
      headers: {
        ...req.headers,
        host: 'api.fal.ai' // 更新host头
      }
    };

    // 如果有请求体，添加请求体
    if (req.body && (req.method === 'POST' || req.method === 'PUT')) {
      config.data = req.body;
    }

    // 添加查询参数
    if (Object.keys(otherParams).length > 0) {
      config.params = otherParams;
    }

    const response = await axios(config);
    
    // 转发响应
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('❌ FAL.AI API调用失败:', error);
    res.status(error.response?.status || 500).json({ 
      error: "调用 FAL.AI API 失败", 
      details: error.response?.data || error.message 
    });
  }
}; 
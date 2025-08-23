// LiblibAI Text2Image API - Vercel无服务器函数
const axios = require('axios');

// 从环境变量获取配置
const LIBLIB_API_KEY = process.env.LIBLIB_API_KEY || '';
const LIBLIB_API_BASE = 'https://openapi.liblibai.cloud';

module.exports = async (req, res) => {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // 处理OPTIONS请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 只允许POST请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只允许POST请求' });
  }

  try {
    const response = await axios.post(`${LIBLIB_API_BASE}/v1/ai/image/text2image`, req.body, {
      headers: {
        'Authorization': `Bearer ${LIBLIB_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    res.status(200).json(response.data);
  } catch (error) {
    console.error('❌ LiblibAI API调用失败:', error);
    res.status(error.response?.status || 500).json({ 
      error: "调用 LiblibAI API 失败", 
      details: error.response?.data || error.message 
    });
  }
}; 
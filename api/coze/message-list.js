// Coze消息列表API - Vercel无服务器函数
const axios = require('axios');

// 从环境变量获取配置
const COZE_API_KEY = process.env.COZE_API_KEY || 'pat_jh83evgpcgz12NkqIbVDLqKp1KaBxK88ypjoI1rR9hjXwW4aKSSUKg9C8NPBA4q1';
const COZE_API_BASE = 'https://api.coze.cn/v3';

// 获取请求头
const getCozeHeaders = () => {
  return {
    'Authorization': `Bearer ${COZE_API_KEY}`,
    'Content-Type': 'application/json',
    'Accept': '*/*'
  };
};

module.exports = async (req, res) => {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // 处理OPTIONS请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 只允许GET请求
  if (req.method !== 'GET') {
    return res.status(405).json({ error: '只允许GET请求' });
  }

  try {
    const { conversation_id, chat_id } = req.query;

    if (!conversation_id || !chat_id) {
      return res.status(400).json({ error: "必须同时提供 'conversation_id' 和 'chat_id' 参数" });
    }

    console.log('📝 调用Message List API:', { conversation_id, chat_id });

    const response = await axios.get(`${COZE_API_BASE}/chat/message/list`, {
      headers: getCozeHeaders(),
      params: { conversation_id, chat_id }
    });
    
    console.log('📋 Message List API响应:', response.data);
    res.status(200).json(response.data);
  } catch (error) {
    console.error('❌ 调用 Coze API 失败:', error.response ? error.response.data : error.message);
    res.status(error.response?.status || 500).json({ 
      error: "调用 Coze API 失败", 
      details: error.response?.data || error.message 
    });
  }
}; 
// Coze聊天API - Vercel无服务器函数
const axios = require('axios');

// 从环境变量获取配置
const COZE_API_KEY = process.env.COZE_API_KEY || 'pat_jh83evgpcgz12NkqIbVDLqKp1KaBxK88ypjoI1rR9hjXwW4aKSSUKg9C8NPBA4q1';
const COZE_BOT_ID = process.env.COZE_BOT_ID || '7537689196866158618';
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
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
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
    const { user_id, query, stream = false, conversation_id, additional_messages = [], bot_id } = req.body;

    console.log('🔍 收到前端请求:', {
      user_id,
      query: query?.substring(0, 50) + '...',
      stream,
      conversation_id,
      bot_id
    });

    if (!user_id || !query) {
      return res.status(400).json({ error: "请求体中必须包含 'user_id' 和 'query'" });
    }

    // 使用前端传递的 bot_id，如果没有则使用默认值
    const targetBotId = bot_id || COZE_BOT_ID;

    // 构建请求 Coze API 的 payload
    const payload = {
      bot_id: targetBotId,
      user_id: user_id,
      stream: stream,
      additional_messages: [
        {
          content: query,
          content_type: "text",
          role: "user",
          type: "question"
        },
        ...additional_messages
      ],
      parameters: {}
    };

    // 如果提供了 conversation_id，则加入到 payload 中
    if (conversation_id) {
      payload.conversation_id = conversation_id;
    }

    console.log('🚀 发送请求到Coze API:', {
      url: `${COZE_API_BASE}/chat`,
      selectedBotId: targetBotId
    });

    const response = await axios.post(`${COZE_API_BASE}/chat`, payload, {
      headers: getCozeHeaders(),
      responseType: stream ? 'stream' : 'json'
    });

    console.log('📋 Coze API响应状态:', response.status);

    if (stream) {
      // 设置响应头，告诉客户端这是一个事件流
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      
      // 直接将 Coze API 的响应流管道连接到我们的响应体中
      response.data.pipe(res);
    } else {
      // 对于非流式响应，直接返回 JSON 数据
      res.status(200).json(response.data);
    }
  } catch (error) {
    console.error('❌ 调用 Coze API 失败:', error.response ? error.response.data : error.message);
    res.status(error.response?.status || 500).json({ 
      error: "调用 Coze API 失败", 
      details: error.response?.data || error.message 
    });
  }
}; 
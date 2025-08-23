// 有道翻译API - Vercel无服务器函数
const axios = require('axios');
const crypto = require('crypto');
const querystring = require('querystring');

// 从环境变量获取配置
const YOUDAO_APP_KEY = process.env.YOUDAO_APP_KEY || '';
const YOUDAO_APP_SECRET = process.env.YOUDAO_APP_SECRET || '';
const YOUDAO_API_BASE = 'https://openapi.youdao.com';

// 生成签名
const generateSign = (appKey, query, salt, appSecret) => {
  const curtime = Math.round(new Date().getTime() / 1000);
  const input = query.length <= 20 ? query : query.substring(0, 10) + query.length + query.substring(query.length - 10);
  const str = appKey + input + salt + curtime + appSecret;
  return crypto.createHash('sha256').update(str).digest('hex');
};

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
    const { q, from = 'auto', to = 'zh-CHS' } = req.body;
    
    if (!q) {
      return res.status(400).json({ error: '缺少翻译文本参数q' });
    }

    const salt = Date.now().toString();
    const curtime = Math.round(new Date().getTime() / 1000);
    
    const params = {
      q,
      from,
      to,
      appKey: YOUDAO_APP_KEY,
      salt,
      sign: generateSign(YOUDAO_APP_KEY, q, salt, YOUDAO_APP_SECRET),
      signType: 'v3',
      curtime
    };

    const response = await axios.post(`${YOUDAO_API_BASE}/api`, querystring.stringify(params), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    res.status(200).json(response.data);
  } catch (error) {
    console.error('❌ 有道翻译API调用失败:', error);
    res.status(error.response?.status || 500).json({ 
      error: "调用有道翻译API失败", 
      details: error.response?.data || error.message 
    });
  }
};
// 有道翻译API - Vercel无服务器函数
const crypto = require('crypto');
const axios = require('axios');

// 从环境变量获取配置
const YOUDAO_APP_ID = process.env.YOUDAO_APP_ID || '4b5c8c8c8c8c8c8c';
const YOUDAO_APP_KEY = process.env.YOUDAO_APP_KEY || '4b5c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c';

// 生成签名
const generateSignature = (q, salt, curtime) => {
  const input = YOUDAO_APP_ID + truncate(q) + salt + curtime + YOUDAO_APP_KEY;
  return crypto.createHash('sha256').update(input).digest('hex');
};

// 截取字符串
const truncate = (q) => {
  const len = q.length;
  if (len <= 20) return q;
  return q.substring(0, 10) + len + q.substring(len - 10);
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
    const { text, from = 'auto', to = 'en' } = req.body;

    if (!text) {
      return res.status(400).json({ error: '缺少要翻译的文本' });
    }

    console.log('🌐 有道翻译请求:', {
      text: text.substring(0, 50) + '...',
      from,
      to
    });

    const salt = Date.now().toString();
    const curtime = Math.round(new Date().getTime() / 1000).toString();
    const sign = generateSignature(text, salt, curtime);

    const params = {
      q: text,
      from: from,
      to: to,
      appKey: YOUDAO_APP_ID,
      salt: salt,
      sign: sign,
      signType: 'v3',
      curtime: curtime
    };

    console.log('🚀 发送请求到有道翻译API');

    const response = await axios.post('https://openapi.youdao.com/api', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    console.log('📋 有道翻译API响应状态:', response.status);

    if (response.data && response.data.translation) {
      res.status(200).json({
        success: true,
        translation: response.data.translation[0],
        original: text,
        from: response.data.l || from,
        to: to
      });
    } else {
      throw new Error('翻译结果为空');
    }

  } catch (error) {
    console.error('❌ 有道翻译API调用失败:', error.response ? error.response.data : error.message);
    res.status(error.response?.status || 500).json({ 
      error: "有道翻译API调用失败", 
      details: error.response?.data || error.message 
    });
  }
}; 
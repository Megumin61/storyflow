// LiblibAI图像生成API - Vercel无服务器函数
const axios = require('axios');

// 从环境变量获取配置
const LIBLIB_API_KEY = process.env.LIBLIB_API_KEY || 'sk-1234567890abcdef';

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
    const { prompt, negative_prompt, width = 1024, height = 1024, steps = 20, cfg_scale = 7 } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: '缺少提示词参数' });
    }

    console.log('🎨 LiblibAI图像生成请求:', {
      prompt: prompt.substring(0, 50) + '...',
      width,
      height,
      steps,
      cfg_scale
    });

    const payload = {
      prompt: prompt,
      negative_prompt: negative_prompt || '',
      width: width,
      height: height,
      steps: steps,
      cfg_scale: cfg_scale,
      sampler_name: 'DPM++ 2M Karras',
      model_name: 'realisticVisionV51_v51VAE'
    };

    console.log('🚀 发送请求到LiblibAI API');

    const response = await axios.post('https://openapi.liblibai.cloud/v1/generation', payload, {
      headers: {
        'Authorization': `Bearer ${LIBLIB_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('📋 LiblibAI API响应状态:', response.status);

    if (response.data && response.data.data && response.data.data.images) {
      res.status(200).json({
        success: true,
        images: response.data.data.images,
        task_id: response.data.data.task_id
      });
    } else {
      throw new Error('API返回结果格式不正确');
    }

  } catch (error) {
    console.error('❌ LiblibAI API调用失败:', error.response ? error.response.data : error.message);
    res.status(error.response?.status || 500).json({ 
      error: "LiblibAI API调用失败", 
      details: error.response?.data || error.message 
    });
  }
}; 
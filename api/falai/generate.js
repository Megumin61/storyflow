// FalAI图像生成API - Vercel无服务器函数
const { fal } = require('@fal-ai/client');

// 从环境变量获取配置
const FAL_API_KEY = process.env.FAL_API_KEY || '8b2fefdb-1e6e-43df-8a8c-3c4054cbc942';
const FAL_API_SECRET = process.env.FAL_API_SECRET || '2e522954aebefe7cd2860b47b09cecdd';

// 初始化fal.ai客户端
fal.config({
  credentials: `${FAL_API_KEY}:${FAL_API_SECRET}`
});

// 公开可访问的风格图片URL
const STYLE_URLS = {
  style1: "https://storyboard-1304373505.cos.ap-guangzhou.myqcloud.com/style1.png",
  style2: "https://storyboard-1304373505.cos.ap-guangzhou.myqcloud.com/style2.png",
  style3: "https://storyboard-1304373505.cos.ap-guangzhou.myqcloud.com/style3.png",
  style4: "https://storyboard-1304373505.cos.ap-guangzhou.myqcloud.com/style4.png"
};

// 获取风格图像URL
const getStyleImageUrl = (styleName = 'style1') => {
  return STYLE_URLS[styleName] || STYLE_URLS.style1;
};

// 预加载图像
const preloadImage = (imageUrl) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = imageUrl;
  });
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
    const { prompt, imageUrl, modelType = 'generate', style = 'style1' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: '缺少提示词参数' });
    }

    console.log('🎨 FalAI图像生成请求:', {
      prompt: prompt.substring(0, 50) + '...',
      modelType,
      style,
      hasImageUrl: !!imageUrl
    });

    // 添加指定的前缀
    const finalPrompt = `Don't reference the characters in the image, only reference the style of the image, generate a single storyboard frame for me(Do not have an outer frame around the image): ${prompt}`;
    
    console.log('🎯 最终英文提示词:', finalPrompt);

    // 构建请求参数
    const input = {
      prompt: finalPrompt,
      image_url: imageUrl || getStyleImageUrl(style),
      aspect_ratio: "16:9",
      sync_mode: true
    };

    console.log('🚀 发送请求到FalAI API');

    // 使用queue.submit方法调用API
    const { request_id } = await fal.queue.submit("fal-ai/flux-pro/kontext", {
      input: input
    });

    console.log('📋 FalAI请求已提交，请求ID:', request_id);

    // 轮询获取结果
    let result = null;
    let attempts = 0;
    const maxAttempts = 120;
    const pollInterval = 500;
    let lastStatus = "";

    while (attempts < maxAttempts) {
      attempts++;

      // 获取请求状态
      const status = await fal.queue.status("fal-ai/flux-pro/kontext", {
        requestId: request_id,
        logs: true
      });

      // 只有状态变化时才打印日志
      if (status.status !== lastStatus) {
        console.log(`🔄 FalAI状态检查 (${attempts}/${maxAttempts}):`, status.status);
        lastStatus = status.status;
      }

      if (status.status === "COMPLETED") {
        // 获取结果
        result = await fal.queue.result("fal-ai/flux-pro/kontext", {
          requestId: request_id
        });
        break;
      } else if (status.status === "FAILED") {
        throw new Error(`API请求失败: ${status.error || "未知错误"}`);
      }

      // 等待指定时间再次检查
      await new Promise(resolve => setTimeout(resolve, pollInterval));
    }

    if (!result) {
      throw new Error('API请求超时');
    }

    console.log('✅ FalAI图像生成完成');

    // 处理返回结果
    if (result && result.data && result.data.images && result.data.images.length > 0 && result.data.images[0].url) {
      const resultImageUrl = result.data.images[0].url;

      // 返回结果
      res.status(200).json({
        data: {
          images: [resultImageUrl]
        },
        referenceImageUrl: imageUrl || getStyleImageUrl(style),
        originalImageUrl: imageUrl
      });
    } else {
      console.error('API返回结果格式不正确:', result);
      throw new Error('API返回结果中没有图像URL');
    }
  } catch (error) {
    console.error('❌ FalAI API调用失败:', error.message);
    res.status(500).json({ 
      error: "FalAI API调用失败", 
      details: error.message 
    });
  }
}; 
// Coze服务健康检查API - Vercel无服务器函数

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
    // 简单的健康检查
    res.status(200).json({
      code: 0,
      msg: "Coze API 服务运行正常",
      data: {
        status: "healthy",
        timestamp: new Date().toISOString(),
        version: "1.0.0"
      }
    });
  } catch (error) {
    console.error('❌ 健康检查失败:', error);
    res.status(500).json({ 
      code: -1,
      msg: "服务异常", 
      data: null 
    });
  }
}; 
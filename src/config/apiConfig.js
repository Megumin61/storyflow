// API配置文件 - 支持开发和生产环境

// 判断是否为开发环境
const isDevelopment = process.env.NODE_ENV === 'development';

// 判断是否为Vercel部署环境
const isVercel = process.env.VERCEL === '1' || window.location.hostname.includes('vercel.app');

// 获取API基础URL
const getApiBaseUrl = () => {
  if (isDevelopment && !isVercel) {
    // 本地开发环境：使用独立的API服务器
    return 'http://localhost:3003';
  } else {
    // 生产环境或Vercel部署：使用相对路径，Vercel会自动路由到API函数
    return '';
  }
};

const API_CONFIG = {
  // API基础URL
  BASE_URL: getApiBaseUrl(),
  
  // Coze API配置
  COZE: {
    CHAT_URL: '/api/coze/chat',
    RETRIEVE_URL: '/api/coze/chat/retrieve', // 这会通过vercel.json重写到/api/coze/retrieve
    MESSAGE_LIST_URL: '/api/coze/chat/message/list', // 这会通过vercel.json重写到/api/coze/message-list
    HEALTH_URL: '/api/coze/health',
    
    // Bot配置
    BOTS: {
      DEFAULT: '7537689196866158618',
      STORY_SCRIPT: '7538458406407913522',
      STORY_SPLIT: '7540134398662967296',
      SCENE_EXPLORATION: '7540193191904690228',
      VISUAL_PROMPT: '7526396752845963291'
    }
  },
  
  // LiblibAI配置
  LIBLIB: {
    TEXT2IMAGE_URL: '/api/liblib/v1/ai/image/text2image'
  },
  
  // 有道翻译配置
  YOUDAO: {
    TRANSLATE_URL: '/api/youdao/api'
  },
  
  // FAL.AI配置
  FALAI: {
    PROXY_URL: '/api/falai/proxy'
  },
  
  // 超时配置
  TIMEOUT: {
    DEFAULT: 30000, // 30秒
    LONG_RUNNING: 60000, // 60秒
    HEALTH_CHECK: 5000 // 5秒
  },
  
  // 重试配置
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000 // 1秒
  }
};

export default API_CONFIG; 
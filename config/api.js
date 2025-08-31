// config/api.js
// API配置文件

// 环境配置
const ENV = {
  DEV: 'development',
  PROD: 'production'
};

// 当前环境
const CURRENT_ENV = ENV.DEV; // 开发环境

// API基础地址配置
const API_CONFIG = {
  [ENV.DEV]: {
    baseUrl: 'http://192.168.3.56:3000', // 使用本机实际IP地址
    backupUrl: 'http://127.0.0.1:3000', // 备用地址
    timeout: 60000, // 增加到60秒，避免超时
    retryCount: 3, // 重试次数
    retryDelay: 2000 // 重试延迟增加到2秒
  },
  [ENV.PROD]: {
    baseUrl: 'https://your-production-api.com',
    timeout: 30000
  }
};

// 获取当前环境的API配置
const getApiConfig = () => {
  return API_CONFIG[CURRENT_ENV];
};

// API端点
const API_ENDPOINTS = {
  CHAT: '/chat',
  PING: '/ping',
  HEALTH: '/health'
};

// 构建完整的API URL
const buildApiUrl = (endpoint) => {
  const config = getApiConfig();
  return `${config.baseUrl}${endpoint}`;
};

// 构建备用API URL
const buildBackupApiUrl = (endpoint) => {
  const config = getApiConfig();
  if (config.backupUrl) {
    return `${config.backupUrl}${endpoint}`;
  }
  return buildApiUrl(endpoint);
};

// 网络请求工具函数
const requestWithRetry = async (url, options, retryCount = 3) => {
  const config = getApiConfig();
  
  for (let i = 0; i < retryCount; i++) {
    try {
      const response = await new Promise((resolve, reject) => {
        wx.request({
          url,
          ...options,
          timeout: config.timeout,
          success: resolve,
          fail: reject
        });
      });
      
      if (response.statusCode === 200) {
        return response;
      }
      
      // 如果不是200状态码，抛出错误
      throw new Error(`HTTP ${response.statusCode}`);
      
    } catch (error) {
      console.log(`请求失败 (第${i + 1}次尝试):`, error);
      
      if (i === retryCount - 1) {
        // 最后一次尝试失败
        throw error;
      }
      
      // 等待后重试
      await new Promise(resolve => setTimeout(resolve, config.retryDelay));
    }
  }
};

module.exports = {
  ENV,
  CURRENT_ENV,
  getApiConfig,
  API_ENDPOINTS,
  buildApiUrl,
  buildBackupApiUrl,
  requestWithRetry
}; 
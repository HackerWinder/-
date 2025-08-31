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
    timeout: 20000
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

module.exports = {
  ENV,
  CURRENT_ENV,
  getApiConfig,
  API_ENDPOINTS,
  buildApiUrl,
  buildBackupApiUrl
}; 
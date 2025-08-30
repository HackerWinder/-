const redis = require('redis');

// Redis 连接配置
const redisConfig = {
  socket: {
    host: 'localhost',
    port: 6379,
  },
  // 如果有密码，取消注释下面这行
  // password: 'your_redis_password',
  retry_strategy: function(options) {
    if (options.error && options.error.code === 'ECONNREFUSED') {
      // 连接被拒绝，5秒后重试
      return Math.min(options.attempt * 100, 3000);
    }
    // 重连延迟
    return Math.min(options.attempt * 100, 3000);
  }
};

// 创建 Redis 客户端
const client = redis.createClient(redisConfig);

// 连接事件处理
client.on('connect', () => {
  console.log('✅ Redis 连接成功');
});

client.on('error', (err) => {
  console.error('❌ Redis 连接错误:', err);
});

client.on('ready', () => {
  console.log('🚀 Redis 客户端就绪');
});

client.on('end', () => {
  console.log('🔌 Redis 连接已关闭');
});

// 测试连接函数
const testConnection = async () => {
  try {
    // 确保客户端已连接
    if (!client.isOpen) {
      await client.connect();
    }
    
    await client.set('test_key', 'test_value');
    const result = await client.get('test_key');
    await client.del('test_key');
    return result === 'test_value';
  } catch (error) {
    console.error('Redis 连接测试失败:', error);
    return false;
  }
};

module.exports = {
  client,
  testConnection
}; 
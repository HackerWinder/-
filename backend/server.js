const express = require('express');
const cors = require('cors');
const { client, testConnection } = require('./config/redis');
const { testConnection: testDbConnection, initDatabase, closePool } = require('./config/db');
const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.get('/ping', (req, res) => {
  res.json({ message: 'pong' });
});

// 健康检查API
app.get('/health', async (req, res) => {
  const healthStatus = {
    timestamp: new Date().toISOString(),
    status: 'healthy',
    services: {}
  };

  try {
    // 检查Redis状态
    try {
      if (client.isOpen) {
        await client.ping();
        healthStatus.services.redis = { status: 'healthy', message: '连接正常' };
      } else {
        healthStatus.services.redis = { status: 'unhealthy', message: '连接已关闭' };
        healthStatus.status = 'degraded';
      }
    } catch (error) {
      healthStatus.services.redis = { status: 'unhealthy', message: error.message };
      healthStatus.status = 'degraded';
    }

    // 检查MySQL状态
    try {
      const isConnected = await testDbConnection();
      if (isConnected) {
        healthStatus.services.mysql = { status: 'healthy', message: '连接正常' };
      } else {
        healthStatus.services.mysql = { status: 'unhealthy', message: '连接失败' };
        healthStatus.status = 'degraded';
      }
    } catch (error) {
      healthStatus.services.mysql = { status: 'unhealthy', message: error.message };
      healthStatus.status = 'degraded';
    }

    // 检查Dify状态
    try {
      const { testDifyConnection } = require('./config/dify');
      const difyResult = await testDifyConnection();
      if (difyResult.success) {
        healthStatus.services.dify = { status: 'healthy', message: 'API连接正常' };
      } else {
        healthStatus.services.dify = { status: 'unhealthy', message: difyResult.error };
        healthStatus.status = 'degraded';
      }
    } catch (error) {
      healthStatus.services.dify = { status: 'unhealthy', message: error.message };
      healthStatus.status = 'degraded';
    }

    // 设置响应状态码
    const statusCode = healthStatus.status === 'healthy' ? 200 : 503;
    res.status(statusCode).json(healthStatus);

  } catch (error) {
    healthStatus.status = 'unhealthy';
    healthStatus.error = error.message;
    res.status(503).json(healthStatus);
  }
});

// Redis 测试 API
app.get('/redis-test', async (req, res) => {
  try {
    const isConnected = await testConnection();
    if (isConnected) {
      res.json({
        success: true,
        message: 'Redis 连接测试成功',
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Redis 连接测试失败',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Redis 测试出错: ' + error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// MySQL 测试 API
app.get('/db-test', async (req, res) => {
  try {
    const isConnected = await testDbConnection();
    if (isConnected) {
      res.json({
        success: true,
        message: 'MySQL 数据库连接测试成功',
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'MySQL 数据库连接测试失败',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'MySQL 测试出错: ' + error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Dify API 测试
app.get('/dify-test', async (req, res) => {
  try {
    const { testDifyConnection } = require('./config/dify');
    const result = await testDifyConnection();
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        test_response: result.test_response,
        config_status: result.config_status,
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.error,
        config_status: result.config_status,
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Dify 测试出错: ' + error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// 聊天API（模拟返回）
app.post('/chat', async (req, res) => {
  try {
    const { message, userId = 'default_user' } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: '消息不能为空',
        timestamp: new Date().toISOString()
      });
    }

    // 确保Redis客户端已连接
    if (!client.isOpen) {
      try {
        await client.connect();
      } catch (error) {
        console.log('❌ Redis连接失败:', error.message);
        // 继续执行，使用内存存储
      }
    }

    // 生成会话键
    const sessionKey = `session:${userId}`;
    
    // 获取现有会话上下文
    let sessionContext = [];
    try {
      const existingContext = await client.get(sessionKey);
      if (existingContext) {
        sessionContext = JSON.parse(existingContext);
      }
    } catch (error) {
      console.log('⚠️ 获取会话上下文失败，使用空上下文:', error.message);
      sessionContext = [];
    }

    // 添加用户消息到会话上下文
    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };
    
    sessionContext.push(userMessage);
    
    // 限制会话上下文长度（保留最近10条消息）
    if (sessionContext.length > 10) {
      sessionContext = sessionContext.slice(-10);
    }
    
    // 保存会话上下文到Redis
    try {
      await client.setEx(sessionKey, 3600, JSON.stringify(sessionContext)); // 1小时过期
      console.log(`✅ 用户 ${userId} 会话上下文已保存到Redis`);
    } catch (error) {
      console.log('⚠️ 保存会话上下文失败:', error.message);
      // 继续执行，不影响对话
    }

    // 调用 Dify API 获取智能回复
    let aiResponse = "AI: 我是智能客服，请问有什么可以帮您？"; // 默认回复
    let difyStatus = 'success';
    let difyError = null;
    
    try {
      const { callDifyWorkflow } = require('./config/dify');
      
      // 准备发送给 Dify 的上下文（只发送最近5条消息）
      const difyContext = sessionContext.slice(-5).map(msg => 
        `${msg.role === 'user' ? '用户' : 'AI'}: ${msg.content}`
      );
      
      console.log('🤖 调用 Dify API，消息:', message);
      console.log('📝 发送上下文:', difyContext);
      
      // 设置超时处理
      const difyPromise = callDifyWorkflow(message, difyContext);
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Dify API 请求超时')), 15000); // 15秒超时
      });
      
      const difyResult = await Promise.race([difyPromise, timeoutPromise]);
      
      console.log('📊 Dify API 调用结果:', difyResult);
      
      if (difyResult.success) {
        aiResponse = difyResult.message;
        console.log('✅ Dify API 调用成功，回复:', aiResponse);
      } else {
        console.log('❌ Dify API 调用失败:', difyResult.error);
        difyStatus = 'failed';
        difyError = difyResult.error;
        // 使用更友好的降级回复
        aiResponse = "抱歉，AI服务暂时不可用。我是您的专属客服助手，可以为您提供基础的房地产咨询服务。请问您需要了解什么？";
      }
      
    } catch (error) {
      console.log('❌ 调用 Dify API 异常:', error.message);
      difyStatus = 'error';
      difyError = error.message;
      
      // 根据错误类型提供不同的降级回复
      if (error.message.includes('超时')) {
        aiResponse = "抱歉，AI服务响应较慢。我是您的专属客服助手，可以为您提供基础的房地产咨询服务。请问您需要了解什么？";
      } else if (error.message.includes('网络') || error.message.includes('连接')) {
        aiResponse = "网络连接异常，AI服务暂时不可用。我是您的专属客服助手，可以为您提供基础的房地产咨询服务。请问您需要了解什么？";
      } else {
        aiResponse = "AI服务暂时不可用。我是您的专属客服助手，可以为您提供基础的房地产咨询服务。请问您需要了解什么？";
      }
    }
    
    // 添加AI回复到会话上下文
    const aiMessage = {
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date().toISOString()
    };
    
    sessionContext.push(aiMessage);
    
    // 更新Redis中的会话上下文
    try {
      await client.setEx(sessionKey, 3600, JSON.stringify(sessionContext));
    } catch (error) {
      console.log('⚠️ 更新AI回复到会话上下文失败:', error.message);
      // 继续执行，不影响对话
    }
    
    // 存储聊天日志到MySQL
    try {
      const { executeQuery } = require('./config/db');
      const insertChatLog = `
        INSERT INTO chat_logs (user_id, user_message, ai_response, session_id, dify_status, dify_error) 
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      
      await executeQuery(insertChatLog, [
        userId,
        message,
        aiResponse,
        sessionKey,
        difyStatus,
        difyError
      ]);
      
      console.log(`✅ 用户 ${userId} 聊天日志已保存到MySQL`);
    } catch (error) {
      console.log('⚠️ 保存聊天日志到MySQL失败:', error.message);
      // 继续执行，不影响对话
    }
    
    res.json({
      success: true,
      message: aiResponse,
      timestamp: new Date().toISOString(),
      sessionLength: sessionContext.length,
      difyStatus: difyStatus,
      difyError: difyError
    });
    
  } catch (error) {
    console.error('Chat API 错误:', error);
    
    // 根据错误类型返回不同的错误信息
    let errorMessage = '服务器内部错误';
    let statusCode = 500;
    
    if (error.code === 'ECONNREFUSED') {
      errorMessage = '服务暂时不可用，请稍后再试';
      statusCode = 503;
    } else if (error.code === 'ETIMEDOUT') {
      errorMessage = '请求超时，请稍后再试';
      statusCode = 408;
    } else if (error.message.includes('Redis')) {
      errorMessage = '会话服务暂时不可用，但对话可以继续';
      statusCode = 200; // 降级为成功，但提示服务状态
    }
    
    res.status(statusCode).json({
      success: false,
      message: errorMessage,
      timestamp: new Date().toISOString(),
      error: error.message
    });
  }
});

// 启动服务器
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`服务器也运行在 http://192.168.3.56:${PORT}`);
  console.log('按 Ctrl+C 停止服务器');
  
  // 初始化数据库
  try {
    console.log('🔄 正在初始化数据库...');
    await initDatabase();
    console.log('✅ 数据库初始化完成');
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error.message);
  }
});

// 优雅关闭
process.on('SIGINT', async () => {
  console.log('\n正在关闭服务器...');
  try {
    if (client.isOpen) {
      await client.quit();
    }
    await closePool();
  } catch (error) {
    console.log('关闭连接时出错:', error.message);
  }
  process.exit(0);
}); 
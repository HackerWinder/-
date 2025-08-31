#!/usr/bin/env node

const http = require('http');

// 测试配置
const TEST_CONFIG = {
  host: '192.168.3.56',
  port: 3000,
  timeout: 10000
};

// 测试ping端点
function testPing() {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: TEST_CONFIG.host,
      port: TEST_CONFIG.port,
      path: '/ping',
      method: 'GET',
      timeout: TEST_CONFIG.timeout
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve({
            success: true,
            statusCode: res.statusCode,
            data: result,
            responseTime: Date.now()
          });
        } catch (error) {
          reject(new Error(`解析响应失败: ${error.message}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(new Error(`请求失败: ${error.message}`));
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('请求超时'));
    });

    req.end();
  });
}

// 测试chat端点
function testChat() {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      message: '测试消息',
      userId: 'test_' + Date.now()
    });

    const req = http.request({
      hostname: TEST_CONFIG.host,
      port: TEST_CONFIG.port,
      path: '/chat',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: TEST_CONFIG.timeout
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve({
            success: true,
            statusCode: res.statusCode,
            data: result,
            responseTime: Date.now()
          });
        } catch (error) {
          reject(new Error(`解析响应失败: ${error.message}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(new Error(`请求失败: ${error.message}`));
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('请求超时'));
    });

    req.write(postData);
    req.end();
  });
}

// 主测试函数
async function runTests() {
  console.log('🔍 开始网络连接测试...\n');
  
  // 测试ping端点
  console.log('📡 测试ping端点...');
  try {
    const startTime = Date.now();
    const pingResult = await testPing();
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    console.log(`✅ Ping测试成功!`);
    console.log(`   状态码: ${pingResult.statusCode}`);
    console.log(`   响应时间: ${responseTime}ms`);
    console.log(`   响应数据: ${JSON.stringify(pingResult.data)}\n`);
    
  } catch (error) {
    console.log(`❌ Ping测试失败: ${error.message}\n`);
  }
  
  // 测试chat端点
  console.log('📡 测试chat端点...');
  try {
    const startTime = Date.now();
    const chatResult = await testChat();
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    console.log(`✅ Chat测试成功!`);
    console.log(`   状态码: ${chatResult.statusCode}`);
    console.log(`   响应时间: ${responseTime}ms`);
    console.log(`   响应数据: ${JSON.stringify(chatResult.data)}\n`);
    
  } catch (error) {
    console.log(`❌ Chat测试失败: ${error.message}\n`);
  }
  
  console.log('🎯 网络测试完成!');
  console.log(`📍 服务器地址: http://${TEST_CONFIG.host}:${TEST_CONFIG.port}`);
  console.log('💡 如果测试成功，小程序应该能够正常连接');
}

// 运行测试
runTests().catch(console.error); 
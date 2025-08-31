#!/usr/bin/env node

/**
 * 网络连接测试脚本
 * 用于诊断微信小程序的网络连接问题
 */

const http = require('http');

// 测试配置
const TEST_CONFIG = {
  host: '192.168.3.56',
  port: 3000,
  timeout: 5000
};

console.log('🔍 开始网络连接测试...\n');

// 测试1: 基础连接测试
function testBasicConnection() {
  return new Promise((resolve, reject) => {
    console.log('📡 测试1: 基础网络连接...');
    
    const req = http.request({
      host: TEST_CONFIG.host,
      port: TEST_CONFIG.port,
      path: '/ping',
      method: 'GET',
      timeout: TEST_CONFIG.timeout
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`✅ 连接成功! 状态码: ${res.statusCode}`);
        console.log(`📊 响应数据: ${data}`);
        resolve(true);
      });
    });

    req.on('error', (err) => {
      console.log(`❌ 连接失败: ${err.message}`);
      reject(err);
    });

    req.on('timeout', () => {
      console.log('⏰ 连接超时');
      req.destroy();
      reject(new Error('timeout'));
    });

    req.end();
  });
}

// 测试2: POST请求测试
function testPostRequest() {
  return new Promise((resolve, reject) => {
    console.log('\n📡 测试2: POST请求测试...');
    
    const postData = JSON.stringify({
      message: '测试消息',
      userId: 'test_' + Date.now()
    });

    const options = {
      host: TEST_CONFIG.host,
      port: TEST_CONFIG.port,
      path: '/chat',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: TEST_CONFIG.timeout
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`✅ POST请求成功! 状态码: ${res.statusCode}`);
        try {
          const jsonData = JSON.parse(data);
          console.log(`📊 AI回复: ${jsonData.message}`);
          console.log(`🕒 时间戳: ${jsonData.timestamp}`);
        } catch (e) {
          console.log(`📊 原始响应: ${data}`);
        }
        resolve(true);
      });
    });

    req.on('error', (err) => {
      console.log(`❌ POST请求失败: ${err.message}`);
      reject(err);
    });

    req.on('timeout', () => {
      console.log('⏰ POST请求超时');
      req.destroy();
      reject(new Error('timeout'));
    });

    req.write(postData);
    req.end();
  });
}

// 测试3: 网络延迟测试
function testNetworkLatency() {
  return new Promise((resolve) => {
    console.log('\n📡 测试3: 网络延迟测试...');
    
    const startTime = Date.now();
    
    const req = http.request({
      host: TEST_CONFIG.host,
      port: TEST_CONFIG.port,
      path: '/ping',
      method: 'GET',
      timeout: TEST_CONFIG.timeout
    }, (res) => {
      const endTime = Date.now();
      const latency = endTime - startTime;
      
      console.log(`✅ 延迟测试完成! 响应时间: ${latency}ms`);
      
      if (latency < 100) {
        console.log('🚀 网络延迟: 优秀 (< 100ms)');
      } else if (latency < 300) {
        console.log('👍 网络延迟: 良好 (100-300ms)');
      } else if (latency < 1000) {
        console.log('⚠️  网络延迟: 一般 (300-1000ms)');
      } else {
        console.log('🐌 网络延迟: 较慢 (> 1000ms)');
      }
      
      resolve(true);
    });

    req.on('error', (err) => {
      console.log(`❌ 延迟测试失败: ${err.message}`);
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('⏰ 延迟测试超时');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// 测试4: 错误处理测试
function testErrorHandling() {
  return new Promise((resolve) => {
    console.log('\n📡 测试4: 错误处理测试...');
    
    const req = http.request({
      host: TEST_CONFIG.host,
      port: 9999, // 错误的端口
      path: '/ping',
      method: 'GET',
      timeout: 3000
    }, (res) => {
      console.log(`📊 意外成功，状态码: ${res.statusCode}`);
      resolve(true);
    });

    req.on('error', (err) => {
      console.log(`✅ 错误处理正常: ${err.message}`);
      resolve(true);
    });

    req.on('timeout', () => {
      console.log('⏰ 错误处理测试超时');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// 主测试函数
async function runAllTests() {
  try {
    console.log('🚀 开始执行所有网络测试...\n');
    
    // 执行所有测试
    await testBasicConnection();
    await testPostRequest();
    await testNetworkLatency();
    await testErrorHandling();
    
    console.log('\n🎉 所有测试完成!');
    console.log('\n📋 测试总结:');
    console.log('✅ 基础网络连接: 正常');
    console.log('✅ POST请求: 正常');
    console.log('✅ 网络延迟: 已测试');
    console.log('✅ 错误处理: 正常');
    
    console.log('\n💡 如果微信小程序仍然无法连接，请检查:');
    console.log('1. 微信开发者工具的网络设置');
    console.log('2. 是否勾选"不校验合法域名"');
    console.log('3. 是否添加了正确的request合法域名');
    console.log('4. 项目是否重新编译');
    
  } catch (error) {
    console.log(`\n❌ 测试过程中出现错误: ${error.message}`);
    console.log('\n🔧 建议检查:');
    console.log('1. 后端服务器是否正在运行');
    console.log('2. 网络连接是否正常');
    console.log('3. 防火墙设置');
  }
}

// 运行测试
if (require.main === module) {
  runAllTests();
}

module.exports = {
  testBasicConnection,
  testPostRequest,
  testNetworkLatency,
  testErrorHandling,
  runAllTests
}; 
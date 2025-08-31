#!/usr/bin/env node

/**
 * 微信小程序网络问题快速修复脚本
 * 用于诊断和修复网络连接问题
 */

const http = require('http');
const { exec } = require('child_process');

console.log('🔧 微信小程序网络问题快速修复工具\n');

// 配置信息
const CONFIG = {
  host: '192.168.3.56',
  port: 3000,
  timeout: 5000
};

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// 测试1: 检查端口是否被占用
function checkPortUsage() {
  return new Promise((resolve) => {
    log('📡 测试1: 检查端口占用情况...', 'blue');
    
    exec(`lsof -i :${CONFIG.port}`, (error, stdout, stderr) => {
      if (error) {
        log('❌ 端口检查失败', 'red');
        resolve(false);
        return;
      }
      
      if (stdout.trim()) {
        log('✅ 端口被占用，说明服务正在运行', 'green');
        log(`📊 端口使用情况:\n${stdout}`, 'cyan');
        resolve(true);
      } else {
        log('❌ 端口未被占用，服务可能未启动', 'red');
        resolve(false);
      }
    });
  });
}

// 测试2: 测试网络连接
function testNetworkConnection() {
  return new Promise((resolve, reject) => {
    log('\n📡 测试2: 测试网络连接...', 'blue');
    
    const req = http.request({
      host: CONFIG.host,
      port: CONFIG.port,
      path: '/ping',
      method: 'GET',
      timeout: CONFIG.timeout
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        log('✅ 网络连接测试成功!', 'green');
        log(`📊 状态码: ${res.statusCode}`, 'cyan');
        log(`📊 响应数据: ${data}`, 'cyan');
        resolve(true);
      });
    });

    req.on('error', (err) => {
      log(`❌ 网络连接失败: ${err.message}`, 'red');
      reject(err);
    });

    req.on('timeout', () => {
      log('⏰ 网络连接超时', 'yellow');
      req.destroy();
      reject(new Error('timeout'));
    });

    req.end();
  });
}

// 测试3: 测试API功能
function testAPIFunctionality() {
  return new Promise((resolve, reject) => {
    log('\n📡 测试3: 测试API功能...', 'blue');
    
    const postData = JSON.stringify({
      message: '测试消息',
      userId: 'test_' + Date.now()
    });

    const options = {
      host: CONFIG.host,
      port: CONFIG.port,
      path: '/chat',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: CONFIG.timeout
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        log('✅ API功能测试成功!', 'green');
        log(`📊 状态码: ${res.statusCode}`, 'cyan');
        try {
          const jsonData = JSON.parse(data);
          log(`📊 AI回复: ${jsonData.message}`, 'cyan');
          log(`📊 时间戳: ${jsonData.timestamp}`, 'cyan');
        } catch (e) {
          log(`📊 原始响应: ${data}`, 'cyan');
        }
        resolve(true);
      });
    });

    req.on('error', (err) => {
      log(`❌ API功能测试失败: ${err.message}`, 'red');
      reject(err);
    });

    req.on('timeout', () => {
      log('⏰ API功能测试超时', 'yellow');
      req.destroy();
      reject(new Error('timeout'));
    });

    req.write(postData);
    req.end();
  });
}

// 生成修复建议
function generateFixSuggestions() {
  log('\n🔧 修复建议:', 'magenta');
  log('=' * 50, 'magenta');
  
  log('\n📱 微信开发者工具配置:', 'yellow');
  log('1. 点击右上角"详情"按钮', 'cyan');
  log('2. 在"服务器域名"部分:', 'cyan');
  log('   - 添加request合法域名: http://192.168.3.56:3000', 'cyan');
  log('3. 在"本地设置"部分:', 'cyan');
  log('   - ✅ 必须勾选: "不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书"', 'cyan');
  
  log('\n🔄 后续操作:', 'yellow');
  log('1. 保存配置', 'cyan');
  log('2. 清除缓存: 工具 → 清除缓存 → 清除全部缓存', 'cyan');
  log('3. 重新编译项目', 'cyan');
  log('4. 测试AI客服功能', 'cyan');
  
  log('\n🚨 关键提醒:', 'red');
  log('"不校验合法域名"是开发环境必须勾选的设置！', 'red');
  log('这个设置允许微信小程序访问本地IP地址', 'red');
}

// 主函数
async function main() {
  try {
    log('🚀 开始网络问题诊断...\n', 'green');
    
    // 执行所有测试
    const portOk = await checkPortUsage();
    const networkOk = await testNetworkConnection();
    const apiOk = await testAPIFunctionality();
    
    // 生成测试报告
    log('\n📋 测试报告:', 'magenta');
    log('=' * 30, 'magenta');
    log(`端口检查: ${portOk ? '✅ 通过' : '❌ 失败'}`, portOk ? 'green' : 'red');
    log(`网络连接: ${networkOk ? '✅ 通过' : '❌ 失败'}`, networkOk ? 'green' : 'red');
    log(`API功能: ${apiOk ? '✅ 通过' : '❌ 失败'}`, apiOk ? 'green' : 'red');
    
    if (portOk && networkOk && apiOk) {
      log('\n🎉 所有测试通过！', 'green');
      log('后端服务运行正常，问题在于微信小程序配置', 'cyan');
      generateFixSuggestions();
    } else {
      log('\n❌ 发现问题！', 'red');
      if (!portOk) {
        log('端口未被占用，请启动后端服务', 'red');
        log('运行命令: cd backend && node server.js', 'yellow');
      }
      if (!networkOk) {
        log('网络连接失败，请检查网络设置', 'red');
      }
      if (!apiOk) {
        log('API功能异常，请检查后端代码', 'red');
      }
    }
    
  } catch (error) {
    log(`\n❌ 测试过程中出现错误: ${error.message}`, 'red');
    log('\n🔧 建议检查:', 'yellow');
    log('1. 后端服务器是否正在运行', 'cyan');
    log('2. 网络连接是否正常', 'cyan');
    log('3. 防火墙设置', 'cyan');
  }
}

// 运行主函数
if (require.main === module) {
  main();
}

module.exports = {
  checkPortUsage,
  testNetworkConnection,
  testAPIFunctionality,
  generateFixSuggestions
}; 
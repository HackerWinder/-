#!/usr/bin/env node

/**
 * Dify网络连接问题诊断和修复脚本
 * 用于解决智能客服的网络连接问题
 */

const axios = require('axios');
const http = require('http');
const { exec } = require('child_process');

console.log('🔧 Dify网络连接问题诊断和修复工具\n');

// 配置信息
const CONFIG = {
  difyUrl: 'https://cloud.dify.ai',
  difyApiUrl: 'https://cloud.dify.ai/v1/chat-messages',
  localServer: 'http://192.168.3.56:3000',
  timeout: 10000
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

// 测试1: 检查DNS解析
async function checkDNSResolution() {
  log('📡 测试1: 检查DNS解析...', 'blue');
  
  try {
    const { exec } = require('child_process');
    
    return new Promise((resolve) => {
      exec(`nslookup cloud.dify.ai`, (error, stdout, stderr) => {
        if (error) {
          log('❌ DNS解析失败', 'red');
          log(`错误信息: ${error.message}`, 'red');
          resolve(false);
          return;
        }
        
        log('✅ DNS解析成功', 'green');
        log(`解析结果:\n${stdout}`, 'cyan');
        resolve(true);
      });
    });
  } catch (error) {
    log('❌ DNS检查异常', 'red');
    return false;
  }
}

// 测试2: 检查网络连通性
async function checkNetworkConnectivity() {
  log('\n📡 测试2: 检查网络连通性...', 'blue');
  
  try {
    const response = await axios.get(CONFIG.difyUrl, {
      timeout: CONFIG.timeout,
      validateStatus: () => true // 接受所有状态码
    });
    
    log('✅ 网络连通性正常', 'green');
    log(`状态码: ${response.status}`, 'cyan');
    return true;
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      log('⏰ 连接超时', 'yellow');
      log('💡 可能原因：网络延迟高或防火墙阻止', 'yellow');
    } else if (error.code === 'ECONNREFUSED') {
      log('❌ 连接被拒绝', 'red');
      log('💡 可能原因：防火墙阻止或服务不可用', 'red');
    } else if (error.code === 'ENOTFOUND') {
      log('❌ 域名未找到', 'red');
      log('💡 可能原因：DNS解析失败', 'red');
    } else {
      log(`❌ 网络连接失败: ${error.message}`, 'red');
    }
    return false;
  }
}

// 测试3: 检查本地服务器
async function checkLocalServer() {
  log('\n📡 测试3: 检查本地服务器...', 'blue');
  
  try {
    const response = await axios.get(`${CONFIG.localServer}/ping`, {
      timeout: 5000
    });
    
    log('✅ 本地服务器正常', 'green');
    log(`响应: ${JSON.stringify(response.data)}`, 'cyan');
    return true;
  } catch (error) {
    log('❌ 本地服务器检查失败', 'red');
    log(`错误: ${error.message}`, 'red');
    return false;
  }
}

// 测试4: 检查端口占用
function checkPortUsage() {
  return new Promise((resolve) => {
    log('\n📡 测试4: 检查端口占用...', 'blue');
    
    exec(`lsof -i :3000`, (error, stdout, stderr) => {
      if (error) {
        log('❌ 端口检查失败', 'red');
        resolve(false);
        return;
      }
      
      if (stdout.trim()) {
        log('✅ 端口3000被占用，服务正在运行', 'green');
        log(`进程信息:\n${stdout}`, 'cyan');
        resolve(true);
      } else {
        log('❌ 端口3000未被占用，服务可能未启动', 'red');
        resolve(false);
      }
    });
  });
}

// 测试5: 检查防火墙设置
function checkFirewall() {
  log('\n📡 测试5: 检查防火墙设置...', 'blue');
  
  // 在macOS上检查防火墙状态
  exec('sudo pfctl -s info 2>/dev/null || echo "需要管理员权限"', (error, stdout, stderr) => {
    if (error) {
      log('⚠️ 无法检查防火墙状态（需要管理员权限）', 'yellow');
      log('💡 建议手动检查防火墙设置', 'yellow');
    } else {
      log('✅ 防火墙检查完成', 'green');
      log(`防火墙信息:\n${stdout}`, 'cyan');
    }
  });
}

// 测试6: 检查网络代理
function checkNetworkProxy() {
  log('\n📡 测试6: 检查网络代理...', 'blue');
  
  const proxyEnvVars = ['http_proxy', 'https_proxy', 'HTTP_PROXY', 'HTTPS_PROXY'];
  let hasProxy = false;
  
  proxyEnvVars.forEach(varName => {
    if (process.env[varName]) {
      log(`⚠️ 检测到代理设置: ${varName}=${process.env[varName]}`, 'yellow');
      hasProxy = true;
    }
  });
  
  if (!hasProxy) {
    log('✅ 未检测到网络代理设置', 'green');
  } else {
    log('💡 代理设置可能影响对外连接', 'yellow');
  }
}

// 提供解决方案
function provideSolutions() {
  log('\n🔧 解决方案建议:', 'magenta');
  
  log('\n1. 网络环境问题:', 'yellow');
  log('   - 检查是否在公司/学校网络环境', 'cyan');
  log('   - 联系网络管理员开放对外连接', 'cyan');
  log('   - 尝试使用VPN或代理服务器', 'cyan');
  
  log('\n2. 防火墙设置:', 'yellow');
  log('   - 检查系统防火墙设置', 'cyan');
  log('   - 允许Node.js和3000端口访问', 'cyan');
  log('   - 检查路由器防火墙设置', 'cyan');
  
  log('\n3. DNS设置:', 'yellow');
  log('   - 尝试使用公共DNS服务器', 'cyan');
  log('   - 修改hosts文件', 'cyan');
  log('   - 清除DNS缓存', 'cyan');
  
  log('\n4. 替代方案:', 'yellow');
  log('   - 使用本地AI模型', 'cyan');
  log('   - 配置备用AI服务', 'cyan');
  log('   - 使用离线模式', 'cyan');
}

// 主函数
async function main() {
  log('🚀 开始网络诊断...\n', 'green');
  
  const results = {
    dns: await checkDNSResolution(),
    network: await checkNetworkConnectivity(),
    localServer: await checkLocalServer(),
    portUsage: await checkPortUsage()
  };
  
  checkFirewall();
  checkNetworkProxy();
  
  // 总结结果
  log('\n📊 诊断结果总结:', 'magenta');
  log(`DNS解析: ${results.dns ? '✅ 正常' : '❌ 异常'}`, results.dns ? 'green' : 'red');
  log(`网络连通性: ${results.network ? '✅ 正常' : '❌ 异常'}`, results.network ? 'green' : 'red');
  log(`本地服务器: ${results.localServer ? '✅ 正常' : '❌ 异常'}`, results.localServer ? 'green' : 'red');
  log(`端口占用: ${results.portUsage ? '✅ 正常' : '❌ 异常'}`, results.portUsage ? 'green' : 'red');
  
  if (!results.network) {
    log('\n❌ 主要问题: 无法连接到Dify服务', 'red');
    log('💡 这解释了为什么智能客服出现超时错误', 'yellow');
    provideSolutions();
  } else if (!results.localServer) {
    log('\n❌ 主要问题: 本地服务器异常', 'red');
    log('💡 请检查后端服务是否正常运行', 'yellow');
  } else {
    log('\n✅ 网络诊断完成，所有检查都通过', 'green');
  }
}

// 运行诊断
main().catch(error => {
  log(`❌ 诊断过程出错: ${error.message}`, 'red');
  process.exit(1);
}); 
// diagnose-chat.js
// 诊断聊天功能问题的脚本

console.log('🔍 开始诊断聊天功能问题...\n');

// 1. 检查服务器状态
console.log('1️⃣ 检查服务器状态...');
const http = require('http');

function checkServer() {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path: '/ping',
      method: 'GET',
      timeout: 5000
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          console.log('✅ 服务器状态: 正常');
          console.log('📊 响应:', result);
          resolve(true);
        } catch (e) {
          console.log('⚠️  响应解析失败:', data);
          resolve(false);
        }
      });
    });
    
    req.on('error', (err) => {
      console.log('❌ 服务器连接失败:', err.message);
      resolve(false);
    });
    
    req.on('timeout', () => {
      console.log('⏰ 服务器响应超时');
      req.destroy();
      resolve(false);
    });
    
    req.end();
  });
}

// 2. 测试聊天API
function testChatAPI() {
  return new Promise((resolve) => {
    const postData = JSON.stringify({
      message: '测试消息',
      userId: 'diagnose_user'
    });
    
    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path: '/chat',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 10000
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          console.log('✅ 聊天API测试: 成功');
          console.log('📊 响应状态:', result.success);
          console.log('🤖 AI回复:', result.message);
          console.log('📊 Dify状态:', result.difyStatus);
          if (result.difyError) {
            console.log('⚠️  Dify错误:', result.difyError);
          }
          resolve(true);
        } catch (e) {
          console.log('⚠️  响应解析失败:', data);
          resolve(false);
        }
      });
    });
    
    req.on('error', (err) => {
      console.log('❌ 聊天API测试失败:', err.message);
      resolve(false);
    });
    
    req.on('timeout', () => {
      console.log('⏰ 聊天API响应超时');
      req.destroy();
      resolve(false);
    });
    
    req.write(postData);
    req.end();
  });
}

// 3. 测试网络连接
function testNetwork() {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: '192.168.3.56',
      port: 3000,
      path: '/ping',
      method: 'GET',
      timeout: 5000
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          console.log('✅ 网络连接测试: 成功');
          console.log('🌐 网络地址: 192.168.3.56:3000');
          resolve(true);
        } catch (e) {
          console.log('⚠️  网络响应解析失败:', data);
          resolve(false);
        }
      });
    });
    
    req.on('error', (err) => {
      console.log('❌ 网络连接失败:', err.message);
      resolve(false);
    });
    
    req.on('timeout', () => {
      console.log('⏰ 网络响应超时');
      req.destroy();
      resolve(false);
    });
    
    req.end();
  });
}

// 4. 检查配置文件
function checkConfig() {
  console.log('\n4️⃣ 检查配置文件...');
  
  try {
    const fs = require('fs');
    const apiConfig = fs.readFileSync('config/api.js', 'utf8');
    
    if (apiConfig.includes('192.168.3.56:3000')) {
      console.log('✅ API配置: 正确 (使用本机IP)');
    } else {
      console.log('⚠️  API配置: 可能不正确');
    }
    
    if (apiConfig.includes('localhost:3000')) {
      console.log('✅ 备用API配置: 正确 (使用localhost)');
    } else {
      console.log('⚠️  备用API配置: 可能不正确');
    }
    
  } catch (err) {
    console.log('❌ 无法读取配置文件:', err.message);
  }
}

// 主诊断函数
async function diagnose() {
  console.log('🔍 开始诊断...\n');
  
  // 1. 检查服务器
  const serverOk = await checkServer();
  
  // 2. 测试聊天API
  const chatOk = await testChatAPI();
  
  // 3. 测试网络连接
  const networkOk = await testNetwork();
  
  // 4. 检查配置
  checkConfig();
  
  // 总结
  console.log('\n📋 诊断结果总结:');
  console.log(`服务器状态: ${serverOk ? '✅ 正常' : '❌ 异常'}`);
  console.log(`聊天API: ${chatOk ? '✅ 正常' : '❌ 异常'}`);
  console.log(`网络连接: ${networkOk ? '✅ 正常' : '❌ 异常'}`);
  
  if (serverOk && chatOk && networkOk) {
    console.log('\n🎉 所有测试都通过了！问题可能出现在小程序前端。');
    console.log('💡 建议检查:');
    console.log('   - 小程序开发者工具的网络设置');
    console.log('   - 小程序的网络权限');
    console.log('   - 前端代码中的网络请求逻辑');
  } else {
    console.log('\n⚠️  发现问题，请检查相应的服务。');
  }
}

// 运行诊断
diagnose().catch(console.error); 
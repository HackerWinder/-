// test-dify-connection.js
// 测试Dify API连接的脚本

const { testDifyConnection } = require('./backend/config/dify');

async function testConnection() {
  console.log('🧪 开始测试 Dify API 连接...\n');
  
  try {
    const result = await testDifyConnection();
    
    console.log('📊 测试结果:');
    console.log('   成功状态:', result.success ? '✅ 是' : '❌ 否');
    console.log('   配置状态:', result.config_status);
    
    if (result.success) {
      console.log('   连接状态: ✅ 正常');
      console.log('   测试回复:', result.test_response);
      if (result.conversationId) {
        console.log('   对话ID:', result.conversationId);
      }
    } else {
      console.log('   错误信息:', result.error);
    }
    
    console.log('\n🎯 测试完成！');
    
    if (result.success) {
      console.log('✅ Dify API 连接成功，可以正常使用AI聊天功能');
    } else {
      console.log('❌ Dify API 连接失败，需要检查配置或网络');
      console.log('\n💡 可能的解决方案:');
      console.log('   1. 检查 API Token 是否正确');
      console.log('   2. 检查网络连接是否正常');
      console.log('   3. 检查 Dify 服务是否可用');
      console.log('   4. 检查防火墙设置');
    }
    
  } catch (error) {
    console.error('❌ 测试过程出现异常:', error.message);
    console.log('\n💡 请检查:');
    console.log('   1. 配置文件是否正确');
    console.log('   2. 依赖是否已安装');
    console.log('   3. Node.js 版本是否兼容');
  }
}

// 运行测试
testConnection(); 
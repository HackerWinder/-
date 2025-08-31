// test-message-send.js
// 测试消息发送功能的脚本

const axios = require('axios');

async function testMessageSend() {
  console.log('🧪 开始测试消息发送功能...\n');
  
  const testCases = [
    {
      message: '你好',
      userId: 'test_user_1'
    },
    {
      message: '我想了解楼盘信息',
      userId: 'test_user_2'
    },
    {
      message: '价格是多少？',
      userId: 'test_user_3'
    }
  ];
  
  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    console.log(`📝 测试用例 ${i + 1}: "${testCase.message}"`);
    
    try {
      const response = await axios.post('http://localhost:3000/chat', {
        message: testCase.message,
        userId: testCase.userId
      }, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });
      
      if (response.status === 200 && response.data.success) {
        console.log(`✅ 成功! 状态码: ${response.status}`);
        console.log(`🤖 AI回复: ${response.data.message}`);
        console.log(`⏰ 时间戳: ${response.data.timestamp}`);
        console.log(`📊 Dify状态: ${response.data.difyStatus}`);
        if (response.data.difyError) {
          console.log(`⚠️  Dify错误: ${response.data.difyError}`);
        }
      } else {
        console.log(`❌ 失败! 状态码: ${response.status}`);
        console.log(`📝 响应数据:`, response.data);
      }
      
    } catch (error) {
      console.log(`❌ 请求失败: ${error.message}`);
      if (error.response) {
        console.log(`📊 响应状态: ${error.response.status}`);
        console.log(`📝 响应数据:`, error.response.data);
      }
    }
    
    console.log('---\n');
    
    // 等待一秒再发送下一个请求
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log('🎯 消息发送测试完成!');
}

// 运行测试
testMessageSend().catch(console.error); 
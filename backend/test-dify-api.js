const { callDifyChat, testDifyConnection } = require('./config/dify');

async function testDifyAPI() {
    console.log('🧪 开始测试 Dify API...');
    
    try {
        // 测试连接
        console.log('\n1️⃣ 测试 Dify API 连接...');
        const connectionTest = await testDifyConnection();
        console.log('连接测试结果:', connectionTest);
        
        if (connectionTest.success) {
            console.log('✅ Dify API 连接成功！');
            
            // 测试发送消息
            console.log('\n2️⃣ 测试发送消息...');
            const messageTest = await callDifyChat('你好，请介绍一下你自己', []);
            console.log('消息测试结果:', messageTest);
            
            if (messageTest.success) {
                console.log('✅ 消息发送成功！');
                console.log('AI 回复:', messageTest.message);
            } else {
                console.log('❌ 消息发送失败:', messageTest.error);
            }
        } else {
            console.log('❌ Dify API 连接失败:', connectionTest.error);
        }
        
    } catch (error) {
        console.error('❌ 测试过程异常:', error.message);
    }
}

// 运行测试
testDifyAPI(); 
const { callDifyChat } = require('./config/dify');

async function testDifyAPIFixed() {
    console.log('🧪 开始测试修复后的 Dify API...');
    
    try {
        // 测试1: 简单消息
        console.log('\n📝 测试1: 简单问候消息');
        const result1 = await callDifyChat('你好，请介绍一下你自己', []);
        
        if (result1.success) {
            console.log('✅ 测试1成功!');
            console.log('🤖 AI回复:', result1.message);
            console.log('🆔 对话ID:', result1.conversationId);
        } else {
            console.log('❌ 测试1失败:', result1.error);
        }
        
        // 测试2: 带上下文的对话
        if (result1.success && result1.conversationId) {
            console.log('\n📝 测试2: 带上下文的后续对话');
            const context = [
                `用户: 你好，请介绍一下你自己`,
                `AI: ${result1.message}`
            ];
            
            const result2 = await callDifyChat('我想了解房产信息', context, result1.conversationId);
            
            if (result2.success) {
                console.log('✅ 测试2成功!');
                console.log('🤖 AI回复:', result2.message);
                console.log('🆔 对话ID:', result2.conversationId);
            } else {
                console.log('❌ 测试2失败:', result2.error);
            }
        }
        
        // 测试3: 房产相关问题
        console.log('\n📝 测试3: 房产相关问题');
        const result3 = await callDifyChat('请推荐一些好的楼盘', []);
        
        if (result3.success) {
            console.log('✅ 测试3成功!');
            console.log('🤖 AI回复:', result3.message);
        } else {
            console.log('❌ 测试3失败:', result3.error);
        }
        
        console.log('\n🎉 Dify API 测试完成!');
        
    } catch (error) {
        console.error('❌ 测试过程中发生错误:', error);
    }
}

// 运行测试
testDifyAPIFixed(); 
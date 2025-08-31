// test-dify-smart.js
// 智能测试Dify API，尝试不同的参数组合

const axios = require('axios');

// Dify API 配置
const DIFY_CONFIG = {
    BASE_URL: 'https://api.dify.ai/v1',
    CHAT_API_URL: 'https://api.dify.ai/v1/chat-messages',
    APP_ID: 'nxy3p3HuZpq62Vbi',
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    TIMEOUT: 30000
};

/**
 * 测试不同的参数组合
 */
async function testParameterCombinations() {
    console.log('🧪 开始测试不同的参数组合...\n');
    
    const testCases = [
        {
            name: '基础参数',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user'
            }
        },
        {
            name: '带对话ID',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user',
                conversation_id: 'test-conv-' + Date.now()
            }
        },
        {
            name: '简化参数',
            data: {
                inputs: { query: '你好' },
                user: 'web_user'
            }
        },
        {
            name: '完整参数',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user',
                conversation_id: 'test-conv-' + Date.now(),
                user_inputs: { query: '你好' },
                temperature: 0.7,
                max_tokens: 1000
            }
        },
        {
            name: '最小参数',
            data: {
                inputs: { query: '你好' }
            }
        }
    ];
    
    for (const testCase of testCases) {
        console.log(`🔍 测试: ${testCase.name}`);
        console.log(`📤 参数:`, JSON.stringify(testCase.data, null, 2));
        
        try {
            const response = await axios.post(
                DIFY_CONFIG.CHAT_API_URL,
                testCase.data,
                {
                    headers: {
                        'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: DIFY_CONFIG.TIMEOUT
                }
            );
            
            console.log(`✅ 成功! 状态码: ${response.status}`);
            console.log(`📥 响应:`, JSON.stringify(response.data, null, 2));
            
            // 如果成功，返回这个参数组合
            console.log(`\n🎉 找到可用的参数组合: ${testCase.name}`);
            return testCase;
            
        } catch (error) {
            if (error.response) {
                console.log(`❌ 失败! 状态码: ${error.response.status}`);
                console.log(`📝 错误: ${error.response.data?.message || '未知错误'}`);
                
                // 分析错误
                if (error.response.status === 404 && error.response.data?.message?.includes('Conversation Not Exists')) {
                    console.log('💡 对话不存在错误 - 可能需要先创建对话');
                } else if (error.response.status === 400) {
                    console.log('💡 参数错误 - 检查参数格式');
                }
            } else {
                console.log(`❌ 网络错误: ${error.message}`);
            }
        }
        
        console.log('---\n');
    }
    
    return null;
}

/**
 * 测试对话创建
 */
async function testConversationCreation() {
    console.log('\n🔍 测试对话创建...\n');
    
    try {
        // 尝试先创建一个对话
        const createResponse = await axios.post(
            'https://api.dify.ai/v1/conversations',
            {
                user: 'web_user',
                inputs: {}
            },
            {
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                    'Content-Type': 'application/json'
                },
                timeout: DIFY_CONFIG.TIMEOUT
            }
        );
        
        console.log('✅ 对话创建成功!');
        console.log('📊 响应:', JSON.stringify(createResponse.data, null, 2));
        
        // 使用创建的对话ID发送消息
        const conversationId = createResponse.data.conversation_id;
        console.log(`🆔 对话ID: ${conversationId}`);
        
        const messageResponse = await axios.post(
            DIFY_CONFIG.CHAT_API_URL,
            {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user',
                conversation_id: conversationId
            },
            {
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                    'Content-Type': 'application/json'
                },
                timeout: DIFY_CONFIG.TIMEOUT
            }
        );
        
        console.log('✅ 消息发送成功!');
        console.log('📥 响应:', JSON.stringify(messageResponse.data, null, 2));
        
        return {
            success: true,
            conversationId: conversationId,
            message: messageResponse.data
        };
        
    } catch (error) {
        console.log('❌ 对话创建或消息发送失败!');
        if (error.response) {
            console.log(`   状态码: ${error.response.status}`);
            console.log(`   错误: ${error.response.data?.message || '未知错误'}`);
        } else {
            console.log(`   错误: ${error.message}`);
        }
        return { success: false };
    }
}

/**
 * 主测试函数
 */
async function main() {
    console.log('🚀 开始智能测试 Dify API...\n');
    
    // 1. 测试不同的参数组合
    const workingParams = await testParameterCombinations();
    
    if (workingParams) {
        console.log('\n🎯 测试总结:');
        console.log(`✅ 找到可用的参数组合: ${workingParams.name}`);
        console.log(`📝 参数:`, JSON.stringify(workingParams.data, null, 2));
        
        console.log('\n💡 建议:');
        console.log('更新 config/dify.js 使用这个参数组合');
        return;
    }
    
    // 2. 如果参数组合都失败，尝试对话创建
    console.log('\n🔄 尝试对话创建方法...');
    const conversationResult = await testConversationCreation();
    
    if (conversationResult.success) {
        console.log('\n🎉 对话创建方法成功!');
        console.log(`对话ID: ${conversationResult.conversationId}`);
    } else {
        console.log('\n❌ 所有方法都失败');
        console.log('\n💡 可能的解决方案:');
        console.log('1. 检查 API Token 是否正确');
        console.log('2. 检查应用配置');
        console.log('3. 查看Dify官方文档');
        console.log('4. 联系Dify技术支持');
    }
}

// 运行测试
main().catch(console.error); 
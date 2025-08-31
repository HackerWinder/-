// debug-dify.js
// 详细调试Dify API问题

const axios = require('axios');

// Dify API 配置
const DIFY_CONFIG = {
    BASE_URL: 'https://api.dify.ai/v1',
    CONVERSATION_API_URL: 'https://api.dify.ai/v1/apps/nxy3p3HuZpq62Vbi/chat-messages',
    APP_ID: 'nxy3p3HuZpq62Vbi',
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    TIMEOUT: 30000
};

/**
 * 测试应用信息
 */
async function testAppInfo() {
    console.log('🔍 测试应用信息...\n');
    
    try {
        const response = await axios.get(
            `https://api.dify.ai/v1/apps/${DIFY_CONFIG.APP_ID}`,
            {
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                    'Accept': 'application/json'
                },
                timeout: DIFY_CONFIG.TIMEOUT
            }
        );
        
        console.log('✅ 应用信息获取成功!');
        console.log('📊 应用详情:', JSON.stringify(response.data, null, 2));
        return true;
        
    } catch (error) {
        console.log('❌ 获取应用信息失败!');
        if (error.response) {
            console.log(`   状态码: ${error.response.status}`);
            console.log(`   错误信息: ${JSON.stringify(error.response.data, null, 2)}`);
        } else {
            console.log(`   错误: ${error.message}`);
        }
        return false;
    }
}

/**
 * 测试聊天API端点
 */
async function testChatEndpoint() {
    console.log('\n🔍 测试聊天API端点...\n');
    
    const testData = {
        inputs: { query: '你好' },
        query: '你好',
        response_mode: 'blocking',
        user: 'web_user',
        conversation_id: 'test-' + Date.now(),
        user_inputs: { query: '你好' }
    };
    
    console.log('📤 发送测试数据:', JSON.stringify(testData, null, 2));
    
    try {
        const response = await axios.post(
            DIFY_CONFIG.CONVERSATION_API_URL,
            testData,
            {
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                timeout: DIFY_CONFIG.TIMEOUT
            }
        );
        
        console.log('✅ 聊天API调用成功!');
        console.log(`   状态码: ${response.status}`);
        console.log('   响应数据:', JSON.stringify(response.data, null, 2));
        return true;
        
    } catch (error) {
        console.log('❌ 聊天API调用失败!');
        if (error.response) {
            console.log(`   状态码: ${error.response.status}`);
            console.log(`   错误信息: ${JSON.stringify(error.response.data, null, 2)}`);
            
            // 分析错误
            if (error.response.status === 404) {
                console.log('\n💡 404错误分析:');
                console.log('   可能的原因:');
                console.log('   1. API端点不正确');
                console.log('   2. 应用ID不正确');
                console.log('   3. 需要不同的认证方式');
                console.log('   4. API版本不匹配');
            } else if (error.response.status === 401) {
                console.log('\n💡 401错误分析:');
                console.log('   可能的原因:');
                console.log('   1. API Token无效');
                console.log('   2. API Token过期');
                console.log('   3. 权限不足');
            } else if (error.response.status === 403) {
                console.log('\n💡 403错误分析:');
                console.log('   可能的原因:');
                console.log('   1. 应用未启用');
                console.log('   2. 权限不足');
                console.log('   3. 请求被拒绝');
            }
        } else {
            console.log(`   错误: ${error.message}`);
        }
        return false;
    }
}

/**
 * 测试不同的API端点
 */
async function testAlternativeEndpoints() {
    console.log('\n🔍 测试替代API端点...\n');
    
    const endpoints = [
        {
            name: '通用聊天端点',
            url: 'https://api.dify.ai/v1/chat-messages',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user'
            }
        },
        {
            name: '工作流端点',
            url: 'https://api.dify.ai/v1/workflows/run',
            data: {
                inputs: { query: '你好' }
            }
        },
        {
            name: '应用聊天端点（无ID）',
            url: 'https://api.dify.ai/v1/apps/chat-messages',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user'
            }
        }
    ];
    
    for (const endpoint of endpoints) {
        console.log(`🔍 测试: ${endpoint.name}`);
        console.log(`🌐 URL: ${endpoint.url}`);
        
        try {
            const response = await axios.post(
                endpoint.url,
                endpoint.data,
                {
                    headers: {
                        'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 10000
                }
            );
            
            console.log(`✅ 成功! 状态码: ${response.status}`);
            console.log(`📥 响应: ${JSON.stringify(response.data, null, 2)}`);
            return endpoint;
            
        } catch (error) {
            if (error.response) {
                console.log(`❌ 失败! 状态码: ${error.response.status}`);
                console.log(`📝 错误: ${error.response.data?.message || '未知错误'}`);
            } else {
                console.log(`❌ 网络错误: ${error.message}`);
            }
        }
        
        console.log('---\n');
    }
    
    return null;
}

/**
 * 主调试函数
 */
async function main() {
    console.log('🚀 开始详细调试 Dify API...\n');
    
    // 1. 测试应用信息
    const appInfoOk = await testAppInfo();
    
    // 2. 测试聊天API端点
    const chatEndpointOk = await testChatEndpoint();
    
    // 3. 测试替代端点
    const alternativeEndpoint = await testAlternativeEndpoints();
    
    // 总结
    console.log('\n📋 调试结果总结:');
    console.log(`应用信息: ${appInfoOk ? '✅ 正常' : '❌ 异常'}`);
    console.log(`聊天端点: ${chatEndpointOk ? '✅ 正常' : '❌ 异常'}`);
    console.log(`替代端点: ${alternativeEndpoint ? '✅ 找到' : '❌ 未找到'}`);
    
    if (alternativeEndpoint) {
        console.log('\n🎉 找到可用的端点!');
        console.log(`名称: ${alternativeEndpoint.name}`);
        console.log(`URL: ${alternativeEndpoint.url}`);
        console.log(`数据格式: ${JSON.stringify(alternativeEndpoint.data, null, 2)}`);
        
        console.log('\n💡 建议:');
        console.log('更新 config/dify.js 中的 CONVERSATION_API_URL 为这个端点');
    } else {
        console.log('\n❌ 所有端点都测试失败');
        console.log('\n💡 可能的解决方案:');
        console.log('1. 检查 API Token 是否正确');
        console.log('2. 检查应用ID是否正确');
        console.log('3. 检查Dify服务状态');
        console.log('4. 查看Dify官方文档');
    }
}

// 运行调试
main().catch(console.error); 
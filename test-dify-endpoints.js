// test-dify-endpoints.js
// 测试不同的Dify API端点

const axios = require('axios');

// Dify API 配置
const DIFY_CONFIG = {
    BASE_URL: 'https://api.dify.ai/v1',
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    TIMEOUT: 30000
};

/**
 * 测试不同的API端点
 */
async function testEndpoints() {
    console.log('🧪 开始测试不同的 Dify API 端点...\n');
    
    const endpoints = [
        {
            name: '聊天消息端点',
            url: 'https://api.dify.ai/v1/chat-messages',
            method: 'POST',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user',
                conversation_id: 'test-conv-' + Date.now(),
                user_inputs: { query: '你好' }
            }
        },
        {
            name: '对话端点',
            url: 'https://api.dify.ai/v1/chat-messages',
            method: 'POST',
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
            method: 'POST',
            data: {
                inputs: { query: '你好' }
            }
        },
        {
            name: '应用端点',
            url: 'https://api.dify.ai/v1/apps/nxy3p3HuZpq62Vbi/chat-messages',
            method: 'POST',
            data: {
                inputs: { query: '你好' },
                query: '你好',
                response_mode: 'blocking',
                user: 'web_user'
            }
        }
    ];
    
    for (const endpoint of endpoints) {
        console.log(`🔍 测试端点: ${endpoint.name}`);
        console.log(`🌐 URL: ${endpoint.url}`);
        
        try {
            const response = await axios({
                method: endpoint.method,
                url: endpoint.url,
                data: endpoint.data,
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                    'Content-Type': 'application/json'
                },
                timeout: DIFY_CONFIG.TIMEOUT
            });
            
            console.log(`✅ 成功! 状态码: ${response.status}`);
            console.log(`📥 响应数据:`, response.data);
            
            // 如果成功，停止测试
            console.log(`\n🎉 找到正确的端点: ${endpoint.name}`);
            console.log(`🔗 URL: ${endpoint.url}`);
            return endpoint;
            
        } catch (error) {
            if (error.response) {
                console.log(`❌ 失败! 状态码: ${error.response.status}`);
                console.log(`📝 错误信息: ${error.response.data?.message || error.response.data || '未知错误'}`);
            } else if (error.request) {
                console.log(`❌ 网络错误: ${error.message}`);
            } else {
                console.log(`❌ 其他错误: ${error.message}`);
            }
        }
        
        console.log('---\n');
    }
    
    console.log('❌ 所有端点都测试失败');
    return null;
}

/**
 * 测试应用信息
 */
async function testAppInfo() {
    console.log('\n🔍 测试应用信息...\n');
    
    try {
        const response = await axios.get(
            'https://api.dify.ai/v1/apps/nxy3p3HuZpq62Vbi',
            {
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`
                },
                timeout: DIFY_CONFIG.TIMEOUT
            }
        );
        
        console.log('✅ 应用信息获取成功!');
        console.log('📊 应用详情:', response.data);
        
    } catch (error) {
        if (error.response) {
            console.log(`❌ 获取应用信息失败! 状态码: ${error.response.status}`);
            console.log(`📝 错误信息: ${error.response.data?.message || error.response.data || '未知错误'}`);
        } else {
            console.log(`❌ 网络错误: ${error.message}`);
        }
    }
}

/**
 * 主测试函数
 */
async function main() {
    console.log('🚀 开始全面测试 Dify API...\n');
    
    // 测试应用信息
    await testAppInfo();
    
    // 测试不同端点
    const workingEndpoint = await testEndpoints();
    
    if (workingEndpoint) {
        console.log('\n🎯 测试总结:');
        console.log(`✅ 找到工作端点: ${workingEndpoint.name}`);
        console.log(`🔗 URL: ${workingEndpoint.url}`);
        console.log(`📝 请求数据:`, workingEndpoint.data);
        
        // 更新配置文件
        console.log('\n💡 建议更新配置文件使用这个端点');
    } else {
        console.log('\n❌ 测试总结:');
        console.log('所有端点都测试失败，可能的原因:');
        console.log('1. API Token 无效或过期');
        console.log('2. 应用ID 不正确');
        console.log('3. 网络连接问题');
        console.log('4. Dify 服务配置问题');
    }
}

// 运行测试
main().catch(console.error); 
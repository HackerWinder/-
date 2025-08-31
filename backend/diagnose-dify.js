const axios = require('axios');

// Dify API 配置
const DIFY_CONFIG = {
    BASE_URL: 'https://api.dify.ai/v1',
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    TIMEOUT: 10000
};

// 可能的 API 端点
const API_ENDPOINTS = [
    '/chat-messages',
    '/chat/completions',
    '/completion-messages',
    '/messages',
    '/chat'
];

// 可能的请求格式
const REQUEST_FORMATS = [
    {
        name: 'chat-messages 格式',
        data: {
            inputs: { query: '测试消息' },
            query: '测试消息',
            response_mode: 'blocking',
            user: 'web_user'
        }
    },
    {
        name: 'chat-completions 格式',
        data: {
            messages: [{ role: 'user', content: '测试消息' }],
            user: 'web_user'
        }
    },
    {
        name: '简化格式',
        data: {
            query: '测试消息',
            user: 'web_user'
        }
    }
];

async function testEndpoint(endpoint, requestFormat) {
    const url = DIFY_CONFIG.BASE_URL + endpoint;
    console.log(`\n🔍 测试端点: ${endpoint}`);
    console.log(`📝 使用格式: ${requestFormat.name}`);
    console.log(`🌐 完整URL: ${url}`);
    
    try {
        const response = await axios.post(url, requestFormat.data, {
            headers: {
                'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'AISaler/1.0'
            },
            timeout: DIFY_CONFIG.TIMEOUT,
            validateStatus: () => true // 接受所有状态码
        });
        
        console.log(`✅ 请求成功! 状态码: ${response.status}`);
        console.log(`📥 响应头:`, response.headers);
        console.log(`📋 响应数据:`, response.data);
        
        return {
            success: true,
            endpoint,
            format: requestFormat.name,
            status: response.status,
            data: response.data
        };
        
    } catch (error) {
        console.log(`❌ 请求失败: ${error.message}`);
        
        if (error.response) {
            console.log(`📊 响应状态: ${error.response.status}`);
            console.log(`📋 响应数据:`, error.response.data);
        } else if (error.request) {
            console.log(`🌐 网络错误: ${error.code || 'unknown'}`);
        }
        
        return {
            success: false,
            endpoint,
            format: requestFormat.name,
            error: error.message
        };
    }
}

async function diagnoseDifyAPI() {
    console.log('🔍 开始诊断 Dify API...');
    console.log(`🔑 API Token: ${DIFY_CONFIG.API_TOKEN.substring(0, 10)}...`);
    console.log(`⏱️  超时时间: ${DIFY_CONFIG.TIMEOUT}ms`);
    
    const results = [];
    
    // 测试所有可能的端点和格式组合
    for (const endpoint of API_ENDPOINTS) {
        for (const format of REQUEST_FORMATS) {
            const result = await testEndpoint(endpoint, format);
            results.push(result);
            
            // 如果成功，继续测试其他组合
            if (result.success) {
                console.log(`\n🎉 找到可用的配置!`);
                console.log(`✅ 端点: ${result.endpoint}`);
                console.log(`✅ 格式: ${result.format}`);
                console.log(`✅ 状态码: ${result.status}`);
            }
        }
    }
    
    // 总结结果
    console.log('\n📊 诊断结果总结:');
    const successful = results.filter(r => r.success);
    const failed = results.filter(r => !r.success);
    
    console.log(`✅ 成功的配置: ${successful.length}`);
    console.log(`❌ 失败的配置: ${failed.length}`);
    
    if (successful.length > 0) {
        console.log('\n🎯 推荐的配置:');
        successful.forEach(result => {
            console.log(`- 端点: ${result.endpoint}`);
            console.log(`- 格式: ${result.format}`);
            console.log(`- 状态码: ${result.status}`);
        });
    } else {
        console.log('\n⚠️  所有配置都失败了，可能的原因:');
        console.log('- API Token 无效或过期');
        console.log('- API 端点已更改');
        console.log('- 网络连接问题');
        console.log('- Dify 服务暂时不可用');
    }
}

// 运行诊断
diagnoseDifyAPI(); 
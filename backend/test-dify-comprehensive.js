const axios = require('axios');
const https = require('https');

// Dify API 配置
const DIFY_CONFIG = {
    BASE_URL: 'https://api.dify.ai/v1',
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    TIMEOUT: 30000
};

// 可能的 API 端点
const API_ENDPOINTS = [
    '/chat-messages',
    '/chat/completions',
    '/completion-messages',
    '/messages',
    '/chat'
];

// 不同的请求格式
const REQUEST_FORMATS = [
    {
        name: '标准 chat-messages 格式',
        data: {
            inputs: { query: '测试消息' },
            query: '测试消息',
            response_mode: 'blocking',
            user: 'web_user'
        }
    },
    {
        name: '简化格式',
        data: {
            query: '测试消息',
            user: 'web_user'
        }
    },
    {
        name: '带应用ID格式',
        data: {
            inputs: { query: '测试消息' },
            query: '测试消息',
            response_mode: 'blocking',
            user: 'web_user',
            app_id: 'nxy3p3HuZpq62Vbi'
        }
    }
];

// 不同的 HTTP 客户端配置
const HTTP_CONFIGS = [
    {
        name: '标准 axios',
        client: axios,
        config: {
            timeout: DIFY_CONFIG.TIMEOUT,
            headers: {
                'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'AISaler/1.0'
            }
        }
    },
    {
        name: '带重试的 axios',
        client: axios,
        config: {
            timeout: DIFY_CONFIG.TIMEOUT,
            headers: {
                'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'AISaler/1.0'
            },
            maxRedirects: 5,
            validateStatus: () => true
        }
    },
    {
        name: '自定义 HTTPS 客户端',
        client: axios,
        config: {
            timeout: DIFY_CONFIG.TIMEOUT,
            headers: {
                'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': 'AISaler/1.0'
            },
            httpsAgent: new https.Agent({
                keepAlive: true,
                maxSockets: 1,
                timeout: DIFY_CONFIG.TIMEOUT
            })
        }
    }
];

async function testEndpoint(endpoint, requestFormat, httpConfig) {
    const url = DIFY_CONFIG.BASE_URL + endpoint;
    console.log(`\n🔍 测试配置:`);
    console.log(`- 端点: ${endpoint}`);
    console.log(`- 格式: ${requestFormat.name}`);
    console.log(`- 客户端: ${httpConfig.name}`);
    console.log(`- URL: ${url}`);
    
    try {
        const response = await httpConfig.client.post(url, requestFormat.data, httpConfig.config);
        
        console.log(`✅ 请求成功! 状态码: ${response.status}`);
        console.log(`📥 响应头:`, response.headers);
        console.log(`📋 响应数据:`, response.data);
        
        return {
            success: true,
            endpoint,
            format: requestFormat.name,
            client: httpConfig.name,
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
            if (error.code === 'ECONNRESET') {
                console.log(`⚠️  ECONNRESET 错误 - 服务器主动断开连接`);
            }
        }
        
        return {
            success: false,
            endpoint,
            format: requestFormat.name,
            client: httpConfig.name,
            error: error.message,
            code: error.code
        };
    }
}

async function comprehensiveTest() {
    console.log('🔍 开始全面测试 Dify API...');
    console.log(`🔑 API Token: ${DIFY_CONFIG.API_TOKEN.substring(0, 10)}...`);
    console.log(`⏱️  超时时间: ${DIFY_CONFIG.TIMEOUT}ms`);
    
    const results = [];
    
    // 测试所有可能的组合
    for (const endpoint of API_ENDPOINTS) {
        for (const format of REQUEST_FORMATS) {
            for (const httpConfig of HTTP_CONFIGS) {
                const result = await testEndpoint(endpoint, format, httpConfig);
                results.push(result);
                
                // 如果成功，继续测试其他组合
                if (result.success) {
                    console.log(`\n🎉 找到可用的配置!`);
                    console.log(`✅ 端点: ${result.endpoint}`);
                    console.log(`✅ 格式: ${result.format}`);
                    console.log(`✅ 客户端: ${result.client}`);
                    console.log(`✅ 状态码: ${result.status}`);
                }
                
                // 添加延迟避免请求过快
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    }
    
    // 总结结果
    console.log('\n📊 测试结果总结:');
    const successful = results.filter(r => r.success);
    const failed = results.filter(r => !r.success);
    
    console.log(`✅ 成功的配置: ${successful.length}`);
    console.log(`❌ 失败的配置: ${failed.length}`);
    
    if (successful.length > 0) {
        console.log('\n🎯 推荐的配置:');
        successful.forEach(result => {
            console.log(`- 端点: ${result.endpoint}`);
            console.log(`- 格式: ${result.format}`);
            console.log(`- 客户端: ${result.client}`);
            console.log(`- 状态码: ${result.status}`);
        });
    } else {
        console.log('\n⚠️  所有配置都失败了，可能的原因:');
        console.log('- API Token 无效或过期');
        console.log('- API 端点已更改');
        console.log('- Dify 服务暂时不可用');
        console.log('- 网络连接问题');
        console.log('- 防火墙或代理限制');
        
        // 分析失败原因
        const errorCounts = {};
        failed.forEach(result => {
            const error = result.error || result.code || 'unknown';
            errorCounts[error] = (errorCounts[error] || 0) + 1;
        });
        
        console.log('\n📊 错误分析:');
        Object.entries(errorCounts).forEach(([error, count]) => {
            console.log(`- ${error}: ${count} 次`);
        });
    }
}

// 运行测试
comprehensiveTest(); 
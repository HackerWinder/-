const axios = require('axios');

// Dify API 配置
const DIFY_CONFIG = {
    // 工作流 API 地址 - 使用正确的端点
    WORKFLOW_API_URL: 'https://cloud.dify.ai/v1/chat-messages',
    
    // 应用 ID (从 Dify 控制台获取)
    APP_ID: 'nxy3p3HuZpq62Vbi',
    
    // API Token (从 Dify 控制台获取)
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    
    // 请求超时时间 (毫秒) - 调整为15秒，与后端错误处理保持一致
    TIMEOUT: 15000
};

/**
 * 调用 Dify 工作流 API
 * @param {string} message - 用户消息
 * @param {Array} context - 会话上下文
 * @returns {Promise<Object>} Dify API 响应
 */
async function callDifyWorkflow(message, context = []) {
    try {
        console.log('🤖 准备调用 Dify API...');
        console.log('📤 发送消息:', message);
        console.log('📝 上下文:', context);
        console.log('🌐 API URL:', DIFY_CONFIG.WORKFLOW_API_URL);
        console.log('🔑 API Token:', DIFY_CONFIG.API_TOKEN.substring(0, 10) + '...');
        console.log('⏱️  超时时间:', DIFY_CONFIG.TIMEOUT + 'ms');
        
        const requestData = {
            inputs: {
                query: message
            },
            query: message,
            response_mode: "blocking", // 同步响应模式
            user: "web_user", // 用户标识
            conversation_id: `conv_${Date.now()}`, // 生成会话ID
            user_inputs: {
                query: message
            }
        };

        console.log('📋 请求数据:', JSON.stringify(requestData, null, 2));

        const response = await axios.post(
            DIFY_CONFIG.WORKFLOW_API_URL,
            requestData,
            {
                headers: {
                    'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                    'Content-Type': 'application/json'
                },
                timeout: DIFY_CONFIG.TIMEOUT
            }
        );

        console.log('📥 Dify API 原始响应:', response.data);

        // 检查响应格式
        let aiMessage = '抱歉，AI服务暂时不可用，请稍后再试';
        
        if (response.data && response.data.answer) {
            aiMessage = response.data.answer;
        } else if (response.data && response.data.message) {
            aiMessage = response.data.message;
        } else if (response.data && response.data.data && response.data.data.answer) {
            aiMessage = response.data.data.answer;
        } else if (typeof response.data === 'string') {
            aiMessage = response.data;
        }

        console.log('✅ 提取的AI回复:', aiMessage);

        return {
            success: true,
            data: response.data,
            message: aiMessage
        };

    } catch (error) {
        console.error('❌ Dify API 调用失败:', error.message);
        
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
            // 请求超时
            console.error('⏰ 请求超时，超时时间:', DIFY_CONFIG.TIMEOUT + 'ms');
            return {
                success: false,
                error: 'Dify API 请求超时',
                status: 'TIMEOUT'
            };
        } else if (error.response) {
            // 服务器响应错误
            console.error('响应状态:', error.response.status);
            console.error('响应数据:', error.response.data);
            
            return {
                success: false,
                error: `Dify API 错误: ${error.response.status} - ${error.response.data?.message || '未知错误'}`,
                status: error.response.status
            };
        } else if (error.request) {
            // 请求发送失败
            console.error('❌ 请求发送失败，可能原因：');
            console.error('   - 网络连接问题');
            console.error('   - API地址错误');
            console.error('   - 防火墙阻止');
            return {
                success: false,
                error: '无法连接到 Dify 服务，请检查网络连接和API地址',
                status: 'NETWORK_ERROR'
            };
        } else {
            // 其他错误
            return {
                success: false,
                error: `请求配置错误: ${error.message}`,
                status: 'CONFIG_ERROR'
            };
        }
    }
}

/**
 * 测试 Dify API 连接
 * @returns {Promise<Object>} 测试结果
 */
async function testDifyConnection() {
    console.log('🧪 开始测试 Dify API 连接...');
    
    try {
        // 检查配置是否完整
        if (!DIFY_CONFIG.API_TOKEN || DIFY_CONFIG.API_TOKEN === 'your_dify_api_token_here') {
            return {
                success: false,
                error: '请先在 config/dify.js 中配置正确的 API Token',
                config_status: 'INCOMPLETE'
            };
        }

        // 发送测试消息
        const testMessage = '你好，请介绍一下你自己';
        const testContext = ['用户: 测试消息'];
        
        console.log('📤 发送测试消息:', testMessage);
        
        const result = await callDifyWorkflow(testMessage, testContext);
        
        if (result.success) {
            console.log('✅ Dify API 连接测试成功');
            console.log('📥 收到回复:', result.message);
            return {
                success: true,
                message: 'Dify API 连接正常',
                test_response: result.message,
                config_status: 'COMPLETE'
            };
        } else {
            console.log('❌ Dify API 连接测试失败:', result.error);
            return {
                success: false,
                error: result.error,
                config_status: 'COMPLETE'
            };
        }

    } catch (error) {
        console.error('❌ Dify 连接测试异常:', error.message);
        return {
            success: false,
            error: `测试过程异常: ${error.message}`,
            config_status: 'ERROR'
        };
    }
}

module.exports = {
    DIFY_CONFIG,
    callDifyWorkflow,
    testDifyConnection
}; 
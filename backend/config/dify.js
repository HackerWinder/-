const axios = require('axios');

// Dify API 配置
const DIFY_CONFIG = {
    // 基础 API 地址
    BASE_URL: 'https://api.dify.ai/v1',
    
    // 聊天 API 地址 - 使用正确的端点
    CHAT_API_URL: 'https://api.dify.ai/v1/chat-messages',
    
    // 应用 ID (从 Dify 控制台获取)
    APP_ID: 'nxy3p3HuZpq62Vbi',
    
    // API Token (从 Dify 控制台获取)
    API_TOKEN: 'app-8ldGJFmIB8hnEMh61HGlZdCI',
    
    // 请求超时时间 (毫秒)
    TIMEOUT: 30000,
    
    // 重试配置
    MAX_RETRIES: 3,
    RETRY_DELAY: 1000
};

/**
 * 延迟函数
 * @param {number} ms - 延迟毫秒数
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 调用 Dify 聊天 API
 * @param {string} message - 用户消息
 * @param {Array} context - 会话上下文
 * @param {string} conversationId - 对话ID（可选）
 * @returns {Promise<Object>} Dify API 响应
 */
async function callDifyChat(message, context = [], conversationId = null) {
    let lastError = null;
    
    for (let attempt = 1; attempt <= DIFY_CONFIG.MAX_RETRIES; attempt++) {
        try {
            console.log(`🤖 准备调用 Dify API (第${attempt}次尝试)...`);
            console.log('📤 发送消息:', message);
            console.log('📝 上下文:', context);
            console.log('🌐 API URL:', DIFY_CONFIG.CHAT_API_URL);
            console.log('🔑 API Token:', DIFY_CONFIG.API_TOKEN.substring(0, 10) + '...');
            console.log('⏱️  超时时间:', DIFY_CONFIG.TIMEOUT + 'ms');
            
            // 构建请求数据 - 使用正确的 Dify API 格式
            // 根据 Dify 官方文档，移除无效的 conversation_id 参数
            const requestData = {
                inputs: {
                    query: message
                },
                query: message,
                response_mode: "blocking", // 同步响应模式
                user: "web_user" // 用户标识
            };

            // 只有在有有效 conversation_id 时才添加
            if (conversationId && conversationId.startsWith('conv_')) {
                requestData.conversation_id = conversationId;
            }

            console.log('📋 请求数据:', JSON.stringify(requestData, null, 2));

            const response = await axios.post(
                DIFY_CONFIG.CHAT_API_URL,
                requestData,
                {
                    headers: {
                        'Authorization': `Bearer ${DIFY_CONFIG.API_TOKEN}`,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'User-Agent': 'AISaler/1.0'
                    },
                    timeout: DIFY_CONFIG.TIMEOUT,
                    maxRedirects: 5,
                    validateStatus: function (status) {
                        return status >= 200 && status < 300;
                    }
                }
            );

            console.log('📥 Dify API 原始响应:', response.data);

            // 提取AI回复
            let aiMessage = '';
            
            if (response.data && response.data.answer) {
                aiMessage = response.data.answer;
            } else if (response.data && response.data.message) {
                aiMessage = response.data.message;
            } else if (response.data && response.data.data && response.data.data.answer) {
                aiMessage = response.data.data.answer;
            } else if (response.data && response.data.choices && response.data.choices[0]) {
                aiMessage = response.data.choices[0].message?.content || response.data.choices[0].text || '';
            } else if (response.data && response.data.output) {
                aiMessage = response.data.output;
            } else if (typeof response.data === 'string') {
                aiMessage = response.data;
            }

            if (!aiMessage) {
                console.log('⚠️  无法提取AI回复，使用原始响应');
                aiMessage = JSON.stringify(response.data);
            }

            console.log('✅ 提取的AI回复:', aiMessage);

            return {
                success: true,
                data: response.data,
                message: aiMessage,
                conversationId: response.data.conversation_id || conversationId
            };

        } catch (error) {
            lastError = error;
            console.error(`❌ Dify API 调用失败 (第${attempt}次尝试):`, error.message);
            
            if (attempt < DIFY_CONFIG.MAX_RETRIES) {
                console.log(`🔄 ${DIFY_CONFIG.RETRY_DELAY}ms 后重试...`);
                await delay(DIFY_CONFIG.RETRY_DELAY);
                continue;
            }
            
            // 最后一次尝试失败，返回错误
            if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
                console.error('⏰ 请求超时，超时时间:', DIFY_CONFIG.TIMEOUT + 'ms');
                return {
                    success: false,
                    error: 'Dify API 请求超时',
                    status: 'TIMEOUT'
                };
            } else if (error.response) {
                console.error('响应状态:', error.response.status);
                console.error('响应数据:', error.response.data);
                
                // 处理特定的错误情况
                let errorMessage = '未知错误';
                if (error.response.data) {
                    if (error.response.data.message) {
                        errorMessage = error.response.data.message;
                    } else if (error.response.data.error) {
                        errorMessage = error.response.data.error;
                    } else if (typeof error.response.data === 'string') {
                        errorMessage = error.response.data;
                    }
                }
                
                return {
                    success: false,
                    error: `Dify API 错误: ${error.response.status} - ${errorMessage}`,
                    status: error.response.status
                };
            } else if (error.request) {
                console.error('请求错误详情:', error.code, error.message);
                return {
                    success: false,
                    error: '无法连接到 Dify 服务',
                    status: 'NETWORK_ERROR'
                };
            } else {
                return {
                    success: false,
                    error: `请求配置错误: ${error.message}`,
                    status: 'CONFIG_ERROR'
                };
            }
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
        
        const result = await callDifyChat(testMessage, testContext);
        
        if (result.success) {
            console.log('✅ Dify API 连接测试成功');
            console.log('📥 收到回复:', result.message);
            return {
                success: true,
                message: 'Dify API 连接正常',
                test_response: result.message,
                conversationId: result.conversationId,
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
    callDifyChat,
    DIFY_CONFIG
}; 
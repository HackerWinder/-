#!/usr/bin/env node

/**
 * Dify 配置更新脚本
 * 用于更新正确的应用ID和API Token
 */

const fs = require('fs');
const path = require('path');

// 配置文件路径
const CONFIG_FILE = path.join(__dirname, 'config', 'dify.js');

// 新的配置信息（请根据实际情况修改）
const NEW_CONFIG = {
    // 工作流 API 地址
    WORKFLOW_API_URL: 'https://api.dify.ai/v1/chat-messages',
    
    // 应用 ID (从 Dify 控制台获取)
    APP_ID: '857c029c-d61c-4504-9354-d0c88cc0f1e3', // 从URL中提取的应用ID
    
    // API Token (从 Dify 控制台获取)
    API_TOKEN: 'your_new_api_token_here', // 请替换为实际的API Token
    
    // 请求超时时间 (毫秒)
    TIMEOUT: 30000
};

function updateConfig() {
    try {
        // 读取当前配置文件
        let configContent = fs.readFileSync(CONFIG_FILE, 'utf8');
        
        console.log('🔍 当前配置文件内容:');
        console.log('=====================================');
        console.log(configContent);
        console.log('=====================================');
        
        // 更新配置值
        configContent = configContent.replace(
            /APP_ID:\s*['"][^'"]*['"]/,
            `APP_ID: '${NEW_CONFIG.APP_ID}'`
        );
        
        configContent = configContent.replace(
            /API_TOKEN:\s*['"][^'"]*['"]/,
            `API_TOKEN: '${NEW_CONFIG.API_TOKEN}'`
        );
        
        // 写回配置文件
        fs.writeFileSync(CONFIG_FILE, configContent, 'utf8');
        
        console.log('✅ 配置文件更新完成！');
        console.log('📝 新的配置信息:');
        console.log('=====================================');
        console.log(`API地址: ${NEW_CONFIG.WORKFLOW_API_URL}`);
        console.log(`应用ID: ${NEW_CONFIG.APP_ID}`);
        console.log(`API Token: ${NEW_CONFIG.API_TOKEN}`);
        console.log('=====================================');
        
        console.log('\n⚠️  重要提醒:');
        console.log('1. 请确保已替换为正确的API Token');
        console.log('2. 更新配置后需要重启后端服务');
        console.log('3. 建议先运行测试脚本验证配置');
        
    } catch (error) {
        console.error('❌ 更新配置文件失败:', error.message);
        process.exit(1);
    }
}

// 显示使用说明
function showUsage() {
    console.log('🔄 Dify 配置更新脚本');
    console.log('=====================================');
    console.log('使用方法:');
    console.log('1. 编辑此文件，更新 NEW_CONFIG 中的值');
    console.log('2. 运行: node update-dify-config.js');
    console.log('3. 重启后端服务');
    console.log('=====================================');
    console.log('');
    
    console.log('📋 需要更新的信息:');
    console.log('1. APP_ID: 从Dify应用URL中获取');
    console.log('2. API_TOKEN: 从Dify应用设置中获取');
    console.log('');
    
    console.log('🔗 获取方法:');
    console.log('1. 登录 https://cloud.dify.ai');
    console.log('2. 进入应用管理页面');
    console.log('3. 选择要使用的应用');
    console.log('4. 复制应用ID和API Token');
    console.log('');
}

// 主函数
function main() {
    const args = process.argv.slice(2);
    
    if (args.includes('--help') || args.includes('-h')) {
        showUsage();
        return;
    }
    
    if (args.includes('--update') || args.includes('-u')) {
        updateConfig();
        return;
    }
    
    // 默认显示使用说明
    showUsage();
    console.log('💡 要更新配置，请运行: node update-dify-config.js --update');
}

main(); 
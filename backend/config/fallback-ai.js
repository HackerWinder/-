/**
 * 降级AI服务配置
 * 当Dify API不可用时，提供智能的预设回复
 */

// 预设的智能回复规则
const FALLBACK_RESPONSES = {
    // 问候类
    greetings: {
        patterns: ['你好', '您好', 'hi', 'hello', '在吗', '在么'],
        responses: [
            '您好！欢迎来到美房网，我是您的专属房产顾问小王。请问您需要了解什么？',
            '您好！很高兴为您服务，我是美房网的房产顾问。请问您对哪个区域感兴趣？',
            '您好！欢迎咨询房产信息，我是小王，可以为您推荐合适的楼盘。'
        ]
    },
    
    // 楼盘咨询类
    property_inquiry: {
        patterns: ['楼盘', '房子', '房产', '房源', '推荐', '介绍'],
        responses: [
            '我们有很多优质楼盘推荐！请问您对哪个区域比较感兴趣？比如朝阳区、海淀区等。',
            '我可以为您推荐合适的楼盘！请告诉我您的预算范围和区域偏好。',
            '我们有多个热门楼盘，包括精装修、地铁房、学区房等。您比较关注哪方面？'
        ]
    },
    
    // 价格咨询类
    price_inquiry: {
        patterns: ['价格', '多少钱', '价位', '预算', '便宜', '贵'],
        responses: [
            '我们的楼盘价格区间很广，从300万到2000万都有。请问您的预算大概是多少？',
            '价格因区域和户型而异，朝阳区CBD商圈约500-800万，海淀区学区房约800-1500万。',
            '我可以根据您的预算推荐合适的楼盘。请告诉我您的预算范围，我会为您筛选。'
        ]
    },
    
    // 区域咨询类
    area_inquiry: {
        patterns: ['朝阳', '海淀', '西城', '东城', '丰台', '区域', '地段'],
        responses: [
            '朝阳区CBD商圈交通便利，商业配套齐全；海淀区教育资源丰富，适合家庭居住。',
            '不同区域各有特色：朝阳区商务氛围浓厚，海淀区学术氛围浓厚，西城区历史文化悠久。',
            '我可以详细介绍各个区域的特点和优势楼盘。您比较关注哪个区域？'
        ]
    },
    
    // 交通咨询类
    traffic_inquiry: {
        patterns: ['地铁', '交通', '公交', '开车', '出行', '便利'],
        responses: [
            '我们有很多地铁房，临近地铁站的楼盘交通非常便利。您希望距离地铁站多远？',
            '交通便利的楼盘确实很受欢迎，我们有多个临近地铁和公交站的优质楼盘。',
            '交通便利性很重要，我可以为您推荐交通条件好的楼盘。您主要依靠什么交通工具？'
        ]
    },
    
    // 教育咨询类
    education_inquiry: {
        patterns: ['学校', '教育', '学区', '幼儿园', '小学', '中学'],
        responses: [
            '学区房是我们的重点推荐，海淀区、西城区都有优质的教育资源。',
            '教育配套很重要，我们有多个临近知名学校的楼盘，包括人大附中、中关村三小等。',
            '学区房投资价值高，居住价值也高。我可以为您推荐教育资源丰富的楼盘。'
        ]
    },
    
    // 户型咨询类
    layout_inquiry: {
        patterns: ['户型', '几室', '面积', '大小', '房间', '卧室'],
        responses: [
            '我们有1室到4室的各种户型，面积从50平米到200平米不等。您需要几室？',
            '户型选择很重要，小户型适合投资，大户型适合自住。请问您的家庭成员情况？',
            '我可以根据您的需求推荐合适的户型。您希望面积大概是多少？'
        ]
    },
    
    // 预约看房类
    appointment_inquiry: {
        patterns: ['看房', '预约', '实地', '样板间', '参观', '现场'],
        responses: [
            '看房很方便！我可以为您安排专业的置业顾问陪同看房。您希望什么时候看房？',
            '预约看房很简单，我可以帮您安排时间。请问您比较方便的时间段？',
            '实地看房很重要，我可以为您安排看房服务。您希望看哪个楼盘？'
        ]
    },
    
    // 投资咨询类
    investment_inquiry: {
        patterns: ['投资', '升值', '回报', '收益', '增值', '赚钱'],
        responses: [
            '房产投资确实是不错的选择！CBD商圈、学区房都有很好的升值潜力。',
            '投资房产要关注地段、交通、教育等因素。我可以为您推荐投资价值高的楼盘。',
            '房产投资需要综合考虑，我可以为您分析不同楼盘的升值潜力。'
        ]
    }
};

/**
 * 智能匹配用户消息并生成回复
 * @param {string} message - 用户消息
 * @param {Array} context - 对话上下文
 * @returns {string} AI回复
 */
function generateFallbackResponse(message, context = []) {
    const userMessage = message.toLowerCase();
    
    // 遍历所有回复规则，找到匹配的模式
    for (const [category, rule] of Object.entries(FALLBACK_RESPONSES)) {
        for (const pattern of rule.patterns) {
            if (userMessage.includes(pattern)) {
                // 随机选择一个回复
                const randomIndex = Math.floor(Math.random() * rule.responses.length);
                return rule.responses[randomIndex];
            }
        }
    }
    
    // 如果没有匹配的模式，根据上下文生成回复
    if (context.length > 0) {
        const lastUserMessage = context[context.length - 1];
        if (lastUserMessage.includes('用户:')) {
            const lastContent = lastUserMessage.replace('用户:', '').trim().toLowerCase();
            
            // 根据上一句话的内容生成回复
            if (lastContent.includes('楼盘') || lastContent.includes('房子')) {
                return '关于楼盘信息，我可以为您详细介绍。请问您比较关注哪个方面？比如价格、位置、户型等。';
            } else if (lastContent.includes('价格') || lastContent.includes('多少钱')) {
                return '价格确实很重要，我可以根据您的预算推荐合适的楼盘。请告诉我您的预算范围。';
            } else if (lastContent.includes('区域') || lastContent.includes('地段')) {
                return '不同区域各有特色，我可以为您详细介绍各个区域的特点和优势楼盘。';
            }
        }
    }
    
    // 默认回复
    const defaultResponses = [
        '我是您的专属房产顾问小王，可以为您提供专业的房产咨询服务。请问您需要了解什么？',
        '很高兴为您服务！我可以为您推荐合适的楼盘，解答房产相关问题。请告诉我您的需求。',
        '我是美房网的房产顾问，对北京各个区域的楼盘都很熟悉。请问您想了解哪个方面？',
        '我可以为您提供全面的房产信息，包括楼盘推荐、价格分析、区域介绍等。请告诉我您的具体需求。'
    ];
    
    const randomIndex = Math.floor(Math.random() * defaultResponses.length);
    return defaultResponses[randomIndex];
}

/**
 * 检查是否需要使用降级服务
 * @param {string} message - 用户消息
 * @returns {boolean} 是否应该使用降级服务
 */
function shouldUseFallback(message) {
    // 简单的关键词检测，判断是否适合使用降级服务
    const fallbackKeywords = ['你好', '您好', '楼盘', '房子', '价格', '区域', '交通', '学校', '户型', '看房', '投资'];
    const userMessage = message.toLowerCase();
    
    return fallbackKeywords.some(keyword => userMessage.includes(keyword));
}

module.exports = {
    generateFallbackResponse,
    shouldUseFallback,
    FALLBACK_RESPONSES
}; 
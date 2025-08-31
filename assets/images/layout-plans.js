// 户型图数据配置
const layoutPlans = {
  // 阳光花园户型图
  'sunshine-garden': [
    {
      id: 1,
      name: 'A户型 - 2室2厅1卫',
      area: '89',
      price: '516',
      image: 'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '南北通透，采光良好，适合小家庭居住',
      features: ['主卧朝南', '客厅带阳台', '厨房U型设计', '卫生间干湿分离']
    },
    {
      id: 2,
      name: 'B户型 - 3室2厅2卫',
      area: '120',
      price: '696',
      image: 'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '三室设计，主卧带独立卫生间，适合三代同堂',
      features: ['主卧套房设计', '次卧朝南', '餐厅独立', '双卫生间']
    },
    {
      id: 3,
      name: 'C户型 - 4室2厅2卫',
      area: '150',
      price: '870',
      image: 'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '四室大户型，双主卧设计，适合大家庭',
      features: ['双主卧设计', '书房独立', '客厅挑高', '厨房带岛台']
    }
  ],
  
  // 翠湖庄园户型图
  'cui-lake-manor': [
    {
      id: 1,
      name: 'A户型 - 2室2厅1卫',
      area: '85',
      price: '680',
      image: 'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '湖景房，视野开阔，精装修交付',
      features: ['湖景视野', '主卧朝湖', '客厅带湖景阳台', '精装修交付']
    },
    {
      id: 2,
      name: 'B户型 - 3室2厅2卫',
      area: '120',
      price: '850',
      image: 'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '大户型设计，主卧带阳台，湖景视野',
      features: ['主卧湖景阳台', '次卧朝南', '餐厅湖景', '双卫生间']
    },
    {
      id: 3,
      name: 'C户型 - 4室2厅2卫',
      area: '160',
      price: '1100',
      image: 'https://img2.baidu.com/it/u=3286488003,2838231&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '豪华四室，双主卧，湖景阳台',
      features: ['双主卧湖景', '书房湖景', '客厅挑高', '厨房岛台']
    }
  ],
  
  // 城市之光户型图
  'city-light': [
    {
      id: 1,
      name: 'A户型 - 1室1厅1卫',
      area: '65',
      price: '720',
      image: 'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '小户型设计，投资首选，租金回报率高',
      features: ['紧凑设计', '功能齐全', '投资价值高', '租金回报好']
    },
    {
      id: 2,
      name: 'B户型 - 2室1厅1卫',
      area: '85',
      price: '850',
      image: 'https://img1.baidu.com/it/u=3709586903,288237221&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=600',
      description: '两室设计，适合年轻白领，交通便利',
      features: ['两室设计', '主卧朝南', '客厅方正', '交通便利']
    }
  ],
  
  // 星河湾户型图
  'galaxy-bay': [
    {
      id: 1,
      name: 'A户型 - 2室2厅1卫',
      area: '95',
      price: '650',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646675.jpg',
      description: '商务区小户型，精装修，投资自住两相宜'
    },
    {
      id: 2,
      name: 'B户型 - 3室2厅2卫',
      area: '110',
      price: '780',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646676.jpg',
      description: '三室设计，商务区核心位置，未来发展潜力大'
    },
    {
      id: 3,
      name: 'C户型 - 4室2厅2卫',
      area: '140',
      price: '950',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646677.jpg',
      description: '四室大户型，商务区豪宅，品质生活'
    }
  ],
  
  // 海淀壹号院户型图
  'haidian-no1': [
    {
      id: 1,
      name: 'A户型 - 2室2厅1卫',
      area: '95',
      price: '900',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646678.jpg',
      description: '学区房小户型，教育资源丰富，精装修'
    },
    {
      id: 2,
      name: 'B户型 - 3室2厅2卫',
      area: '140',
      price: '1200',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646679.jpg',
      description: '三室学区房，临近名校，品质社区'
    },
    {
      id: 3,
      name: 'C户型 - 4室2厅2卫',
      area: '180',
      price: '1500',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646680.jpg',
      description: '四室豪宅，顶级学区，尊贵生活'
    }
  ],
  
  // 望京SOHO户型图
  'wangjing-soho': [
    {
      id: 1,
      name: 'A户型 - 1室1厅1卫',
      area: '55',
      price: '650',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646681.jpg',
      description: '地标建筑小户型，投资价值高，精装修'
    },
    {
      id: 2,
      name: 'B户型 - 2室1厅1卫',
      area: '75',
      price: '780',
      image: 'https://img.freepik.com/free-vector/floor-plan-house-apartment_23-2148646682.jpg',
      description: '两室设计，地标建筑，商务区核心'
    }
  ]
};

// 获取指定楼盘的户型图
function getLayoutPlans(propertyKey) {
  return layoutPlans[propertyKey] || [];
}

// 获取所有户型图
function getAllLayoutPlans() {
  return layoutPlans;
}

module.exports = {
  layoutPlans,
  getLayoutPlans,
  getAllLayoutPlans
}; 
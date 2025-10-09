# 🏠 美房网小程序 (AI Saler)

一个基于微信小程序的智能房产销售平台，集成AI客服功能，为用户提供便捷的房产信息查询和咨询服务。

## ✨ 功能特性

### 🎯 核心功能
- **楼盘展示** - 精美的楼盘列表和详情页面
- **智能搜索** - 支持关键词、区域、价格等多维度搜索
- **AI客服** - 集成Dify AI的智能房产顾问
- **预约看房** - 在线预约看房服务
- **价格查询** - 实时房价信息查询
- **周边配套** - 楼盘周边设施信息

### 🎨 界面设计
- **现代化UI** - 采用渐变背景和卡片式设计
- **响应式布局** - 适配不同屏幕尺寸
- **流畅动画** - 优雅的页面切换和交互效果
- **品牌一致性** - 统一的设计语言和视觉风格

## 🚀 技术架构

### 前端技术
- **微信小程序** - 原生小程序开发
- **WXML/WXSS** - 页面结构和样式
- **JavaScript** - 业务逻辑和交互
- **云开发** - 数据存储和云函数

### 后端服务
- **Node.js** - 服务器运行环境
- **Express** - Web应用框架
- **MySQL** - 关系型数据库
- **Redis** - 缓存和会话管理
- **Dify AI** - 智能对话服务

## 📱 页面结构

```
pages/
├── home/              # 首页
├── propertyList/      # 楼盘列表
├── propertyDetail/    # 楼盘详情
├── aiChat/           # AI客服聊天
├── userCenter/       # 用户中心
└── search/           # 搜索页面
```

## 🛠️ 开发环境

### 环境要求
- Node.js >= 16.0.0
- MySQL >= 8.0
- Redis >= 6.0
- 微信开发者工具

### 安装依赖
```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖（如果有）
npm install
```

### 配置环境
1. 复制 `.env.example` 到 `.env`
2. 配置数据库连接信息
3. 配置Dify AI API密钥
4. 配置Redis连接信息

### 启动服务
```bash
# 启动后端服务
cd backend
npm start

# 启动前端开发
# 使用微信开发者工具打开项目
```

## 🔧 配置说明

### 数据库配置
- 创建MySQL数据库
- 导入数据库结构文件
- 配置连接参数

### AI服务配置
- 注册Dify账号
- 创建应用和API密钥
- 配置对话模型参数

### 小程序配置
- 配置AppID和AppSecret
- 设置服务器域名
- 配置业务域名

## 界面与功能展示
<img width="728" height="1526" alt="fd6e17cfe1a0b48b82246575c55b5e0c" src="https://github.com/user-attachments/assets/ef7fb7e0-59c8-44d7-9484-cb69b33d1c34" />
<img width="730" height="1532" alt="9acf7c68fdfacda86adb9603326d65ad" src="https://github.com/user-attachments/assets/f249a5e6-35e9-42d0-ad77-54519e028502" />
<img width="732" height="1532" alt="d3557bd486cf075fa8dc9d82265a46b5" src="https://github.com/user-attachments/assets/0c5cfdc6-23ec-49ce-b51a-24512d536cf1" />
<img width="732" height="1532" alt="609acfc39269c5207ab41546d0b85408" src="https://github.com/user-attachments/assets/35611091-eb66-4607-8107-eaf8390b5488" />
<img width="736" height="1536" alt="0d3c8574cb72f02c63dd5985f6bc47f9" src="https://github.com/user-attachments/assets/53cd022e-204f-4b2f-95c2-c1308e206b3e" />
<img width="732" height="1532" alt="df5b0ecee2b7b5a2f37ad65265e49a9a" src="https://github.com/user-attachments/assets/b2c7db8d-dc9c-4d1c-a37d-9d92a14ed89a" />
<img width="728" height="1538" alt="2ab1409b7d7618d91cf81226f5f2adb9" src="https://github.com/user-attachments/assets/5390f146-34e1-4b28-9d46-b521153c1695" />
<img width="732" height="1534" alt="f2d6a14e07b127e446051401b19faaf2" src="https://github.com/user-attachments/assets/1fbc94a7-9a3e-46ce-ba09-d68123a13459" />
<img width="734" height="1536" alt="5529e8419da990399268fd9b4fbc06fb" src="https://github.com/user-attachments/assets/8766421a-6dff-4c33-859b-cea8a0cf2307" />
<img width="734" height="1532" alt="b18c7005b3c452855c82c5c8befbac90" src="https://github.com/user-attachments/assets/708fa33f-0018-459d-9ff0-85c5462ef305" />
<img width="734" height="1538" alt="724fe7ee20794ad2bee143d6d7ee4445" src="https://github.com/user-attachments/assets/3afbd422-b0d3-49cc-8bcd-da48baabcb33" />

## 📊 项目状态

- [x] 基础页面框架
- [x] 楼盘展示功能
- [x] AI客服集成
- [x] 用户系统
- [x] 搜索功能
- [ ] 支付功能
- [ ] 地图集成
- [ ] 推送通知

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目维护者：Vincent
- 邮箱：vincent@example.com
- 项目地址：[GitHub Repository](https://github.com/yourusername/aisaler2)

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和设计师！

---

⭐ 如果这个项目对您有帮助，请给我们一个星标！ 

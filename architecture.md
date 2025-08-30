# 房地产企业微信小程序 + AI 智能销售架构设计文档

本架构设计用于搭建一个简易版房地产企业微信小程序，包含基础企业展示界面与 AI 智能销售（AI 聊天机器人）模块。AI 模块通过本地离线部署的 **Dify 平台工作流**提供智能客服服务。

---

## 一、整体架构概览

- **前端层**  
  - 微信小程序前端，展示企业首页、跳转至 AI 智能客服界面。  
- **中间层（小程序服务端）**  
  - Node.js / Java 服务端，作为小程序与 AI 工作流的中间代理，负责会话管理、用户状态存储、请求转发。  
- **AI 服务层（Dify 平台工作流）**  
  - 本地部署的 Dify 平台，承载智能客服对话逻辑，提供 REST API 接口。  
- **数据存储层**  
  - Redis（会话状态存储）、MySQL（用户基本信息与对话日志存储）。  

---

## 二、文件与文件夹结构

real-estate-miniapp/
├── frontend/ # 小程序前端代码
│ ├── app.js # 小程序全局逻辑
│ ├── app.json # 小程序配置
│ ├── app.wxss # 全局样式
│ ├── pages/
│ │ ├── home/ # 企业首页展示界面
│ │ │ ├── home.js
│ │ │ ├── home.json
│ │ │ ├── home.wxml
│ │ │ └── home.wxss
│ │ ├── aiChat/ # AI 聊天机器人界面
│ │ │ ├── aiChat.js
│ │ │ ├── aiChat.json
│ │ │ ├── aiChat.wxml
│ │ │ └── aiChat.wxss
│ ├── utils/ # 工具类（网络请求封装）
│ │ └── request.js
│ └── static/ # 图片、图标、样式资源
│
├── backend/ # 服务端（中间层）
│ ├── server.js # Node.js 入口文件（可替换为 Java）
│ ├── routes/ # API 路由
│ │ ├── chat.js # AI 聊天请求转发
│ │ └── user.js # 用户信息管理
│ ├── services/
│ │ ├── difyService.js # 调用 Dify 平台 API
│ │ └── dbService.js # 数据库操作
│ ├── models/
│ │ ├── user.js # 用户信息模型
│ │ └── chatLog.js # 聊天记录模型
│ ├── config/
│ │ ├── db.js # MySQL 连接配置
│ │ ├── redis.js # Redis 连接配置
│ │ └── dify.js # Dify API 地址与认证
│ └── package.json # 依赖管理
│
├── storage/ # 数据存储层
│ ├── mysql/ # MySQL 数据表定义
│ │ ├── user_table.sql
│ │ ├── chat_log_table.sql
│ └── redis/ # Redis 键值设计说明
│ └── session_keys.md
│
├── docs/
│ ├── architecture.md # 架构文档（本文件）
│ └── api.md # 后端 API 文档
│
└── README.md

---

## 三、各部分作用说明

### 1. 前端（frontend）
- **pages/home/**  
  - 展示房地产企业形象与业务介绍。  
  - 包含「进入智能客服」按钮，跳转至 `aiChat` 页面。  

- **pages/aiChat/**  
  - 聊天界面，展示对话历史与输入框。  
  - 通过 `request.js` 向后端发送用户输入，接收 AI 回复。  

- **utils/request.js**  
  - 封装微信小程序 `wx.request` 方法，统一处理 API 调用。  

### 2. 后端（backend）
- **routes/chat.js**  
  - 接收来自前端的聊天请求，转发至 Dify API，并返回响应。  
  - 调用 Redis 维护用户会话上下文。  

- **routes/user.js**  
  - 提供用户注册、登录、信息更新 API。  

- **services/difyService.js**  
  - 负责调用 Dify 平台工作流 API。  
  - 将用户输入、历史会话传递给 Dify，并获取智能回复。  

- **services/dbService.js**  
  - 操作 MySQL（存储用户信息、聊天日志）。  

- **models/**  
  - 用户与聊天日志的数据结构定义。  

- **config/**  
  - 数据库、Redis、Dify 平台的配置。  

### 3. 数据存储层（storage）
- **MySQL**  
  - `user_table`：存储用户基本信息（user_id, openid, 姓名, 电话等）。  
  - `chat_log_table`：存储聊天内容（log_id, user_id, role, message, timestamp）。  

- **Redis**  
  - 用于存储临时会话状态：  
    - `session:{user_id}` → 当前上下文会话缓存。  
    - `token:{user_id}` → 用户身份认证 token。  

### 4. AI 服务层（Dify 工作流）
- 部署在本地服务器，提供 **REST API**。  
- 接收输入：用户输入 + 会话历史。  
- 输出结果：AI 智能客服的回复。  
- 支持自定义知识库、角色设定（如房地产销售顾问）。  

---

## 四、状态存储位置

| 类型        | 存储位置 | 内容 |
|-------------|----------|------|
| 用户身份信息 | MySQL    | 用户基本资料（姓名、电话、openid 等） |
| 聊天记录     | MySQL    | 全量聊天日志，支持分析与追踪 |
| 会话上下文   | Redis    | 临时会话（减少数据库读写压力） |
| AI 工作流配置 | Dify 本地 | 预置销售顾问角色、业务知识库 |

---

## 五、服务之间连接关系

```text
[ 微信小程序前端 ] 
        │ wx.request
        ▼
[ 中间层后端 (Node.js/Java) ]
        │ 调用服务
        ├──> Redis (存储会话状态)
        ├──> MySQL (存储用户 & 聊天日志)
        └──> Dify API (智能客服)
                        │
                        ▼
               [ Dify 本地部署工作流 ]
## 六、交互流程
用户打开小程序 → 进入首页。
点击「AI 智能客服」 → 跳转到 aiChat 页面。
用户输入问题 → 前端调用后端 /chat API。
后端：
读取 Redis 会话上下文。
请求 Dify 平台工作流 → 获取回复。
将新消息写入 MySQL 日志，并更新 Redis 会话。
返回响应给前端。
前端展示 AI 回复 → 用户继续对话。
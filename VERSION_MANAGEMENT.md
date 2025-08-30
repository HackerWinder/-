# 版本管理说明

## 📋 概述

本项目采用 Git 进行版本管理，遵循语义化版本规范，建立了完整的版本管理流程和分支策略。

## 🏷️ 版本号规范

### 语义化版本 (Semantic Versioning)

版本号格式：`主版本号.次版本号.修订号`

- **主版本号 (Major)**：不兼容的 API 修改
- **次版本号 (Minor)**：向下兼容的功能性新增
- **修订号 (Patch)**：向下兼容的问题修正

### 版本号示例

```
v1.0.0  - 首次发布
v1.1.0  - 新增功能
v1.1.1  - 修复bug
v2.0.0  - 重大更新，可能不兼容
```

## 🌿 分支策略

### 主要分支

- **`main`**：主分支，用于生产环境
  - 只接受来自 `develop` 分支的合并
  - 每次发布都会打上版本标签
  - 代码必须经过测试验证

- **`develop`**：开发分支，用于功能开发
  - 包含最新的开发功能
  - 定期合并到 `main` 分支发布
  - 可以包含不稳定的代码

### 功能分支

- **`feature/*`**：功能分支，用于新功能开发
  - 从 `develop` 分支创建
  - 完成后合并回 `develop` 分支
  - 命名示例：`feature/ai-chat`、`feature/user-auth`

- **`hotfix/*`**：热修复分支，用于紧急修复
  - 从 `main` 分支创建
  - 修复完成后合并到 `main` 和 `develop` 分支
  - 命名示例：`hotfix/security-fix`、`hotfix/critical-bug`

## 📝 提交规范

### 提交信息格式

```
<类型>(<范围>): <简短描述>

<详细描述>

<页脚>
```

### 类型说明

- **`feat`**：新功能
- **`fix`**：修复bug
- **`docs`**：文档更新
- **`style`**：代码格式调整
- **`refactor`**：代码重构
- **`test`**：测试相关
- **`chore`**：构建过程或辅助工具的变动
- **`perf`**：性能优化
- **`ci`**：CI/CD相关
- **`build`**：构建系统或外部依赖变动
- **`revert`**：回滚提交

### 范围说明

- **`miniprogram`**：小程序相关
- **`backend`**：后端相关
- **`database`**：数据库相关
- **`ui`**：UI相关
- **`config`**：配置相关
- **`docs`**：文档相关

### 提交示例

```bash
# 新功能
git commit -m "feat(miniprogram): 添加用户登录功能"

# 修复bug
git commit -m "fix(backend): 修复Redis连接超时问题"

# 文档更新
git commit -m "docs: 更新API文档"

# 代码重构
git commit -m "refactor(backend): 重构聊天API逻辑"
```

## 🚀 发布流程

### 1. 功能开发

```bash
# 从develop分支创建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/new-feature

# 开发完成后提交
git add .
git commit -m "feat: 新功能描述"

# 推送到远程
git push origin feature/new-feature
```

### 2. 合并到develop

```bash
# 创建Pull Request到develop分支
# 代码审查通过后合并

# 本地更新
git checkout develop
git pull origin develop
```

### 3. 发布到main

```bash
# 从develop分支创建发布分支
git checkout develop
git checkout -b release/v1.1.0

# 更新版本号
# 编辑package.json和CHANGELOG.md

# 合并到main
git checkout main
git merge release/v1.1.0

# 打标签
git tag -a v1.1.0 -m "版本 1.1.0 发布说明"

# 推送
git push origin main
git push origin v1.1.0

# 合并回develop
git checkout develop
git merge release/v1.1.0
git push origin develop

# 删除发布分支
git branch -d release/v1.1.0
```

### 4. 热修复

```bash
# 从main分支创建热修复分支
git checkout main
git checkout -b hotfix/critical-bug

# 修复bug
git add .
git commit -m "fix: 修复关键bug"

# 合并到main
git checkout main
git merge hotfix/critical-bug

# 打标签
git tag -a v1.0.1 -m "版本 1.0.1 热修复"

# 推送
git push origin main
git push origin v1.0.1

# 合并到develop
git checkout develop
git merge hotfix/critical-bug
git push origin develop

# 删除热修复分支
git branch -d hotfix/critical-bug
```

## 🔧 工具配置

### Git配置

```bash
# 设置提交模板
git config --local commit.template .gitmessage

# 设置用户信息
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 预提交钩子

项目配置了 Husky 预提交钩子，在每次提交前自动运行：

- 代码格式检查
- 依赖检查
- 基本代码质量验证

### 依赖管理

```bash
# 安装依赖
npm install

# 开发依赖
npm install --save-dev nodemon eslint prettier

# 更新依赖
npm update

# 检查过时依赖
npm outdated
```

## 📊 版本历史

### 当前版本：v1.0.0

- **发布日期**：2024-12-30
- **主要功能**：房地产企业AI智能销售MVP系统
- **技术特性**：完整的错误处理、超时控制、UI优化

### 版本计划

- **v1.1.0**：用户认证和权限管理
- **v1.2.0**：数据分析和报表功能
- **v2.0.0**：多租户支持和高级AI功能

## 🚨 注意事项

1. **永远不要直接在主分支上开发**
2. **每次提交都要写清晰的提交信息**
3. **发布前必须经过代码审查**
4. **热修复要同时合并到main和develop分支**
5. **定期清理已合并的功能分支**

## 📚 相关文档

- [语义化版本规范](https://semver.org/lang/zh-CN/)
- [Git Flow 工作流](https://nvie.com/posts/a-successful-git-branching-model/)
- [约定式提交](https://www.conventionalcommits.org/zh-hans/)
- [项目架构说明](./architecture.md)
- [任务完成总结](./TASK_COMPLETION_SUMMARY.md) 
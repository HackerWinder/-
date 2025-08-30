# 远程仓库设置说明

## 🚀 设置远程仓库

### 1. 在 GitHub/GitLab 创建仓库

1. 登录到 GitHub 或 GitLab
2. 点击 "New repository" 或 "新建仓库"
3. 仓库名称：`aisaler2`
4. 描述：房地产企业微信小程序 + AI 智能销售 MVP 系统
5. 选择公开或私有
6. 不要初始化 README、.gitignore 或 License（我们已经有了）
7. 点击 "Create repository"

### 2. 添加远程仓库

```bash
# 添加远程仓库（替换为你的仓库URL）
git remote add origin https://github.com/yourusername/aisaler2.git

# 或者使用SSH（推荐）
git remote add origin git@github.com:yourusername/aisaler2.git
```

### 3. 推送代码到远程

```bash
# 推送主分支
git checkout main
git push -u origin main

# 推送开发分支
git checkout develop
git push -u origin develop

# 推送标签
git push origin --tags
```

### 4. 验证远程仓库

```bash
# 查看远程仓库
git remote -v

# 应该显示类似：
# origin  https://github.com/yourusername/aisaler2.git (fetch)
# origin  https://github.com/yourusername/aisaler2.git (push)
```

## 🔄 日常开发流程

### 功能开发

```bash
# 1. 更新开发分支
git checkout develop
git pull origin develop

# 2. 创建功能分支
git checkout -b feature/new-feature

# 3. 开发功能并提交
git add .
git commit -m "feat: 新功能描述"

# 4. 推送到远程
git push origin feature/new-feature

# 5. 创建 Pull Request 到 develop 分支
```

### 发布新版本

```bash
# 1. 从develop创建发布分支
git checkout develop
git checkout -b release/v1.1.0

# 2. 更新版本号和文档
# 编辑 package.json 和 CHANGELOG.md

# 3. 提交版本更新
git add .
git commit -m "chore: 准备发布 v1.1.0"

# 4. 合并到main分支
git checkout main
git merge release/v1.1.0

# 5. 打标签
git tag -a v1.1.0 -m "版本 1.1.0 发布"

# 6. 推送到远程
git push origin main
git push origin v1.1.0

# 7. 合并回develop
git checkout develop
git merge release/v1.1.0
git push origin develop

# 8. 删除发布分支
git branch -d release/v1.1.0
```

## 🔧 团队协作

### 分支保护

在 GitHub/GitLab 中设置分支保护规则：

1. **main 分支保护**
   - 禁止直接推送
   - 要求 Pull Request 审查
   - 要求状态检查通过
   - 禁止删除分支

2. **develop 分支保护**
   - 禁止直接推送
   - 要求 Pull Request 审查
   - 允许状态检查失败

### 代码审查

1. 所有代码变更必须通过 Pull Request
2. 至少需要一名团队成员审查
3. 审查通过后才能合并
4. 使用清晰的提交信息和描述

### 冲突解决

```bash
# 当出现合并冲突时
git status  # 查看冲突文件
# 手动编辑冲突文件
git add .   # 标记冲突已解决
git commit  # 完成合并
```

## 📊 仓库统计

### 当前状态

- **总提交数**：2
- **分支数**：2 (main, develop)
- **标签数**：1 (v1.0.0)
- **文件数**：31

### 贡献统计

- **主要贡献者**：Vincent
- **最后更新**：2024-12-30
- **项目状态**：MVP完成

## 🚨 注意事项

1. **永远不要强制推送主分支**
2. **定期备份重要分支**
3. **及时清理已合并的功能分支**
4. **保持提交信息的规范性**
5. **定期更新依赖包**

## 📚 相关链接

- [Git 基础教程](https://git-scm.com/book/zh/v2)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [GitLab Flow](https://docs.gitlab.com/ee/workflow/gitlab_flow.html)
- [项目版本管理说明](./VERSION_MANAGEMENT.md)
- [项目架构说明](./architecture.md) 
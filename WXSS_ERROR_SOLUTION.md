# 微信小程序WXSS编译错误解决方案

## 问题分析

WXSS文件编译错误通常由以下原因引起：
1. 微信开发者工具缓存损坏
2. 临时文件未正确清理
3. 项目文件结构不完整
4. 文件权限问题

## 解决方案

### 1. 自动化清理脚本
已创建 `cleanup-wxss.sh` 脚本，一键解决所有相关问题：

```bash
./cleanup-wxss.sh
```

### 2. 手动清理步骤（备用方案）

#### 清理系统缓存
```bash
rm -rf ~/Library/Application\ Support/微信开发者工具/Storage/
rm -rf ~/Library/Caches/微信开发者工具/
rm -rf ~/Library/Application\ Support/微信开发者工具/Workspaces/
rm -rf ~/Library/Logs/微信开发者工具/
```

#### 清理项目临时文件
```bash
# 删除隐藏临时文件
find . -name ".*" -type f -not -path "./.git/*" -delete

# 删除包含感叹号的临时文件
find . -name "*!*" -type f -delete

# 删除各种临时文件格式
find . -name "*.tmp" -o -name "*.swp" -o -name "*.download" -delete
```

## 预防措施

1. **定期清理缓存**：每周运行一次清理脚本
2. **正确关闭工具**：避免强制关闭正在编辑的开发者工具
3. **文件完整性检查**：确保所有页面都有完整的 js/wxml/wxss/json 文件
4. **版本控制**：定期提交代码，避免文件丢失

## 验证修复

运行清理脚本后，确认：
- ✅ 所有核心文件完整存在
- ✅ 无临时文件残留
- ✅ 微信开发者工具缓存已清空
- ✅ 项目可正常编译运行



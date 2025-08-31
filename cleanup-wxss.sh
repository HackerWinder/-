#!/bin/bash

echo "🧹 开始清理微信开发者工具缓存..."

# 清理微信开发者工具存储缓存
echo "📁 清理存储缓存..."
rm -rf ~/Library/Application\ Support/微信开发者工具/Default/Storage

# 清理工作区缓存
echo "🏢 清理工作区缓存..."
rm -rf ~/Library/Application\ Support/微信开发者工具/Default/Workspaces

# 清理日志文件
echo "📝 清理日志文件..."
rm -rf ~/Library/Logs/微信开发者工具

# 清理项目中的隐藏文件
echo "🔍 清理项目隐藏文件..."
find . -name ".*" -type f -delete

# 清理临时文件
echo "🗑️ 清理临时文件..."
find . -name "*.tmp" -o -name "*.temp" -o -name "*.swp" -o -name "*.swo" | xargs rm -f

echo "✅ 清理完成！"
echo ""
echo "📋 下一步操作："
echo "1. 完全关闭微信开发者工具"
echo "2. 重新启动微信开发者工具"
echo "3. 重新导入项目"
echo "4. 在开发者工具中点击'清缓存' → '清除全部缓存'"
echo "5. 重新编译项目" 
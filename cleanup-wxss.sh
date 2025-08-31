#!/bin/bash

echo "🧹 开始全面清理微信开发者工具缓存..."

# 检查是否有微信开发者工具进程正在运行
if pgrep -f "微信开发者工具\|WeChatDevTools\|wechatide" > /dev/null; then
    echo "⚠️  检测到微信开发者工具正在运行，请先关闭开发者工具！"
    exit 1
fi

# 清理微信开发者工具缓存目录
echo "📁 清理存储缓存..."
rm -rf ~/Library/Application\ Support/微信开发者工具/Storage/
rm -rf ~/Library/Caches/微信开发者工具/

echo "🏢 清理工作区缓存..."
rm -rf ~/Library/Application\ Support/微信开发者工具/Workspaces/

echo "📝 清理日志文件..."
rm -rf ~/Library/Logs/微信开发者工具/

# 清理项目中的临时文件
echo "🔍 清理项目隐藏文件..."

# 查找并删除以点开头的临时文件
find . -name ".*" -type f -not -path "./.git/*" -not -path "./.husky/*" -delete 2>/dev/null || true

# 查找并删除包含感叹号的临时文件
find . -name "*!*" -type f -delete 2>/dev/null || true

# 查找并删除可能的临时WXSS文件（各种可能的命名格式）
find . -name "*.!*" -type f -delete 2>/dev/null || true
find . -name ".!*" -type f -delete 2>/dev/null || true

# 删除可能的断点续传临时文件
find . -name "*.download" -type f -delete 2>/dev/null || true
find . -name "*.part" -type f -delete 2>/dev/null || true
find . -name "*.tmp" -type f -delete 2>/dev/null || true

# 删除可能的编辑器临时文件
find . -name "*~" -type f -delete 2>/dev/null || true
find . -name "*.swp" -type f -delete 2>/dev/null || true
find . -name "*.swo" -type f -delete 2>/dev/null || true

# 删除可能的系统缓存文件
find . -name ".DS_Store" -type f -delete 2>/dev/null || true
find . -name "Thumbs.db" -type f -delete 2>/dev/null || true

echo "🗑️ 清理临时文件..."

# 特别针对页面目录进行清理
for page_dir in pages/*/; do
    if [ -d "$page_dir" ]; then
        echo "🧹 清理页面目录: $page_dir"
        # 删除该目录下的临时文件
        find "$page_dir" -name ".*" -type f -delete 2>/dev/null || true
        find "$page_dir" -name "*!*" -type f -delete 2>/dev/null || true
        find "$page_dir" -name "*.tmp" -type f -delete 2>/dev/null || true
    fi
done

# 验证核心文件完整性
echo "🔍 验证核心文件完整性..."
for page_dir in pages/*/; do
    if [ -d "$page_dir" ]; then
        page_name=$(basename "$page_dir")
        
        # 检查必需的文件是否存在
        required_files=("$page_dir${page_name}.js" "$page_dir${page_name}.wxml" "$page_dir${page_name}.wxss" "$page_dir${page_name}.json")
        
        for file in "${required_files[@]}"; do
            if [ ! -f "$file" ]; then
                echo "⚠️  警告: 缺少文件 $file"
            else
                echo "✅ 文件完整: $file"
            fi
        done
    fi
done

echo "✅ 清理完成！"

echo ""
echo "📋 下一步操作："
echo "1. 完全关闭微信开发者工具"
echo "2. 重新启动微信开发者工具"
echo "3. 重新导入项目"
echo "4. 在开发者工具中点击'清缓存' → '清除全部缓存'"
echo "5. 重新编译项目" 
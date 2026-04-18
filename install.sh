#!/bin/bash

# 安装github-trending脚本

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INSTALL_DIR="$HOME/.local/bin"
SCRIPT_NAME="github-trending"

echo "Installing GitHub Trending script..."

# 创建安装目录
mkdir -p "$INSTALL_DIR"

# 创建可执行脚本
cat > "$INSTALL_DIR/$SCRIPT_NAME" << 'EOF'
#!/bin/bash

# GitHub Trending command-line tool
# Fetch GitHub daily trending top 10 repositories

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$SCRIPT_DIR"

# Check if we're running from installed location (~/.local/bin)
# If so, find the project directory (parent of this script)
if [ ! -f "$PROJECT_DIR/package.json" ]; then
    # Try to find the project directory by looking for the install.sh script
    # This assumes the script was installed via install.sh
    PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
    if [ ! -f "$PROJECT_DIR/package.json" ]; then
        echo "Error: GitHub Trending project directory not found."
        echo "Please ensure the project is cloned and accessible."
        exit 1
    fi
fi

cd "$PROJECT_DIR"

# Check dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install --silent
fi

# Handle language parameter
LANGUAGE=""
if [ ! -z "$1" ]; then
    LANGUAGE="$1"
    echo "Filtering by language: $LANGUAGE"
fi

# Run the script
echo "Fetching GitHub daily trending repositories..."
npx ts-node src/index.ts "$LANGUAGE"
EOF

# 使脚本可执行
chmod +x "$INSTALL_DIR/$SCRIPT_NAME"

# 检查是否在PATH中
if [[ ":$PATH:" != *":$INSTALL_DIR:"* ]]; then
    echo "提示: 请将 $INSTALL_DIR 添加到PATH环境变量"
    echo "在~/.bashrc或~/.bash_profile中添加:"
    echo "  export PATH=\"\$PATH:$INSTALL_DIR\""
fi

echo "安装完成！"
echo "使用命令: github-trending [language]"
echo "示例: github-trending python"
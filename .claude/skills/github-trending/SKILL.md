---
name: github-trending
description: 获取GitHub当日trending top 10项目并显示简介
allowed-tools:
  - Bash(npm:*)
  - Bash(npx:*)
  - Bash(node:*)
  - Read
when_to_use: 在此项目中获取GitHub trending项目时使用
argument-hint: "[language]"
arguments:
  - language
context: inline
---

# GitHub Trending Projects
获取GitHub当日trending top 10项目并显示简介。

## 输入
- `$language` (可选): 指定编程语言过滤

## 目标
运行TypeScript脚本获取并显示GitHub trending项目。

## 步骤

### 1. 检查依赖
如果`node_modules`目录不存在，运行`npm install`安装依赖。

**执行**: Direct  
**成功条件**: 依赖可用

### 2. 运行脚本
运行TypeScript脚本获取trending数据。如果提供了语言参数，传递给脚本。

**执行**: Direct  
**成功条件**: 脚本执行成功，输出trending项目

### 3. 显示结果
确保输出格式清晰易读。

**执行**: Direct  
**成功条件**: 用户看到trending项目列表

## 执行命令
```bash
npm start
```

或直接使用ts-node:
```bash
npx ts-node src/index.ts
```

## 脚本位置
当前目录的`src/index.ts`文件包含完整的实现。
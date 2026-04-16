# 🚀 GitHub Pages 部署指南

本指南将帮助你将待办事项应用部署到 GitHub Pages，实现公网访问。

## 📋 准备工作

### 1. 创建 GitHub 账号
- 访问 [github.com](https://github.com)
- 如果没有账号，点击 "Sign up" 注册
- 记住你的用户名，后面会用到

### 2. 安装 Git（如果还没有安装）
- Windows: 下载 [Git for Windows](https://git-scm.com/download/win)
- Mac: 使用 Homebrew `brew install git` 或下载安装包
- Linux: 使用包管理器安装，如 `sudo apt install git`

## 🔧 部署步骤

### 步骤 1: 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `todo-app`
   - **Description**: 我的待办事项应用
   - **Public** (公开)
   - 不要勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

### 步骤 2: 初始化本地仓库并上传代码

打开终端（命令行），进入你的项目目录，执行以下命令：

```bash
# 初始化 git 仓库
git init

# 添加所有文件到暂存区
git add .

# 提交代码
git commit -m "Initial commit: Todo App"

# 重命名分支为 main
git branch -M main

# 设置远程仓库地址（替换用户名）
git remote add origin https://github.com/你的GitHub用户名/todo-app.git

# 推送到 GitHub
git push -u origin main
```

### 步骤 3: 配置 GitHub Pages

1. 打开你的 GitHub 仓库页面
2. 点击 "Settings" 选项卡
3. 在左侧菜单中找到 "Pages"
4. 在 "Source" 部分：
   - **Branch**: 选择 `main`
   - **Folder**: 选择 `/ (root)`
5. 点击 "Save"

### 步骤 4: 等待部署完成

- GitHub 会自动开始部署，通常需要 1-2 分钟
- 你会看到一个绿色的部署成功提示
- 复制显示的 URL，类似：`https://你的用户名.github.io/todo-app/`

## 📱 访问你的应用

### 在电脑上测试
1. 打开浏览器
2. 访问你获得的 GitHub Pages URL
3. 测试所有功能是否正常工作

### 在手机上访问
1. 确保手机和电脑在同一网络，或手机有互联网连接
2. 在手机的浏览器中输入 GitHub Pages URL
3. 你就可以在手机上使用待办事项应用了！

## 🔄 后续更新

如果需要更新应用，只需运行：

```bash
# 添加更改的文件
git add .

# 提交更改
git commit -m "更新说明"

# 推送到 GitHub
git push
```

GitHub Pages 会自动重新部署，通常几分钟内生效。

## ❓ 常见问题

### Q: 部署后页面显示 404？
A: 等待几分钟，GitHub Pages 需要时间处理部署。如果长时间还是 404，检查仓库设置中的 Pages 配置。

### Q: 修改代码后什么时候生效？
A: 推送代码后，GitHub Pages 通常需要 1-5 分钟重新部署。

### Q: 可以自定义域名吗？
A: 可以！在 GitHub Pages 设置中添加自定义域名即可。

### Q: 数据会丢失吗？
A: 不会！应用使用 localStorage 存储数据，部署更新不会影响用户数据。

## 🎯 完成！

恭喜！现在你的待办事项应用已经可以通过公网访问了。你可以：
- 在手机上使用应用
- 分享给朋友使用
- 继续添加新功能

如果有任何问题，请查看 GitHub 的官方文档或联系技术支持。
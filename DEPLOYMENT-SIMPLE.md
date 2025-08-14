# 🚀 简单部署指南

## 问题解答

**Q: 为什么Vercel会创建新仓库而不是使用我的仓库？**

A: 这是因为你使用了模板部署链接。要使用你现有的仓库，请按照以下步骤操作：

## ✅ 正确的部署方法

### 1. 直接从GitHub仓库部署

1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账号登录
3. 点击 "New Project"
4. 在 "Import Git Repository" 中找到你的仓库
5. 点击 "Import"

### 2. 配置项目设置

- **Project Name**: `geoport-shortcuts`
- **Framework Preset**: `Other`
- **Root Directory**: `./` (默认)
- **Build Command**: 留空
- **Output Directory**: 留空
- **Install Command**: `npm install`

### 3. 环境变量（可选）

- `NODE_ENV`: `production`

### 4. 点击 "Deploy"

等待1-3分钟完成部署。

## 🔧 部署后验证

使用测试脚本验证部署：

```bash
node deploy-test.js https://your-app.vercel.app
```

## 📱 服务功能

部署成功后，你的所有服务都会正常运行：

### API服务
- ✅ 设置定位: `POST /api/v1/set-location`
- ✅ 停止定位: `POST /api/v1/stop-location`
- ✅ 获取状态: `GET /api/v1/status`
- ✅ 健康检查: `GET /api/health`

### Web界面
- ✅ 控制面板: `https://your-app.vercel.app`
- ✅ 快速定位选择
- ✅ 实时状态显示

### 快捷指令文件
- ✅ 自动下载: `https://your-app.vercel.app/shortcuts/`

## 🔄 自动部署

配置完成后，每次你推送代码到GitHub主分支，Vercel会自动重新部署。

## ❓ 常见问题

**Q: 如何更新快捷指令中的API地址？**

A: 在快捷指令的"获取网页内容"操作中，将URL更新为：
```
https://your-app.vercel.app/api/v1/set-location
```

**Q: 如何查看部署日志？**

A: 在Vercel仪表板中，点击你的项目 → Functions → 查看日志

**Q: 如何设置自定义域名？**

A: 在项目设置中 → Domains → 添加域名

## 🎯 总结

使用这种方法部署的优势：

- ✅ 使用你现有的仓库
- ✅ 保持代码历史
- ✅ 支持自动部署
- ✅ 所有功能正常运行
- ✅ 无需创建新仓库

现在你可以直接使用你的仓库部署到Vercel，所有服务都会正常运行！
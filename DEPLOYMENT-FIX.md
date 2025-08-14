# GeoPort 项目部署修复指南

## 🔧 已修复的问题

### 1. 依赖问题
- 在根目录 `package.json` 中添加了缺失的依赖：`helmet` 和 `morgan`
- 确保 Vercel 部署时能正确安装所有依赖

### 2. 路由配置优化
- 修复了 `vercel.json` 中的路由配置
- 添加了根路径 `/` 的正确重定向
- 确保静态文件能正确访问

### 3. API 路径修复
- 在 `api/index.js` 中添加了根路径处理
- 确保所有 API 端点都能正确响应

## 🚀 重新部署步骤

### 方法一：使用 Vercel CLI（推荐）

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 在项目根目录执行部署
vercel

# 4. 生产环境部署
vercel --prod
```

### 方法二：通过 GitHub 自动部署

1. 将修复后的代码推送到 GitHub
2. 在 Vercel 控制台中重新部署项目
3. 或者删除现有项目，重新导入 GitHub 仓库

## 🧪 测试部署

部署完成后，测试以下端点：

```bash
# 1. 健康检查
curl https://your-app.vercel.app/api/health

# 2. 访问 Web 界面
https://your-app.vercel.app/

# 3. 测试 API
curl -X POST https://your-app.vercel.app/api/v1/set-location \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer demo_token" \
  -d '{
    "latitude": 39.9042,
    "longitude": 116.4074,
    "device_id": "test_device",
    "source": "web"
  }'
```

## 📱 更新快捷指令配置

部署成功后，在 iOS 快捷指令中更新 API 地址：

```
URL: https://your-app.vercel.app/api/v1/set-location
Authorization: Bearer demo_token
```

## 🔍 常见问题解决

### 问题1：部署失败
- 检查 `package.json` 中的依赖版本
- 确保 Node.js 版本兼容（>=18.0.0）

### 问题2：API 无法访问
- 检查 `vercel.json` 配置
- 确认路由设置正确

### 问题3：静态文件 404
- 确保 `web-interface/index.html` 文件存在
- 检查路由配置中的静态文件路径

## 📊 监控和调试

### 查看部署日志
```bash
vercel logs your-deployment-url
```

### 本地测试
```bash
# 本地开发服务器
vercel dev

# 访问本地应用
http://localhost:3000
```

## ✅ 修复验证

修复完成后，你的应用应该能够：

1. ✅ 正常访问 Web 控制面板
2. ✅ API 健康检查返回正常状态
3. ✅ 快捷指令能成功调用 API
4. ✅ 所有功能按预期工作

如果还有问题，请检查 Vercel 控制台的部署日志获取更多信息。
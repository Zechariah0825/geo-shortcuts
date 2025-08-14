# Vercel 部署指南

## 🎯 使用当前仓库直接部署到 Vercel

### 步骤 1：准备仓库

确保你的代码已经推送到 GitHub：

```bash
git add .
git commit -m "准备部署到 Vercel"
git push origin main
```

### 步骤 2：连接 Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Sign Up" 或 "Log In"
3. 选择 "Continue with GitHub"
4. 授权 Vercel 访问你的 GitHub 账号

### 步骤 3：导入项目

1. 在 Vercel 仪表板中点击 "New Project"
2. 在 "Import Git Repository" 部分找到你的仓库
3. 点击仓库旁边的 "Import" 按钮

### 步骤 4：配置项目

在项目配置页面设置以下选项：

**基本设置：**
- **Project Name**: `geoport-shortcuts` (或你喜欢的名称)
- **Framework Preset**: `Other`
- **Root Directory**: `./` (保持默认)

**构建设置：**
- **Build Command**: 留空或填入 `echo "Build completed"`
- **Output Directory**: 留空
- **Install Command**: `npm install`

**环境变量（可选）：**
- `NODE_ENV`: `production`
- `AUTH_SECRET`: `your-secret-key` (自定义认证密钥)

### 步骤 5：部署

1. 检查配置无误后，点击 "Deploy"
2. 等待部署完成（通常需要 1-3 分钟）
3. 部署成功后，你会获得一个类似这样的 URL：
   ```
   https://geoport-shortcuts-abc123.vercel.app
   ```

## 🔧 部署后配置

### 1. 测试 API 端点

使用以下命令测试你的 API：

```bash
# 健康检查
curl https://your-app.vercel.app/api/health

# 测试设置定位 API
curl -X POST https://your-app.vercel.app/api/v1/set-location \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer demo_token" \
  -d '{
    "latitude": 39.9042,
    "longitude": 116.4074,
    "device_id": "test-device",
    "source": "api-test"
  }'
```

### 2. 访问 Web 界面

直接访问你的 Vercel 域名即可使用 Web 控制面板：
```
https://your-app.vercel.app
```

### 3. 下载快捷指令文件

快捷指令文件可以通过以下 URL 访问：
```
https://your-app.vercel.app/shortcuts/GeoPortLocation.shortcut
https://your-app.vercel.app/shortcuts/GeoPortStop.shortcut
https://your-app.vercel.app/shortcuts/GeoPortQuickLocations.shortcut
```

## 🚀 自动部署设置

Vercel 会自动监听你的 GitHub 仓库变化：

- **主分支推送** → 自动部署到生产环境
- **其他分支推送** → 创建预览部署
- **Pull Request** → 创建预览部署

## 🔄 手动重新部署

如果需要手动重新部署：

### 方法一：通过 Vercel 仪表板
1. 登录 Vercel 仪表板
2. 找到你的项目
3. 点击 "Redeploy"

### 方法二：通过 Git 推送
```bash
git commit --allow-empty -m "触发重新部署"
git push origin main
```

### 方法三：使用 Vercel CLI
```bash
# 安装 CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

## 📊 监控和管理

### 查看部署日志
1. 在 Vercel 仪表板中打开你的项目
2. 点击 "Functions" 标签
3. 查看函数执行日志

### 设置自定义域名
1. 在项目设置中点击 "Domains"
2. 添加你的自定义域名
3. 按照提示配置 DNS 记录

### 环境变量管理
1. 在项目设置中点击 "Environment Variables"
2. 添加或修改环境变量
3. 重新部署以应用更改

## 🛠️ 故障排除

### 常见问题

**1. 部署失败**
- 检查 `package.json` 中的依赖版本
- 确认 Node.js 版本兼容性（推荐 18+）
- 查看部署日志中的错误信息

**2. API 请求失败**
- 检查 CORS 配置
- 验证 API 端点 URL
- 确认认证 token 格式正确

**3. 静态文件无法访问**
- 检查文件路径是否正确
- 确认 `vercel.json` 中的路由配置
- 验证文件是否存在于仓库中

### 调试方法

**查看实时日志**
```bash
vercel logs your-deployment-url --follow
```

**本地测试**
```bash
# 安装依赖
npm install

# 启动本地开发服务器
vercel dev

# 访问 http://localhost:3000
```

## 🔒 安全建议

1. **设置环境变量**
   - 不要在代码中硬编码敏感信息
   - 使用 Vercel 环境变量功能

2. **启用速率限制**
   - 当前配置已包含基本的速率限制
   - 可根据需要调整限制参数

3. **使用 HTTPS**
   - Vercel 自动提供 HTTPS
   - 确保快捷指令中使用 HTTPS URL

## 📞 获取帮助

如果遇到问题：

1. 查看 [Vercel 官方文档](https://vercel.com/docs)
2. 检查项目的部署日志
3. 在项目仓库中提交 Issue

---

**🎉 恭喜！你现在可以使用当前仓库直接部署到 Vercel 了！**

这样部署的好处：
- ✅ 使用你现有的仓库，不会创建新仓库
- ✅ 自动同步代码更改
- ✅ 保持版本控制历史
- ✅ 支持协作开发
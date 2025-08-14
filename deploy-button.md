# 🚀 一键部署到 Vercel

点击下面的按钮一键部署 GeoPort 快捷指令项目到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fgeoport-shortcuts&project-name=geoport-shortcuts&repository-name=geoport-shortcuts&env=NODE_ENV&envDescription=Node.js%20environment&envLink=https%3A%2F%2Fvercel.com%2Fdocs%2Fconcepts%2Fprojects%2Fenvironment-variables)

## 部署后配置

### 1. 获取部署地址
部署完成后，Vercel 会提供一个类似这样的地址：
```
https://geoport-shortcuts-abc123.vercel.app
```

### 2. 测试部署
使用提供的测试脚本验证部署：

```bash
# 安装 Node.js 后运行
node deploy-test.js https://your-app.vercel.app
```

### 3. 配置快捷指令
在 iOS 快捷指令中更新 API 地址：

**设置定位快捷指令：**
- URL: `https://your-app.vercel.app/api/v1/set-location`
- 方法: POST
- 请求头: `Authorization: Bearer demo_token`
- 请求体: JSON 格式的坐标数据

**停止定位快捷指令：**
- URL: `https://your-app.vercel.app/api/v1/stop-location`
- 方法: POST
- 请求头: `Authorization: Bearer demo_token`

### 4. 访问 Web 控制面板
直接访问部署地址即可使用 Web 控制面板：
```
https://your-app.vercel.app
```

## 环境变量配置（可选）

在 Vercel 项目设置中可以添加以下环境变量：

- `NODE_ENV`: `production`
- `AUTH_SECRET`: 自定义认证密钥
- `ALLOWED_ORIGINS`: 允许的域名列表

## 故障排除

如果部署失败，请检查：

1. **依赖问题**: 确保 `package.json` 中的依赖版本正确
2. **Node.js 版本**: 确保使用 Node.js 18 或更高版本
3. **API 路由**: 检查 `vercel.json` 中的路由配置
4. **静态文件**: 确保 `web-interface/index.html` 文件存在

查看详细的修复指南：[DEPLOYMENT-FIX.md](./DEPLOYMENT-FIX.md)
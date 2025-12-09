# 部署指南

本文档说明如何将儿童识字小报生成器部署到生产环境。

## 部署选项

### 1. 静态网站托管（推荐）

由于这是一个纯前端应用，可以部署到任何静态网站托管服务：

#### GitHub Pages
1. 将代码推送到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择源分支（通常是 `main` 或 `gh-pages`）
4. 访问 `https://[username].github.io/[repo-name]`

#### Netlify
1. 登录 Netlify 并连接到 GitHub 仓库
2. 设置构建命令为空（纯静态文件）
3. 设置发布目录为根目录
4. 自动部署完成

#### Vercel
1. 登录 Vercel 并导入项目
2. 选择预设为 "Static Site"
3. 部署设置保持默认
4. 点击部署

### 2. 自定义服务器

如果您有自己的服务器：

#### Nginx 配置示例
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/children-literacy-generator;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_types text/css application/javascript image/svg+xml;
}
```

#### Apache 配置示例
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /path/to/children-literacy-generator

    <Directory /path/to/children-literacy-generator>
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

## 环境要求

- 支持 HTTPS（API 调用需要）
- 支持 CORS（如果需要跨域）
- 建议启用 HTTP/2 以提高性能

## 性能优化建议

### 1. 启用资源压缩
- 使用 gzip 或 brotli 压缩
- 压缩 HTML、CSS、JS 文件

### 2. 设置缓存头
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. 使用 CDN
- 将静态资源托管到 CDN
- 减少服务器负载

### 4. 预加载关键资源
在 `index.html` 的 `<head>` 中添加：
```html
<link rel="preload" href="css/main.css" as="style">
<link rel="preload" href="js/app.js" as="script">
```

## 安全注意事项

1. **API Key 保护**
   - API Key 只存储在用户浏览器中
   - 不要在服务器端存储 API Key
   - 考虑添加使用统计以监控滥用

2. **CORS 配置**
   如果需要从其他域访问，配置正确的 CORS 头

3. **HTTPS**
   - 强制使用 HTTPS
   - 配置 SSL 证书

## 监控和分析

### 1. 访问统计
可以使用以下服务：
- Google Analytics
- 百度统计
- 腾讯分析

### 2. 错误监控
- Sentry
- 阿里云日志服务

### 3. 性能监控
- Lighthouse CI
- Web Vitals

## 备份策略

- 定期备份源代码
- 使用 Git 进行版本控制
- 重要配置文件单独备份

## 故障排除

### 常见问题

1. **API 调用失败**
   - 检查 CORS 配置
   - 确认 API URL 正确
   - 查看浏览器控制台错误信息

2. **页面加载慢**
   - 检查资源压缩
   - 优化图片大小
   - 启用浏览器缓存

3. **移动端显示异常**
   - 检查响应式设计
   - 测试不同屏幕尺寸

## 更新维护

1. **更新内容**
   - 添加新场景词汇
   - 优化提示词模板
   - 改进 UI 设计

2. **版本发布**
   - 使用语义化版本号
   - 更新 CHANGELOG
   - 创建发布标签

3. **用户反馈**
   - 提供联系方式
   - 收集使用建议
   - 及时修复问题
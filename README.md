# 冷轲 - 产品经理个人简历网站

一个简约现代的个人简历网站，用于展示产品经理的专业能力和作品集。

## 项目特点

- **响应式设计** - 完美适配桌面、平板和移动设备
- **简约现代风格** - 干净、留白、突出内容
- **纯静态技术栈** - HTML/CSS/JS，易于维护和部署
- **丰富的交互** - 平滑滚动、动画效果、作品集筛选
- **完整的模块** - 首页、个人简介、技能、经历、教育、作品集、联系方式

## 项目结构

```
ResumeWeb2/
├── index.html              # 主页面（单页应用）
├── css/
│   ├── style.css          # 主样式文件
│   ├── responsive.css     # 响应式样式
│   └── animations.css     # 动画效果
├── js/
│   ├── main.js            # 主交互逻辑
│   ├── navigation.js      # 导航功能
│   └── portfolio.js       # 作品集筛选/展示
├── assets/
│   ├── images/            # 图片资源
│   ├── icons/             # 图标
│   └── documents/         # 文档（如简历PDF）
└── README.md              # 项目说明
```

## 快速开始

### 1. 本地预览

直接在浏览器中打开 `index.html` 文件即可预览网站。

### 2. 使用本地服务器（推荐）

为了获得最佳体验，建议使用本地服务器：

**使用 Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**使用 Node.js:**
```bash
# 安装 http-server
npm install -g http-server

# 启动服务器
http-server -p 8000
```

**使用 VS Code:**
- 安装 "Live Server" 扩展
- 右键点击 `index.html`，选择 "Open with Live Server"

### 3. 访问网站

打开浏览器访问 `http://localhost:8000`

## 自定义指南

### 修改个人信息

1. **基本信息**: 编辑 `index.html` 中的个人介绍、联系方式等
2. **工作经历**: 修改 Experience 部分的时间轴内容
3. **教育背景**: 更新 Education 部分的学校和专业信息
4. **技能展示**: 调整 Skills 部分的技能项和进度条

### 修改样式

1. **颜色主题**: 编辑 `css/style.css` 中的 CSS 变量
   ```css
   :root {
       --color-primary: #2563EB;      /* 主色 */
       --color-secondary: #F97316;    /* 辅助色 */
       --color-accent: #10B981;       /* 强调色 */
   }
   ```

2. **字体**: 修改 `--font-primary` 变量
3. **间距**: 调整 `--spacing-*` 变量

### 添加作品

1. 在 `js/portfolio.js` 中的 `portfolioData` 对象添加新条目
2. 在 `index.html` 的 Portfolio 部分添加对应的 HTML 结构
3. 更新筛选按钮（如需要新的分类）

### 添加图片

1. 将图片放入 `assets/images/` 目录
2. 在 HTML 中引用图片路径
3. 建议优化图片大小以提高加载速度

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)
- IE 11+ (基本支持)

## 性能优化

### 图片优化
- 使用 WebP 格式（如浏览器支持）
- 压缩图片文件大小
- 使用适当的图片尺寸

### 代码优化
- CSS 和 JS 文件已优化
- 使用了防抖和节流技术
- 实现了懒加载（如启用）

## 部署选项

### GitHub Pages
1. 创建 GitHub 仓库
2. 上传项目文件
3. 在 Settings 中启用 GitHub Pages
4. 选择 main 分支作为源

### Vercel
1. 注册 Vercel 账号
2. 导入 GitHub 仓库
3. 自动部署完成

### Netlify
1. 注册 Netlify 账号
2. 拖拽项目文件夹到 Netlify
3. 自动部署完成

### 传统主机
1. 将所有文件上传到主机
2. 确保 `index.html` 在根目录
3. 访问你的域名

## 常见问题

### Q: 如何修改导航菜单？
A: 编辑 `index.html` 中的 `<nav>` 部分和 `js/navigation.js` 中的相关代码。

### Q: 如何添加深色模式？
A: 在 `css/responsive.css` 中取消注释深色模式部分，并添加切换按钮的 JS 代码。

### Q: 如何集成后端表单处理？
A: 修改 `js/main.js` 中的 `submitForm` 函数，连接到你的后端 API。

### Q: 如何添加博客功能？
A: 需要创建新的页面模板和文章列表，或者考虑使用静态站点生成器。

## 许可证

MIT License - 可自由使用和修改

## 联系方式

如有问题或建议，请联系：
- 邮箱：lenke@example.com
- 微信：lenke_pm

---

**享受你的新网站！** 🚀

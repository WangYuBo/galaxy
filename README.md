# 🌌 太阳系行星探索 - 互动式3D太阳系

一个完整的纯前端太阳系行星交互式模拟器，使用HTML5、CSS3和原生JavaScript构建，支持在GitHub Pages上无缝部署。

## ✨ 特性

### 🎨 视觉效果
- **伪3D太阳系**：使用CSS 3D Transforms创建深度感
- **动态轨道**：行星围绕太阳运行，速度随距离递减
- **发光效果**：鼠标悬停时行星发光和放大
- **流畅动画**：基于CSS动画和JavaScript的平滑过渡
- **星空背景**：动态星星和星云层，营造深空氛围
- **逼真行星**：每个行星都有独特的纹理和特征（土星环、木星条纹、地球云层等）

### 🎮 交互功能
- **点击行星**：查看详细信息
- **悬停效果**：预览行星名称和发光效果
- **信息面板**：显示行星详细数据（直径、距离、温度等）
- **速度控制**：调整动画播放速度
- **标签切换**：显示/隐藏行星名称
- **搜索功能**：快速查找行星
- **键盘导航**：支持Tab、Enter、Esc等快捷键

### 📱 响应式设计
- **桌面端**：完整的3D视角和侧边信息面板
- **平板端**：优化的布局和触控交互
- **手机端**：适配小屏幕的全屏信息面板
- **超小屏幕**：自动隐藏标签，简化布局

### ♿ 无障碍访问
- 完整的键盘导航支持
- ARIA标签和语义化HTML
- 屏幕阅读器兼容
- 高对比度模式支持
- 尊重系统的减少动画偏好

## 🚀 快速开始

### 本地运行

1. **克隆或下载项目**
```bash
git clone <repository-url>
cd solar-system
```

2. **使用本地服务器（推荐）**
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx http-server

# 或使用PHP
php -S localhost:8000
```

3. **在浏览器中打开**
```
http://localhost:8000
```

### GitHub Pages部署

1. **上传到GitHub仓库**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **启用GitHub Pages**
   - 进入仓库Settings → Pages
   - Source选择 "Deploy from a branch"
   - Branch选择 "main"
   - 点击Save

3. **访问你的网站**
```
https://<your-username>.github.io/<repository-name>
```

## 📁 项目结构

```
solar-system/
│
├── index.html              # 主HTML文件
│
├── css/                    # 样式文件
│   ├── main.css           # 主要样式和变量
│   ├── planets.css        # 行星具体样式
│   ├── animations.css     # 动画效果
│   └── responsive.css     # 响应式设计
│
├── js/                     # JavaScript文件
│   ├── planet-data.js     # 行星数据
│   ├── utils.js           # 工具函数
│   └── solar-system.js    # 主交互逻辑
│
├── assets/                 # 资源文件
│   └── images/            # 图片资源（备用）
│
└── README.md              # 项目说明
```

## 🎯 使用说明

### 桌面端操作

| 操作 | 说明 |
|------|------|
| 鼠标悬停行星 | 查看行星名称和发光效果 |
| 点击行星 | 查看详细信息，移动到中央 |
| 点击"重置视图"按钮 | 返回初始状态 |
| 拖动速度滑块 | 调整动画速度 |
| 勾选"显示标签" | 切换行星名称显示 |
| 在搜索框输入 | 搜索并快速定位行星 |
| 按键盘Esc | 快速返回初始状态 |
| 按键盘R | 重置视图 |
| 按键盘S | 聚焦搜索框 |

### 移动端操作

| 操作 | 说明 |
|------|------|
| 触摸行星 | 查看详细信息 |
| 滑动信息面板 | 查看更多内容 |
| 使用控制面板 | 调整设置 |
| 旋转设备 | 自动适配布局 |

### 键盘快捷键

- `Enter` 或 `Space`：选择当前聚焦的行星
- `Arrow Left/Right`：在行星间导航
- `Esc`：重置视图
- `R`：重置视图
- `S`：聚焦搜索框
- `Tab`：在可交互元素间切换

## 🛠️ 自定义配置

### 修改行星数据

编辑 `js/planet-data.js` 文件：

```javascript
const planetData = {
    mercury: {
        name: '水星',
        englishName: 'Mercury',
        diameter: '4,879 km',
        // ... 更多数据
    },
    // ... 其他行星
};
```

### 调整动画速度

```javascript
// 在solar-system.js中修改默认值
this.animationSpeed = 1; // 1为正常速度，范围0.5-3
```

### 自定义颜色

在 `css/main.css` 中修改CSS变量：

```css
:root {
    --sun-color: #FDB813;
    --mercury-color: #8C7853;
    --venus-color: #FFC649;
    /* ... 更多颜色 */
}
```

### 调整轨道大小

在 `css/main.css` 中修改轨道尺寸：

```css
.orbit-mercury { 
    width: 120px; 
    height: 120px; 
    /* ... */
}
```

## 🎨 技术特性

### CSS特性
- CSS变量（自定义属性）
- Flexbox和Grid布局
- CSS 3D Transforms
- CSS动画和过渡
- 响应式设计（移动优先）
- 硬件加速（will-change）
- CSS过滤器（模糊、阴影等）

### JavaScript特性
- ES6+语法（类、箭头函数、解构等）
- 事件委托和防抖
- 自定义事件系统
- 本地存储（用户偏好）
- Intersection Observer（性能优化）
- RequestAnimationFrame（动画控制）

### 性能优化
- 使用CSS `transform` 而非 `position` 进行动画
- 启用硬件加速
- 事件防抖和节流
- 懒加载（通过Intersection Observer）
- 优化的重绘和重排
- 尊重 `prefers-reduced-motion`

## 🌐 浏览器兼容性

| 浏览器 | 最低版本 | 备注 |
|--------|----------|------|
| Chrome | 60+ | ✅ 完全支持 |
| Firefox | 60+ | ✅ 完全支持 |
| Safari | 12+ | ✅ 完全支持 |
| Edge | 79+ | ✅ 完全支持 |
| iOS Safari | 12+ | ✅ 完全支持 |
| Chrome Android | 60+ | ✅ 完全支持 |

## 📊 数据来源

行星的物理数据基于NASA公开资料：
- 直径：赤道直径
- 距离：平均轨道半径
- 温度：表面或云层温度范围
- 公转周期：绕太阳公转一周的时间
- 自转周期：绕自轴旋转一周的时间

## 🤝 贡献

欢迎提交Issue和Pull Request！

### 开发计划
- [ ] 添加更多卫星系统
- [ ] 实现真实比例模式
- [ ] 添加行星对比功能
- [ ] 支持多语言
- [ ] 添加音效
- [ ] WebXR支持（VR模式）

## 📄 许可证

MIT License - 可自由使用、修改和分发。

## 🙏 致谢

- NASA提供的行星数据
- CSS 3D技术社区
- 所有贡献者的支持

## 📞 联系我们

如有问题或建议，请提交Issue。

---

⭐ 如果这个项目对你有帮助，请给个Star支持一下！

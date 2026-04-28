# 图片展示网站

一个现代化的图片卡牌展示网站，支持响应式布局、筛选功能和平滑滚动。

## ✨ 功能特性

- 📱 **响应式设计** - 在手机、平板和桌面上完美显示
- 🎨 **现代化UI** - 渐变背景、卡牌阴影和流畅动画
- 🔍 **筛选功能** - 按类别快速筛选图片（全部、自然风景、动物、建筑、美食、人物）
- ⚡ **高性能** - 图片延迟加载、虚拟滚动优化
- 🎯 **交互体验** - 鼠标悬停效果、点击预览等

## 📁 文件结构

```
image-gallery/
├── index.html      # HTML主文件
├── style.css       # 样式表
├── script.js       # JavaScript功能
└── README.md       # 项目说明
```

## 🚀 快速开始

### 方法1：直接打开（推荐）
1. 在浏览器中打开 `index.html` 文件
2. 即可看到图片展示网站

### 方法2：本地服务器（推荐用于优化性能）
```bash
# 使用Python 3
python -m http.server 8000

# 或使用Node.js
npx http-server

# 或使用PHP
php -S localhost:8000
```
然后访问 `http://localhost:8000`

## 🎨 自定义指南

### 修改图片数据
编辑 `script.js` 中的 `imageData` 数组：

```javascript
const imageData = [
    {
        id: 1,
        title: '你的标题',
        category: 'nature',  // all, nature, animal, architecture, food, people
        image: 'https://your-image-url.jpg'
    },
    // 更多图片...
];
```

### 修改筛选分类
在 `script.js` 中编辑 `categoryLabels` 对象：

```javascript
const categoryLabels = {
    all: '全部',
    nature: '自然风景',
    animal: '动物',
    // 添加你的分类...
};
```

在 `index.html` 中添加对应的筛选按钮：

```html
<button class="filter-btn" data-filter="your-category">你的分类</button>
```

### 修改样式
编辑 `style.css` 文件：

- **背景颜色**：修改 `body` 的 `background` 属性
- **网格列数**：修改 `.gallery-grid` 的 `grid-template-columns`
- **卡牌大小**：调整 `minmax(250px, 1fr)` 的值
- **颜色方案**：修改 `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` 的颜色

## 🖼️ 使用本地图片

如果要使用本地图片，可以：

1. **创建图片文件夹**：在项目目录下创建 `images` 文件夹
2. **更新图片路径**：
```javascript
image: './images/my-image.jpg'  // 相对路径
```

## 🌐 集成公开图片API

当前项目使用 Unsplash API 的图片。可以替换为其他免费API：

- **Unsplash**: https://unsplash.com/
- **Pexels**: https://www.pexels.com/
- **Pixabay**: https://pixabay.com/
- **Lorem Picsum**: https://picsum.photos/

## 🔧 高级功能

### 添加图片预览模态框
可以在 `viewImage()` 函数中实现：

```javascript
function viewImage(item) {
    // 创建模态框，显示大图
}
```

### 无限滚动加载
修改滚动监听部分来实现动态加载更多图片：

```javascript
galleryContainer.addEventListener('scroll', () => {
    if (scrollTop + clientHeight >= scrollHeight - 50) {
        loadMoreImages();  // 实现该函数
    }
});
```

### 搜索功能
添加搜索输入框，筛选图片标题：

```javascript
function searchImages(keyword) {
    // 按标题搜索图片
}
```

## 📱 浏览器兼容性

- ✅ Chrome/Edge 最新版本
- ✅ Firefox 最新版本
- ✅ Safari 最新版本
- ✅ 移动浏览器

## 📝 许可证

MIT License - 可自由使用和修改

## 💡 提示

1. **懒加载**：使用了 `loading="lazy"` 属性，大幅提升加载速度
2. **错误处理**：图片加载失败时会显示占位符
3. **动画延迟**：卡牌进入时有交错动画效果
4. **无障碍性**：所有元素都有适当的标签和alt文本

## 🎯 进阶扩展

- [ ] 添加图片上传功能
- [ ] 整合后端API获取动态数据
- [ ] 添加收藏/点赞功能
- [ ] 实现全屏预览
- [ ] 添加分享功能
- [ ] 支持拖拽排序

---

**享受你的图片展示网站！** 🎉

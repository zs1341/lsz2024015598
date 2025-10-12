# 贪吃蛇游戏

一个使用Next.js开发的现代化贪吃蛇游戏，具有响应式设计和多种控制方式。

## 功能特性

- 🎮 经典贪吃蛇游戏玩法
- 🎨 现代化的UI设计
- 📱 响应式设计，支持移动端
- ⌨️ 支持键盘控制（方向键和WASD）
- 🖱️ 支持触摸控制（移动端滑动）
- ⏸️ 暂停/继续功能
- 📈 分数和速度系统

## 控制方式

- **PC端**: 使用方向键或WASD控制蛇的移动
- **移动端**: 在屏幕上滑动控制方向
- **空格键**: 暂停/继续游戏
- **R键**: 重新开始游戏

## 安装和运行

1. 确保你已安装Node.js（版本18或更高）

2. 安装项目依赖：

```bash
npm install
```

3. 运行开发服务器：

```bash
npm run dev
```

4. 在浏览器中打开 `http://localhost:3000` 查看游戏

## 构建生产版本

```bash
npm run build
```

然后运行生产版本：

```bash
npm start
```

## 文件结构

```
src/
  app/
    page.tsx     # 主游戏页面
    layout.tsx   # 页面布局
    globals.css  # 全局样式
```

## 技术栈

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- 原生JavaScript游戏逻辑
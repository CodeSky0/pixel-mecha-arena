# 🎮 Pixel Mecha Arena

钢铁角斗场 - 基于现代 Web 技术的高性能机甲格斗游戏

## 🛠️ 技术栈

- **Vite 8** - 极速构建工具，提供毫秒级热更新
- **TypeScript 7 (strict)** - 严格类型检查，确保代码质量
- **Three.js r185** - 最新版专业 WebGL 3D 渲染引擎
- **ES Modules** - 原生模块化支持

## 📦 项目结构

```
pixel-mecha-arena/
├── src/
│   ├── main.ts          # 游戏入口和主循环
│   ├── types.ts         # TypeScript 类型定义
│   └── game/
│       ├── Scene.ts     # 场景管理器（相机、渲染器、灯光）
│       └── Mech.ts      # 机甲实体类
├── index.html           # HTML 入口
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置（strict 模式）
└── package.json         # 项目依赖
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

启动本地开发服务器，支持热模块替换（HMR）。

### 生产构建

```bash
npm run build
```

使用 Vite 构建优化的生产版本，输出到 `dist/` 目录。

### 预览构建结果

```bash
npm run preview
```

## ⚙️ 配置说明

### TypeScript (tsconfig.json)

启用严格模式，包含以下增强选项：
- `strict: true` - 全部严格检查
- `noUnusedLocals: true` - 检测未使用的局部变量
- `noUnusedParameters: true` - 检测未使用的参数
- `noUncheckedIndexedAccess: true` - 索引访问检查
- `noImplicitOverride: true` - 要求显式 override 修饰符

### Vite (vite.config.ts)

- 基础路径设置为相对路径 `./`
- 构建目标为 `esnext`
- 禁用源码映射以减小体积
- 开发服务器端口 3000

## 🎯 特性

- ✅ 完整的 TypeScript 严格类型系统
- ✅ Three.js 最新渲染引擎
- ✅ 高性能 WebGL 渲染
- ✅ 模块化代码架构
- ✅ 生产级构建优化
- ✅ 响应式设计

## 📄 License

ISC

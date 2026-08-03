# ⚙️ 钢铁角斗场 · Pixel Mecha Arena

> A retro pixel mecha fighting game in **pure vanilla JS & Canvas** — zero dependencies, zero image assets, single file.
>
> 纯原生 JavaScript + Canvas 实现的像素风机甲格斗游戏：无框架、无图片资源、单文件即开即玩。

![license](https://img.shields.io/badge/license-MIT-blue)
![js](https://img.shields.io/badge/JavaScript-100%25-yellow)
![size](https://img.shields.io/badge/single--file-orange)

<!-- 在这里插入游戏截图或 GIF -->
<!-- ![demo](./docs/demo.gif) -->

🎮 **在线试玩 / Play Online**：[https://CodeSky0.github.io/pixel-mecha-arena/
](https://pixel-mecha-arena.cosky.top/)
---

## ✨ 特性 Features

- 🥊 **完整格斗系统**：移动 / 跳跃 / 轻击 / 重击 / 防御 / 能量必杀，含硬直、击退、顿帧、屏幕震动等打击感设计
- 🔗 **连招取消**：轻击命中后可取消接第二段轻击或重击终结（轻·轻·重），连击伤害递减、带连击计数 HUD 与 8 帧输入缓冲
- 🏆 **八强锦标赛**：8 台可选机甲（攻 / 速 / 血属性各异），单败淘汰对阵图，非玩家场次按战力自动模拟，逐轮晋级至冠军
- 🗺️ **双竞技场**：黄昏废土 / 霓虹酸雨（含雨粒子），标题界面一键切换，锦标赛每轮自动轮换
- 🤖 **反应型 AI**：会接近、抢攻、举盾格挡、蓄必杀，侵略性随回合 / 轮次成长；支持 1P 挑战 AI 与 2P 本地对战
- 🎨 **全程序化像素美术**：角色、场景全部由代码实时绘制（像素纸娃娃姿态系统 + 分层视差背景 + CRT 扫描线），无任何图片资源
- 🔊 **WebAudio 合成音效**：所有音效由振荡器与噪声包络实时合成，无音频文件
- 🖼️ **精灵图替换接口**：内置 sprite sheet 渲染通道，丢一张图即可切换为真实美术

## 🕹️ 操作 Controls

| 动作 | P1 烈焰号 | P2 苍雷号 |
|---|---|---|
| 移动 / 跳跃 / 防御 | `A` `D` / `W` / `S` | `←` `→` / `↑` / `↓` |
| 轻击 / 重击 / 必杀 | `J` / `K` / `L` | `,` / `.` / `/`（或小键盘 1/2/3） |

| 全局按键 | 功能 |
|---|---|
| `1` / `2` / `3` | 挑战 AI / 本地对战 / 锦标赛 |
| `N` | 切换竞技场主题（标题界面） |
| `P` / `Esc` | 暂停 |
| `M` | 静音 |
| `Enter` | 确认 / 再战 |

**连招提示**：轻击命中后按 `J` 接第二段轻击、按 `K` 接重击终结。连击伤害递减（88% → 76%）。

## 🚀 快速开始 Quick Start

无需构建、无需依赖，三选一：

```bash
# 方式一：直接双击打开
# 下载 index.html 后用浏览器打开即可

# 方式二：clone 后本地打开
git clone https://github.com/CodeSky0/pixel-mecha-arena.git
cd pixel-mecha-arena
open index.html        # macOS；Windows 直接双击文件

# 方式三：任意静态服务器
npx serve .
```

## 🏗️ 技术实现 Architecture

单文件（`index.html` 内嵌 `<script>`），内部模块划分：

```
CONFIG        常量 / 机甲调色板与属性 / 招式帧数据（前摇·判定·后摇）
AUDIO         WebAudio 合成器（振荡器 + 噪声包络）
SCENE         主题化场景：天空色带·抖动过渡 / 城市剪影 / 地面，离屏预渲染
PARTICLES     火花 / 碎片 / 烟雾 / 飘字 / 雨
MECH RENDER   drawMech() 调度器 → 程序化像素纸娃娃 or 精灵图渲染
FIGHTER       Fighter 类：状态机 + 连招 chain / 输入缓冲 / 属性倍率
COMBAT        命中判定 / 格挡结算 / 连击伤害递减 / KO / 能量炮
AI            决策计时器式 AI（距离判断 + 举盾反应 + 难度成长）
TOURNAMENT    8 强单败淘汰：种子 / 模拟 / 晋级 / 冠军结算
GAME FSM      title → intro → fight → ko → end，含锦标赛分支
MAIN LOOP     rAF 主循环：顿帧冻结 → update → render → syncHUD
```

**关键技术点**：

- 内部分辨率 512×288，`image-rendering: pixelated` 放大，像素格 P=3
- 角色为「程序化像素纸娃娃」：矩形部件按状态机切换姿态，刀刃用 Bresenham 像素线绘制
- 打击感五件套：hit-stop 顿帧、屏幕震动、白闪、火花粒子、伤害飘字
- 命中判定为矩形 AABB，按招式帧数据分「前摇 / 判定 / 后摇」三阶段

## 🎨 自定义 Customization

### 换成真实美术（精灵图）

`drawMech()` 已内置精灵图渲染通道，准备一张按状态分行、每格 48×48、脚底居中对齐的 PNG，在控制台或代码里调用：

```js
loadSpriteSheet('mechs.png', 48, 48);
```

行布局见代码中 `SHEET_ROWS`（idle / walk / attackL / attackH / block / hit / special / win）。加载失败会自动回退程序化渲染。

### 新增机甲

在 `PALETTES` 数组追加一项即可（含配色与攻 / 速 / 血属性）：

```js
{name:'新机甲', en:'NEW-0', body:'#xxx', dark:'#xxx', light:'#xxx',
 frame:'#xxx', visor:'#xxx', glow:'#xxx', power:1.0, speed:1.0, hp:100, desc:'描述'}
```

### 新增竞技场主题

在 `THEMES` 数组追加主题对象（天空色带、城市配色、地面条纹、是否下雨等字段），调用 `applyTheme(n)` 切换。

## 🗺️ Roadmap

- [ ] 空中连段与受身（tech recovery）
- [ ] 更多竞技场（雪地 / 熔炉）
- [ ] 锦标赛存档与排行榜（localStorage）
- [ ] 移动端触屏虚拟按键

## 📄 License

[MIT](./LICENSE) © CodeSky0

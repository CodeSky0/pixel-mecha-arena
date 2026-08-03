# ⚙️ 钢铁角斗场 · Pixel Mecha Arena

> A retro pixel mecha fighting game in **pure vanilla JS & Canvas** — zero dependencies, zero image assets, single file.
>
> 纯原生 JavaScript + Canvas 实现的像素风机甲格斗游戏：无框架、无图片资源、单文件即开即玩。

![license](https://img.shields.io/badge/license-MIT-blue)
![size](https://img.shields.io/github/size/CodeSky0/pixel-mecha-arena/index.html?label=size)
![js](https://img.shields.io/badge/JavaScript-100%25-yellow)

<!-- 在这里插入游戏截图或 GIF -->
<!-- ![demo](./docs/demo.gif) -->

🎮 **在线试玩 / Play Online**：https://CodeSky0.github.io/pixel-mecha-arena/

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

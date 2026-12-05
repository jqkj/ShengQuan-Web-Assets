# 圣泉传说 | Sheng Quan Chuan Shuo

**《十字军之王 III》非官方奇幻玩法模组 · An unofficial fantasy gameplay mod for Crusader Kings III**

![圣泉传说 / Sheng Quan Chuan Shuo](assets/v1/hero.webp)

**[中文介绍](#中文介绍) · [English Introduction](#english-introduction)**

---

## 中文介绍

**《圣泉传说》（Sheng Quan Chuan Shuo）** 是一款为《十字军之王 III》（Crusader Kings III）制作的非商业奇幻题材模组。故事围绕**湖水女神、圣泉的庇护与凡人之间的誓约**展开，让王朝经营、角色培养、信仰与战争融入一个不断延伸的奇幻世界。

在这里，圣泉不只是传说中的神迹。你可以召集追随者、培育继承人、建立学院与骑士团，探索圣泉悬圃、宝物与锻造体系，并在阿斯塔特、龙泉等扩展内容中体验不同的角色与军事玩法。

### 主要内容

- **湖水女神与圣泉世界**：圣泉悬圃、信仰叙事，以及与女神意志相联系的角色和事件。
- **角色与王朝**：圣泉征召、血脉传承、学院教育、宫廷职位和人物成长。
- **骑士与战争**：圣泉骑士团的册封、管理、召集和继承，以及特色战斗单位。
- **宝物与日常**：宝物库、熔炉、军械、塔罗牌及其他可探索的互动系统。
- **奇幻扩展**：阿斯塔特职业、龙泉等跨题材内容，为不同路线提供新的体验。

> 本项目持续开发，具体功能、启用条件和最新玩法以模组当前版本及介绍网站为准。

**📖 [进入《圣泉传说》模组介绍网站](https://muse.ai/s/sheng-quan-chuan-shuo-jxu6rixqxwxyxyxzxd/-qRiEHOQXrpWyZFdL819FmUzMLcl_BvKUs1CGnddfYE)**

这个仓库保存的是**介绍网站 HTML 与公开展示用图片**，便于网页更新及图片加速加载；**不是 CK3 模组本体的下载安装包，也不公开私人模组源码**。

---

## English Introduction

**Sheng Quan Chuan Shuo** is a non-commercial fantasy mod for **Crusader Kings III**. Centered on the **Lady of the Lake, the sacred springs, and the vows binding mortals to divine power**, it brings a growing fantasy setting into the game's dynastic politics, character development, faith, and warfare.

In this world, the sacred spring is more than a distant legend. Recruit followers, guide the next generation, establish an academy and an order of knights, discover treasures and forge equipment, and explore additional paths through Astartes professions, Longquan, and other fantasy-themed systems.

### Key Features

- **The Lady of the Lake and the Sacred Springs** — a fantasy setting built around the sacred sanctuary, faith, characters, and events.
- **Characters and Dynasties** — recruitment, bloodline legacies, academy education, court roles, and character progression.
- **Knights and Warfare** — the Sacred Spring Knightly Order, including investiture, management, mustering, and succession, alongside distinctive military content.
- **Treasures and Everyday Stories** — a treasury, forge, equipment, tarot readings, and other interactive features.
- **Fantasy Expansions** — Astartes professions, Longquan, and additional paths for roleplaying and warfare.

> Development is ongoing. For current availability, requirements, and gameplay details, please refer to the latest mod version and the official project guide.

**📖 [Explore the Sheng Quan Chuan Shuo Mod Guide](https://muse.ai/s/sheng-quan-chuan-shuo-jxu6rixqxwxyxyxzxd/-qRiEHOQXrpWyZFdL819FmUzMLcl_BvKUs1CGnddfYE)**

This repository contains the **bilingual showcase website and public-facing visual assets**. It is **not the playable CK3 mod or an installation package**, and it does not expose the private mod source code.

---

## 当前版本 / Current Release

**V3.1.6.6「宝物库与精钢军械」 / Treasury & Refined Steel**

- 抽取前可预览宝物出货概率，圣泉馈赠标出保底格，装备精钢后可见检阅决议。
- Preview Treasury draw odds, see the guaranteed Sacred Spring Reward slot, and find the inspection decision after equipping refined steel.
- [本版公告 / Release notes](versions/3.1.6.6.md) · [静态页面 / Player page](versions/3.1.6.6.html) · [Steam 工坊更新日志 / Workshop Change Notes](https://steamcommunity.com/sharedfiles/filedetails/changelog/3381939779)

**Important:** The GitHub repository stores source files and public assets. Updating GitHub does **not** automatically publish changes to the Muse-hosted live site.

## 网站资源 / Website Assets

### 独立玩法专题 / Standalone feature articles

**[湖畔诸事 · 35 篇独立专题页](topics/index.html)** · [CK3 货币与图标词典](topics/resources.html) · [专题维护与部署说明](topics/README.md)

仓库保留 `topics/` 作为**多文件静态主机的辅助源码与独立页面档案**；Muse 实际发布仅使用根目录 `index.html`，其中通过 `#m9` 等站内路由直接阅读全部 30 个功能与支持主题、5 个阿斯塔特职业。例如 [圣泉骑士团](topics/m9.html)、[泉水血脉](topics/m2.html)、[阿斯塔特药剂师](topics/profession-apothecary.html)。每篇保留已核对的中文长文、英文旧稿、可展开的操作规则、关联主题与状态提醒。英文目前尚未完成与最新中文修订的全量同步复审。

**Muse 发布规则：** 每个 Muse 空间只接受一个 HTML：复制或上传仓库根目录 `index.html`，不发布 `topics/*.html`、`versions/*.html`、外链 CSS 或 JavaScript。专题、资源词典与版本均使用单 HTML 的 `#` 路由；照片、CK3 PNG 和实机截图由 GitHub CDN 提供。GitHub 提交不会自动同步 Muse。

**[Standalone feature compendium: 35 individual articles](topics/index.html)** · [Deployment notes](topics/README.md)

The `topics/` pages are retained for an optional multi-file host and source comparison. **Muse runs solely from the self-contained root `index.html`**: all 35 guide routes, release notes and the resource glossary are inside that one file. Browser images are served from GitHub CDN. The old standalone HTML files are not required for Muse.


- `index.html` — 中英文介绍网站 / bilingual project website.
- `assets/v1/*.webp` — 网站封面、缩略图、截图与背景 / optimized covers, thumbnails, screenshots, and backgrounds.
- `asset_manifest.json` — 图片资源路径索引 / image asset manifest.

Muse 主站的所有大图、实机截图、CK3 资源 PNG 均使用 GitHub 图床按需加载；48 枚自绘 SVG 的深浅主题 PNG 在浏览器内按需生成，不再在主 HTML 内重复内嵌 480 张 PNG。少量品牌 favicon 和装饰 SVG 仍保留内联，以保障单文件发布。网站仍由 Muse 单独发布；**提交到 GitHub 不会自动更新 Muse 线上页面**。

Large artwork and CK3 PNG references load from GitHub. The Muse single-file guide has 35 hash-based routes, and its 48 SVG icon designs can be exported to transparent PNG on demand, without embedding 480 raster copies. Only small brand graphics and SVG definitions remain inline. The live site is published through Muse; **commits to this repository do not automatically update the Muse website**.

## 版权与声明 / Copyright & Disclaimer

《圣泉传说》是非商业同人项目，与 Paradox Interactive 或 Games Workshop 无官方关联，也未获得其背书。游戏名称、商标及第三方知识产权归各自权利人所有。部分插画使用 AI 辅助制作，其权利状态可能因司法管辖区而异。

**本仓库公开展示不等于开放素材授权。** 对于项目原创素材，未授予第三方复制、再分发、修改或商业使用的许可；第三方素材的使用须遵守各自权利人的规定。

*Sheng Quan Chuan Shuo* is an unofficial, non-commercial fan project and is not affiliated with or endorsed by Paradox Interactive or Games Workshop. Third-party intellectual property and trademarks remain with their respective owners. Some illustrations were created with AI assistance; applicable rights may vary by jurisdiction.

**Public access is not an open-content license.** No general permission is granted to reproduce, redistribute, modify, or commercially exploit original project artwork. Third-party material remains subject to its respective rights and terms.

**图标回审 / Icon audit:** [色彩图例、虔诚变体与 UI 扁平图标](topics/resources.html) · [静态检查](topics/verify-wiki.mjs)。

**玩家版更新日志 / Player-readable releases:** [独立版本目录](versions/index.html) · [V3.1.6.6 宝物库与精钢军械](versions/3.1.6.6.html) · [V3.1.6.5 宝物库与犹太借债券](versions/3.1.6.5.html) · [V3.1.6.3 CK3 1.21 适配与宝物熔炉修复](versions/3.1.6.3.html) · [V3.1.6.2 宝物升华、人物招募与学院](versions/3.1.6.2.html) · [V3.1.6.1 泉水之龙](versions/3.1.6.1.html) · [V3.1.6 余烬不熄](versions/3.1.6.html)。


**Muse 单文件发布 / Single-file publishing:** [发布约定与回归清单](MUSE_SINGLE_HTML.md) · [静态校验脚本](scripts/verify-muse-single-html.mjs)。

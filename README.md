# Clara Vidal — Portafolio Web — YYC3-Portafolio-Web

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Portafolio-Web/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Portafolio-Web/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-96%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

这是前端开发者 **Clara Vidal** 的西班牙语个人作品集单页：hero 区含仿终端「perfil.ts」代码窗，两个精选项目案例（Pulso 分析仪表盘原型 / Senda 徒步路线目录概念），Sobre mí 自我介绍与 contacto 邮箱联系方式。`lang="es"`、深绿薄荷配色、可访问性优先。React 19 + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **单页作品集**（`src/App.tsx`）：hero、proyectos 精选案例、sobre mí 与 contacto 四区，语义化 section + `aria-labelledby` 标题锚点导航。
- **仿终端代码窗**（CodeWindow）：带窗口圆点、行号、语法高亮与「● main / TypeScript」状态条的静态展示图，纯 CSS/SVG 无图片。
- **两个项目案例**：Pulso（React+TS+SVG 分析仪表盘原型）与 Senda（React+TS+Tailwind 徒步目录概念），各含描述、职责范围与技术标签。
- **联系即 mailto**：`hola@claravidal.design` 邮箱链接，无表单、无数据收集。
- **可访问性设计**：SVG 图标 `aria-hidden`、键盘可达的导航与箭头组件、大标题 clamp 缩放。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root (lang=es) → src/main.tsx"] --> B["src/App.tsx 单页"]
    B --> C["hero + CodeWindow"]
    B --> D["proyectos 案例卡"]
    B --> E["sobre mí + contacto"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），`lang="es"`，meta 描述与 `#0b1413` 主题色 |
| `src/main.tsx` | React 19 StrictMode 入口 |
| `src/App.tsx` | 全部页面：项目数据、代码窗、案例卡与联系区 |
| `src/index.css` | Tailwind CSS 4 样式与薄荷绿主题 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 静态作品集页：无账号、无后端、无网络请求、无追踪。
- 联系方式为纯 `mailto:` 链接，不收集任何表单数据。
- 全部视觉内联生成，无第三方资源加载。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-portafolio-web/README.md) · [架构说明](./docs/yyc3-portafolio-web/yyc3-portafolio-web-架构说明.md) · [快速开始与构建测试](./docs/yyc3-portafolio-web/yyc3-portafolio-web-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-portafolio-web/yyc3-portafolio-web-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

This is the Spanish-language single-page portfolio of front-end developer **Clara Vidal**: a hero with a terminal-style "perfil.ts" code window, two featured case studies (Pulso, an analytics dashboard prototype / Senda, a hiking-trails catalog concept), an "about me" section, and an email contact. `lang="es"`, a dark-green/mint palette, and accessibility-first markup. React 19 + Vite 8 + Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Single-page portfolio** (`src/App.tsx`): hero, proyectos case studies, sobre mí and contacto sections, with semantic sections and `aria-labelledby` anchored headings.
- **Terminal-style code window** (CodeWindow): window dots, line numbers, syntax highlighting and a "● main / TypeScript" status bar — pure CSS/SVG, no images.
- **Two case studies**: Pulso (React+TS+SVG analytics dashboard prototype) and Senda (React+TS+Tailwind trails catalog concept), each with a description, scope and tech tags.
- **mailto contact**: a plain `hola@claravidal.design` email link — no forms, no data collection.
- **Accessibility-first**: `aria-hidden` SVG icons, keyboard-reachable navigation and arrows, and clamp-scaled headings.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root (lang=es) → src/main.tsx"] --> B["src/App.tsx single page"]
    B --> C["hero + CodeWindow"]
    B --> D["proyectos case cards"]
    B --> E["sobre mí + contacto"]
```

### Security / Privacy

- Static portfolio page: no accounts, no backend, no network requests, no tracking.
- Contact is a plain `mailto:` link; no form data is collected anywhere.
- All visuals are inline; no third-party resources are loaded.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>

# 陆地航母 · 全方位安全分析

《飞行汽车技术基础》课程作业-2 —— 针对飞行汽车某技术/产品的全方位安全分析。

**分析对象**：小鹏汇天「陆地航母」分体式飞行汽车（陆行体 + 飞行体 + 对接界面）
**方法体系**：ARP4761A（PHL → FHA → PSSA → SSA）为主线，叠加 STPA、FMEA、FTA、CCA/ZSA、SORA 思路与 ISO 26262
**产出形式**：纯静态单页网站，无外部依赖，可直接部署到 GitHub Pages

---

## 一、目录结构

```
.
├── index.html          # 入口文件（根目录，符合提交要求）
├── assets/
│   ├── style.css       # 全部样式（含响应式与打印样式）
│   └── app.js          # 阅读进度、目录高亮、回到顶部（原生 JS，无依赖）
└── README.md
```

## 二、本地预览

直接双击 `index.html` 用浏览器打开即可（file:// 协议也能正常工作，无跨域请求）。

## 三、提交前还要做的两件事

姓名 / 学号已填写（刘宇彤 · 15231001，见页首信息栏与页脚），无需再改。剩下两件事：

1. **GitHub 仓库可见性**：必须设为 **Public**，否则老师无法访问。
2. **网页链接提交**：把 Pages 地址填入课程收集页右侧的链接栏（`https://adsafety-yvtcc.feishu.cn/wiki/PP5mw7tX8iicOqkXyvZcj8HUnYc`）。

## 四、部署到 GitHub Pages（无需命令行）

1. 在 GitHub 新建仓库，例如 `landcarrier-safety`，可见性选 **Public**。
2. 点 **Add file → Upload files**，把 `index.html`、`assets/` 整个拖进去（保持 `assets` 目录层级不变）。
3. 进入 **Settings → Pages**，Source 选 `Deploy from a branch`，Branch 选 `main` / 根目录 `/(root)`，保存。
4. 等 1–2 分钟，访问 `https://<你的用户名>.github.io/landcarrier-safety/`。

若用命令行：

```bash
git init
git add .
git commit -m "course assignment 2: land aircraft carrier safety analysis"
git branch -M main
git remote add origin https://github.com/<用户名>/landcarrier-safety.git
git push -u origin main
```

## 五、报告结构（12 节 + 摘要）

| 节 | 内容 | 关键产出 |
|---|---|---|
| 摘要 | 四条核心判断 | 风险重心在界面 |
| 1 | 范围、假设与方法 | 系统边界、任务剖面、方法组合、数据口径 |
| 2 | 系统与构型 | 三域耦合架构、12 项功能与 DAL、能量通路 |
| 3 | 安全目标与适航基线 | 失效分类与概率目标、双重合规冲突、8 条 SAO |
| 4 | 危险源识别 | PHL 24 项、FHA 15 项 |
| 5 | 风险分析 | FTA（5 组割集）、FMEA 10 项、STPA 14 条 UCA、CCA/ZSA |
| 6 | 关键技术深度剖析 | 7 个专题：电推进、电池、对接、人机、DAA、网络安全、坠撞 |
| 7 | 验证与确认 | 验证矩阵、六级试验体系、MOC 与软硬件保证 |
| 8 | 运行安全与持续适航 | 运行限制、MEL、SMS 指标、应急响应 |
| 9 | 风险矩阵与闭环 | 5×5 矩阵、12 项风险登记、ALARP 准则 |
| 10 | 对标与差距 | 六维对标、标准空白 G1–G3 |
| 11 | 结论与建议 | 5 结论、3 设计建议、2 运行限制、2 标准建议 |
| 12 | 附录 | 缩略语、标准清单、假设清单 |

## 六、说明

- 页面为纯静态、零依赖、零 CDN，离线与国内网络环境下均可正常显示。
- 图表均为手绘 SVG（内联），不依赖任何图表库，打印与 PDF 导出效果正常。
- 产品参数取自公开资料，未公开项在文中以 ★ 标注为工程假设，仅用于教学分析，不构成适航符合性证据。
- 本页为课程作业，不代表任何企业或监管机构立场。

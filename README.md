# 明阳集团能碳管理平台 · 高保真原型

以信阳基地为样板的高保真 HTML 原型，数据全部取自信阳基地真实资料（2023–2025 能耗/碳排、2025 光伏月度发电、8760 小时仿真、80 计量点、设备能效、碳足迹汇总表）。

## 目录结构

```
能碳管理平台原型/
├── index.html              原型导航首页（从入口进入各页面）
├── *.html                  各功能页面（见下方清单）
├── css/prototype.css       全局样式
├── js/                     数据与交互脚本
├── reports/                各报表/报告页面
└── 能碳管理平台设计文档/     设计文档（00–12 共 13 篇）
```

## 页面清单

| 页面 | 说明 |
| --- | --- |
| `index.html` | 原型导航首页 |
| `dashboard.html` | 大屏驾驶舱（1920×1080 源网荷储全景） |
| `energy_query.html` | 能耗查询（多介质·多周期·多级下钻） |
| `strategy.html` | 用能策略推荐 |
| `optimize.html` | 能效平衡与优化（8760 仿真） |
| `carbon_accounting.html` | 碳排放核算（范围一/二） |
| `energy_flow.html` | 能流分析（桑基图） |
| `efficiency.html` | 设备能效 |
| `carbon_asset.html` | 碳资产管理 |
| `carbon_footprint.html` | 碳足迹 |
| `budget.html` | 节能预算 |
| `filling.html` / `filling_entry.html` | 数据填报 |
| `supply_chain.html` / `supplier_form.html` | 供应链与供应商 |
| `verification.html` | 核查与认证 |
| `group_dashboard.html` | 集团驾驶舱 |
| `mobile.html` | 移动端 |
| `config.html` | 配置中心 |
| `report.html` | 报表中心 |

## 使用方式

直接用浏览器打开 `index.html` 即可浏览全部页面，无需构建或依赖安装。

## 对应设计文档

详细设计见 `能碳管理平台设计文档/`，其中 `04_UI_UX设计规范.md` 与本原型一一对应。

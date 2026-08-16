/* ============================================================
   明阳集团生产基地数据（真实）
   来源：《明阳集团生产基地清单(智能+电气).xlsx》
   - 29 个基地 + 信阳 2 个附加光伏项目
   - 光伏容量合计 28.20616 MW
   - 发电量为实际数据（万 kWh），缺失为 null
   标注：能耗/碳排/零碳进度字段为集团接入后展示口径（示意）
   ============================================================ */
window.MY = window.MY || {};

MY.factories = [
  /* 智能 · 整机/叶片基地 */
  { no: 1,  name: '包头基地',   group: '智能',   province: '内蒙古', lng: 109.84, lat: 40.66, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 2,  name: '大庆基地',   group: '智能',   province: '黑龙江', lng: 125.03, lat: 46.59, pvMW: 5.678, g2023: 0,    g2024: 746.82, g2025: 674.784 },
  { no: 3,  name: '东方基地',   group: '智能',   province: '海南',   lng: 108.65, lat: 19.10, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 4,  name: '防城港基地', group: '智能',   province: '广西',   lng: 108.35, lat: 21.69, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 5,  name: '酒泉基地',   group: '智能',   province: '甘肃',   lng: 98.49,  lat: 39.73, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 6,  name: '青海基地',   group: '智能',   province: '青海',   lng: 101.78, lat: 36.62, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 7,  name: '乳山基地',   group: '智能',   province: '山东',   lng: 121.52, lat: 36.92, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 8,  name: '汕尾基地',   group: '智能',   province: '广东',   lng: 115.37, lat: 22.79, pvMW: 6.010, g2023: 0,    g2024: 0,    g2025: 485.968 },
  { no: 9,  name: '天津基地',   group: '智能',   province: '天津',   lng: 117.20, lat: 39.08, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 10, name: '乌兰察布基地', group: '智能', province: '内蒙古', lng: 113.13, lat: 40.99, pvMW: 0,    g2023: null, g2024: null, g2025: null },
  { no: 11, name: '锡盟基地',   group: '智能',   province: '内蒙古', lng: 116.09, lat: 43.93, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 12, name: '新疆基地',   group: '智能',   province: '新疆',   lng: 87.62,  lat: 43.83, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 13, name: '信阳基地',   group: '智能',   province: '河南',   lng: 114.09, lat: 32.15, pvMW: 5.92,  g2023: 302.368, g2024: 318.6814, g2025: 440.764 },
  { no: 14, name: '阳江基地',   group: '智能',   province: '广东',   lng: 111.98, lat: 21.86, pvMW: 1.79,  g2023: 148.143, g2024: 140.148, g2025: 106.845 },
  { no: 15, name: '文山基地',   group: '智能',   province: '云南',   lng: 104.24, lat: 23.37, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 16, name: '张家口基地', group: '智能',   province: '河北',   lng: 114.88, lat: 40.82, pvMW: 3.218, g2023: 0,    g2024: 0,    g2025: 324.988 },
  { no: 17, name: '长岭基地',   group: '智能',   province: '吉林',   lng: 123.97, lat: 44.28, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 18, name: '中卫基地',   group: '智能',   province: '宁夏',   lng: 105.19, lat: 37.50, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 19, name: '贵州基地',   group: '智能',   province: '贵州',   lng: 106.63, lat: 26.65, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 20, name: '云南基地',   group: '智能',   province: '云南',   lng: 102.83, lat: 24.88, pvMW: 0,     g2023: null, g2024: null, g2025: null },
  { no: 21, name: '中山基地',   group: '智能',   province: '广东',   lng: 113.39, lat: 22.52, pvMW: 1.11,  g2023: 85,    g2024: 50.3025, g2025: 38.4521 },
  { no: 22, name: '南朗基地',   group: '智能',   province: '广东',   lng: 113.49, lat: 22.49, pvMW: 1.3,   g2023: 89,    g2024: 84,    g2025: 71.26205 },
  /* 明阳电气 */
  { no: 23, name: '明阳电气A1厂', group: '电气', province: '广东',  lng: 113.39, lat: 22.52, pvMW: 1.3,   g2023: 85,  g2024: 84,  g2025: 76 },
  { no: 24, name: '明阳电气B厂',  group: '电气', province: '广东',  lng: 113.39, lat: 22.52, pvMW: 2.5,   g2023: 245, g2024: 225, g2025: 257 },
  { no: 25, name: '明阳电气陕西基地', group: '电气', province: '陕西', lng: 108.94, lat: 34.34, pvMW: 0,  g2023: null, g2024: null, g2025: null },
  { no: 26, name: '明阳电气D厂区', group: '电气', province: '广东', lng: 113.39, lat: 22.52, pvMW: 0,   g2023: null, g2024: null, g2025: null },
  { no: 27, name: '明阳电气C厂区', group: '电气', province: '广东', lng: 113.39, lat: 22.52, pvMW: 0,   g2023: null, g2024: null, g2025: null },
  { no: 28, name: '明阳电气E厂',  group: '电气', province: '广东',  lng: 113.39, lat: 22.52, pvMW: 0,    g2023: null, g2024: null, g2025: null },
  { no: 29, name: '明阳国际',    group: '电气', province: '马来西亚', lng: 101.68, lat: 3.14, pvMW: 0,  g2023: null, g2024: null, g2025: null }
];

/* 信阳附加光伏项目（并入信阳基地合计口径） */
MY.factoriesExtra = [
  { name: '华阳长青 0.39MW 分布式光伏', province: '河南', pvMW: 0.39,  g2023: 38.23,  g2024: 19.38,  g2025: null },
  { name: '陆庙渔光/茶光互补 0.031MW',  province: '河南', pvMW: 0.031, g2023: 3.05,   g2024: 1.31,   g2025: null }
];

/* 派生统计 */
MY.groupStats = (function () {
  var totalG2025 = 0, pvFactories = 0;
  MY.factories.forEach(function (f) {
    if (f.g2025 !== null && f.g2025 !== undefined && f.g2025 > 0) { totalG2025 += f.g2025; pvFactories++; }
  });
  MY.factoriesExtra.forEach(function (f) {
    if (f.g2025 !== null && f.g2025 !== undefined) { totalG2025 += f.g2025; }
  });
  /* 三年光伏发电合计（万kWh，含信阳附加项目） */
  var y23 = 0, y24 = 0, y25 = 0;
  MY.factories.concat(MY.factoriesExtra).forEach(function (f) {
    y23 += (f.g2023 || 0); y24 += (f.g2024 || 0); y25 += (f.g2025 || 0);
  });
  return {
    totalFactories: 29,
    overseas: 1,
    /* 光伏总装机采用源表"合计"口径 28.20616 MW（含信阳附加项目，表内统计口径） */
    totalPV: 28.21,
    pvFactories: pvFactories,           // 2025 有光伏发电数据的基地数
    totalG2025: +totalG2025.toFixed(1), // 2025 全集团光伏发电量（万kWh）
    byYear: { y23: +y23.toFixed(1), y24: +y24.toFixed(1), y25: +y25.toFixed(1) }
  };
})();

/* 2025 光伏发电量排名（用于对标，真实数据，万kWh） */
MY.pvRank2025 = (function () {
  var arr = MY.factories.filter(function (f) { return f.g2025 !== null && f.g2025 > 0; })
    .map(function (f) { return { name: f.name, group: f.group, value: f.g2025 }; })
    .sort(function (a, b) { return b.value - a.value; });
  return arr;
})();

/* 同类工厂分组对标（真实：光伏发电量/装机，其余指标待集团接入） */
MY.groupBench = {
  groups: [
    { label: '智能 · 整机/叶片', color: '#4DC9FF' },
    { label: '明阳电气', color: '#FFD666' }
  ]
};

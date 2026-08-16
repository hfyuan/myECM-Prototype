/* ============================================================
   能耗查询联动数据模型（自洽模拟）
   —— 所有派生量由真实锚点实时计算，保证逻辑自洽：
   - 年度全厂用电 = 外购网电 + 光伏自用（真实：650.01 + 437.61 = 1087.62 万kWh）
   - 折标：当量 = 用电 × 1.229；等价 = 用电 × 2.856（结果=附件B 1336.68/3106.24 tce）
   - 月度 = 年度 × 8760 负荷形状；区域 = 全厂 × 区域权重；计量点 = 区域 ÷ 点权重
   ============================================================ */
window.MY = window.MY || {};

/* 逻辑区域（8 个，由 11 个原始区域字段归并；智能合计57、非智能合计23） */
MY.regions = [
  { key: 'assembly',   name: '主机总装车间',     auto: 9,  manual: 9,  share: 0.35 },
  { key: 'blade1',     name: '叶片一厂',         auto: 20, manual: 0,  share: 0.28 },
  { key: 'blade2',     name: '叶片二厂',         auto: 17, manual: 0,  share: 0.20 },
  { key: 'utility',    name: '公用动力(5#箱变)', auto: 5,  manual: 0,  share: 0.09 },
  { key: 'dorm',       name: '宿舍及食堂',       auto: 4,  manual: 4,  share: 0.04 },
  { key: 'office',     name: '办公楼',           auto: 2,  manual: 2,  share: 0.02 },
  { key: 'bladeOther', name: '叶片其他(3#-8#)',  auto: 0,  manual: 6,  share: 0.02 },
  { key: 'total',      name: '总表（关口计量）', auto: 0,  manual: 2,  share: null } // 关口表，非用电区域
];

/* 年度真实锚点（万kWh；与附件B一致） */
MY.yearAnchor = {
  2023: { grid: 837.00,  pv: 299.93 },
  2024: { grid: 1285.61, pv: 313.41 },
  2025: { grid: 650.01,  pv: 437.61 }
};

/* 8760 月度负荷形状（万kWh 相对占比，取自 monthly8760.load） */
MY.monthShape = [650.1, 577.0, 733.6, 1052.2, 1193.6, 1038.8, 1247.4, 1092.6, 1003.4, 850.1, 710.0, 716.7];
MY.monthShapeSum = MY.monthShape.reduce(function (a, b) { return a + b; }, 0);
MY.monthNames = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];

/* 折标系数 */
MY.conv = { eq: 1.229, ev: 2.856 }; // 当量/等价 tce/万kWh

/* ---------------- 派生计算 ---------------- */

/* 年度全厂用电与折标（万kWh → tce） */
MY.yearTotal = function (y) {
  var a = MY.yearAnchor[y];
  var total = a.grid + a.pv;
  return { grid: a.grid, pv: a.pv, total: total, eq: total * MY.conv.eq, ev: total * MY.conv.ev };
};

/* 月度用电（万kWh）：年度总量 × 8760 月度形状 */
MY.monthlyOf = function (y) {
  var t = MY.yearTotal(y).total;
  return MY.monthShape.map(function (s) { return +(t * s / MY.monthShapeSum).toFixed(2); });
};

/* 区域年度用电（万kWh）：全厂 × 区域权重；区域合计应 = 全厂用电 */
MY.regionYear = function (y) {
  var t = MY.yearTotal(y).total;
  var out = {};
  MY.regions.forEach(function (r) {
    out[r.key] = r.share === null ? null : +(t * r.share).toFixed(2);
  });
  return out;
};

/* 单区域内计量点列表（生成可读名称，电量按点数均分 + 微扰动保持合计自洽） */
MY.pointsOf = function (regionKey, year) {
  var r = null;
  MY.regions.forEach(function (x) { if (x.key === regionKey) r = x; });
  if (!r || r.share === null) return [];
  var total = MY.regionYear(year)[regionKey];
  var n = r.auto + r.manual;
  var names = [];
  if (regionKey === 'assembly') {
    names = ['空压机9用电','C跨起重机用电','D跨起重机用电','B跨起重机用电','动力用电','屋顶风机用电','照明用电','消防用电','A跨起重机用电',
             '总装17#','总装16#','总装15#','总装14#','总装13#','总装12#','总装11#','总装10#','总装9#'];
  } else if (regionKey === 'blade1') {
    names = ['动力用电(一)','动力用电(二)','动力用电(三)','动力用电(四)','动力用电(五)','动力用电(六)','动力用电(七)','动力用电(八)','动力用电(九)','照明用电',
             '消防用电(一)','消防用电(二)','空压机用电(一)','空压机用电(二)','空压机用电(三)','一号低压室#6','焊工作业区用电','危化品仓库用电(二)','危废库用电','辅房办公用电'];
  } else if (regionKey === 'blade2') {
    names = ['东侧动力用电','东侧照明用电','东侧消防用电','西侧动力用电','西侧照明用电','西侧消防用电',
             '东侧空调机组用电(一)','东侧空调机组用电(二)','西侧空调机组用电(一)','西侧空调机组用电(二)','西侧空调机组用电(三)',
             '空调控制柜(东)','空调控制柜(西)','风机用电(一)','风机用电(二)','叶片一厂风机用电(二)','叶片二厂风机用电(二)'];
  } else if (regionKey === 'utility') {
    names = ['锅炉房用电(二)','叶片一厂消防用电(一)','辅房消防用电','危化品仓库用电(一)','固废库用电'];
  } else if (regionKey === 'dorm') {
    names = ['宿舍楼23#电箱','宿舍楼22#电箱','宿舍楼21#电箱','宿舍楼20#电箱','宿舍楼23#','宿舍楼22#','宿舍楼21#','宿舍楼20#'];
  } else if (regionKey === 'office') {
    names = ['办公楼19#电箱','办公楼18#电箱','办公楼19#','办公楼18#'];
  } else if (regionKey === 'bladeOther') {
    names = ['叶片3#','叶片4#','叶片5#','叶片6#','叶片7#','叶片8#'];
  }
  /* 电量：区域总量 ÷ 点数（四舍五入保留2位，最后一点补齐差，保证合计=区域值） */
  var base = +(total / n).toFixed(2);
  var pts = names.map(function (nm, i) {
    var isAuto = i < r.auto;
    var val = i === n - 1 ? +(total - base * (n - 1)).toFixed(2) : base;
    return {
      no: i + 1, name: nm, region: r.name, type: isAuto ? '智能' : '非智能',
      mode: isAuto ? '自动' : '手工', value: val,
      quality: isAuto ? '正常' : (i % 2 === 0 ? '正常' : '待复核')
    };
  });
  return pts;
};

/* 全部计量点（按区域聚合，用于"全厂"视图） */
MY.allPoints = function (year) {
  var out = [];
  MY.regions.forEach(function (r) {
    if (r.share === null) return; // 总表为关口表，单列
    out = out.concat(MY.pointsOf(r.key, year));
  });
  return out;
};

/* 自检：区域合计应 = 全厂用电（返回 true/false 及误差） */
MY.selfCheck = function (y) {
  var t = MY.yearTotal(y).total;
  var regions = MY.regionYear(y);
  var sum = 0;
  MY.regions.forEach(function (r) { if (r.share !== null) sum += regions[r.key]; });
  return { pass: Math.abs(sum - t) < 0.01, diff: Math.abs(sum - t), total: t, regionSum: +sum.toFixed(2) };
};

/* ============================================================
   天然气 / 水 模拟数据（标注"模拟"）
   真实情况：方案口径下天然气计量点户名为"明阳新能源材料技术（信阳）
   有限公司"，暂无实物量数据；下表为演示用模拟实例，页面必须标注。
   天然气折标：GB/T 2589 天然气 1.33 kgce/m³
   三年趋势为模拟假设（2023→2025 缓增），月度=年度按比例分配，自洽。
   ============================================================ */
MY.gasModel = {
  name: '天然气计量点',
  holder: '明阳新能源材料技术（信阳）有限公司',
  unit: 'm³',
  note: '模拟数据：食堂/锅炉辅助用气演示实例（非实际抄表值），三年趋势为模拟假设',
  convert: 1.33 / 1000,          // kgce/m³ → tce/m³
  yearlyByYear: { 2023: 28500, 2024: 28900, 2025: 29200 },  // 模拟趋势
  monthlyShare: [7.2, 6.7, 7.5, 8.0, 8.6, 9.4, 10.6, 10.1, 8.9, 8.2, 7.7, 7.0], // 月度占比(%)
  monthly: [2100, 1950, 2200, 2350, 2500, 2750, 3100, 2950, 2600, 2400, 2250, 2050],
  yearly: 29200
};
MY.gasModel.yearTotal = MY.gasModel.monthly.reduce(function (a, b) { return a + b; }, 0);
MY.gasModel.monthlyOf = function (y) {
  var t = MY.gasModel.yearlyByYear[y] !== undefined ? MY.gasModel.yearlyByYear[y] : MY.gasModel.yearly;
  var out = MY.gasModel.monthlyShare.map(function (s) { return +(t * s / 100).toFixed(0); });
  /* 末月补齐，保证 Σ月度 = 年度 */
  var diff = t - out.reduce(function (a, b) { return a + b; }, 0);
  out[11] = out[11] + diff;
  return out;
};

MY.waterModel = {
  name: '厂区总水表',
  holder: '河南明阳智慧能源有限公司',
  unit: 'm³',
  note: '模拟数据：厂区生活/生产用水演示实例（水为资源消耗，不计入综合能耗），三年趋势为模拟假设',
  yearlyByYear: { 2023: 49800, 2024: 50600, 2025: 51400 },  // 模拟趋势
  monthlyShare: [6.8, 6.2, 7.4, 8.0, 8.8, 10.1, 11.3, 10.5, 8.9, 8.2, 7.2, 6.6],
  monthly: [3500, 3200, 3800, 4100, 4500, 5200, 5800, 5400, 4600, 4200, 3700, 3400],
  yearly: 51400
};
MY.waterModel.yearTotal = MY.waterModel.monthly.reduce(function (a, b) { return a + b; }, 0);
MY.waterModel.monthlyOf = function (y) {
  var t = MY.waterModel.yearlyByYear[y] !== undefined ? MY.waterModel.yearlyByYear[y] : MY.waterModel.yearly;
  return MY.waterModel.monthlyShare.map(function (s) { return +(t * s / 100).toFixed(0); });
};

/* ============================================================
   日级数据（8760 真实形状，按年度锚点缩放）
   - daily8760：365 天负荷相对形状（取自 8760 仿真，MWh/日）
   - dayValue(year, month, regionKey)：当月逐日用电量（万kWh）
     = 年度全厂用电 × 8760日形状占比 × 区域占比
   保证：Σ当月日值 = 当月月值（形状与月度自洽）
   ============================================================ */
MY.daily8760 = [
  17.701, 16.125, 17.387, 20.234, 20.546, 21.184, 21.186, 20.857, 20.866, 18.02, 20.877, 20.232,
  20.235, 22.463, 22.768, 22.456, 23.084, 18.024, 22.133, 22.461, 20.857, 21.186, 21.18, 18.652,
  18.021, 23.716, 23.732, 22.135, 24.99, 26.579, 20.234, 15.811, 23.422, 25.939, 22.169, 25.934,
  26.882, 24.986, 24.945, 25.945, 25.313, 27.51, 18.962, 18.362, 16.751, 13.307, 12.36, 14.223,
  12.322, 15.827, 14.557, 14.557, 16.145, 20.21, 25.598, 22.799, 25.008, 23.468, 23.717, 14.266,
  26.895, 19.655, 20.304, 22.188, 22.169, 17.079, 17.726, 24.642, 22.174, 21.205, 22.194, 21.537,
  16.15, 8.548, 22.166, 24.059, 27.875, 28.111, 28.169, 24.065, 19.29, 29.417, 29.734, 30.373,
  32.571, 31.978, 25.307, 22.772, 28.782, 32.229, 30.364, 31.949, 33.219, 24.979, 24.349, 53.55,
  39.541, 32.578, 37.659, 47.11, 29.73, 26.247, 35.434, 43.941, 35.117, 33.533, 34.802, 28.783,
  24.67, 32.268, 32.263, 56.259, 29.089, 54.356, 20.231, 19.285, 26.559, 55.309, 28.461, 50.567,
  18.976, 18.658, 18.979, 20.874, 18.655, 52.559, 29.09, 30.365, 60.152, 22.449, 57.305, 33.833,
  31.938, 60.787, 53.183, 22.455, 23.087, 57.94, 50.333, 32.576, 60.47, 37.323, 32.887, 29.096,
  43.633, 45.525, 47.106, 52.799, 53.425, 39.849, 37.308, 40.366, 27.229, 30.416, 28.491, 29.509,
  32.835, 31.002, 30.077, 35.89, 40.081, 41.46, 39.511, 39.936, 30.079, 26.806, 37.572, 35.181,
  38.855, 39.356, 37.637, 30.64, 29.209, 38.818, 39.907, 38.775, 38.805, 39.194, 25.135, 25.837,
  40.24, 41.595, 39.518, 39.352, 42.799, 35.155, 29.537, 45.843, 45.336, 45.627, 44.845, 42.395,
  30.479, 30.717, 43.96, 42.669, 39.703, 45.895, 41.857, 34.59, 30.222, 44.512, 43.746, 41.414,
  41.362, 45.194, 36.381, 30.655, 45.377, 42.117, 43.852, 40.693, 38.049, 28.368, 29.926, 41.531,
  37.568, 37.736, 37.942, 36.824, 26.12, 30.301, 40.493, 38.588, 37.665, 36.264, 36.223, 30.006,
  25.977, 35.349, 38.014, 38.042, 38.953, 34.432, 30.941, 30.031, 40.214, 41.126, 40.482, 38.283,
  40.441, 30.849, 25.912, 39.788, 40.652, 41.071, 38.903, 39.007, 29.343, 23.734, 39.767, 37.105,
  33.435, 35.781, 35.947, 22.626, 25.959, 35.65, 35.119, 38.621, 37.953, 35.953, 28.738, 24.764,
  32.902, 30.178, 12.896, 33.615, 34.416, 35.597, 34.619, 34.184, 35.061, 22.784, 21.508, 20.047,
  19.602, 19.005, 21.265, 20.281, 23.839, 34.699, 37.694, 39.776, 33.959, 39.771, 37.909, 36.121,
  38.023, 37.947, 29.432, 21.99, 33.623, 24.812, 22.105, 21.605, 21.899, 19.721, 16.238, 25.177,
  25.458, 26.848, 28.369, 28.548, 21.895, 18.086, 24.839, 24.066, 26.305, 28.053, 27.562, 22.118,
  21.272, 28.766, 28.3, 25.749, 25.225, 27.257, 29.48, 31.337, 29.305, 21.509, 20.588, 20.981,
  19.657, 18.462, 16.025, 25.761, 23.287, 23.65, 24.267, 22.558, 17.726, 15.926, 24.698, 24.694,
  22.148, 24.213, 23.067, 18.11, 18.727, 24.049, 23.337, 25.0, 25.5, 23.23, 21.228, 18.713,
  23.59, 24.254, 26.223, 26.419, 27.389, 20.853, 22.677, 25.796, 25.035, 27.303, 22.717, 22.577,
  18.946, 17.109, 23.529, 22.242, 23.302
];
MY.monthDays = [31,28,31,30,31,30,31,31,30,31,30,31];

/* 当月逐日用电量（万kWh）：全厂×日形状占比×区域占比；Σ日 = 当月月值 */
MY.dayValue = function (year, month, regionKey) {
  var days = MY.monthDays[month - 1];
  var offset = 0;
  for (var m = 1; m < month; m++) offset += MY.monthDays[m - 1];
  var dailyShape = MY.daily8760.slice(offset, offset + days);
  var shapeSum = dailyShape.reduce(function (a, b) { return a + b; }, 0);
  var monthlyV = MY.monthlyOf(year)[month - 1];
  var regionRatio = 1;
  if (regionKey !== 'all' && regionKey !== 'total') {
    regionRatio = MY.regionYear(year)[regionKey] / MY.yearTotal(year).total;
  }
  var out = dailyShape.map(function (s) { return +(monthlyV * regionRatio * s / shapeSum).toFixed(3); });
  /* 末天补齐，保证 Σ日 = 当月月值 */
  var diff = monthlyV * regionRatio - out.reduce(function (a, b) { return a + b; }, 0);
  out[days - 1] = +(out[days - 1] + diff).toFixed(3);
  return out;
};

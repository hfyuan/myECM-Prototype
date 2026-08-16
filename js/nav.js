/* ============================================================
   明阳集团能碳管理平台 — 共享顶部导航组件
   14 个 PC 业务页统一引用，按当前页面自动高亮
   一级菜单 + 下拉分组，解决 17 项平铺错位问题
   ============================================================ */
(function () {
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');

  /* 导航结构：label/href 为一级直达；items 为下拉分组 */
  var NAV = [
    { label: '驾驶舱', href: 'dashboard.html', keys: ['dashboard'] },
    {
      label: '能耗管理', keys: ['energy_query', 'strategy', 'optimize', 'efficiency', 'energy_flow'],
      items: [
        { label: '能耗查询', href: 'energy_query.html', keys: ['energy_query'] },
        { label: '用能策略推荐', href: 'strategy.html', keys: ['strategy'] },
        { label: '能效平衡与优化', href: 'optimize.html', keys: ['optimize'] },
        { label: '能效对标', href: 'efficiency.html', keys: ['efficiency'] },
        { label: '能流分析', href: 'energy_flow.html', keys: ['energy_flow'] }
      ]
    },
    {
      label: '碳管理', keys: ['carbon_accounting', 'budget', 'carbon_footprint', 'supply_chain', 'verification', 'carbon_asset'],
      items: [
        { label: '碳排放核算', href: 'carbon_accounting.html', keys: ['carbon_accounting'] },
        { label: '预算管理', href: 'budget.html', keys: ['budget'] },
        { label: '产品碳足迹', href: 'carbon_footprint.html', keys: ['carbon_footprint'] },
        { label: '供应链碳管理', href: 'supply_chain.html', keys: ['supply_chain'] },
        { label: '碳核查支撑', href: 'verification.html', keys: ['verification'] },
        { label: '碳资产管理', href: 'carbon_asset.html', keys: ['carbon_asset'] }
      ]
    },
    { label: '报表中心', href: 'report.html', keys: ['report'] },
    { label: '填报中心', href: 'filling.html', keys: ['filling'] },
    { label: '配置中心', href: 'config.html', keys: ['config'] }
  ];

  /* 右侧入口：大屏 / 移动端 / 集团版 */
  var RIGHT = [
    { label: '大屏', href: 'dashboard.html', keys: ['dashboard'] },
    { label: '移动端', href: 'mobile.html', keys: ['mobile'] },
    { label: '集团版', href: 'group_dashboard.html', keys: ['group_dashboard'] }
  ];

  function inKeys(keys) { return keys.indexOf(page) !== -1; }

  function render() {
    var nav = document.getElementById('appNav');
    if (!nav) return;
    var html = '';

    NAV.forEach(function (g) {
      var groupActive = inKeys(g.keys);
      if (g.items) {
        /* 下拉分组：hover 展开 */
        var activeLabel = '';
        g.items.forEach(function (i) { if (inKeys(i.keys)) activeLabel = i.label; });
        html += '<div class="nav-group' + (groupActive ? ' active' : '') + '">';
        html += '<span class="nav-toggle">' + g.label + '<span class="nav-caret">▾</span></span>';
        html += '<div class="nav-dropdown"><div class="nav-dropdown-list">';
        g.items.forEach(function (i) {
          html += '<a href="' + i.href + '" class="' + (inKeys(i.keys) ? 'active' : '') + '">' + i.label + (inKeys(i.keys) ? ' <span class="nav-cur">●</span>' : '') + '</a>';
        });
        html += '</div></div></div>';
      } else {
        html += '<a href="' + g.href + '" class="nav-link' + (groupActive ? ' active' : '') + '">' + g.label + '</a>';
      }
    });

    /* 右侧入口 */
    html += '<div class="nav-right">';
    RIGHT.forEach(function (r) {
      html += '<a href="' + r.href + '" class="nav-link nav-link-right' + (inKeys(r.keys) ? ' active' : '') + '">' + r.label + '</a>';
    });
    html += '</div>';

    nav.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', render);
})();

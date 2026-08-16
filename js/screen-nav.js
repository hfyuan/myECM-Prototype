/* ============================================================
   明阳集团能碳管理平台 — 大屏悬浮导航组件
   用于全屏大屏页（dashboard / group_dashboard）：
   - 右下角悬浮按钮，点击展开全站页面跳转菜单
   - 分组列出：原型导航中心 / 大屏 / 能耗管理 / 碳管理 / 报表填报 / 系统端
   - 当前页高亮标记，支持一键返回导航中心或跳任意业务页
   ============================================================ */
(function () {
  var page = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');

  var GROUPS = [
    { label: '首页', items: [
      { label: '原型导航中心', href: 'index.html', key: 'index', icon: '⌂' }
    ]},
    { label: '大屏驾驶舱', items: [
      { label: '信阳大屏驾驶舱', href: 'dashboard.html', key: 'dashboard', icon: '🚀' },
      { label: '集团归集驾驶舱', href: 'group_dashboard.html', key: 'group_dashboard', icon: '🏭' }
    ]},
    { label: '能耗管理', items: [
      { label: '能耗查询', href: 'energy_query.html', key: 'energy_query', icon: '⚡' },
      { label: '用能策略推荐', href: 'strategy.html', key: 'strategy', icon: '💡' },
      { label: '能效平衡与优化', href: 'optimize.html', key: 'optimize', icon: '⚙️' },
      { label: '能效对标', href: 'efficiency.html', key: 'efficiency', icon: '📊' },
      { label: '能流分析', href: 'energy_flow.html', key: 'energy_flow', icon: '🔀' }
    ]},
    { label: '碳管理', items: [
      { label: '碳排放核算', href: 'carbon_accounting.html', key: 'carbon_accounting', icon: '🌱' },
      { label: '预算管理', href: 'budget.html', key: 'budget', icon: '🎯' },
      { label: '产品碳足迹', href: 'carbon_footprint.html', key: 'carbon_footprint', icon: '🧾' },
      { label: '供应链碳管理', href: 'supply_chain.html', key: 'supply_chain', icon: '🔗' },
      { label: '碳核查支撑', href: 'verification.html', key: 'verification', icon: '✅' },
      { label: '碳资产管理', href: 'carbon_asset.html', key: 'carbon_asset', icon: '💎' }
    ]},
    { label: '报表与填报', items: [
      { label: '报表中心', href: 'report.html', key: 'report', icon: '📑' },
      { label: '填报中心', href: 'filling.html', key: 'filling', icon: '✍️' }
    ]},
    { label: '系统与端', items: [
      { label: '配置中心', href: 'config.html', key: 'config', icon: '⚙️' },
      { label: '移动端', href: 'mobile.html', key: 'mobile', icon: '📱' }
    ]}
  ];

  var STYLE = [
    '.screen-nav-btn{position:fixed;right:24px;bottom:24px;z-index:9999;display:flex;align-items:center;gap:8px;',
    'padding:10px 18px;border:none;border-radius:24px;cursor:pointer;font-size:14px;font-weight:600;color:#fff;',
    'background:linear-gradient(135deg,#0052D9,#1A6BFF);box-shadow:0 6px 20px rgba(0,82,217,.45);transition:transform .15s;}',
    '.screen-nav-btn:hover{transform:translateY(-2px);}',
    '.screen-nav-panel{position:fixed;right:24px;bottom:84px;z-index:9998;width:320px;max-height:calc(100vh - 120px);',
    'overflow-y:auto;background:rgba(14,27,54,.97);border:1px solid rgba(77,201,255,.3);border-radius:14px;',
    'box-shadow:0 12px 40px rgba(0,0,0,.6);padding:16px 18px;display:none;}',
    '.screen-nav-panel.open{display:block;}',
    '.screen-nav-title{font-size:14px;font-weight:700;color:#fff;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;}',
    '.screen-nav-title .close{cursor:pointer;color:#7A8BA6;font-size:16px;padding:0 6px;}',
    '.screen-nav-title .close:hover{color:#fff;}',
    '.screen-nav-group{margin-bottom:12px;}',
    '.screen-nav-group-label{font-size:11px;color:#7A8BA6;letter-spacing:1px;margin-bottom:6px;padding-left:2px;}',
    '.screen-nav-group a{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;',
    'color:#B8C4D9;text-decoration:none;font-size:13px;transition:background .12s;}',
    '.screen-nav-group a:hover{background:rgba(0,82,217,.35);color:#fff;}',
    '.screen-nav-group a.active{background:rgba(0,82,217,.55);color:#fff;font-weight:600;}',
    '.screen-nav-group a .icon{width:20px;text-align:center;font-size:14px;}',
    '.screen-nav-group a .cur{margin-left:auto;color:#4DC9FF;font-size:10px;}',
    '.screen-nav-mask{position:fixed;inset:0;z-index:9997;display:none;}',
    '.screen-nav-mask.open{display:block;}'
  ].join('');

  function build() {
    var style = document.createElement('style');
    style.textContent = STYLE;
    document.head.appendChild(style);

    var mask = document.createElement('div');
    mask.className = 'screen-nav-mask';

    var panel = document.createElement('div');
    panel.className = 'screen-nav-panel';
    var html = '<div class="screen-nav-title">全站页面导航 <span class="close" id="snClose">✕</span></div>';
    GROUPS.forEach(function (g) {
      html += '<div class="screen-nav-group"><div class="screen-nav-group-label">' + g.label + '</div>';
      g.items.forEach(function (i) {
        var active = i.key === page ? ' active' : '';
        var cur = i.key === page ? '<span class="cur">●</span>' : '';
        html += '<a href="' + i.href + '" class="' + active + '"><span class="icon">' + i.icon + '</span>' + i.label + cur + '</a>';
      });
      html += '</div>';
    });
    panel.innerHTML = html;

    var btn = document.createElement('button');
    btn.className = 'screen-nav-btn';
    btn.innerHTML = '☰ 全站导航';
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = panel.classList.toggle('open');
      mask.classList.toggle('open', open);
    });

    panel.querySelector('#snClose').addEventListener('click', function () {
      panel.classList.remove('open');
      mask.classList.remove('open');
    });
    mask.addEventListener('click', function () {
      panel.classList.remove('open');
      mask.classList.remove('open');
    });

    document.body.appendChild(mask);
    document.body.appendChild(panel);
    document.body.appendChild(btn);
  }

  document.addEventListener('DOMContentLoaded', build);
})();

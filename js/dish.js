/* ==================================================================
   中华美食 · 菜品详情页通用交互
   文件：js/dish.js
   ------------------------------------------------------------------
   所有菜品页共用本文件，页面只加 data-* 标记即可生效：
   [data-header]     顶部导航，滚动后变浅色
   [data-nav-toggle] 窄屏汉堡按钮    [data-nav] 导航链接容器
   [data-ingredients] 食材清单容器   [data-ing-fill] 进度条
   [data-ing-count]  已备数量        [data-favorite] 收藏按钮
   [data-print]      打印按钮        [data-to-top] 回到顶部
   ================================================================== */
(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var nav = document.querySelector('[data-nav]');
  var toTop = document.querySelector('[data-to-top]');

  /* 1. 滚动状态：导航变实心 + 回到顶部按钮出现 */
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) { header.classList.toggle('is-scrolled', y > 24); }
    if (toTop) { toTop.classList.toggle('is-visible', y > 600); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. 窄屏导航展开 / 收起 */
  var navToggle = document.querySelector('[data-nav-toggle]');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 3. 食材清单：勾选 + 进度条（数量随条目自动统计，增删食材不用改代码） */
  var ingList = document.querySelector('[data-ingredients]');
  if (ingList) {
    var items = Array.prototype.slice.call(ingList.querySelectorAll('.ing-item'));
    var fill = document.querySelector('[data-ing-fill]');
    var countText = document.querySelector('[data-ing-count]');

    var refresh = function () {
      var done = items.filter(function (item) {
        return item.querySelector('input').checked;
      }).length;
      if (countText) { countText.textContent = done + ' / ' + items.length; }
      if (fill) { fill.style.width = (items.length ? done / items.length * 100 : 0) + '%'; }
    };

    items.forEach(function (item) {
      var box = item.querySelector('input');
      var syncItem = function () {
        item.classList.toggle('is-done', box.checked);
        refresh();
      };
      box.addEventListener('change', syncItem);
      syncItem();
    });
  }

  /* 4. 收藏菜谱（写入 localStorage，按页面路径区分） */
  var favBtn = document.querySelector('[data-favorite]');
  if (favBtn) {
    var favText = favBtn.querySelector('[data-fav-text]');
    var favKey = 'dish-favorite:' + location.pathname;
    var saved = false;
    try { saved = localStorage.getItem(favKey) === '1'; } catch (err) { saved = false; }

    var paint = function (on) {
      favBtn.classList.toggle('is-active', on);
      if (favText) { favText.textContent = on ? '已收藏' : '收藏菜谱'; }
      favBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    paint(saved);

    favBtn.addEventListener('click', function () {
      saved = !saved;
      paint(saved);
      try {
        if (saved) { localStorage.setItem(favKey, '1'); }
        else { localStorage.removeItem(favKey); }
      } catch (err) { /* 隐私模式等场景静默失败即可 */ }
    });
  }

  /* 5. 打印菜谱（打印样式见 CSS 的 @media print） */
  var printBtn = document.querySelector('[data-print]');
  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }

  /* 6. 回到顶部 */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
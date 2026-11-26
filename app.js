/* 陆地航母 · 全方位安全分析 — 交互脚本（无依赖） */
(function () {
  'use strict';

  var doc = document;
  var progress = doc.getElementById('progress');
  var totop = doc.getElementById('totop');
  var links = Array.prototype.slice.call(doc.querySelectorAll('aside.toc a'));
  var targets = links
    .map(function (a) { return doc.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    var h = doc.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var y = window.pageYOffset || h.scrollTop;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (totop) totop.classList.toggle('on', y > 700);
  }

  if (totop) {
    totop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 滚动高亮当前章节 */
  if ('IntersectionObserver' in window && targets.length) {
    var visible = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
      });
      var best = null, bestRatio = 0;
      visible.forEach(function (r, el) { if (r > bestRatio) { bestRatio = r; best = el; } });
      if (!best) return;
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + best.id);
      });
    }, { rootMargin: '-72px 0px -55% 0px', threshold: [0, 0.15, 0.5, 1] });
    targets.forEach(function (t) { io.observe(t); });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* 移动端目录：点击后自动收起 */
  var mobileToc = doc.querySelector('.toc-mobile');
  if (mobileToc) {
    mobileToc.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') mobileToc.open = false;
    });
  }

  /* 外链在新窗口打开 */
  Array.prototype.forEach.call(doc.querySelectorAll('a[href^="http"]'), function (a) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });
})();

// ============================================================
// main.js — موقع عقيل الصديق
// سلوكيات بسيطة فقط: سنة التذييل، تمرير ناعم، ظهور البطاقات،
// ظل شريط التنقل، وإغلاق قائمة الجوال بعد اختيار رابط.
// ============================================================

(function () {
  'use strict';

  // سنة الحقوق في التذييل (تتحدث تلقائياً كل عام)
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // تمرير ناعم لروابط الأقسام (مثل: مشاريعي) — و"#" تعود للأعلى
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var hash = link.getAttribute('href');
      if (hash === '#') {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // إظهار البطاقات عند التمرير إليها
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  // ظل شريط التنقل عند التمرير للأسفل
  var nav = document.getElementById('mainNav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // إغلاق قائمة الجوال بعد اختيار رابط منها
  var menu = document.getElementById('navMenu');
  if (menu && typeof bootstrap !== 'undefined') {
    menu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.classList.contains('show')) {
          var collapse = bootstrap.Collapse.getInstance(menu) || new bootstrap.Collapse(menu);
          collapse.hide();
        }
      });
    });
  }
})();

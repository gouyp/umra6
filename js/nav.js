/* ==========================================================================
   رفيق العمرة — Navbar
   يبني الـ Navbar داخل الصفحة بدون fetch(), فيعمل مباشرة عند فتح الملفات
   من الكمبيوتر (file://) بدون Live Server.

   الاستخدام في أي صفحة:
     <link rel="stylesheet" href="../css/nav.css">        (داخل <head>)
     <div id="rafiq-nav-root"></div>                      (أول شيء داخل <body>)
     <script src="../js/nav.js"></script>                 (آخر <body>)
   ========================================================================== */
(function () {
  'use strict';

  /* ----------------------------------------------------------------------
     إعدادات الروابط — عدّل أسماء الملفات هنا مرة واحدة فقط
     (المسارات نسبية لمكان صفحات الـ HTML)
     ---------------------------------------------------------------------- */
  var CONFIG = {
    brand: { name: 'رفيق العمرة', sub: 'Rafeeq Al-Umrah', href: 'home_bage.html' },
    cta: { label: 'ابدأ رحلتك الآن', href: 'login.html' },
    links: [
      { key: 'home',     label: 'الرئيسية',                 href: 'index.html' },
      { key: 'trips',    label: 'الرحلات',                  href: 'sara_flights.html' },
      { key: 'hotels',   label: 'الفنادق',                  href: 'hotels.html' },
      { key: 'rituals',  label: 'مناسك العمرة',             href: 'umra.html' },
      { key: 'schedule', label: 'جدول الرحلات والتنقلات',   href: 'Amera_trip_planner&transport.html' },
      { key: 'booking',  label: 'حجز الطيران والفنادق',     href: 'Reservations.html' },
      { key: 'faq',      label: 'الأسئلة الشائعة',          href: 'Abdilnabe_faq.html' },
      { key: 'contact',  label: 'تواصل معنا',               href: 'Abdilnabe_contact.html' },
      { key: 'profile',  label: 'الملف الشخصي',             href: 'profile.html' }
    ],
  };

  /* ---------------------------------------------------------------------- */

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fileOf(path) {
    var clean = String(path).split('#')[0].split('?')[0];
    var name = clean.split('/').pop();
    try { name = decodeURIComponent(name); } catch (e) { /* تجاهل */ }
    return name.toLowerCase();
  }

  /* تحديد الصفحة الحالية: إمّا data-active على العنصر، أو مطابقة اسم الملف */
  function detectActive(root) {
    var forced = root.getAttribute('data-active');
    if (forced) return forced;

    var current = fileOf(window.location.pathname);
    for (var i = 0; i < CONFIG.links.length; i++) {
      if (fileOf(CONFIG.links[i].href) === current) return CONFIG.links[i].key;
    }
    return '';
  }

  function logoSvg() {
    return '<svg class="rafiq-nav__logo" viewBox="0 0 48 48" fill="none" stroke="currentColor" ' +
      'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M24 3C21 8 11 12 11 22V44H37V22C37 12 27 8 24 3Z"/>' +
      '<path d="M18 44V27C18 22 21 19.5 24 17C27 19.5 30 22 30 27V44"/>' +
      '<path d="M18 34H30"/>' +
      '</svg>';
  }

  function buildMarkup(activeKey) {
    var items = CONFIG.links.map(function (l) {
      var on = l.key === activeKey;
      return '<li class="rafiq-nav__item">' +
        '<a class="rafiq-nav__link' + (on ? ' is-active' : '') + '" href="' + esc(l.href) + '"' +
        (on ? ' aria-current="page"' : '') + '>' + esc(l.label) + '</a></li>';
    }).join('');

    var cta = esc(CONFIG.cta.href);
    var ctaLabel = esc(CONFIG.cta.label);

    return '' +
      '<header class="rafiq-nav" dir="rtl" lang="ar">' +
        '<nav class="rafiq-nav__bar" aria-label="القائمة الرئيسية">' +
          '<a class="rafiq-nav__brand" href="' + esc(CONFIG.brand.href) + '" aria-label="' + esc(CONFIG.brand.name) + '">' +
            logoSvg() +
            '<span class="rafiq-nav__brand-text">' +
              '<span class="rafiq-nav__brand-name">' + esc(CONFIG.brand.name) + '</span>' +
              '<span class="rafiq-nav__brand-sub">' + esc(CONFIG.brand.sub) + '</span>' +
            '</span>' +
          '</a>' +
          '<ul class="rafiq-nav__links" id="rafiq-nav-menu">' +
            items +
          '</ul>' +
          '<div class="rafiq-nav__actions">' +
            '<a class="rafiq-nav__cta" href="' + cta + '">' + ctaLabel + '</a>' +
          '</div>' +
        '</nav>' +
      '</header>';
  }

  function init() {
    if (document.querySelector('header.rafiq-nav')) return; // منع التكرار

    var root = document.getElementById('rafiq-nav-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'rafiq-nav-root';
      document.body.insertBefore(root, document.body.firstChild);
    }

    root.innerHTML = buildMarkup(detectActive(root));

    /* فراغ اختياري أسفل الـ Navbar: <div id="rafiq-nav-root" data-spacer="true"> */
    if (root.getAttribute('data-spacer') === 'true') {
      var spacer = document.createElement('div');
      spacer.className = 'rafiq-nav-spacer';
      spacer.setAttribute('aria-hidden', 'true');
      root.appendChild(spacer);
    }

    var nav = root.querySelector('.rafiq-nav');
    var scroller = root.querySelector('.rafiq-nav__links');

    /* RTL: تمرير الشريط ليظهر الرابط النشط (أو بداية الشريط من اليمين) */
    var active = scroller.querySelector('.is-active');
    if (active) {
      var sr = scroller.getBoundingClientRect();
      var ar = active.getBoundingClientRect();
      scroller.scrollLeft += (ar.left + ar.width / 2) - (sr.left + sr.width / 2);
    }

    /* سحب بالماوس على الكمبيوتر (على اللمس يعمل السحب تلقائياً) */
    var down = false, moved = false, startX = 0, startScroll = 0;

    scroller.addEventListener('mousedown', function (e) {
      down = true; moved = false;
      startX = e.pageX;
      startScroll = scroller.scrollLeft;
    });
    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.pageX - startX;
      if (Math.abs(dx) > 4) {
        moved = true;
        scroller.classList.add('is-dragging');
      }
      if (moved) scroller.scrollLeft = startScroll - dx;
    });
    window.addEventListener('mouseup', function () {
      down = false;
      scroller.classList.remove('is-dragging');
    });
    /* منع فتح الرابط بالخطأ بعد السحب */
    scroller.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    scroller.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* ظل أعمق عند تمرير الصفحة */
    function onScroll() {
      nav.classList.toggle('is-scrolled', window.scrollY > 10);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

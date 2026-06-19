/* ================================================================
   Animations JS — 인터랙션 자동 바인딩
   data attribute 기반으로 DOM 요소를 감지하여 초기화
   ================================================================ */

(function() {
  'use strict';

  // ---- 1. 스크롤 프로그레스 바 ----
  var prog = document.getElementById('progress');
  if (prog) {
    window.addEventListener('scroll', function() {
      var p = window.scrollY / (document.documentElement.scrollHeight - innerHeight);
      prog.style.transform = 'scaleX(' + Math.min(p, 1) + ')';
    }, { passive: true });
  }

  // ---- 2. 섹션 내비게이션 ----
  var nav = document.getElementById('nav');
  if (nav) {
    var secs = document.querySelectorAll('section[id]');
    var dots = [];
    secs.forEach(function(sec) {
      var d = document.createElement('div');
      d.className = 'dot';
      d.dataset.t = sec.id;
      var l = document.createElement('span');
      l.className = 'label';
      l.textContent = sec.dataset.label || sec.id;
      d.appendChild(l);
      nav.appendChild(d);
      d.addEventListener('click', function() { sec.scrollIntoView({ behavior: 'smooth' }); });
      dots.push(d);
    });

    var navObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          dots.forEach(function(d) { d.classList.remove('active'); });
          var active = nav.querySelector('[data-t="' + e.target.id + '"]');
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.2 });
    secs.forEach(function(s) { navObs.observe(s); });
  }

  // ---- 3. 스크롤 fade-in (data-a) ----
  var fadeObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('v'); fadeObs.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-a]').forEach(function(el) { fadeObs.observe(el); });

  // ---- 4. 서비스 격자 staggered reveal (id="svc-grid") ----
  var grids = document.querySelectorAll('[data-stagger]');
  if (grids.length) {
    var gridObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.svc').forEach(function(s, i) {
            setTimeout(function() { s.classList.add('v'); }, i * 100);
          });
          gridObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    grids.forEach(function(g) { gridObs.observe(g); });
  }

  // ---- 5. 카운트업 (data-cu) ----
  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  function countUp(el) {
    var to = parseFloat(el.dataset.to);
    var su = el.dataset.su || '';
    var dec = parseInt(el.dataset.dec) || 0;
    var dur = 1500;
    var t0 = performance.now();
    (function f(now) {
      var p = Math.min((now - t0) / dur, 1);
      el.textContent = (ease(p) * to).toFixed(dec) + su;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  var cuObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { countUp(e.target); cuObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-cu]').forEach(function(el) { cuObs.observe(el); });

  // ---- 6. 바 차트 (data-w) ----
  var barContainers = document.querySelectorAll('[data-bars]');
  if (barContainers.length) {
    var barObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.bar').forEach(function(b, i) {
            setTimeout(function() { b.style.width = b.dataset.w; }, i * 120);
          });
          barObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    barContainers.forEach(function(c) { barObs.observe(c); });
  }

  // ---- 7. 타이핑 효과 (id="typer") ----
  var typer = document.getElementById('typer');
  if (typer) {
    var txt = typer.dataset.text || '';
    var speed = parseInt(typer.dataset.speed) || 40;
    var cursorEl = document.getElementById('typer-cursor');
    var idx = 0;
    (function type() {
      if (idx < txt.length) {
        typer.textContent += txt[idx++];
        setTimeout(type, speed);
      } else if (cursorEl) {
        setTimeout(function() { cursorEl.style.display = 'none'; }, 2000);
      }
    })();
  }

})();

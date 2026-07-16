/* =========================================================
   VIŠNJA DEKORACIJE — zajednička ponašanja sajta
   ========================================================= */

(function(){
  /* ---------- theme ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('vd_theme');
  if(savedTheme) root.setAttribute('data-theme', savedTheme);

  function toggleTheme(){
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('vd_theme', next);
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(btn=>{
    btn.addEventListener('click', toggleTheme);
  });

  /* ---------- nav scroll state ---------- */
  const nav = document.querySelector('.site-nav');
  function onScroll(){
    if(!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 30);
  }
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const burger = document.querySelector('.burger');
  const mmenu = document.querySelector('.mobile-menu');
  if(burger && mmenu){
    burger.addEventListener('click', ()=>{
      burger.classList.toggle('open');
      mmenu.classList.toggle('open');
      document.body.style.overflow = mmenu.classList.contains('open') ? 'hidden' : '';
    });
    mmenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{
      burger.classList.remove('open');
      mmenu.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* ---------- active nav link ---------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && revealEls.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach((el,i)=>{
      el.style.setProperty('--i', i % 8);
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(el=> el.textContent = new Date().getFullYear());

  /* ---------- cart badge (see shop.js for cart logic) ---------- */
  function refreshCartBadge(){
    const badges = document.querySelectorAll('[data-cart-count]');
    if(!badges.length) return;
    let cart = [];
    try{ cart = JSON.parse(localStorage.getItem('vd_cart')) || []; }catch(e){}
    badges.forEach(badge=>{
      badge.textContent = cart.length;
      badge.classList.toggle('show', cart.length > 0);
    });
  }
  refreshCartBadge();
  window.addEventListener('vd-cart-change', refreshCartBadge);
  window.addEventListener('storage', (e)=>{ if(e.key==='vd_cart') refreshCartBadge(); });

  /* ---------- availability dot strip (homepage teaser) ---------- */
  const stripEl = document.querySelector('[data-avail-strip]');
  if(stripEl && window.VDCal){
    VDCal.renderDotStrip(stripEl, 14);
  }
})();

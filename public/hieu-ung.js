// Trình chiếu đầu trang, hiện dần khi cuộn, gợn sóng khi nhấn.
(function () {
  const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const it = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Trình chiếu
  const hero = $('dau-trang'), slides = all('.slide'), cham = $('cham'), dung = $('dung');
  let i = 0, hen, chay = !it, giu = false;
  const nap = n => { const m = slides[n].querySelector('img[data-src]'); if (m) { m.src = m.dataset.src; m.removeAttribute('data-src'); } };
  slides.forEach((_, n) => { const b = document.createElement('button'); b.setAttribute('aria-label', 'Ảnh ' + (n + 1)); b.onclick = () => toi(n); cham.append(b); });
  function ve() {
    slides.forEach((s, n) => s.classList.toggle('on', n === i));
    [...cham.children].forEach((b, n) => b.setAttribute('aria-current', n === i));
    $('chuthich').textContent = slides[i].dataset.cap;
  }
  function hengio() {
    clearTimeout(hen);
    if (chay && !giu && !document.hidden) hen = setTimeout(() => toi(i + 1), 6000);
  }
  function toi(n) { i = (n + slides.length) % slides.length; nap(i); nap((i + 1) % slides.length); ve(); hengio(); }
  const nutDung = () => { dung.textContent = chay ? '❚❚' : '▶'; dung.setAttribute('aria-label', chay ? 'Dừng trình chiếu' : 'Chạy trình chiếu'); };
  $('truoc').onclick = () => toi(i - 1); $('sau').onclick = () => toi(i + 1);
  dung.onclick = () => { chay = !chay; nutDung(); hengio(); };
  hero.addEventListener('focusin', () => { giu = true; hengio(); });
  hero.addEventListener('focusout', () => { giu = false; hengio(); });
  document.addEventListener('visibilitychange', hengio);
  let x0 = null, y0 = 0;
  hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) toi(i + (dx < 0 ? 1 : -1));
  }, { passive: true });
  nutDung(); ve();
  addEventListener('load', () => { nap(1); hengio(); });

  // Vạch tiến độ đọc trang, bóng đầu trang, mục đang xem
  const dau = document.querySelector('body>header'), tien = $('tien');
  const muc = all('#nav a').map(a => [a, document.querySelector(a.getAttribute('href'))]);
  let cho = false;
  const cuon = () => {
    cho = false;
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    tien.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
    dau.classList.toggle('cuon', y > 20);
    let nay = null;
    muc.forEach(([a, s]) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) nay = a; });
    muc.forEach(([a]) => a.classList.toggle('dang', a === nay));
  };
  addEventListener('scroll', () => { if (!cho) { cho = true; requestAnimationFrame(cuon); } }, { passive: true });
  addEventListener('resize', cuon); cuon();

  if (it) return;

  // Gợn sóng tại chỗ nhấn
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn,.tabs button,.codes button');
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, s = document.createElement('span');
    s.className = 'song'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.append(s); setTimeout(() => s.remove(), 650);
  });

  // Hiện dần khi cuộn: chỉ ẩn phần nằm dưới màn hình lúc mở trang
  if (!('IntersectionObserver' in window)) return;
  const duoi = e => e.getBoundingClientRect().top > innerHeight * 0.9;
  const gan = (sel, lop, buoc = 0) => all(sel).forEach(e => {
    if (!duoi(e)) return;
    const n = [...e.parentNode.children].indexOf(e);
    e.classList.add(...lop.split(' ')); if (buoc) e.style.setProperty('--tre', Math.min(n, 6) * buoc + 's');
  });
  gan('.head,.info,.con,#form,.bar+.rng h3', 'an');
  gan('.loc>div:first-child,.plan>div:first-child', 'an trai'); gan('.zinfo', 'an phai');
  gan('.prod article,.util div,.steps li,.stats div', 'an', 0.1); gan('.docs li,details', 'an', 0.05);
  gan('.use i,.rng u,.bar span', 'moc', 0.08);
  const xem = new IntersectionObserver(ds => ds.forEach(d => { if (d.isIntersecting) { d.target.classList.add('thay'); xem.unobserve(d.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.documentElement.classList.add('cd');
  // Phần tử đang thu hẹp về 0 không tự báo đã vào màn hình, nên theo dõi khung chứa nó
  const cha = new IntersectionObserver(ds => ds.forEach(d => { if (d.isIntersecting) { all('.moc', d.target).forEach(m => m.classList.add('thay')); cha.unobserve(d.target); } }), { rootMargin: '0px 0px -8% 0px' });
  all('.an').forEach(e => xem.observe(e));
  new Set(all('.moc').map(m => m.closest('.use>div,.rng>div,.bar'))).forEach(e => cha.observe(e));

  // Đếm số ở hàng số liệu
  all('.stats .num').forEach(e => {
    const goc = e.textContent, m = goc.match(/^([\d.,]+)(.*)$/); if (!m || !duoi(e)) return;
    const le = (m[1].split(',')[1] || '').length, so = parseFloat(m[1].replace('.', '').replace(',', '.'));
    const o = new IntersectionObserver(ds => {
      if (!ds[0].isIntersecting) return; o.disconnect();
      const t0 = performance.now(), b = t => {
        const p = Math.min(1, (t - t0) / 1100);
        e.textContent = p < 1 ? (so * (1 - (1 - p) ** 3)).toLocaleString('vi-VN', { minimumFractionDigits: le, maximumFractionDigits: le }) + m[2] : goc;
        if (p < 1) requestAnimationFrame(b);
      };
      requestAnimationFrame(b);
    });
    o.observe(e);
  });
})();

(function () {
  const $ = id => document.getElementById(id);
  const menu = $('menu'), nav = $('nav');
  menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
  nav.onclick = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); };

  // Thông số từng vị trí, theo Quyết định 2666/QĐ-UBND ngày 24/12/2024
  const Z = {
    1: ['Vị trí 1, phía tây Quốc lộ 1', [['Diện tích', '14.357,3 m²'], ['Đất ở', '5.785,9 m², 6 ô đất'], ['Cây xanh', '445,4 m²'], ['Mặt tiền lô', 'Trung bình 5 đến 9,1 m'], ['Xây dựng', 'Mật độ 74% đến 100%, cao 4 tầng'], ['Giáp ranh', 'Bắc: xã Thanh Nguyên (cũ). Nam: khu dân cư hiện trạng. Đông: Quốc lộ 1. Tây: kênh TN']]],
    2: ['Vị trí 2, phía tây Quốc lộ 1', [['Diện tích', '10.398,3 m²'], ['Đất ở', '3.836,9 m², 4 ô đất'], ['Cây xanh', '375,1 m²'], ['Mặt tiền lô', 'Trung bình 5 đến 11 m'], ['Xây dựng', 'Mật độ 82% đến 93%, cao 4 tầng'], ['Giáp ranh', 'Bắc: đường và khu dân cư hiện trạng. Nam: khu đấu giá. Đông: Quốc lộ 1. Tây: kênh TN']]],
    3: ['Vị trí 3, phía đông Quốc lộ 1', [['Diện tích', '70.164,5 m²'], ['Đất ở', '19.706,0 m², 23 ô đất'], ['Thương mại', '16.023,2 m²'], ['Bãi đỗ xe', '4.093,9 m²'], ['Cây xanh', '2.607,4 m²'], ['Mặt tiền lô', 'Trung bình 5 đến 7,5 m'], ['Xây dựng', 'Mật độ 85% đến 100%, cao tối đa 4 tầng'], ['Giáp ranh', 'Bắc: đường 36 m. Nam: đường và mương. Đông: đất nông nghiệp. Tây: Quốc lộ 1']]]
  };
  function show(k) {
    $('zone').innerHTML = `<h3>${Z[k][0]}</h3><dl>${Z[k][1].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
    document.querySelectorAll('.zone').forEach(e => e.classList.toggle('on', e.dataset.z === k));
    document.querySelectorAll('#tabs button').forEach(e => e.setAttribute('aria-pressed', e.dataset.z === k));
  }
  document.querySelectorAll('.zone,#tabs button').forEach(e => { e.onclick = () => show(e.dataset.z); });
  show('3');

  document.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => { $('nhucau').value = b.dataset.p; $('dang-ky').scrollIntoView(); }; });

  const out = $('out'), btn = $('gui');
  function say(text, ok, contact) {
    out.hidden = false; out.className = ok ? 'ok' : ''; out.textContent = text;
    if (contact) out.insertAdjacentHTML('beforeend', ' Vui lòng gọi <a href="tel:0818630888">0818 630 888</a> hoặc <a href="https://zalo.me/0818630888" target="_blank" rel="noopener">nhắn Zalo</a>.');
  }
  $('form').onsubmit = async e => {
    e.preventDefault();
    const ten = $('ten').value.trim(), sdt = $('sdt').value.replace(/[^0-9+]/g, '').replace(/^(\+84|0084)0?/, '0');
    if (!ten) { say('Vui lòng nhập họ tên.'); $('ten').focus(); return; }
    if (!/^0[0-9]{9,10}$/.test(sdt)) { say('Số điện thoại chưa đúng. Ví dụ: 0912 345 678.'); $('sdt').focus(); return; }
    btn.disabled = true; btn.textContent = 'Đang gửi...';
    try {
      const r = await fetch('/api/dang-ky', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ten, sdt, nhuCau: $('nhucau').value, website: $('website').value }) });
      const d = await r.json();
      if (!r.ok || d.ok !== true) throw new Error();
      $('form').reset(); say('Đã nhận thông tin. Nhân viên sẽ gọi lại cho bạn.', true);
    } catch { say('Chưa gửi được thông tin.', false, true); }
    finally { btn.disabled = false; btn.textContent = 'Gửi thông tin'; }
  };
})();

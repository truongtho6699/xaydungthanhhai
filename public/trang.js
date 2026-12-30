(function () {
  const $ = id => document.getElementById(id);
  const choi = e => { e.classList.remove('hien'); void e.offsetWidth; e.classList.add('hien'); };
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
    choi($('zone'));
    document.querySelectorAll('.zone').forEach(e => e.classList.toggle('on', e.dataset.z === k));
    document.querySelectorAll('#tabs button').forEach(e => e.setAttribute('aria-pressed', e.dataset.z === k));
  }
  document.querySelectorAll('.zone,#tabs button').forEach(e => { e.onclick = () => show(e.dataset.z); });
  show('3');

  // Mặt bằng từng ô đất, đọc từ bản vẽ QH-04 (riêng mật độ ô B-01 theo Quyết định 2666): [mã, số lô, diện tích m², lô phổ biến, mật độ %, tọa độ trên ảnh]
  const LK = 'Đất ở liền kề', XT = 'Nhà xây thô trục D4';
  const THO = ['C-02', 'C-09', 'C-14']; // 30 căn chủ đầu tư xây thô, hoàn thiện mặt ngoài
  const KHU = [
    { ten: 'Vị trí 1', anh: 'mb-vi-tri-1.webp', w: 750, h: 1875, vb: '0 0 1031 2576', max: 390, o: [
      ['A-01', 7, 984, 'Rộng 5 m, sâu 25 m', '75 đến 85', '253,265 300,218 655,212 705,255 710,492 260,502'],
      ['A-02', 12, 1080, 'Rộng 5 m, sâu 18 m', '100', '258,547 463,541 475,1216 277,1222'],
      ['A-03', 12, 1080, 'Rộng 5 m, sâu 18 m', '100', '508,541 710,537 726,1212 520,1216'],
      ['A-04', 9, 835, 'Rộng 6,1 đến 9,1 m', '89 đến 100', '280,1347 482,1343 495,2018 386,2022'],
      ['A-05', 12, 1080, 'Rộng 5 m, sâu 18 m', '100', '525,1343 728,1338 743,2012 540,2017'],
      ['A-06', 5, 726.9, 'Rộng 5 m, sâu 25 m', '74 đến 85', '391,2066 745,2058 750,2292 705,2340 480,2345 428,2300']] },
    { ten: 'Vị trí 2', anh: 'mb-vi-tri-2.webp', w: 630, h: 2565, vb: '0 0 632 2576', max: 290, o: [
      ['B-01', 10, 1143, 'Rộng 5 m, sâu 19,7 đến 22,7 m', '82 đến 93', '128,150 285,135 320,165 330,578 163,583'],
      ['B-02', 8, 843.2, 'Rộng 6 m, sâu 16 đến 19,2 m', '87 đến 93', '172,648 333,645 340,1037 205,1042'],
      ['B-03', 7, 758.6, 'Rộng 6 m', '85 đến 89', '217,1106 343,1102 350,1490 318,1522 228,1522'],
      ['B-04', 10, 1092.1, 'Rộng 7 m, sâu 15 m', '82 đến 89', '235,1820 325,1815 360,1845 372,2368 318,2430 248,2432']] },
    { ten: 'Vị trí 3, khu nhà ở', anh: 'mb-nha-o.webp', w: 1300, h: 2354, vb: '0 0 1424 2578', max: 640, o: [
      ['C-01', 6, 596.5, 'Rộng 5 m, sâu 17,5 m', '85 đến 100', '175,225 210,190 440,187 476,222 478,338 178,345'],
      ['C-02', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '178,378 311,375 324,888 191,891'],
      ['C-03', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '346,375 479,371 493,886 359,888'],
      ['C-04', 6, 596.5, 'Rộng 5 m, sâu 17,5 m', '85 đến 100', '608,217 645,180 874,175 909,210 912,326 612,333'],
      ['C-05', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '612,366 745,363 757,877 626,881'],
      ['C-06', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '779,362 911,359 926,874 792,877'],
      ['C-07', 4, 420, 'Rộng 5 m, sâu 21 m', '89', '1082,115 1262,112 1266,281 1087,285'],
      ['C-08', 12, 1260, 'Rộng 5 m, sâu 21 m', '89', '1088,354 1268,350 1282,865 1101,869'],
      ['C-09', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '193,960 326,957 339,1472 206,1475'],
      ['C-10', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '361,956 494,953 507,1468 374,1471'],
      ['C-11', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '627,949 760,946 773,1461 640,1464'],
      ['C-12', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '794,945 928,942 941,1457 808,1460'],
      ['C-13', 12, 1260, 'Rộng 5 m, sâu 21 m', '89', '1103,938 1284,934 1296,1449 1115,1453'],
      ['C-14', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '208,1543 342,1541 354,2056 221,2059'],
      ['C-15', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '376,1540 510,1537 521,2053 388,2056'],
      ['C-16', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '642,1533 775,1530 788,2045 655,2048'],
      ['C-17', 10, 930, 'Rộng 6 m, sâu 15,5 m', '97', '809,1529 943,1526 956,2041 822,2044'],
      ['C-18', 12, 1260, 'Rộng 5 m, sâu 21 m', '89', '1118,1521 1299,1517 1311,2033 1130,2036'],
      ['C-19', 6, 596.5, 'Rộng 5 m, sâu 17,5 m', '85 đến 100', '221,2095 522,2087 525,2203 492,2240 258,2242 224,2210'],
      ['C-20', 6, 596.5, 'Rộng 5 m, sâu 17,5 m', '85 đến 100', '655,2084 956,2076 958,2192 925,2229 692,2232 657,2200'],
      ['C-21', 4, 420, 'Rộng 5 m, sâu 21 m', '89', '1133,2105 1313,2101 1317,2272 1137,2276'],
      ['C-22', 9, 720, 'Rộng 5 m, sâu 16 m', '100', '630,2368 1014,2358 1018,2510 633,2517'],
      ['C-23', 10, 820, 'Rộng 5 m, sâu 16 m', '90 đến 100', '130,2378 562,2368 565,2518 130,2515']] },
    { ten: 'Vị trí 3, thương mại', anh: 'mb-thuong-mai.webp', w: 1200, h: 1593, vb: '0 0 1225 1626', max: 640, o: [
      ['DV-01', 0, 16023.2, 'Thương mại dịch vụ', '65', '115,230 155,195 705,188 748,235 778,1540 735,1583 200,1592 145,1550', 2],
      ['P-01', 0, 4093.9, 'Bãi đỗ xe', '5', '895,180 940,130 1050,130 1085,1575 930,1580', 1]] }
  ];
  const vn = n => n.toLocaleString('vi-VN', { minimumFractionDigits: 1 });
  let khu = 0, chon;
  $('khu').innerHTML = KHU.map((k, i) => `<button data-k="${i}">${k.ten}</button>`).join('');
  function moO(ma) {
    chon = KHU[khu].o.find(o => o[0] === ma);
    const [m, lo, dt, kt, md, , tang] = chon;
    $('oten').textContent = 'Ô ' + m;
    $('oinfo').innerHTML = [['Loại đất', lo ? LK : kt], THO.includes(m) && ['Nhà ở', 'Xây thô, hoàn thiện mặt ngoài'], lo && (THO.includes(m) ? ['Số căn', lo + ' căn'] : ['Số lô', lo + ' lô']), ['Diện tích ô', vn(dt) + ' m²'], lo && ['Lô phổ biến', kt], md && ['Mật độ xây dựng', md + '%'], ['Tầng cao', (tang || 4) + ' tầng']]
      .filter(Boolean).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    choi($('oinfo'));
    document.querySelectorAll('.o').forEach(e => e.classList.toggle('on', e.dataset.o === m));
    document.querySelectorAll('#codes button').forEach(e => e.setAttribute('aria-pressed', e.dataset.o === m));
  }
  function moKhu(i) {
    khu = i; const k = KHU[i];
    document.querySelectorAll('#khu button').forEach((e, n) => e.setAttribute('aria-pressed', n === i));
    $('pane').style.maxWidth = k.max + 'px';
    $('pane').innerHTML = `<img src="/images/${k.anh}" width="${k.w}" height="${k.h}" alt="Mặt bằng ${k.ten}" loading="lazy"><svg viewBox="${k.vb}" preserveAspectRatio="none">${k.o.map(o => `<polygon class="o${THO.includes(o[0]) ? ' tho' : ''}" data-o="${o[0]}" points="${o[5]}"><title>Ô ${o[0]}</title></polygon>`).join('')}</svg>`;
    choi($('pane'));
    $('codes').innerHTML = k.o.map(o => `<button${THO.includes(o[0]) ? ' class="tho"' : ''} data-o="${o[0]}">${o[0]}</button>`).join('');
    $('ghichu').hidden = i !== 2;
    moO(k.o[0][0]);
  }
  $('khu').onclick = e => { if (e.target.dataset.k) moKhu(+e.target.dataset.k); };
  $('codes').onclick = e => { if (e.target.dataset.o) moO(e.target.dataset.o); };
  $('pane').onclick = e => { const t = e.target.closest('.o'); if (!t) return; moO(t.dataset.o); if (matchMedia('(max-width:900px)').matches) $('othe').scrollIntoView({ block: 'start' }); };
  moKhu(2);
  $('xemtho').onclick = () => { moKhu(2); moO('C-02'); $('mat-bang').scrollIntoView(); };
  $('hoi').onclick = () => {
    const v = `${THO.includes(chon[0]) ? XT : chon[1] ? LK : chon[3]}, ô ${chon[0]}`, s = $('nhucau');
    let op = s.querySelector('[data-o]');
    if (!op) { op = document.createElement('option'); op.dataset.o = ''; s.prepend(op); }
    op.textContent = op.value = v; s.value = v; $('dang-ky').scrollIntoView();
  };

  // Xem bản vẽ phóng to
  const xem = $('xem'), anh = $('xemanh'), cuon = $('cuon');
  let rong = 0;
  const dat = w => {
    const x = (cuon.scrollLeft + cuon.clientWidth / 2) / (rong || 1), y = (cuon.scrollTop + cuon.clientHeight / 2) / (rong || 1);
    rong = Math.min(2600, Math.max(280, w)); anh.style.width = rong + 'px';
    cuon.scrollTo({ left: x * rong - cuon.clientWidth / 2, top: y * rong - cuon.clientHeight / 2, behavior: 'instant' });
  };
  document.querySelectorAll('[data-anh]').forEach(b => { b.onclick = () => { anh.src = b.dataset.anh; anh.alt = b.dataset.ten; $('xemten').textContent = b.dataset.ten; xem.showModal(); rong = 0; dat(Math.min(1200, cuon.clientWidth)); cuon.scrollTo(0, 0); }; });
  $('to').onclick = () => dat(rong * 1.4); $('nho').onclick = () => dat(rong / 1.4); $('dong').onclick = () => xem.close();
  xem.onclick = e => { if (e.target === xem) xem.close(); };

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

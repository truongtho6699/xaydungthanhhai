// Nhận phiếu đăng ký từ trang web, ghi vào Google Sheets và gửi email báo.
// Để trống thì email gửi về chính tài khoản Google cài đặt đoạn mã này.
const EMAIL_NHAN = '';

// Chạy hàm này một lần để tạo trang tính, cấp quyền và nhận email thử.
function caiDat() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  let s = ss.getSheetByName('Khach dang ky');
  if (!s) {
    s = ss.insertSheet('Khach dang ky');
    s.appendRow(['Thời gian', 'Họ tên', 'Số điện thoại', 'Nhu cầu', 'Tình trạng', 'Ghi chú']);
    s.setFrozenRows(1);
    s.getRange('A1:F1').setFontWeight('bold');
    s.getRange('B2:F').setNumberFormat('@');
  }
  guiEmail_('Khách thử', '0900000000', 'Kiểm tra cài đặt');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return traLoi_({ ok: true }); // máy gửi rác điền vào ô ẩn
    const ten = sach_(d.ten, 80), sdt = String(d.sdt || ''), nhuCau = sach_(d.nhuCau, 150);
    if (!ten || !/^0[0-9]{9,10}$/.test(sdt)) return traLoi_({ ok: false });

    lock.waitLock(10000);
    const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
    const s = SpreadsheetApp.openById(id).getSheetByName('Khach dang ky');
    const r = s.getLastRow() + 1;
    s.getRange(r, 2, 1, 4).setNumberFormat('@');
    s.getRange(r, 1, 1, 5).setValues([[new Date(), ten, sdt, nhuCau, 'Chưa gọi']]);
    s.getRange(r, 1).setNumberFormat('dd/MM/yyyy HH:mm');
    SpreadsheetApp.flush();
    lock.releaseLock();

    // Phiếu đã lưu, nên email lỗi cũng không làm khách thấy báo lỗi.
    try { guiEmail_(ten, sdt, nhuCau); } catch (x) { console.error(x); }
    return traLoi_({ ok: true });
  } catch (x) {
    console.error(x);
    return traLoi_({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function sach_(v, n) {
  return String(v || '').replace(/[\r\n\t]+/g, ' ').trim().replace(/^[=+\-@]+/, '').slice(0, n);
}

function guiEmail_(ten, sdt, nhuCau) {
  MailApp.sendEmail(
    EMAIL_NHAN || Session.getEffectiveUser().getEmail(),
    'Khách mới Thanh Hải: ' + ten + ', ' + sdt,
    'Họ tên: ' + ten + '\nĐiện thoại: ' + sdt + '\nNhu cầu: ' + nhuCau + '\n\nDanh sách nằm trong Google Sheets, trang "Khach dang ky".'
  );
}

function traLoi_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

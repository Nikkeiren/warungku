export const $ = (s, r = document) => r.querySelector(s);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Toast terpusat: success | info | warning | error. Tipe ditebak dari awal pesan bila tidak diberikan.
const TI = { success: 'M5 13l4 4L19 7', info: 'M12 8h.01M11 12h1v5h1', warning: 'M12 8v5m0 3h.01', error: 'M6 6l12 12M18 6L6 18' };
const guess = m => /^(Gagal|Tidak ada|Tidak dapat|Hanya|Perangkat ini tidak)/.test(m) ? 'error' : /(tidak cukup|kurang|Isi |harus|tidak valid|terputus)/i.test(m) ? 'warning' : 'success';
export function toast(msg, type = guess(msg)) {
  const box = $('#toasts'); while (box.children.length >= 3) box.firstChild.remove();
  const el = document.createElement('div'); el.className = 'toast ' + type; el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.innerHTML = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${TI[type]}"/></svg><span></span>`; el.lastChild.textContent = msg; box.append(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, type === 'error' ? 4200 : 2800);
}
export const share = (text, title) => navigator.share ? navigator.share({ title, text }).catch(() => {}) :
  navigator.clipboard.writeText(text).then(() => toast('Struk disalin ke papan klip'), () => toast('Perangkat ini tidak mendukung berbagi'));
const P = { kasir: 'M3 4h2l2.4 11h10.2L20 7H6.2M9 20h.01M17 20h.01', produk: 'M3 7l9-4 9 4v10l-9 4-9-4V7zm0 0l9 4m0 0l9-4m-9 4v10',
  transaksi: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3zm3 5h6m-6 4h6',
  banknote: 'M3 6h18v12H3zM7 10a2 2 0 000 4m10-4a2 2 0 010 4m-5-3h.01',
  landmark: 'M3 9h18M5 9v9m4-9v9m6-9v9m4-9v9M3 21h18M12 3L2 8h20L12 3z',
  'qr-code': 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM19 14v2m-5 3h2m3 2h2v-3',
  wallet: 'M3 6.5A2.5 2.5 0 015.5 4H20v16H5.5A2.5 2.5 0 013 17.5zM3 8h17m-4 5h4m-4 0a1 1 0 100 2',
  clock: 'M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z',
  'cloud-check': 'M7 18h10a4 4 0 00.5-8A6 6 0 006 8a5 5 0 001 10zm2-5l2 2 4-4',
  'cloud-alert': 'M7 18h10a4 4 0 00.5-8A6 6 0 006 8a5 5 0 001 10zm5-6v3m0 2h.01',
  'hard-drive': 'M4 6h16v12H4zM4 10h16m-12 5h.01m4 0h.01',
  dashboard: 'M4 20V10m6 10V4m6 16v-7M2 20h20', plus: 'M12 5v14M5 12h14', lainnya: 'M5 12h.01M12 12h.01M19 12h.01', cari: 'M11 4a7 7 0 100 14 7 7 0 000-14zm9 16l-4-4', laporan: 'M6 3h9l4 4v14H6V3zm8 0v5h5M9 13h6m-6 4h6', pengeluaran: 'M3 7h18v12H3V7zm0 4h18M7 15h3', inventaris: 'M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5', pengaturan: 'M4 7h10m4 0h2M4 17h2m4 0h10M14 5v4M8 15v4', pengguna: 'M16 19v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3 3 0 100-6 3 3 0 000 6zm10 8v-1a3 3 0 00-2-2.8M15 5.2a3 3 0 010 5.6', filter: 'M4 5h16l-6.5 7.5v5l-3 1.5v-6.5L4 5z', x: 'M6 6l12 12M18 6L6 18' };
// Path SVG resmi Tabler Icons (MIT), disimpan inline agar tetap tersedia saat offline.
const TABLER = {
  'cash-banknote': '<path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M18 12h.01"/><path d="M6 12h.01"/>',
  'building-bank': '<path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7 -3l7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/>',
  qrcode: '<path d="M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M7 17v.01"/><path d="M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M7 7v.01"/><path d="M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M17 7v.01"/><path d="M14 14h3"/><path d="M20 14v.01"/><path d="M14 14v3"/><path d="M14 20h3"/><path d="M17 17h3"/><path d="M20 17v3"/>',
  wallet: '<path d="M17 8V5a1 1 0 0 0 -1 -1H6a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1H5a2 2 0 0 1 -2 -2V6"/><path d="M20 12v4h-4a2 2 0 0 1 0 -4h4"/>',
  'cloud-check': '<path d="M11 18h-4.343c-2.572 -.004 -4.657 -2.011 -4.657 -4.487c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.388 0 2.585 .82 3.138 2.007"/><path d="M15 19l2 2l4 -4"/>',
  clock: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 7v5l3 3"/>',
  'cloud-off': '<path d="M9.58 5.548c.24 -.11 .492 -.207 .752 -.286c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 .957 -.383 1.824 -1.003 2.454m-2.997 1.033H6.657C4.085 18 2 15.989 2 13.513c0 -2.475 2.085 -4.482 4.657 -4.482c.13 -.582 .37 -1.128 .7 -1.62"/><path d="M3 3l18 18"/>',
  'cloud-exclamation': '<path d="M15 18h-8.343c-2.572 -.004 -4.657 -2.011 -4.657 -4.487c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.374 0 2.562 .805 3.121 1.972"/><path d="M19 16v3"/><path d="M19 22v.01"/>',
  'device-floppy': '<path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2"/><path d="M10 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M14 4v4H8V4"/>',
  pencil: '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4L4 16v4"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 13h12l1 -13"/><path d="M9 7V4h6v3"/>'
};
export const icon = n => `<svg class="ic${TABLER[n] ? ' tabler' : ''}" viewBox="0 0 24 24" aria-hidden="true">${TABLER[n] || `<path d="${P[n]}"/>`}</svg>`;

// Tombol tampil/sembunyikan kata sandi untuk semua formulir.
export function bindPasswordToggles(root = document) {
  root.querySelectorAll('[data-password-toggle]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      if (!input) return;
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      btn.setAttribute('aria-label', visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      btn.setAttribute('aria-pressed', String(visible));
      btn.innerHTML = visible
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.2 9.5 7-.4 1.1-1.2 2.3-2.3 3.3M6.2 6.2C3.8 7.6 2.8 10 2.5 12c.4 1.2 1.4 2.8 3.2 4.2A10.8 10.8 0 0012 19c1.1 0 2.1-.2 3-.5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/></svg>';
    });
  });
}

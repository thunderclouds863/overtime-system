// Kotak "Akun Demo" untuk instance demo portfolio. File ini hanya disalin ke build demo.
(function () {
  var TOKEN_KEY = 'token';
  if (TOKEN_KEY && localStorage.getItem(TOKEN_KEY)) return;

  var accounts = [
    { role: 'Admin',      desc: 'Kelola user & semua lembur', email: 'admin@demo.local',    pwd: 'demo123' },
    { role: 'Manager',    desc: 'Approval final & verifikasi', email: 'manager@demo.local',  pwd: 'demo123' },
    { role: 'Supervisor', desc: 'Approval atasan langsung',   email: 'spv@demo.local',      pwd: 'demo123' },
    { role: 'Karyawan',   desc: 'Ajukan & jalankan lembur',   email: 'employee@demo.local', pwd: 'demo123' },
    { role: 'Reviewer',   desc: 'Rekap & ekspor (baca saja)', email: 'reviewer@demo.local', pwd: 'demo123' }
  ];

  function loginWith(email, pwd) {
    if (typeof window.showAuthView === 'function') {
      window.showAuthView('login');
    }
    var e = document.getElementById('email');
    var p = document.getElementById('password');
    var form = document.getElementById('loginForm');
    if (e && p) {
      e.value = email;
      p.value = pwd;
      e.dispatchEvent(new Event('input', { bubbles: true }));
      p.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (form) {
      if (typeof form.requestSubmit === 'function') {
        form.requestSubmit();
      } else {
        var btn = document.getElementById('loginBtn');
        if (btn) btn.click();
      }
    }
  }

  function show() {
    var style = document.createElement('style');
    style.textContent =
      '#demo-akun{position:fixed;right:12px;bottom:12px;z-index:99999;font-family:"Plus Jakarta Sans",system-ui,-apple-system,Segoe UI,sans-serif;color:#18203a;text-align:left}' +
      '@media(min-width:640px){#demo-akun{right:16px;bottom:16px}}' +
      '#demo-akun .da-pill{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 15px;border-radius:999px;border:1px solid #cdd2dc;background:#fff;color:#18203a;font-size:13px;font-weight:600;line-height:1;cursor:pointer;box-shadow:0 8px 22px -6px rgba(15,23,42,.22);transition:background-color .15s,border-color .15s,color .15s}' +
      '#demo-akun .da-pill:hover{background:#eef1fa;border-color:#2b3d93;color:#2b3d93}' +
      '#demo-akun .da-dot{width:8px;height:8px;border-radius:50%;background:#2b3d93;flex:none}' +
      '#demo-akun .da-panel{width:348px;max-width:calc(100vw - 24px);background:#fff;border:1px solid #cdd2dc;border-radius:14px;box-shadow:0 16px 38px -10px rgba(15,23,42,.26);overflow:hidden}' +
      '#demo-akun .da-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:12px 14px 10px;border-bottom:1px solid #edf0f4;background:#f8f9fc}' +
      '#demo-akun .da-title{margin:0;font-size:13.5px;font-weight:700;color:#18203a;line-height:1.25}' +
      '#demo-akun .da-sub{margin:2px 0 0;font-size:11.5px;color:#5b6478;line-height:1.35}' +
      '#demo-akun .da-actions{display:flex;align-items:center;gap:2px;flex:none}' +
      '#demo-akun .da-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border:0;border-radius:7px;background:transparent;color:#5b6478;cursor:pointer;font-size:16px;line-height:1;transition:background-color .15s,color .15s}' +
      '#demo-akun .da-icon-btn:hover{background:#e7eaf1;color:#18203a}' +
      '#demo-akun .da-list{display:flex;flex-direction:column;padding:6px;gap:4px;max-height:min(62vh,360px);overflow-y:auto}' +
      '#demo-akun .da-item{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:9px 10px;border:1px solid transparent;border-radius:10px;background:#fff;text-align:left;cursor:pointer;transition:background-color .14s,border-color .14s}' +
      '#demo-akun .da-item:hover,#demo-akun .da-item:focus-visible{background:#eef1fa;border-color:#c6d0ee;outline:none}' +
      '#demo-akun .da-item-main{min-width:0;flex:1}' +
      '#demo-akun .da-role-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
      '#demo-akun .da-role{font-size:12.5px;font-weight:700;color:#18203a}' +
      '#demo-akun .da-desc{font-size:11px;color:#64748b}' +
      '#demo-akun .da-cred{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:3px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11.5px;line-height:1.3}' +
      '#demo-akun .da-email{color:#2b3d93;font-weight:600;word-break:break-all}' +
      '#demo-akun .da-pwd{color:#334155;background:#f1f5f9;border:1px solid #e2e8f0;padding:1px 6px;border-radius:5px;font-size:11px;white-space:nowrap}' +
      '#demo-akun .da-go{flex:none;display:inline-flex;align-items:center;padding:5px 9px;border-radius:7px;background:#eef1fa;color:#2b3d93;font-size:11.5px;font-weight:700;white-space:nowrap}' +
      '#demo-akun .da-item:hover .da-go{background:#2b3d93;color:#fff}' +
      '#demo-akun .da-foot{margin:0;padding:8px 14px 10px;border-top:1px solid #edf0f4;font-size:11px;color:#5b6478;background:#fafbfd}';
    document.head.appendChild(style);

    var box = document.createElement('aside');
    box.id = 'demo-akun';
    box.setAttribute('aria-label', 'Akun demo');

    var collapsed = true;

    function render() {
      if (collapsed) {
        box.innerHTML =
          '<button type="button" class="da-pill" aria-expanded="false">' +
          '<span class="da-dot" aria-hidden="true"></span>' +
          '<span>Akun Demo</span>' +
          '</button>';
        box.querySelector('.da-pill').onclick = function () {
          collapsed = false;
          render();
        };
        return;
      }

      var items = accounts.map(function (a, idx) {
        return '<button type="button" class="da-item" data-idx="' + idx + '">' +
          '<span class="da-item-main">' +
            '<span class="da-role-row">' +
              '<span class="da-role">' + a.role + '</span>' +
              '<span class="da-desc">' + a.desc + '</span>' +
            '</span>' +
            '<span class="da-cred">' +
              '<span class="da-email">' + a.email + '</span>' +
              '<span class="da-pwd">' + a.pwd + '</span>' +
            '</span>' +
          '</span>' +
          '<span class="da-go">Masuk &rarr;</span>' +
        '</button>';
      }).join('');

      box.innerHTML =
        '<div class="da-panel">' +
          '<div class="da-head">' +
            '<div>' +
              '<p class="da-title">Akun Demo</p>' +
              '<p class="da-sub">Klik akun di bawah untuk langsung masuk</p>' +
            '</div>' +
            '<div class="da-actions">' +
              '<button type="button" class="da-icon-btn" data-act="min" aria-label="Perkecil" title="Perkecil">&minus;</button>' +
              '<button type="button" class="da-icon-btn" data-act="close" aria-label="Tutup" title="Tutup">&times;</button>' +
            '</div>' +
          '</div>' +
          '<div class="da-list">' + items + '</div>' +
          '<p class="da-foot">Data demo direset otomatis tiap minggu.</p>' +
        '</div>';

      box.querySelector('[data-act="min"]').onclick = function () {
        collapsed = true;
        render();
      };
      box.querySelector('[data-act="close"]').onclick = function () {
        box.remove();
      };
      box.querySelectorAll('.da-item').forEach(function (btn) {
        btn.onclick = function () {
          var a = accounts[Number(btn.getAttribute('data-idx'))];
          if (!a) return;
          var foot = box.querySelector('.da-foot');
          if (foot) {
            foot.textContent = 'Masuk sebagai ' + a.role + ' (' + a.email + ')…';
            foot.style.color = '#2b3d93';
          }
          if (window.innerWidth < 640) {
            collapsed = true;
            render();
          }
          loginWith(a.email, a.pwd);
        };
      });
    }

    render();
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();

/*
 * Tombol "Kembali ke Portal" untuk semua aplikasi sekolah.
 * Pasang SATU baris ini di setiap aplikasi, sebelum </body>:
 *   <script src="https://menarafitrahsit-collab.github.io/NAMA-REPO-PORTAL/portal-kembali.js" defer></script>
 *
 * Pengaturan opsional (atribut pada tag script):
 *   data-portal="https://alamat-portal/"   alamat portal (bawaan: folder tempat portal-kembali.js berada)
 *   data-posisi="kiri-bawah"               kiri-bawah | kanan-bawah | kiri-atas | kanan-atas
 *   data-selalu="true"                     tampil juga di tab browser (bawaan: hanya di aplikasi terpasang)
 *   data-konfirmasi="Keluar dari halaman ini?"   tanya dulu sebelum pindah (disarankan untuk CBT)
 */
(function () {
  "use strict";
  var sc = document.currentScript || {};
  var ds = sc.dataset || {};
  var PORTAL = ds.portal || (sc.src ? sc.src.replace(/[^\/]*$/, "") : location.origin + "/");
  var POSISI = ds.posisi || "kiri-bawah";
  var KONFIRMASI = ds.konfirmasi || "";

  var terpasang = (window.matchMedia && (
    matchMedia("(display-mode: standalone)").matches ||
    matchMedia("(display-mode: minimal-ui)").matches ||
    matchMedia("(display-mode: fullscreen)").matches)) || navigator.standalone === true;
  if (!terpasang && ds.selalu !== "true") return;
  if (location.href.replace(/[#?].*$/, "") === PORTAL.replace(/[#?].*$/, "")) return;
  if (document.getElementById("portal-kembali")) return;

  var vert = POSISI.indexOf("atas") > -1 ? "top" : "bottom";
  var horz = POSISI.indexOf("kanan") > -1 ? "right" : "left";

  var host = document.createElement("div");
  host.id = "portal-kembali";
  host.style.cssText = "all:initial;position:fixed;z-index:2147483000;" + horz + ":0;" + vert + ":0;";
  var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

  root.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    '.wrap{position:fixed;' + horz + ':max(16px,env(safe-area-inset-' + horz + '));' +
    vert + ':max(16px,env(safe-area-inset-' + vert + '))}' +
    'a{display:inline-flex;align-items:center;gap:8px;box-sizing:border-box;height:40px;padding:0 16px 0 12px;' +
    'border-radius:999px;background:#1b63d6;color:#fff;text-decoration:none;cursor:pointer;' +
    'font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;letter-spacing:.01em;' +
    'border:1px solid rgba(255,255,255,.22);box-shadow:0 1px 2px rgba(15,23,42,.2),0 6px 18px rgba(15,23,42,.22);' +
    '-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;' +
    'transition:background .15s ease,transform .15s ease,box-shadow .15s ease}' +
    'a:hover{background:#1857c0;box-shadow:0 2px 4px rgba(15,23,42,.22),0 8px 22px rgba(15,23,42,.26)}' +
    'a:active{transform:scale(.97)}' +
    'a:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 5px #1b63d6}' +
    'svg{width:18px;height:18px;flex:none;display:block}' +
    '@media (pointer:coarse){a{height:44px}}' +
    '@media (max-width:599px){.kt{display:none}}' +
    '@media (prefers-reduced-motion:reduce){a{transition:none}}' +
    '@media print{.wrap{display:none}}' +
    '</style>' +
    '<div class="wrap"><a href="' + PORTAL + '" aria-label="Kembali ke Portal Aplikasi" title="Kembali ke Portal Aplikasi">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M15 5l-7 7 7 7"/></svg>' +
    '<span><span class="kt">Kembali ke </span>Portal</span></a></div>';

  var tautan = root.querySelector("a");
  if (KONFIRMASI) {
    tautan.addEventListener("click", function (e) { if (!confirm(KONFIRMASI)) e.preventDefault(); });
  }

  function pasang() { document.body.appendChild(host); }
  if (document.body) pasang(); else document.addEventListener("DOMContentLoaded", pasang);
})();

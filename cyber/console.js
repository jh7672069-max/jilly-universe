/* COSMOS DECK · 开机动画与外壳按键 */
(function () {
  var BOOT_KEY = "cosmos-deck-booted";
  function boot() {
    var overlay = document.getElementById("boot-overlay");
    if (!overlay) return;
    var seen = false;
    try { seen = sessionStorage.getItem(BOOT_KEY) === "1"; } catch (e) {}
    if (seen) {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      return;
    }
    try { sessionStorage.setItem(BOOT_KEY, "1"); } catch (e) {}
    function done() {
      overlay.classList.add("is-done");
      setTimeout(function () {
        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 500);
    }
    var skip = document.getElementById("boot-skip");
    if (skip) skip.addEventListener("click", done);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) done();
    });
    setTimeout(done, 1400);
  }

  function markActive() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var hash = location.hash || "";
    document.querySelectorAll(".cbtn[data-slot]").forEach(function (btn) {
      var slot = btn.getAttribute("data-slot");
      var active = false;
      if (slot === "archive" && (path === "" || path === "index.html") && hash !== "#tape-deck") active = true;
      if (slot === "universe" && path === "universe.html") active = true;
      if (slot === "credits" && path === "credits.html") active = true;
      if (slot === "tape" && (hash === "#tape-deck" || (path === "index.html" && hash === "#tape-deck"))) active = true;
      if (slot === "universe" && path === "city.html") active = true;
      btn.classList.toggle("is-active", active);
    });
  }

  function wireTapeButton() {
    var tapeBtn = document.querySelector('.cbtn[data-slot="tape"]');
    if (!tapeBtn) return;
    tapeBtn.addEventListener("click", function (e) {
      var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
      if (path === "" || path === "index.html") {
        e.preventDefault();
        var deck = document.getElementById("tape-deck");
        if (deck) {
          deck.scrollIntoView({ behavior: "smooth", block: "center" });
          history.replaceState(null, "", "#tape-deck");
          markActive();
          var open = document.getElementById("open-cabinet");
          if (open) setTimeout(function () { open.focus(); }, 400);
        }
      }
    });
  }

  /* 翻页后若屏幕被滚动导致书顶被裁，自动滚回能看全书的位置 */
  function keepBookInView() {
    var scroller = document.querySelector(".screen-inner");
    var shell = document.getElementById("book-shell");
    if (!scroller || !shell) return;
    var s = scroller.getBoundingClientRect();
    var b = shell.getBoundingClientRect();
    if (b.top < s.top + 2) {
      scroller.scrollTop += b.top - s.top - 6;
    }
  }
  function wireBookScroll() {
    var next = document.getElementById("book-next");
    var prev = document.getElementById("book-prev");
    [next, prev].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener("click", function () {
        setTimeout(keepBookInView, 60);
        setTimeout(keepBookInView, 1050);
      });
    });
    var book = document.getElementById("book");
    if (book) book.addEventListener("pointerup", function () { setTimeout(keepBookInView, 1050); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    boot();
    wireBookScroll();
    markActive();
    wireTapeButton();
  });
})();

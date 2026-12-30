(() => {
  const roomBase = document.getElementById("room-base");
  const posters = document.getElementById("posters");
  const bed = document.getElementById("bed");
  const lamp = document.getElementById("lamp");
  const shade = document.getElementById("shade");
  const shadeHover = document.getElementById("shade-hover");
  const printer = document.getElementById("printer");
  const clouds = document.getElementById("clouds");
  const toast = document.getElementById("toast");
  const toggle = document.getElementById("theme-toggle");
  const typeText = document.getElementById("type-text");

  const bubbles = {
    posters: document.getElementById("posters-bubble"),
    bed: document.getElementById("bed-bubble"),
    lamp: document.getElementById("lamp-bubble"),
    shade: document.getElementById("shade-bubble"),
    printer: document.getElementById("printer-bubble"),
  };

  let theme = localStorage.getItem("jilly_room_theme") || "light";
  let lampOn = false;
  let shadeClosed = false;
  const hover = { posters: false, bed: false, lamp: false, shade: false, printer: false };

  function asset(name) {
    const night = theme === "dark" ? "-night" : "";
    return "assets/room3/" + name + night + ".png";
  }

  function show(el, on, name) {
    if (!el) return;
    if (on) {
      el.src = asset(name);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  }

  function refresh() {
    const dark = theme === "dark";
    document.body.classList.toggle("is-dark", dark);
    localStorage.setItem("jilly_room_theme", theme);
    if (roomBase) {
      const tod = dark ? "night" : "day";
      let state = "";
      if (hover.bed) state += "-awake";
      if (shadeClosed) state += "-shade";
      roomBase.src = "assets/room3/room-" + tod + state + ".png";
    }
    if (clouds) clouds.src = dark ? "assets/room3/stars.png" : "assets/room3/clouds.png";

    show(posters, hover.posters, "poster-hover-overlay");
    // Bed hover is a full aligned frame on the base, not a silhouette patch.
    show(bed, false);
    if (lampOn) show(lamp, true, "lamp-on-overlay");
    else if (hover.lamp) show(lamp, true, "lamp-hover-overlay");
    else show(lamp, false);
    // Closed blinds are baked into the shade base, including removed window light.
    show(shade, false);
    show(shadeHover, !shadeClosed && hover.shade, "blinds-hover-overlay");
    show(printer, hover.printer, "printer-out-overlay");
  }

  function bind(id, key) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("mouseenter", function () {
      hover[key] = true;
      if (bubbles[key]) bubbles[key].hidden = false;
      refresh();
    });
    el.addEventListener("mouseleave", function () {
      hover[key] = false;
      if (bubbles[key]) bubbles[key].hidden = true;
      refresh();
    });
  }

  bind("hit-posters", "posters");
  bind("hit-bed", "bed");
  bind("hit-lamp", "lamp");
  bind("hit-shade", "shade");
  bind("hit-printer", "printer");

  const lampHit = document.getElementById("hit-lamp");
  const shadeHit = document.getElementById("hit-shade");
  if (lampHit) lampHit.addEventListener("click", function (e) { e.stopPropagation(); lampOn = !lampOn; refresh(); });
  if (shadeHit) shadeHit.addEventListener("click", function (e) { e.stopPropagation(); shadeClosed = !shadeClosed; refresh(); });

  if (toggle) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      theme = theme === "light" ? "dark" : "light";
      refresh();
    });
  }

  function showToast(msg) {
    if (!toast) return;
    toast.hidden = false;
    toast.textContent = msg;
    clearTimeout(showToast.t);
    showToast.t = setTimeout(function () { toast.hidden = true; }, 1600);
  }

  document.querySelectorAll("[data-pending]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showToast(el.getAttribute("data-pending") || "待定");
    });
  });

  if (typeText) {
    const full = "hover your mouse around the room & explore";
    let i = 0;
    typeText.textContent = "";
    const tick = function () {
      i += 1;
      typeText.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(tick, 42);
    };
    setTimeout(tick, 350);
  }

  refresh();
})();

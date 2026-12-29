/* Jilly宇宙 v5 · 城市页：照片空位、场馆、座位看向舞台的视角 */
(function () {
  const J = window.JILLY;
  const esc = J.esc;
  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");
  const main = J.artists.find(a => !a.placeholder) || J.artists[0];
  const cities = J.cities(main);
  const name = J.param("city");
  const entry = cities.find(c => c.city === name);
  const page = document.getElementById("city-page");

  if (!entry) {
    document.getElementById("city-title").textContent = "没有找到这个城市";
    document.getElementById("city-sub").textContent = "回到我的宇宙，从星球或城市列表里选一座城";
    page.innerHTML = '<div class="empty-artist"><img src="assets/logo.png" alt=""><p class="empty-tag">待补</p><p>这个链接里的城市不在当前的巡演城市里。</p></div>';
    return;
  }

  document.title = "Jilly宇宙 · " + entry.city;
  document.getElementById("city-title").textContent = entry.city;
  document.getElementById("city-sub").textContent = "这座城市自己的照片、场馆和座位视角 · 公开巡演行程里的场馆，不代表本人去过";

  const saved = (window.JILLY_CITY_PAGES || {})[main.id + "/" + entry.city] || (window.JILLY_CITY_PAGES || {})[entry.city] || {};
  const photos = Array.isArray(saved.photos) ? saved.photos : [];
  const photoHTML = photos.length
    ? photos.map(p => '<figure class="photo"><img src="' + esc(p) + '" alt="' + esc(entry.city) + '"></figure>').join("")
    : [1, 2, 3].map(i => '<div class="photo empty"><span class="photo-ico">▧</span><span>照片空位 ' + i + '</span><small>之后放自己拍的照片</small></div>').join("");

  const showsHTML = entry.shows.map(c =>
    '<li><span class="n">' + pad(c.id) + '</span><span>' + fmt(c.date) + '</span><span>' + esc(c.venue) + '</span>' +
    '<a href="index.html#show-' + c.id + '">看这一场 →</a></li>'
  ).join("");

  const venues = [];
  entry.shows.forEach(c => { if (!venues.includes(c.venue)) venues.push(c.venue); });
  const images = window.JILLY_VENUE_IMAGES || {};
  const venueHTML = venues.map(v => {
    const img = images[entry.city + "/" + v];
    if (img && img.src) {
      return '<figure class="venue-card">' +
        '<img src="' + esc(img.src) + '" alt="' + esc(img.caption || v) + '">' +
        '<figcaption><b>' + esc(v) + '</b><span>' + esc(img.caption || "") + '</span>' +
        '<a href="credits.html">图片来源 →</a></figcaption></figure>';
    }
    return '<div class="venue-card empty"><b>' + esc(v) + '</b><span class="venue-miss">场馆图待补</span></div>';
  }).join("");

  function seatOf(c) {
    return (c.seat || "").trim();
  }

  const demo = (J.param("demoSeat") || "").trim();
  const venueTitle = venues.join(" / ");

  // 场馆 3D 示意 + 观众视角示意：所有场次共用一块，座位号为空时也能看到
  const viewerHTML =
    '<div class="venue3d" id="venue3d">' +
      '<div class="venue3d-head">' +
        '<div><p class="venue3d-kicker">VENUE · 3D 示意</p><h3 class="venue3d-title" id="venue3d-title">' + esc(venues[0] || entry.city) + '</h3></div>' +
        '<span class="venue3d-badge">示意 · 非真实场馆模型</span>' +
      '</div>' +
      (venues.length > 1
        ? '<div class="venue3d-venues" role="group" aria-label="选择场馆">' + venues.map((v, i) =>
            '<button type="button" class="v3-chip' + (i === 0 ? ' on' : '') + '" data-venue="' + esc(v) + '">' + esc(v) + '</button>').join("") + '</div>'
        : "") +
      '<div class="venue3d-tabs" role="tablist" aria-label="视角">' +
        '<button type="button" class="v3-tab on" role="tab" aria-selected="true" data-mode="overview">3D 场馆总览</button>' +
        '<button type="button" class="v3-tab" role="tab" aria-selected="false" data-mode="audience">观众视角 · 看向舞台</button>' +
      '</div>' +
      '<div class="venue3d-stage" id="venue3d-stage">' +
        '<span class="venue3d-corner" id="venue3d-corner">场馆总览 · 可拖动旋转</span>' +
      '</div>' +
      '<div class="venue3d-spots" role="group" aria-label="示意观察点">' +
        '<span class="venue3d-spots-label">示意观察点</span>' +
        '<button type="button" class="v3-chip" data-spot="floor">内场</button>' +
        '<button type="button" class="v3-chip on" data-spot="lower">看台下层</button>' +
        '<button type="button" class="v3-chip" data-spot="upper">看台上层</button>' +
        '<button type="button" class="v3-chip" data-spot="side">舞台侧面</button>' +
      '</div>' +
      '<p class="venue3d-note" id="venue3d-note"></p>' +
      '<p class="venue3d-note small">各城共用同一套示意结构（碗形看台、内场、一端舞台），分区用 A–L 只是示意编号，不对应真实分区、排、座。没有真实座位图和场馆模型，不能按真实座位号算出视线。' +
        (venues.length > 1 ? '这座城市有 ' + venues.length + ' 个场馆：' + esc(venueTitle) + '，切换只换标题。' : '') + '</p>' +
    '</div>';

  const seatBlocks = entry.shows.map((c, idx) => {
    const seat = seatOf(c);
    const shown = seat || (demo && idx === 0 ? demo : "");
    const demoNote = !seat && shown ? '<p class="demo-note">这是演示座位「' + esc(shown) + '」，没有写进正式数据。下面的视角仍是示意，不是按这个座位号算出来的。</p>' : "";
    const view = shown
      ? demoNote + '<p class="seat-filled">座位：' + esc(shown) + '</p><p class="seat-hint">这个座位看向舞台的视角：见上方「观众视角 · 看向舞台」示意。<a href="#venue3d" class="v3-jump" data-mode="audience">看观众视角示意 ↓</a></p>'
      : '<div class="seat-pending">座位视角待补<small>座位号还是空的。填上之后，这里记下座位；视角仍以上方的示意为准，等有真实座位图再对应。</small><a href="#venue3d" class="v3-jump" data-mode="audience">看示意：3D 场馆和观众视角 ↓</a></div>';
    return '<article class="seat-block" data-show="' + c.id + '">' +
      '<h3>第 ' + pad(c.id) + ' 场 · ' + fmt(c.date) + '</h3>' +
      '<p class="en">' + esc(c.venue) + '</p>' +
      '<div class="seat-view">' + view + '</div>' +
      '<div class="media-slots">' +
        '<div class="photo empty"><span>座位照片待补</span><small>之后放这个座位拍的照片</small></div>' +
        '<div class="photo empty"><span>座位视频待补</span><small>之后放这个座位拍的视频</small></div>' +
      '</div>' +
    '</article>';
  }).join("");

  page.innerHTML =
    '<div class="city-col">' +
      '<div class="panel">' +
        '<div class="pg-top"><span>SHOWS</span><span>' + esc(main.name) + '</span></div>' +
        '<h2>这里的场次</h2>' +
        '<p class="en">公开巡演行程 · ' + entry.shows.length + ' 场</p>' +
        '<ul class="city-shows">' + showsHTML + '</ul>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="pg-top"><span>NOTE</span><span>记录</span></div>' +
        '<h2>记录</h2>' +
        '<div class="note-slot">' + (saved.note ? esc(saved.note) : '记录空位，之后自己写') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="panel photos-panel">' +
      '<div class="pg-top"><span>PHOTOS</span><span>个人拍摄</span></div>' +
      '<h2>照片</h2>' +
      '<div class="photo-grid">' + photoHTML + '</div>' +
    '</div>' +
    '<div class="panel venue-panel">' +
      '<div class="pg-top"><span>VENUE</span><span>地标 / 场馆</span></div>' +
      '<h2>城市地标与场馆</h2>' +
      '<p class="en">公开巡演行程里的场馆。图片来自可追溯来源，不是本人到场照片。</p>' +
      '<div class="venue-grid">' + venueHTML + '</div>' +
    '</div>' +
    '<div class="panel seat-panel">' +
      '<div class="pg-top"><span>SEAT VIEW</span><span>座位视角</span></div>' +
      '<h2>座位看向舞台</h2>' +
      '<p class="en">上面是这座城市场馆的 3D 示意和从座位看向舞台的观众视角示意。座位号还空着的场次继续显示待补。照片和视频位置留着，之后再补。</p>' +
      viewerHTML +
      seatBlocks +
    '</div>';

  document.getElementById("city-switch").innerHTML =
    '<span class="artist-label">其他城市</span>' +
    cities.map(c => '<a class="city-pill' + (c.city === entry.city ? ' on' : '') + '" href="' + J.cityHref(main, c.city) + '">' + esc(c.city) + '</a>').join("");
})();

/* 3D 示意交互 */
(function () {
  const box = document.getElementById("venue3d");
  if (!box || !window.JillyVenue3D) return;
  const stage = document.getElementById("venue3d-stage");
  const note = document.getElementById("venue3d-note");
  const corner = document.getElementById("venue3d-corner");
  const title = document.getElementById("venue3d-title");
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const viewer = window.JillyVenue3D.create(stage, { venue: title.textContent, reduced });
  if (!viewer) return;
  let mode = "overview";
  let spot = "lower";
  const spotName = { floor: "内场", lower: "看台下层", upper: "看台上层", side: "舞台侧面" };
  function refresh() {
    box.querySelectorAll(".v3-tab").forEach(b => {
      const on = b.dataset.mode === mode;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    box.querySelectorAll("[data-spot]").forEach(b => b.classList.toggle("on", b.dataset.spot === spot));
    corner.textContent = mode === "overview" ? "场馆总览 · 可拖动旋转 · 滚轮缩放" : "观众视角 · 从" + spotName[spot] + "示意位置看向舞台";
    note.textContent = mode === "overview"
      ? "红点是当前的示意观察点：" + spotName[spot] + "。拖动可以转动场馆，看舞台、内场和看台分区。"
      : "这是从「" + spotName[spot] + "」示意位置看向舞台的观众视角，不是现场照片，也不对应真实座位号。";
    viewer.setMode(mode);
    viewer.setSpot(spot);
  }
  box.addEventListener("click", e => {
    const tab = e.target.closest(".v3-tab");
    if (tab) { mode = tab.dataset.mode; refresh(); return; }
    const sp = e.target.closest("[data-spot]");
    if (sp) { spot = sp.dataset.spot; if (sp.dataset.spot) mode = "audience"; refresh(); return; }
    const vn = e.target.closest("[data-venue]");
    if (vn) {
      title.textContent = vn.dataset.venue;
      box.querySelectorAll("[data-venue]").forEach(b => b.classList.toggle("on", b === vn));
    }
  });
  document.querySelectorAll(".v3-jump").forEach(a => a.addEventListener("click", () => {
    mode = a.dataset.mode || "audience";
    refresh();
  }));
  if (location.hash === "#audience") mode = "audience";
  refresh();
  window.__jillyVenue3D = viewer;
})();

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
  function viewSVG(seat) {
    const floor = /内场|地板|floor/i.test(seat);
    const x = floor ? 160 : 78;
    const y = floor ? 168 : 118;
    return '<svg class="seat-svg" viewBox="0 0 320 230" role="img" aria-label="座位看向舞台的示意图，不是现场照片">' +
      '<rect x="8" y="8" width="304" height="214" rx="16" fill="#fff8df" stroke="#2b4c7e" stroke-width="3"/>' +
      '<rect x="108" y="22" width="104" height="36" rx="6" fill="#f2c14e" stroke="#2b4c7e" stroke-width="2"/>' +
      '<text x="160" y="46" text-anchor="middle" font-size="14" fill="#2b4c7e">舞台</text>' +
      '<ellipse cx="160" cy="128" rx="118" ry="72" fill="none" stroke="#7aa7d9" stroke-width="10"/>' +
      '<ellipse cx="160" cy="128" rx="78" ry="42" fill="#e7f3ff" stroke="#7aa7d9" stroke-width="2"/>' +
      '<text x="160" y="132" text-anchor="middle" font-size="12" fill="#5b7ea6">内场</text>' +
      '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#e36b6b" stroke="#2b4c7e" stroke-width="2"/>' +
      '<line x1="' + x + '" y1="' + y + '" x2="160" y2="58" stroke="#e36b6b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="160" y="214" text-anchor="middle" font-size="11" fill="#2b4c7e">示意图 · 不是现场照片</text>' +
      '</svg>';
  }

  const demo = (J.param("demoSeat") || "").trim();
  const seatBlocks = entry.shows.map(c => {
    const seat = seatOf(c);
    const shown = seat || (demo && String(c.id) === String(entry.shows[0].id) ? demo : "");
    const demoNote = !seat && shown ? '<p class="demo-note">这是演示座位「' + esc(shown) + '」，没有写进正式数据。</p>' : "";
    const view = shown
      ? demoNote + viewSVG(shown) + '<p class="seat-filled">座位：' + esc(shown) + '</p>'
      : '<div class="seat-pending">座位视角待补<small>座位号还是空的。填上之后，这里显示这个座位看向舞台的示意图。</small></div>';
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
      '<p class="en">填上座位号之后，显示这个座位对舞台的视角示意。照片和视频位置留着，之后再补。</p>' +
      seatBlocks +
    '</div>';

  document.getElementById("city-switch").innerHTML =
    '<span class="artist-label">其他城市</span>' +
    cities.map(c => '<a class="city-pill' + (c.city === entry.city ? ' on' : '') + '" href="' + J.cityHref(main, c.city) + '">' + esc(c.city) + '</a>').join("");
})();

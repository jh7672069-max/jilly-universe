/* Jilly宇宙 v4 · 城市页（照片和记录留空） */
(function () {
  const J = window.JILLY;
  const A = J.artist();
  const esc = J.esc;
  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");
  const cities = J.cities(A);
  const name = J.param("city");
  const entry = cities.find(c => c.city === name);

  document.getElementById("nav-archive").href = J.artistHref("index.html", A);
  document.getElementById("nav-universe").href = J.artistHref("universe.html", A);
  document.getElementById("foot-universe").href = J.artistHref("universe.html", A);
  document.getElementById("artist-tabs").innerHTML =
    '<span class="artist-label">艺人</span>' +
    J.artists.map(a =>
      '<a class="artist-tab' + (a.id === A.id ? ' on' : '') + '" href="' + J.artistHref("universe.html", a) + '">' + esc(a.name) +
      (a.placeholder ? '<small>待补</small>' : '<small>' + J.cities(a).length + ' 城</small>') + '</a>'
    ).join("");

  const page = document.getElementById("city-page");
  if (!entry) {
    document.getElementById("city-title").textContent = A.placeholder ? A.name : "没有找到这个城市";
    document.getElementById("city-sub").textContent = A.placeholder ? "演出记录待补" : "回到我的宇宙，从星球或城市列表里选一座城";
    page.innerHTML = '<div class="empty-artist"><img src="assets/logo.png" alt=""><p class="empty-tag">待补</p><p>' +
      (A.placeholder ? '这位艺人的城市页之后自己补，现在还是空位。' : '这个链接里的城市不在当前艺人的巡演城市里。') + '</p></div>';
    return;
  }

  document.title = "Jilly宇宙 · " + entry.city;
  document.getElementById("city-title").textContent = entry.city;
  document.getElementById("city-sub").textContent = A.name + " · 这座城市的照片和记录";

  const saved = (window.JILLY_CITY_PAGES || {})[A.id + "/" + entry.city] || {};
  const photos = Array.isArray(saved.photos) ? saved.photos : [];
  const photoHTML = photos.length
    ? photos.map(p => '<figure class="photo"><img src="' + esc(p) + '" alt="' + esc(entry.city) + '"></figure>').join("")
    : [1, 2, 3].map(i => '<div class="photo empty"><span class="photo-ico">▧</span><span>照片空位 ' + i + '</span><small>之后放自己拍的照片</small></div>').join("");

  const showsHTML = entry.shows.map(c =>
    '<li><span class="n">' + pad(c.id) + '</span><span>' + fmt(c.date) + '</span><span>' + esc(c.venue) + '</span>' +
    '<a href="' + J.artistHref("index.html", A) + '#show-' + c.id + '">看这一场 →</a></li>'
  ).join("");

  page.innerHTML =
    '<div class="city-col">' +
      '<div class="panel">' +
        '<div class="pg-top"><span>SHOWS</span><span>' + esc(A.name) + '</span></div>' +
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
    '</div>';

  document.getElementById("city-switch").innerHTML =
    '<span class="artist-label">其他城市</span>' +
    cities.map(c => '<a class="city-pill' + (c.city === entry.city ? ' on' : '') + '" href="' + J.cityHref(A, c.city) + '">' + esc(c.city) + '</a>').join("");
})();

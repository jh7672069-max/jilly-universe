/* Jilly宇宙 v4 · 艺人切换 + 书下面的每一场 */
(function () {
  const J = window.JILLY;
  const A = J.artist();
  const esc = J.esc;
  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");

  // 导航保持当前艺人
  document.getElementById("nav-archive").href = J.artistHref("index.html", A);
  document.getElementById("nav-universe").href = J.artistHref("universe.html", A);
  document.getElementById("foot-universe").href = J.artistHref("universe.html", A);

  // 艺人切换
  document.getElementById("artist-tabs").innerHTML =
    '<span class="artist-label">艺人</span>' +
    J.artists.map(a =>
      '<a class="artist-tab' + (a.id === A.id ? ' on' : '') + '" href="' + J.artistHref("index.html", a) + '"' +
      (a.id === A.id ? ' aria-current="true"' : '') + '>' + esc(a.name) +
      (a.placeholder ? '<small>待补</small>' : '<small>' + J.concerts(a).length + ' 场</small>') + '</a>'
    ).join("");

  const content = document.getElementById("artist-content");
  const empty = document.getElementById("empty-artist");

  if (A.placeholder) {
    content.hidden = true;
    empty.hidden = false;
    document.getElementById("empty-name").textContent = A.name;
    document.getElementById("head-sub").textContent = A.name + " · 演出记录待补";
    document.getElementById("head-chips").innerHTML =
      '<span class="chip"><b>—</b><span>场次</span></span><span class="chip"><b>—</b><span>城市</span></span>';
    document.title = "Jilly宇宙 · " + A.name;
    return;
  }

  const shows = J.concerts(A);
  const cities = J.cities(A);
  const tourTitle = (A.tours[0] || {}).title || "";
  document.getElementById("head-sub").textContent = A.name + "「" + tourTitle + "」巡回演唱会 · 公开巡演行程样板";
  document.getElementById("head-chips").innerHTML =
    '<span class="chip"><b>' + shows.length + '</b><span>场次</span></span>' +
    '<span class="chip"><b>' + cities.length + '</b><span>城市</span></span>' +
    '<span class="chip"><b>' + A.tours.length + '</b><span>巡演</span></span>';
  document.getElementById("shows-sub").textContent = A.name + "「" + tourTitle + "」 · 按时间排列的公开巡演行程，不代表每一场都去过";

  document.getElementById("show-jump").innerHTML = shows.map(c =>
    '<a href="#show-' + c.id + '" title="' + esc(c.city + " " + fmt(c.date)) + '">' + pad(c.id) + '</a>'
  ).join("");

  function weiboSlot(c) {
    if (J.isWeibo(c.weibo)) {
      return '<a class="weibo-btn" href="' + esc(c.weibo) + '" target="_blank" rel="noopener noreferrer">对应微博 →</a>';
    }
    return '<span class="weibo-slot" aria-disabled="true">微博链接待补</span>';
  }
  const blank = (k, tall) => '<div class="field blank' + (tall ? ' tall' : '') + '"><span class="k">' + k + '</span><span class="v">留空，之后自己填</span></div>';
  const field = (k, v) => '<div class="field"><span class="k">' + k + '</span><span class="v">' + esc(v) + '</span></div>';

  document.getElementById("show-list").innerHTML = shows.map(c =>
    '<article class="show-card" id="show-' + c.id + '">' +
      '<div class="show-side">' +
        '<span class="show-no">NO. ' + pad(c.id) + '</span>' +
        '<div class="show-date">' + fmt(c.date) + '</div>' +
        '<div class="show-city">' + esc(c.city) + '</div>' +
        '<a class="city-link" href="' + J.cityHref(A, c.city) + '">' + esc(c.city) + '城市页 →</a>' +
      '</div>' +
      '<div class="show-main">' +
        '<div class="show-banner small">' +
          '<span class="curtain l"></span><span class="curtain r"></span>' +
          '<span class="spot l"></span><span class="spot r"></span>' +
          '<span class="stage-floor"></span>' +
          '<span class="city-badge">' + esc(c.city) + '站</span>' +
          '<img class="banner-cat" src="assets/logo.png" alt="">' +
        '</div>' +
        '<h3>' + esc(A.name) + '</h3>' +
        '<p class="en">「' + esc(c.tour) + '」巡回演唱会 · 第 ' + c.id + ' 场</p>' +
        '<div class="fields two">' +
          field("日期", fmt(c.date)) +
          field("城市", c.city) +
          field("场馆", c.venue) +
          blank("座位") +
          blank("小记") +
          blank("观后感") +
        '</div>' +
        '<div class="weibo-row"><span class="weibo-k">对应微博</span>' + weiboSlot(c) + '</div>' +
      '</div>' +
    '</article>'
  ).join("");
})();

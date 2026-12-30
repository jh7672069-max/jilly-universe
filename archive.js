/* Jilly宇宙 v5 · 同一本册子下面的每一场：按艺人分段，之后慢慢补 */
(function () {
  const J = window.JILLY;
  const esc = J.esc;
  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");
  const main = J.artists.find(a => !a.placeholder) || J.artists[0];
  const shows = J.concerts(main);
  const cities = J.cities(main);
  const tourTitle = (main.tours[0] || {}).title || "";
  const names = J.artists.map(a => a.name).join(" · ");

  document.getElementById("head-sub").textContent = names + " · 同一本演唱会档案";
  document.getElementById("head-chips").innerHTML =
    '<span class="chip"><b>' + shows.length + '</b><span>' + esc(main.name) + ' 场次</span></span>' +
    '<span class="chip"><b>' + cities.length + '</b><span>城市</span></span>' +
    '<span class="chip"><b>' + J.artists.length + '</b><span>艺人 · 同一本</span></span>';
  document.getElementById("shows-sub").textContent = "往下滑动，之后可以慢慢补不同的人和对应微博。现在是" + main.name + "「" + tourTitle + "」的公开巡演行程，不代表每一场都去过。";

  document.getElementById("show-jump").innerHTML = shows.map(c =>
    '<a href="#show-' + c.id + '" title="' + esc(c.city + " " + fmt(c.date)) + '">' + pad(c.id) + '</a>'
  ).join("") + '<a href="#artist-top" title="TOP 登陆少年组合">TOP</a>';

  function weiboSlot(c) {
    if (J.isWeibo(c.weibo)) {
      return '<a class="weibo-btn" href="' + esc(c.weibo) + '" target="_blank" rel="noopener noreferrer">对应微博 →</a>';
    }
    return '<span class="weibo-slot" aria-disabled="true">微博链接待补</span>';
  }
  const blank = (k, tall) => '<div class="field blank' + (tall ? ' tall' : '') + '"><span class="k">' + k + '</span><span class="v">留空，之后自己填</span></div>';
  const field = (k, v) => '<div class="field"><span class="k">' + k + '</span><span class="v">' + esc(v) + '</span></div>';

  const huang = '<div class="artist-block" id="artist-huang">' +
    '<div class="artist-block-head"><div><h3>' + esc(main.name) + '</h3><p>「' + esc(tourTitle) + '」 · ' + shows.length + ' 场 · 公开巡演行程样板</p></div></div>' +
    shows.map(c =>
    '<article class="show-card" id="show-' + c.id + '">' +
      '<div class="show-side">' +
        '<span class="show-no">NO. ' + pad(c.id) + '</span>' +
        '<div class="show-date">' + fmt(c.date) + '</div>' +
        '<div class="show-city">' + esc(c.city) + '</div>' +
        '<a class="city-link" href="' + J.cityHref(main, c.city) + '">' + esc(c.city) + '城市页 →</a>' +
      '</div>' +
      '<div class="show-main">' +
        '<div class="show-banner small">' +
          '<span class="curtain l"></span><span class="curtain r"></span>' +
          '<span class="spot l"></span><span class="spot r"></span>' +
          '<span class="stage-floor"></span>' +
          '<span class="city-badge">' + esc(c.city) + '站</span>' +
          '<img class="banner-cat" src="assets/logo.png" alt="">' +
        '</div>' +
        '<h3>' + esc(main.name) + '</h3>' +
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
  ).join("") + '</div>';

  const topFilled = J.artists.filter(a => a !== main && !a.placeholder && (a.tours || []).length);
  const topBlocks = topFilled.map(a => {
    const list = J.concerts(a);
    const cityN = J.cities(a).length;
    return '<div class="artist-block top-block" id="artist-top">' +
      '<div class="artist-block-head"><div><h3>' + esc(a.name) + '</h3><p>' + a.tours.length + ' 场演唱会 · ' + list.length + ' 场次 · ' + cityN + ' 城 · 公开演唱会行程，座位、小记、观后感和微博之后自己补</p></div></div>' +
      list.map((c, i) => {
        const no = i + 1;
        return '<article class="show-card top-show" id="top-show-' + no + '">' +
          '<div class="show-side">' +
            '<span class="show-no">NO. ' + pad(no) + '</span>' +
            '<div class="show-date">' + fmt(c.date) + '</div>' +
            '<div class="show-city">' + esc(c.city) + '</div>' +
          '</div>' +
          '<div class="show-main">' +
            '<div class="show-banner small">' +
              '<span class="curtain l"></span><span class="curtain r"></span>' +
              '<span class="spot l"></span><span class="spot r"></span>' +
              '<span class="stage-floor"></span>' +
              '<span class="city-badge">' + esc(c.city) + '站</span>' +
              '<img class="banner-cat" src="assets/logo.png" alt="">' +
            '</div>' +
            '<h3>' + esc(a.name) + '</h3>' +
            '<p class="en">「' + esc(c.tour) + '」演唱会 · ' + esc(c.city) + '站 · 第 ' + c.id + ' 场</p>' +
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
        '</article>';
      }).join("") + '</div>';
  }).join("");

  const pending = J.artists.filter(a => a !== main && (a.placeholder || !(a.tours || []).length)).map(a =>
    '<div class="artist-block pending-block" id="artist-top">' +
      '<div class="artist-block-head"><div><h3>' + esc(a.name) + '</h3><p class="empty-tag">待补</p></div></div>' +
      '<article class="show-card pending-card">' +
        '<div class="show-side">' +
          '<span class="show-no">待补</span>' +
          '<div class="show-city">' + esc(a.name) + '</div>' +
        '</div>' +
        '<div class="show-main">' +
          '<h3>' + esc(a.name) + '</h3>' +
          '<p class="en">场次待补 · 之后慢慢补这个人和对应微博</p>' +
          '<div class="fields two">' +
            '<div class="field blank"><span class="k">日期</span><span class="v">待补</span></div>' +
            '<div class="field blank"><span class="k">城市</span><span class="v">待补</span></div>' +
            '<div class="field blank"><span class="k">场馆</span><span class="v">待补</span></div>' +
            blank("座位") +
          '</div>' +
          '<div class="weibo-row"><span class="weibo-k">对应微博</span><span class="weibo-slot" aria-disabled="true">微博链接待补</span></div>' +
        '</div>' +
      '</article>' +
    '</div>'
  ).join("");

  document.getElementById("show-list").innerHTML = huang + topBlocks + pending;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = document.querySelectorAll(".show-card");
  if (!reduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    cards.forEach(card => { card.classList.add("reveal"); io.observe(card); });
  }
})();

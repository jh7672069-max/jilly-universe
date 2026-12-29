/* Jilly宇宙 v5 · 同一本册子：黄子弘凡 + TOP 登陆少年组合 */
(function () {
  const J = window.JILLY;
  const artists = J.artists;
  const main = artists.find(a => !a.placeholder) || artists[0];
  const others = artists.filter(a => a !== main);
  const tour = { artist: main.name, title: (main.tours[0] || {}).title || "", concerts: J.concerts(main), showCount: J.concerts(main).length, cityCount: J.cities(main).length };
  const book = document.getElementById("book");
  if (!book) return;
  const progressEl = document.getElementById("book-progress");
  const prevBtn = document.getElementById("book-prev");
  const nextBtn = document.getElementById("book-next");
  const bar = document.getElementById("book-bar");
  const shows = tour.concerts;
  const N = shows.length;
  const otherNames = others.map(a => a.name).join("、");

  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");
  const field = (k, v) => '<div class="field"><span class="k">' + k + '</span><span class="v">' + v + '</span></div>';
  const blank = (k, tall) => '<div class="field blank' + (tall ? ' tall' : '') + '"><span class="k">' + k + '</span><span class="v">留空，之后自己填</span></div>';
  const logoPair = '<span class="logo-pair" aria-label="黄子弘凡 HZHF 标识和 TOP 登陆少年组合团标识">' +
    '<img class="artist-logo hzhf" src="assets/logo-hzhf.svg" alt="黄子弘凡 HZHF 标识">' +
    '<img class="artist-logo top" src="assets/logo-top.svg" alt="TOP 登陆少年组合团标识">' +
    '</span>';

  const num = (side, t) => '<span class="pg-num">' + t + '</span>';

  function toc(cur) {
    return others.map(a =>
        '<button type="button" class="toc-other" data-top="1">' +
          '<span>' + a.name + '</span><span class="d">待补</span>' +
        '</button>'
      ).join("") +
      '<ul class="toc">' + shows.map(c =>
      '<li data-show="' + c.id + '"' + (c.id === cur ? ' class="cur"' : '') + '>' +
      '<span class="n">' + pad(c.id) + '</span>' +
      '<span class="toc-row"><span>' + c.city + '站</span><span class="d">' + fmt(c.date) + '</span></span>' +
      '</li>').join("") + '</ul>';
  }

  const cover = document.createElement("div");
  cover.className = "cover";
  cover.innerHTML =
    '<div class="face front cover-front">' +
      '<span class="tape t1"></span>' +
      '<span class="sticker s1">33<br>场</span>' +
      '<span class="sticker s2">18<br>城</span>' +
      '<span class="px-star" style="top:120px;left:60px"></span>' +
      '<span class="px-star" style="bottom:120px;right:60px"></span>' +
      '<span class="note-deco" style="top:150px;right:110px">♪</span>' +
      '<span class="note-deco" style="bottom:150px;left:120px">♫</span>' +
      '<div class="cover-inner">' +
        '<img class="cover-cat" src="assets/logo.png" alt="像素小猫">' +
        '<div class="cover-kicker">JILLY UNIVERSE</div>' +
        '<div class="cover-title">Jilly宇宙</div>' +
        '<div class="cover-sub">演唱会档案</div>' +
        '<div class="cover-logos">' + logoPair + '</div>' +
        '<div class="cover-tour">' + tour.artist + '「' + tour.title + '」<br>' + otherNames + ' · 待补<br>同一本册子 · 公开行程样板</div>' +
        '<div class="cover-open">点这里翻开 →</div>' +
      '</div>' +
    '</div>' +
    '<div class="face back cover-back">' +
      '<div class="pg">' +
        '<div class="pg-top"><span>CONTENTS</span><span>LIVE ARCHIVE</span></div>' +
        '<h2>目录</h2>' +
        '<p class="en">' + tour.artist + '「' + tour.title + '」 · ' + N + ' 场</p>' +
        toc(0) +
        num("l", "01") +
      '</div>' +
    '</div>';
  book.appendChild(cover);

  const sheets = [];
  function makeSheet(frontHTML, backHTML) {
    const el = document.createElement("div");
    el.className = "sheet";
    el.innerHTML = '<div class="face front">' + frontHTML + '</div><div class="face back">' + backHTML + '</div>';
    book.appendChild(el);
    sheets.push(el);
    return el;
  }

  const artistCards = artists.map(a => {
    if (a.placeholder || !(a.tours || []).length) {
      return '<div class="artist-in-book pending"><img class="artist-logo top" src="assets/logo-top.svg" alt="TOP 登陆少年组合团标识"><div><b>' + a.name + '</b><span>演出记录待补</span><small>场次、日期、城市之后自己补，这里不预填</small></div></div>';
    }
    const cs = J.concerts(a);
    return '<div class="artist-in-book"><img class="artist-logo hzhf" src="assets/logo-hzhf.svg" alt="黄子弘凡 HZHF 标识"><div><b>' + a.name + '</b><span>「' + ((a.tours[0] || {}).title || "") + '」 · ' + cs.length + ' 场 · ' + J.cities(a).length + ' 城</span><small>公开巡演行程样板，不代表每一场都去过</small></div></div>';
  }).join("");

  const introFront =
    '<div class="pg">' +
      '<div class="pg-top"><span>ABOUT</span><span>JILLY UNIVERSE</span></div>' +
      '<h2>同一本现场档案</h2>' +
      '<p class="en">' + artists.map(a => a.name).join(" · ") + '</p>' +
      '<div class="intro-card">这本小册子把几位艺人放在一起。' + tour.artist + '「' + tour.title + '」按时间收录公开行程：每一场的日期、城市和场馆。座位、小记和观后感都留了空位。' + otherNames + '的场次还没有补，只留待补位置。</div>' +
      '<div class="artist-stack">' + artistCards + '</div>' +
      num("r", "02") +
    '</div>';

  function tocBack(cur, pageNo) {
    return '<div class="pg">' +
      '<div class="pg-top"><span>CONTENTS</span><span>LIVE ARCHIVE</span></div>' +
      '<h2>目录</h2>' +
      '<p class="en">' + tour.artist + '「' + tour.title + '」 · ' + N + ' 场</p>' +
      toc(cur) +
      num("l", pad(pageNo)) +
    '</div>';
  }

  function showFront(c, pageNo) {
    return '<div class="pg">' +
      '<div class="pg-top"><span>NO. ' + pad(c.id) + '</span><span>LIVE ARCHIVE</span></div>' +
      '<div class="show-banner">' +
        '<span class="curtain l"></span><span class="curtain r"></span>' +
        '<span class="spot l"></span><span class="spot r"></span>' +
        '<span class="stage-floor"></span>' +
        '<span class="city-badge">' + c.city + '</span>' +
        '<img class="banner-cat" src="assets/logo.png" alt="">' +
      '</div>' +
      '<h3>' + tour.artist + '</h3>' +
      '<p class="en">「' + tour.title + '」巡回演唱会 · ' + c.city + '站</p>' +
      '<div class="fields">' +
        field("日期", fmt(c.date)) +
        field("城市", c.city) +
        field("场馆", c.venue) +
        blank("座位") +
        blank("小记") +
        blank("观后感", true) +
      '</div>' +
      num("r", pad(pageNo)) +
    '</div>';
  }

  const topBack =
    '<div class="pg top-page">' +
      '<div class="pg-top"><span>TO BE FILLED</span><span>LIVE ARCHIVE</span></div>' +
      '<div class="end-card">' +
        '<img class="artist-logo top big" src="assets/logo-top.svg" alt="TOP 登陆少年组合团标识">' +
        '<h2>' + otherNames + '</h2>' +
        '<p class="empty-tag">待补</p>' +
        '<p>这一页留给' + otherNames + '。场次、日期、城市和场馆之后自己补，现在不预填。</p>' +
        '<div class="slot-grid">' +
          '<div class="slot"><b>场次</b><span>待补</span></div>' +
          '<div class="slot"><b>日期 · 城市 · 场馆</b><span>待补</span></div>' +
          '<div class="slot"><b>微博链接</b><span>微博链接待补</span></div>' +
        '</div>' +
        '<p><a class="btn primary" href="universe.html">去我的宇宙看看 →</a></p>' +
      '</div>' +
    '</div>';

  const endBack =
    '<div class="pg"><div class="end-card">' +
      '<img src="assets/logo.png" alt="">' +
      '<h2>这本册子，先到这里</h2>' +
      '<p>' + tour.artist + ' ' + N + ' 场 · ' + tour.cityCount + ' 座城市</p>' +
      '<p>' + otherNames + ' · 待补</p>' +
      '<p><a class="btn primary" href="universe.html">去我的宇宙看看 →</a></p>' +
    '</div></div>';

  makeSheet(introFront, tocBack(1, 3));
  for (let i = 0; i < N; i++) {
    const back = i + 1 < N ? tocBack(i + 2, 2 * (i + 1) + 3) : tocBack(0, 2 * (i + 1) + 3);
    makeSheet(showFront(shows[i], 2 * i + 4), back);
  }
  makeSheet(topBack.replace('class="pg top-page"', 'class="pg top-page"'), endBack);
  const S = sheets.length;
  const TOP_FLIP = N + 2; // 第 33 场之后，右边是 TOP 待补页

  let flipped = 0;
  let busy = false;
  const MAX = S + 1;

  function labelOf() {
    if (flipped === 0) return "封面";
    if (flipped === 1) return "目录 · 介绍";
    if (flipped <= N + 1) return "第 " + (flipped - 1) + " 场";
    if (flipped === N + 2) return otherNames + " · 待补";
    return "末页";
  }

  function layout() {
    book.classList.toggle("closed", flipped === 0);
    cover.style.zIndex = flipped >= 1 ? 1 : 60;
    cover.style.transform = flipped >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)";
    sheets.forEach((el, i) => {
      const isFlipped = flipped >= i + 2;
      el.style.transform = isFlipped ? "rotateY(-180deg)" : "rotateY(0deg)";
      el.style.zIndex = isFlipped ? i + 2 : S - i + 2;
    });
    progressEl.textContent = labelOf() + " ｜ " + flipped + " / " + (MAX - 1);
    bar.style.width = (flipped / (MAX - 1) * 100) + "%";
    prevBtn.disabled = flipped === 0;
    nextBtn.disabled = flipped >= MAX - 1;
    nextBtn.textContent = flipped === 0 ? "翻开书" : "下一页";
    const cur = flipped >= 2 && flipped <= N + 1 ? flipped - 1 : 0;
    book.querySelectorAll(".toc li").forEach(li => li.classList.toggle("cur", Number(li.dataset.show) === cur));
    book.querySelectorAll(".toc-other").forEach(btn => btn.classList.toggle("cur", flipped === TOP_FLIP));
    book.dataset.flipped = String(flipped);
  }

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TURN_MS = reducedMotion ? 0 : 640;
  let queued = null;

  function go(target) {
    target = Math.max(0, Math.min(MAX - 1, target));
    if (busy) {
      queued = target;
      return;
    }
    if (target === flipped) return;
    busy = true;
    const forward = target > flipped;
    const moving = forward ? (flipped === 0 ? cover : sheets[flipped - 1]) : (target === 0 ? cover : sheets[target - 1]);
    if (moving) { moving.classList.add("turning"); moving.style.zIndex = 90; }
    flipped = target;
    book.classList.toggle("closed", flipped === 0);
    cover.style.transform = flipped >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)";
    sheets.forEach((el, i) => { el.style.transform = flipped >= i + 2 ? "rotateY(-180deg)" : "rotateY(0deg)"; });
    const finish = () => {
      busy = false;
      if (moving) moving.classList.remove("turning");
      layout();
      if (queued != null) {
        const next = queued;
        queued = null;
        go(next);
      }
    };
    if (TURN_MS === 0) finish();
    else setTimeout(finish, TURN_MS);
    progressEl.textContent = labelOf() + " ｜ " + flipped + " / " + (MAX - 1);
    bar.style.width = (flipped / (MAX - 1) * 100) + "%";
    book.dataset.flipped = String(flipped);
  }

  prevBtn.addEventListener("click", () => go(flipped - 1));
  nextBtn.addEventListener("click", () => go(flipped + 1));

  book.addEventListener("click", e => {
    const other = e.target.closest(".toc-other");
    if (other) { e.stopPropagation(); go(TOP_FLIP); return; }
    const li = e.target.closest(".toc li");
    if (li) { e.stopPropagation(); go(Number(li.dataset.show) + 1); return; }
    if (e.target.closest("a")) return;
    const r = book.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (flipped === 0) { go(1); return; }
    if (x > r.width / 2) go(flipped + 1); else go(flipped - 1);
  });
  let sx = null;
  book.addEventListener("pointerdown", e => { sx = e.clientX; });
  book.addEventListener("pointerup", e => {
    if (sx == null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) { e.stopPropagation(); if (dx < 0) go(flipped + 1); else go(flipped - 1); }
  }, true);

  window.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") go(flipped + 1);
    if (e.key === "ArrowLeft") go(flipped - 1);
  });

  window.__jillyBook = { go, state: () => flipped, max: MAX - 1, topFlip: TOP_FLIP };
  layout();
})();

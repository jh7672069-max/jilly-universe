/* Jilly宇宙 v3 · 书本翻页（封面 + 左右对开） */
(function () {
  const A = window.JILLY.artist();
  if (A.placeholder) return;
  const tour = { artist: A.name, title: (A.tours[0] || {}).title || "", concerts: window.JILLY.concerts(A), showCount: window.JILLY.concerts(A).length, cityCount: window.JILLY.cities(A).length };
  const book = document.getElementById("book");
  if (!tour || !book) return;
  const progressEl = document.getElementById("book-progress");
  const prevBtn = document.getElementById("book-prev");
  const nextBtn = document.getElementById("book-next");
  const bar = document.getElementById("book-bar");
  const shows = tour.concerts;
  const N = shows.length;

  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");
  const field = (k, v) => '<div class="field"><span class="k">' + k + '</span><span class="v">' + v + '</span></div>';
  const blank = (k, tall) => '<div class="field blank' + (tall ? ' tall' : '') + '"><span class="k">' + k + '</span><span class="v">留空，之后自己填</span></div>';
  const num = (side, t) => '<span class="pg-num">' + t + '</span>';

  function toc(cur) {
    return '<ul class="toc">' + shows.map(c =>
      '<li data-show="' + c.id + '"' + (c.id === cur ? ' class="cur"' : '') + '>' +
      '<span class="n">' + pad(c.id) + '</span>' +
      '<span class="toc-row"><span>' + c.city + '站</span><span class="d">' + fmt(c.date) + '</span></span>' +
      '</li>').join("") + '</ul>';
  }

  // 封面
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
        '<div class="cover-tour">' + tour.artist + '「' + tour.title + '」<br>巡回演唱会 · 公开行程样板</div>' +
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

  // 内容页：第 1 张正面是介绍，背面是第 1 场小记；之后每张正面是一场档案，背面是下一场小记
  const sheets = [];
  function makeSheet(frontHTML, backHTML) {
    const el = document.createElement("div");
    el.className = "sheet";
    el.innerHTML = '<div class="face front">' + frontHTML + '</div><div class="face back">' + backHTML + '</div>';
    book.appendChild(el);
    sheets.push(el);
    return el;
  }

  const introFront =
    '<div class="pg">' +
      '<div class="pg-top"><span>ABOUT</span><span>JILLY UNIVERSE</span></div>' +
      '<h2>给大家看的现场档案</h2>' +
      '<p class="en">' + tour.artist + '「' + tour.title + '」巡回演唱会</p>' +
      '<div class="intro-card">这本小册子按时间收录这一巡的公开行程：每一场的日期、城市和场馆。' +
      '座位、小记和观后感都留了空位，之后自己慢慢补。这里是公开巡演行程样板，不代表每一场都去过。</div>' +
      '<div class="mini-stats">' +
        '<div><b>' + tour.showCount + '</b>场次</div>' +
        '<div><b>' + tour.cityCount + '</b>城市</div>' +
        '<div><b>1</b>巡演</div>' +
      '</div>' +
      '<img class="intro-cat" src="assets/logo.png" alt="">' +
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

  const endBack =
    '<div class="pg"><div class="end-card">' +
      '<img src="assets/logo.png" alt="">' +
      '<h2>这一巡，到这里</h2>' +
      '<p>' + N + ' 场 · ' + tour.cityCount + ' 座城市</p>' +
      '<p><a class="btn primary" href="universe.html">去我的宇宙看看 →</a></p>' +
    '</div></div>';

  // sheet index 0: front intro, back memo show1
  makeSheet(introFront, tocBack(1, 3));
  for (let i = 0; i < N; i++) {
    const back = i + 1 < N ? tocBack(i + 2, 2 * (i + 1) + 3) : endBack;
    makeSheet(showFront(shows[i], 2 * i + 4), back);
  }
  const S = sheets.length; // 34

  // state: flipped = 已翻到左边的张数（含封面）。0 = 封面合上
  let flipped = 0;
  let busy = false;
  const MAX = S + 1;

  function layout() {
    book.classList.toggle("closed", flipped === 0);
    cover.style.zIndex = flipped >= 1 ? 1 : 60;
    cover.style.transform = flipped >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)";
    sheets.forEach((el, i) => {
      const isFlipped = flipped >= i + 2;
      el.style.transform = isFlipped ? "rotateY(-180deg)" : "rotateY(0deg)";
      el.style.zIndex = isFlipped ? i + 2 : S - i + 2;
    });
    let label;
    if (flipped === 0) label = "封面";
    else if (flipped === 1) label = "目录 · 介绍";
    else if (flipped <= N + 1) label = "第 " + (flipped - 1) + " 场";
    else label = "末页";
    progressEl.textContent = label + " ｜ " + flipped + " / " + (MAX - 1);
    bar.style.width = (flipped / (MAX - 1) * 100) + "%";
    prevBtn.disabled = flipped === 0;
    nextBtn.disabled = flipped >= MAX - 1;
    nextBtn.textContent = flipped === 0 ? "翻开书" : "下一页";
    // 目录高亮当前场
    const cur = flipped >= 2 && flipped <= N + 1 ? flipped - 1 : 0;
    book.querySelectorAll(".toc li").forEach(li => li.classList.toggle("cur", Number(li.dataset.show) === cur));
    book.dataset.flipped = String(flipped);
  }

  function go(target) {
    target = Math.max(0, Math.min(MAX - 1, target));
    if (busy || target === flipped) return;
    busy = true;
    const forward = target > flipped;
    // 动画的那一张
    const moving = forward ? (flipped === 0 ? cover : sheets[flipped - 1]) : (target === 0 ? cover : sheets[target - 1]);
    if (moving) { moving.classList.add("turning"); moving.style.zIndex = 90; }
    flipped = target;
    // 先应用目标状态，但移动张的 zIndex 保持最高
    book.classList.toggle("closed", flipped === 0);
    cover.style.transform = flipped >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)";
    sheets.forEach((el, i) => { el.style.transform = flipped >= i + 2 ? "rotateY(-180deg)" : "rotateY(0deg)"; });
    setTimeout(() => {
      busy = false;
      if (moving) moving.classList.remove("turning");
      layout();
    }, 880);
    // 进度文字立即更新
    layout_text_only();
  }
  function layout_text_only() {
    let label;
    if (flipped === 0) label = "封面";
    else if (flipped === 1) label = "目录 · 介绍";
    else if (flipped <= N + 1) label = "第 " + (flipped - 1) + " 场";
    else label = "末页";
    progressEl.textContent = label + " ｜ " + flipped + " / " + (MAX - 1);
    bar.style.width = (flipped / (MAX - 1) * 100) + "%";
    book.dataset.flipped = String(flipped);
  }

  prevBtn.addEventListener("click", () => go(flipped - 1));
  nextBtn.addEventListener("click", () => go(flipped + 1));

  book.addEventListener("click", e => {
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

  window.__jillyBook = { go, state: () => flipped, max: MAX - 1 };
  layout();
})();

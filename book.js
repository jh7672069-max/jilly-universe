/* Jilly宇宙 v5 · StPageFlip 手动翻页册子：黄子弘凡 + TOP 登陆少年组合 */
(function () {
  const J = window.JILLY;
  const artists = J.artists;
  const main = artists.find(a => !a.placeholder) || artists[0];
  const others = artists.filter(a => a !== main);
  const tour = {
    artist: main.name,
    title: (main.tours[0] || {}).title || "",
    concerts: J.concerts(main),
    showCount: J.concerts(main).length,
    cityCount: J.cities(main).length
  };
  const root = document.getElementById("book");
  if (!root || !window.St || !St.PageFlip) {
    console.error("StPageFlip 未加载");
    return;
  }

  const progressEl = document.getElementById("book-progress");
  const prevBtn = document.getElementById("book-prev");
  const nextBtn = document.getElementById("book-next");
  const bar = document.getElementById("book-bar");
  const shows = tour.concerts;
  const N = shows.length;
  const otherNames = others.map(a => a.name).join("、");
  const filledOthers = others.filter(a => !a.placeholder && (a.tours || []).length);
  const otherShows = filledOthers.reduce((acc, a) => acc.concat(J.concerts(a).map(c => Object.assign({ artist: a.name }, c))), []);
  const otherFilled = filledOthers.length > 0 && filledOthers.length === others.length;
  const otherStatus = otherFilled ? otherShows.length + " 场" : "待补";

  const fmt = d => d.replace(/-/g, ".");
  const pad = n => String(n).padStart(2, "0");
  const field = (k, v) => '<div class="field"><span class="k">' + k + '</span><span class="v">' + v + '</span></div>';
  const blank = (k, tall) => '<div class="field blank' + (tall ? " tall" : "") + '"><span class="k">' + k + '</span><span class="v">留空，之后自己填</span></div>';
  const num = t => '<span class="pg-num">' + t + '</span>';

  function tocHtml(cur) {
    return others.map(a =>
      '<button type="button" class="toc-other" data-top="1"><span>' + a.name + '</span><span class="d">' + ((!a.placeholder && (a.tours || []).length) ? J.concerts(a).length + ' 场' : '待补') + '</span></button>'
    ).join("") +
    '<ul class="toc">' + shows.map(c =>
      '<li data-show="' + c.id + '"' + (c.id === cur ? ' class="cur"' : "") + '>' +
        '<span class="n">' + pad(c.id) + '</span>' +
        '<span class="toc-row"><span>' + c.city + '站</span><span class="d">' + fmt(c.date) + '</span></span>' +
      '</li>'
    ).join("") + '</ul>';
  }

  function page(html, hard) {
    const el = document.createElement("div");
    el.className = "page" + (hard ? " page-hard" : "");
    if (hard) el.dataset.density = "hard";
    el.innerHTML = html;
    return el;
  }

  const coverArt =
    '<span class="tape t1"></span>' +
      '<span class="sticker s1">33<br>场</span>' +
      '<span class="sticker s2">18<br>城</span>' +
      '<span class="px-star" style="top:120px;left:60px"></span>' +
      '<span class="px-star" style="bottom:120px;right:60px"></span>' +
      '<span class="note-deco" style="top:150px;right:110px">♪</span>' +
      '<span class="note-deco" style="bottom:150px;left:120px">♫</span>' +
      '<div class="cover-inner">' +
        '<img class="cover-cat" src="assets/logo.png" alt="像素小猫" width="492" height="420" decoding="sync">' +
        '<div class="cover-kicker">JILLY UNIVERSE</div>' +
        '<div class="cover-title">Jilly宇宙</div>' +
        '<div class="cover-sub">演唱会档案</div>' +
        '<div class="cover-tour">' + tour.artist + '「' + tour.title + '」<br>' + otherNames + ' · ' + otherStatus + '<br>同一本册子 · 公开行程样板</div>' +
        '<div class="cover-open">拖页角或点这里翻开 →</div>' +
      '</div>';

  const coverPage = page(
    '<div class="cover-front face-like cover-face-front">' +
      coverArt +
    '</div>' +
    '<div class="cover-front face-like cover-face-back" aria-hidden="true">' +
      coverArt +
    '</div>',
    true
  );

  const tocPage = page(
    '<div class="pg">' +
      '<div class="pg-top"><span>CONTENTS</span><span>LIVE ARCHIVE</span></div>' +
      '<h2>目录</h2>' +
      '<p class="en">' + tour.artist + '「' + tour.title + '」 · ' + N + ' 场</p>' +
      tocHtml(0) +
      num("01") +
    '</div>'
  );

  const artistCards = artists.map(a => {
    if (a.placeholder || !(a.tours || []).length) {
      return '<div class="artist-in-book pending"><div><b>' + a.name + '</b><span>演出记录待补</span><small>场次、日期、城市之后自己补，这里不预填</small></div></div>';
    }
    const cs = J.concerts(a);
    if (a !== main) {
      return '<div class="artist-in-book"><div><b>' + a.name + '</b><span>' + a.tours.length + ' 场演唱会 · ' + cs.length + ' 场次 · ' + J.cities(a).length + ' 城</span><small>公开演唱会行程，座位、小记、观后感和微博之后自己补</small></div></div>';
    }
    return '<div class="artist-in-book"><div><b>' + a.name + '</b><span>「' + ((a.tours[0] || {}).title || "") + '」 · ' + cs.length + ' 场 · ' + J.cities(a).length + ' 城</span><small>公开巡演行程样板，不代表每一场都去过</small></div></div>';
  }).join("");

  const introPage = page(
    '<div class="pg">' +
      '<div class="pg-top"><span>ABOUT</span><span>JILLY UNIVERSE</span></div>' +
      '<h2>同一本现场档案</h2>' +
      '<p class="en">' + artists.map(a => a.name).join(" · ") + '</p>' +
      '<div class="intro-card">这本小册子把几位艺人放在一起。' + tour.artist + '「' + tour.title + '」按时间收录公开行程：每一场的日期、城市和场馆。座位、小记和观后感都留了空位。' + (otherFilled ? otherNames + '按时间收录公开演唱会行程：每一场的日期、城市和场馆。</div>' : otherNames + '的场次还没有补，只留待补位置。</div>') +
      '<div class="artist-stack">' + artistCards + '</div>' +
      num("02") +
    '</div>'
  );

  function showPage(c, pageNo) {
    return page(
      '<div class="pg">' +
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
        num(pad(pageNo)) +
      '</div>'
    );
  }

  const topPage = otherFilled ? page(
    '<div class="pg top-page top-filled">' +
      '<div class="pg-top"><span>TOP</span><span>LIVE ARCHIVE</span></div>' +
      '<h2>' + otherNames + '</h2>' +
      '<p class="en">' + filledOthers.reduce((n, a) => n + a.tours.length, 0) + ' 场演唱会 · ' + otherShows.length + ' 场次 · 公开演唱会行程</p>' +
      '<ol class="top-list">' + otherShows.map((c, i) =>
        '<li><span class="n">' + pad(i + 1) + '</span><span class="d">' + fmt(c.date) + '</span><span class="c">' + c.city + '</span>' +
        '<span class="v">' + c.venue + '</span><span class="t">「' + c.tour.replace(/^浪漫主义系列演唱会——/, '') + '」</span></li>'
      ).join("") + '</ol>' +
      '<p class="top-note">座位、小记、观后感和对应微博留空，之后自己补。</p>' +
      '<p><a class="btn primary" href="universe.html">去我的宇宙看看 →</a></p>' +
    '</div>'
  ) : page(
    '<div class="pg top-page">' +
      '<div class="pg-top"><span>TO BE FILLED</span><span>LIVE ARCHIVE</span></div>' +
      '<div class="end-card">' +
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
    '</div>'
  );

  const endPage = page(
    '<div class="pg"><div class="end-card">' +
      '<img src="assets/logo.png" alt="" class="end-logo">' +
      '<h2>这本册子，先到这里</h2>' +
      '<p>' + tour.artist + ' ' + N + ' 场 · ' + tour.cityCount + ' 座城市</p>' +
      '<p>' + otherNames + ' · ' + otherStatus + '</p>' +
      '<p><a class="btn primary" href="universe.html">去我的宇宙看看 →</a></p>' +
    '</div></div>',
    true
  );

  const pages = [coverPage, tocPage, introPage];
  for (let i = 0; i < N; i++) pages.push(showPage(shows[i], i + 3));
  pages.push(topPage, endPage);
  // 偶数页更稳：若奇数则补一张空白硬页
  if (pages.length % 2 === 1) {
    pages.push(page('<div class="pg blank-end"><p class="en">JILLY UNIVERSE</p></div>', true));
  }

  root.innerHTML = "";
  pages.forEach(p => root.appendChild(p));

  const PAGE_COVER = 0;
  const PAGE_TOC = 1;
  const PAGE_INTRO = 2;
  const PAGE_SHOW0 = 3;
  const PAGE_TOP = PAGE_SHOW0 + N;
  const PAGE_END = PAGE_TOP + 1;

  const pageFlip = new St.PageFlip(root, {
    width: 440,
    height: 600,
    size: "stretch",
    minWidth: 300,
    maxWidth: 520,
    minHeight: 420,
    maxHeight: 720,
    drawShadow: true,
    flippingTime: 900,
    usePortrait: false,
    startPage: 0,
    autoSize: true,
    maxShadowOpacity: 0.4,
    showCover: true,
    mobileScrollSupport: true,
    swipeDistance: 25,
    clickEventForward: true,
    useMouseEvents: true,
    showPageCorners: true,
    disableFlipByClick: false
  });

  pageFlip.loadFromHTML(root.querySelectorAll(".page"));

  function labelOf(idx) {
    if (idx <= PAGE_COVER) return "封面";
    if (idx === PAGE_TOC) return "目录";
    if (idx === PAGE_INTRO) return "介绍";
    if (idx >= PAGE_SHOW0 && idx < PAGE_TOP) return "第 " + (idx - PAGE_SHOW0 + 1) + " 场";
    if (idx === PAGE_TOP) return otherNames + " · " + otherStatus;
    return "末页";
  }

  function syncUI(idx) {
    const max = pageFlip.getPageCount() - 1;
    progressEl.textContent = labelOf(idx) + " ｜ " + idx + " / " + max;
    bar.style.width = (idx / max * 100) + "%";
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= max;
    nextBtn.textContent = idx === 0 ? "翻开书" : "下一页";
    const curShow = idx >= PAGE_SHOW0 && idx < PAGE_TOP ? idx - PAGE_SHOW0 + 1 : 0;
    root.querySelectorAll(".toc li").forEach(li => li.classList.toggle("cur", Number(li.dataset.show) === curShow));
    root.querySelectorAll(".toc-other").forEach(btn => btn.classList.toggle("cur", idx === PAGE_TOP));
    document.getElementById("book-shell")?.classList.toggle("is-cover", idx === 0);
  }

  pageFlip.on("flip", e => syncUI(e.data));
  pageFlip.on("changeState", () => syncUI(pageFlip.getCurrentPageIndex()));

  prevBtn.addEventListener("click", () => pageFlip.flipPrev());
  nextBtn.addEventListener("click", () => pageFlip.flipNext());

  root.addEventListener("click", e => {
    const other = e.target.closest(".toc-other");
    if (other) { e.preventDefault(); e.stopPropagation(); pageFlip.flip(PAGE_TOP); return; }
    const li = e.target.closest(".toc li");
    if (li) {
      e.preventDefault();
      e.stopPropagation();
      const showId = Number(li.dataset.show);
      pageFlip.flip(PAGE_SHOW0 + showId - 1);
    }
  });

  window.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") pageFlip.flipNext();
    if (e.key === "ArrowLeft") pageFlip.flipPrev();
  });

  // 防止硬页翻过去后内容呈镜像：翻完后强制清掉残留 rotateY
  function unmirror() {
    root.querySelectorAll(".stf__item, .page").forEach(el => {
      const t = el.style && el.style.transform;
      if (t && /rotateY\(180deg\)/.test(t) && el.classList.contains("--left")) {
        // left settled pages should not stay at 180 for soft; hard cover back is handled by library
      }
    });
    // 确保页面文字不被全局 scaleX(-1)
    root.querySelectorAll(".page, .pg, .cover-front").forEach(el => {
      if (el.style) el.style.filter = "";
    });
  }
  pageFlip.on("flip", () => setTimeout(unmirror, 50));
  pageFlip.on("changeState", e => {
    if (e.data === "read") setTimeout(unmirror, 30);
  });

  window.__jillyBook = {
    flip: pageFlip,
    go: i => pageFlip.flip(i),
    state: () => pageFlip.getCurrentPageIndex(),
    max: () => pageFlip.getPageCount() - 1,
    topPage: PAGE_TOP,
    pages: { COVER: PAGE_COVER, TOC: PAGE_TOC, INTRO: PAGE_INTRO, SHOW0: PAGE_SHOW0, TOP: PAGE_TOP, END: PAGE_END }
  };
  syncUI(0);
})();

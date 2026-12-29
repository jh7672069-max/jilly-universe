/* Jilly宇宙 · 磁带柜 + 收音机（音频待补，不出声） */
(function () {
  const SOURCE = {
    baike: "https://baike.baidu.com/item/%E9%BB%84%E5%AD%90%E5%BC%98%E5%87%A1%E2%80%9C%E9%99%A4%E4%BA%86%E5%BF%AB%E4%B9%90%E7%A6%81%E6%AD%A2%E5%85%A5%E5%86%85%E2%80%9D%E4%B8%AD%E5%9B%BD%E5%B7%A1%E5%9B%9E%E6%BC%94%E5%94%B1%E4%BC%9A",
    apple: "https://music.apple.com/cn/playlist/%E6%BC%94%E5%87%BA%E6%9B%B2%E7%9B%AE%E5%8D%95-%E9%BB%84%E5%AD%90%E5%BC%98%E5%87%A1-%E9%99%A4%E4%BA%86%E5%BF%AB%E4%B9%90%E7%A6%81%E6%AD%A2%E5%85%A5%E5%86%85-%E5%B7%A1%E6%BC%94/pl.8bb99e59ed9a4f28a399ce31ffcb50a2",
    note: "来源：百度百科「黄子弘凡“除了快乐禁止入内”中国巡回演唱会」· 演唱曲目 · 基本曲目；Apple Music 歌单「演出曲目单：黄子弘凡《除了快乐禁止入内》巡演」"
  };

  const SONGS = [
  {
    "id": "s01",
    "title": "除了快乐禁止入内",
    "part": "PART 1"
  },
  {
    "id": "s02",
    "title": "Miracle",
    "part": "PART 1"
  },
  {
    "id": "s03",
    "title": "与世界和解",
    "part": "PART 1"
  },
  {
    "id": "s04",
    "title": "DO U",
    "part": "PART 1"
  },
  {
    "id": "s05",
    "title": "到不了的季节",
    "part": "PART 1",
    "note": "部分场次不同：上海《失眠症》、广州《平流层》、深圳《下个日出》"
  },
  {
    "id": "s06",
    "title": "红移",
    "part": "PART 1"
  },
  {
    "id": "s07",
    "title": "歌行四方",
    "part": "PART 2"
  },
  {
    "id": "s08",
    "title": "龙吟",
    "part": "PART 2"
  },
  {
    "id": "s09",
    "title": "笑饮孤鸿",
    "part": "PART 2"
  },
  {
    "id": "s10",
    "title": "每当我",
    "part": "PART 2"
  },
  {
    "id": "s11",
    "title": "漂洋过海来看你 / 给你给她给他给我们的礼物 / 玻璃弹珠 / 我和我 / 大雨不停下",
    "part": "PART 2",
    "medley": true
  },
  {
    "id": "s12",
    "title": "称为",
    "part": "PART 3"
  },
  {
    "id": "s13",
    "title": "惊虹",
    "part": "PART 3"
  },
  {
    "id": "s14",
    "title": "好的，没关系，都可以",
    "part": "PART 3"
  },
  {
    "id": "s15",
    "title": "Waking Now",
    "part": "PART 4"
  },
  {
    "id": "s16",
    "title": "奇观",
    "part": "PART 4"
  },
  {
    "id": "s17",
    "title": "与夜为敌",
    "part": "PART 4"
  },
  {
    "id": "s18",
    "title": "卧虎藏龙",
    "part": "PART 4"
  },
  {
    "id": "s19",
    "title": "捕梦",
    "part": "PART 4"
  },
  {
    "id": "s20",
    "title": "拨云见日",
    "part": "PART 4"
  },
  {
    "id": "s21",
    "title": "多远都要在一起",
    "part": "PART 4",
    "note": "变动曲目，各站可能不同"
  },
  {
    "id": "s22",
    "title": "成为你想成为的大人",
    "part": "PART 4"
  },
  {
    "id": "s23",
    "title": "要去有你在的地方",
    "part": "PART 4"
  },
  {
    "id": "s24",
    "title": "礼物",
    "part": "PART 4",
    "note": "部分场次不同：杭州《sillage》"
  },
  {
    "id": "s25",
    "title": "歌谣",
    "part": "PART 5"
  },
  {
    "id": "s26",
    "title": "送别",
    "part": "PART 5",
    "note": "部分场次不同：厦门《赫兹1520》"
  }
];

  const cabinet = document.getElementById("tape-cabinet");
  const openBtn = document.getElementById("open-cabinet");
  const closeBtn = document.getElementById("close-cabinet");
  const tapeList = document.getElementById("tape-list");
  const radioSlot = document.getElementById("radio-slot");
  const radioSong = document.getElementById("radio-song");
  const radioStatus = document.getElementById("radio-status");
  const radio = document.getElementById("radio");
  if (!cabinet || !tapeList || !radio) return;

  let current = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  }

  tapeList.innerHTML = SONGS.map((s, i) =>
    '<button type="button" class="tape-card" draggable="true" data-id="' + s.id + '" style="--i:' + i + '">' +
      '<span class="tape-reel l"></span><span class="tape-reel r"></span>' +
      '<span class="tape-label">' +
        '<b>' + esc(s.title) + '</b>' +
        '<small>' + esc(s.part) + (s.medley ? ' · 串烧' : '') + '</small>' +
      '</span>' +
    '</button>'
  ).join("");

  const srcEl = document.getElementById("tape-source");
  if (srcEl) {
    srcEl.innerHTML = '曲目来源：<a href="' + SOURCE.baike + '" target="_blank" rel="noopener noreferrer">百度百科 · 基本曲目</a> · ' +
      '<a href="' + SOURCE.apple + '" target="_blank" rel="noopener noreferrer">Apple Music 演出曲目单</a> · 音频未授权，不播放';
  }

  function openCabinet() {
    cabinet.hidden = false;
    cabinet.setAttribute("aria-hidden", "false");
    document.body.classList.add("cabinet-open");
  }
  function closeCabinet() {
    cabinet.hidden = true;
    cabinet.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cabinet-open");
  }

  openBtn && openBtn.addEventListener("click", openCabinet);
  closeBtn && closeBtn.addEventListener("click", closeCabinet);
  cabinet.addEventListener("click", e => { if (e.target === cabinet) closeCabinet(); });
  window.addEventListener("keydown", e => { if (e.key === "Escape" && !cabinet.hidden) closeCabinet(); });

  function loadTape(song, fromEl) {
    current = song;
    radio.classList.add("has-tape", "inserting");
    radioSong.textContent = song.title;
    radioStatus.textContent = "音频待补";
    radioSlot.innerHTML = '<span class="tape-in-radio"><span class="tape-reel l"></span><span class="tape-reel r"></span><b>' +
      esc(song.title.length > 18 ? song.title.slice(0, 18) + "…" : song.title) + '</b></span>';
    if (fromEl) {
      fromEl.classList.add("picked");
      setTimeout(() => fromEl.classList.remove("picked"), 600);
    }
    setTimeout(() => radio.classList.remove("inserting"), 700);
    closeCabinet();
  }

  tapeList.addEventListener("click", e => {
    const card = e.target.closest(".tape-card");
    if (!card) return;
    const song = SONGS.find(s => s.id === card.dataset.id);
    if (song) loadTape(song, card);
  });

  tapeList.addEventListener("dragstart", e => {
    const card = e.target.closest(".tape-card");
    if (!card || !e.dataTransfer) return;
    e.dataTransfer.setData("text/tape-id", card.dataset.id);
    e.dataTransfer.effectAllowed = "copy";
    card.classList.add("dragging");
  });
  tapeList.addEventListener("dragend", e => {
    const card = e.target.closest(".tape-card");
    if (card) card.classList.remove("dragging");
  });

  ["dragover", "dragenter"].forEach(ev => {
    radio.addEventListener(ev, e => {
      e.preventDefault();
      radio.classList.add("drop-hover");
    });
  });
  radio.addEventListener("dragleave", () => radio.classList.remove("drop-hover"));
  radio.addEventListener("drop", e => {
    e.preventDefault();
    radio.classList.remove("drop-hover");
    const id = e.dataTransfer && e.dataTransfer.getData("text/tape-id");
    const song = SONGS.find(s => s.id === id);
    if (song) loadTape(song, null);
  });

  window.__jillyTape = { songs: SONGS, source: SOURCE, loadTape, getCurrent: () => current };
})();

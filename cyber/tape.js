/* Jilly宇宙 · 3D 立体磁带机 + 立体磁带 + 木质磁带柜（Three.js，音频待补不出声） */
(function () {
  const SOURCE = {
    baike: "https://baike.baidu.com/item/%E9%BB%84%E5%AD%90%E5%BC%98%E5%87%A1%E2%80%9C%E9%99%A4%E4%BA%86%E5%BF%AB%E4%B9%90%E7%A6%81%E6%AD%A2%E5%85%A5%E5%86%85%E2%80%9D%E4%B8%AD%E5%9B%BD%E5%B7%A1%E5%9B%9E%E6%BC%94%E5%94%B1%E4%BC%9A",
    apple: "https://music.apple.com/cn/playlist/%E6%BC%94%E5%87%BA%E6%9B%B2%E7%9B%AE%E5%8D%95-%E9%BB%84%E5%AD%90%E5%BC%98%E5%87%A1-%E9%99%A4%E4%BA%86%E5%BF%AB%E4%B9%90%E7%A6%81%E6%AD%A2%E5%85%A5%E5%86%85-%E5%B7%A1%E6%BC%94/pl.8bb99e59ed9a4f28a399ce31ffcb50a2",
    note: "来源：百度百科「黄子弘凡“除了快乐禁止入内”中国巡回演唱会」· 演唱曲目 · 基本曲目；Apple Music 歌单对照"
  };

  const SONGS = [
    { id: "s01", title: "除了快乐禁止入内", part: "PART 1" },
    { id: "s02", title: "Miracle", part: "PART 1" },
    { id: "s03", title: "与世界和解", part: "PART 1" },
    { id: "s04", title: "DO U", part: "PART 1" },
    { id: "s05", title: "到不了的季节", part: "PART 1", note: "部分场次不同：上海《失眠症》、广州《平流层》、深圳《下个日出》" },
    { id: "s06", title: "红移", part: "PART 1" },
    { id: "s07", title: "歌行四方", part: "PART 2" },
    { id: "s08", title: "龙吟", part: "PART 2" },
    { id: "s09", title: "笑饮孤鸿", part: "PART 2" },
    { id: "s10", title: "每当我", part: "PART 2" },
    { id: "s11", title: "漂洋过海来看你 / 给你给她给他给我们的礼物 / 玻璃弹珠 / 我和我 / 大雨不停下", part: "PART 2", medley: true },
    { id: "s12", title: "称为", part: "PART 3" },
    { id: "s13", title: "惊虹", part: "PART 3" },
    { id: "s14", title: "好的，没关系，都可以", part: "PART 3" },
    { id: "s15", title: "Waking Now", part: "PART 4" },
    { id: "s16", title: "奇观", part: "PART 4" },
    { id: "s17", title: "与夜为敌", part: "PART 4" },
    { id: "s18", title: "卧虎藏龙", part: "PART 4" },
    { id: "s19", title: "捕梦", part: "PART 4" },
    { id: "s20", title: "拨云见日", part: "PART 4" },
    { id: "s21", title: "多远都要在一起", part: "PART 4", note: "变动曲目，各站可能不同" },
    { id: "s22", title: "成为你想成为的大人", part: "PART 4" },
    { id: "s23", title: "要去有你在的地方", part: "PART 4" },
    { id: "s24", title: "礼物", part: "PART 4", note: "部分场次不同：杭州《sillage》" },
    { id: "s25", title: "歌谣", part: "PART 5" },
    { id: "s26", title: "送别", part: "PART 5", note: "部分场次不同：厦门《赫兹1520》" }
  ];

  // 柔和马卡龙卡带配色（奶黄主调 + 淡粉 + 淡紫 + 淡雾蓝）
  const PALETTES = [
    {
      name: "pink",
      shellHex: 0x1a2434,
      stickerTop: "#ff4fd8",
      stickerMid: "#121a26",
      stripe: "#ff4fd8",
      shellCss: "linear-gradient(180deg, #243044 0%, #151c28 100%)",
      stickerCss: "linear-gradient(180deg, #3a1840 0%, #121a26 52%)"
    },
    {
      name: "lavender",
      shellHex: 0x1a2030,
      stickerTop: "#b794f6",
      stickerMid: "#121a26",
      stripe: "#b794f6",
      shellCss: "linear-gradient(180deg, #222838 0%, #141a26 100%)",
      stickerCss: "linear-gradient(180deg, #2a1848 0%, #121a26 52%)"
    },
    {
      name: "cream",
      shellHex: 0x1a2830,
      stickerTop: "#3cefff",
      stickerMid: "#101820",
      stripe: "#3cefff",
      shellCss: "linear-gradient(180deg, #1a3040 0%, #101820 100%)",
      stickerCss: "linear-gradient(180deg, #0e3040 0%, #101820 52%)"
    },
    {
      name: "mistblue",
      shellHex: 0x152030,
      stickerTop: "#5ad0e0",
      stickerMid: "#121a26",
      stripe: "#1a9bb0",
      shellCss: "linear-gradient(180deg, #1a2838 0%, #0e1620 100%)",
      stickerCss: "linear-gradient(180deg, #0e2838 0%, #101820 52%)"
    }
  ];

  const mount = document.getElementById("radio-3d-mount");
  const cabinet = document.getElementById("tape-cabinet");
  const openBtn = document.getElementById("open-cabinet");
  const closeBtn = document.getElementById("close-cabinet");
  const tapeList = document.getElementById("tape-list");
  const srcEl = document.getElementById("tape-source");
  if (!mount || !cabinet || !tapeList || !window.THREE) return;

  const btnEls = {
    prev: document.getElementById("btn-prev"),
    play: document.getElementById("btn-play"),
    pause: document.getElementById("btn-pause"),
    next: document.getElementById("btn-next"),
    eject: document.getElementById("btn-eject")
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function numStr(idx) {
    return String(idx + 1).padStart(2, "0");
  }

  function shortTitle(t, maxLen) {
    if (t.length <= maxLen) return t;
    return t.slice(0, maxLen - 1) + "…";
  }

  // ===== 状态 =====
  const state = {
    songIndex: -1,
    loaded: false,
    playing: false,
    doorOpen: false,
    doorAngle: 0,
    targetDoorAngle: 0,
    cabinetOpen: false,
    reelAngle: 0,
    busy: false,
    pulseKey: null,
    pulseUntil: 0,
    anim: null
  };

  // ===== 渲染 26 盘立体造型卡带柜 =====
  function renderCabinet() {
    tapeList.innerHTML = SONGS.map(function (s, i) {
      const pal = PALETTES[i % PALETTES.length];
      const active = state.songIndex === i ? " is-active" : "";
      const titleText = s.medley ? shortTitle(s.title, 20) : s.title;
      return (
        '<button type="button" class="cassette-3d-card' + active + '" data-index="' + i + '" data-id="' + s.id + '" aria-label="选择磁带 ' + numStr(i) + ' ' + esc(s.title) + '">' +
          '<span class="cassette-shell" style="--shell-bg:' + pal.shellCss + ';--sticker-bg:' + pal.stickerCss + '">' +
            '<i class="screw tl"></i><i class="screw tr"></i><i class="screw bl"></i><i class="screw br"></i>' +
            '<span class="cassette-sticker">' +
              '<span class="cassette-sticker-top"><span>SIDE A · #' + numStr(i) + '</span><span>' + esc(s.part) + '</span></span>' +
              '<span class="cassette-sticker-title">' + esc(titleText) + '</span>' +
            '</span>' +
            '<span class="cassette-window">' +
              '<span class="tape-ribbon"></span>' +
              '<span class="hub"></span>' +
              '<span class="hub"></span>' +
            '</span>' +
            '<span class="cassette-trapezoid"><i></i><i></i><i></i></span>' +
          '</span>' +
        '</button>'
      );
    }).join("");

    tapeList.querySelectorAll(".cassette-3d-card").forEach(function (card) {
      card.addEventListener("click", function () {
        const idx = parseInt(card.getAttribute("data-index"), 10);
        if (!isNaN(idx)) selectSong(idx, { closeAfter: true });
      });
    });
  }

  renderCabinet();
  if (srcEl) {
    srcEl.innerHTML = esc(SOURCE.note) + ' · <a href="credits.html">查看来源与许可</a>';
  }

  // ===== Three.js 3D 实体便携磁带机 =====
  const THREE = window.THREE;
  const scene = new THREE.Scene();

  const width = mount.clientWidth || 620;
  const height = mount.clientHeight || 310;
  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
  camera.position.set(0.28, 0.92, 7.25);
  camera.lookAt(0, -0.06, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  mount.innerHTML = "";
  mount.appendChild(renderer.domElement);

  // 柔和奶油三点打光
  scene.add(new THREE.AmbientLight(0x1a3048, 0.55));
  const keyLight = new THREE.DirectionalLight(0x3cefff, 0.55);
  keyLight.position.set(4.5, 6.2, 6.0);
  scene.add(keyLight);
  const rimPink = new THREE.DirectionalLight(0xff4fd8, 0.28);
  rimPink.position.set(-5.0, 2.2, 3.0);
  scene.add(rimPink);
  const rimLav = new THREE.DirectionalLight(0xb794f6, 0.22);
  rimLav.position.set(2.0, -3.2, 4.0);
  scene.add(rimLav);

  const radioRoot = new THREE.Group();
  radioRoot.position.set(0, -0.18, 0);
  scene.add(radioRoot);

  // 材质辅助
  const M = function (color, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.52, metalness: 0.08 }, opts || {}));
  };

  // 主机身（奶油黄复古便携磁带机，参考 Innerscene Boombox 宽高深比例）
  const bodyMat = M(0x1a2838, { roughness: 0.48, metalness: 0.06 });
  const trimCream = M(0x243044, { roughness: 0.46, metalness: 0.05 });
  const metalSilver = M(0x6a8aa8, { roughness: 0.28, metalness: 0.52 });
  const metalDark = M(0x2a3a50, { roughness: 0.45, metalness: 0.35 });
  const mistBlueMat = M(0x1a9bb0, { roughness: 0.45, metalness: 0.12 });
  const pinkAccentMat = M(0xff4fd8, { roughness: 0.45, metalness: 0.08 });
  const lavAccentMat = M(0xb794f6, { roughness: 0.45, metalness: 0.08 });

  // 1) 主机身方块 + 顶部/底部装饰条
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(5.1, 2.38, 1.32), bodyMat);
  radioRoot.add(mainBody);

  // 前面板奶油白边框
  const frontBezel = new THREE.Mesh(new THREE.BoxGeometry(4.86, 2.12, 0.12), trimCream);
  frontBezel.position.set(0, -0.02, 0.64);
  radioRoot.add(frontBezel);

  // 顶部淡粉紫装饰细条
  const topStripe = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.09, 0.14), pinkAccentMat);
  topStripe.position.set(0, 1.09, 0.64);
  radioRoot.add(topStripe);

  // 底部四个橡胶脚垫
  [[-2.0, -1.24, 0.4], [2.0, -1.24, 0.4], [-2.0, -1.24, -0.4], [2.0, -1.24, -0.4]].forEach(function (p) {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.12, 16), metalDark);
    foot.position.set(p[0], p[1], p[2]);
    radioRoot.add(foot);
  });

  // 顶部金属提手
  const handleGroup = new THREE.Group();
  const hLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.14), metalSilver);
  hLeft.position.set(-1.72, 1.44, -0.08);
  const hRight = hLeft.clone();
  hRight.position.x = 1.72;
  const hTop = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.14, 0.18), metalSilver);
  hTop.position.set(0, 1.68, -0.08);
  const hGrip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.18, 0.22), lavAccentMat);
  hGrip.position.set(0, 1.68, -0.08);
  handleGroup.add(hLeft, hRight, hTop, hGrip);
  radioRoot.add(handleGroup);

  // 右侧复古拉杆天线
  const antGroup = new THREE.Group();
  antGroup.position.set(2.18, 1.18, -0.34);
  antGroup.rotation.z = -0.34;
  const antRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 1.55, 10), metalSilver);
  antRod.position.y = 0.78;
  const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), pinkAccentMat);
  antTip.position.y = 1.58;
  antGroup.add(antRod, antTip);
  radioRoot.add(antGroup);

  // 2) 左右双立体喇叭格栅
  function buildSpeaker(xPos) {
    const sp = new THREE.Group();
    sp.position.set(xPos, -0.1, 0.71);

    // 深色声腔底
    const cavity = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.06, 32), metalDark);
    cavity.rotation.x = Math.PI / 2;
    sp.add(cavity);

    // 银色金属外圆环
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.055, 12, 36), metalSilver);
    ring.position.z = 0.03;
    sp.add(ring);

    // 内层柔和淡蓝细环
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 8, 28), mistBlueMat);
    innerRing.position.z = 0.04;
    sp.add(innerRing);

    // 中心金属音帽
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), metalSilver);
    cap.rotation.x = Math.PI / 2;
    cap.position.z = 0.03;
    sp.add(cap);

    // 横向立体金属格栅条
    for (let g = -3; g <= 3; g++) {
      const y = g * 0.16;
      const halfW = Math.sqrt(Math.max(0.04, 0.64 * 0.64 - y * y));
      const bar = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.035, 0.035), metalSilver);
      bar.position.set(0, y, 0.055);
      sp.add(bar);
    }

    // 小旋钮装饰在喇叭上方角落
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.12, 18), xPos < 0 ? pinkAccentMat : lavAccentMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(xPos < 0 ? -0.45 : 0.45, 0.84, 0.04);
    sp.add(dial);

    return sp;
  }
  radioRoot.add(buildSpeaker(-1.68));
  radioRoot.add(buildSpeaker(1.68));

  // 3) 复古机身 LCD 数码小屏（CanvasTexture，绝不做丑的大文字框）
  const lcdCanvas = document.createElement("canvas");
  lcdCanvas.width = 512;
  lcdCanvas.height = 112;
  const lcdCtx = lcdCanvas.getContext("2d");
  const lcdTex = new THREE.CanvasTexture(lcdCanvas);

  const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.48, 0.08), metalDark);
  lcdBezel.position.set(0, 0.68, 0.7);
  radioRoot.add(lcdBezel);

  const lcdPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.96, 0.36),
    new THREE.MeshBasicMaterial({ map: lcdTex })
  );
  lcdPlane.position.set(0, 0.68, 0.746);
  radioRoot.add(lcdPlane);

  // LED 播放状态指示灯
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x3a4a60,
    emissive: 0x000000,
    emissiveIntensity: 0.0,
    roughness: 0.25
  });
  const ledBulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), ledMat);
  ledBulb.position.set(-1.18, 0.68, 0.74);
  radioRoot.add(ledBulb);

  function drawLcd(phase) {
    const ctx = lcdCtx;
    ctx.clearRect(0, 0, 512, 112);
    // 复古暖奶绿/浅金 LCD 背光
    const bg = ctx.createLinearGradient(0, 0, 0, 112);
    if (state.playing) {
      bg.addColorStop(0, "#101828");
      bg.addColorStop(1, "#1a1830");
    } else {
      bg.addColorStop(0, "#0e2030");
      bg.addColorStop(1, "#142030");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 112);

    ctx.strokeStyle = "rgba(82,98,130,0.28)";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 104);

    if (!state.loaded || state.songIndex < 0) {
      ctx.fillStyle = "#7d8fa8";
      ctx.font = "bold 24px 'Fusion Pixel', sans-serif";
      ctx.fillText("NO TAPE · 未装磁带", 20, 48);
      ctx.fillStyle = "#5ad0e0";
      ctx.font = "18px 'Fusion Pixel', sans-serif";
      ctx.fillText("点右侧磁带柜或 ⏏ 选一盘巡演磁带", 20, 84);
    } else {
      const song = SONGS[state.songIndex];
      const badge = state.playing ? "▶ PLAY" : "⏸ PAUSE";
      ctx.fillStyle = state.playing ? "#ff4fd8" : "#3a5a78";
      ctx.font = "bold 19px monospace";
      ctx.fillText(badge + "  #" + numStr(state.songIndex) + "  " + song.part, 18, 34);

      ctx.fillStyle = "#b7c9de";
      ctx.font = "bold 27px 'Fusion Pixel', 'Noto Sans CJK SC', sans-serif";
      ctx.fillText(shortTitle(song.title, 15), 18, 72);

      // 极轻的「音频待补」小字 + 跳动小电平条
      ctx.fillStyle = "#b794f6";
      ctx.font = "16px 'Fusion Pixel', sans-serif";
      ctx.fillText("音频待补", 418, 96);

      const bars = 8;
      for (let b = 0; b < bars; b++) {
        const h = state.playing ? (8 + Math.round(10 * Math.abs(Math.sin((phase || 0) * 5 + b * 0.9)))) : 4;
        ctx.fillStyle = b % 2 === 0 ? "#ff4fd8" : "#3cefff";
        ctx.fillRect(18 + b * 14, 98 - h, 9, h);
      }
    }
    lcdTex.needsUpdate = true;
  }

  // 4) 中央磁带仓内部 + 透明可开合仓门
  const bayBack = new THREE.Mesh(new THREE.BoxGeometry(1.94, 1.24, 0.24), M(0x0a1018, { roughness: 0.72 }));
  bayBack.position.set(0, -0.24, 0.56);
  radioRoot.add(bayBack);

  // 仓内双驱动轴 + 底部磁头
  [-0.44, 0.44].forEach(function (sx) {
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 12), metalSilver);
    spindle.rotation.x = Math.PI / 2;
    spindle.position.set(sx, -0.20, 0.68);
    radioRoot.add(spindle);
  });
  const headBlock = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.16), metalSilver);
  headBlock.position.set(0, -0.74, 0.68);
  radioRoot.add(headBlock);

  // 仓门枢轴（底部铰链，向外翻转打开）
  const doorPivot = new THREE.Group();
  doorPivot.position.set(0, -0.84, 0.75);
  radioRoot.add(doorPivot);

  const doorFrameMat = mistBlueMat;
  const doorGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.26,
    roughness: 0.12,
    metalness: 0.05
  });
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.88, 1.14, 0.04), doorGlassMat);
  doorGlass.position.set(0, 0.60, 0.06);
  doorPivot.add(doorGlass);

  // 门框四边
  const dfTop = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.08, 0.09), doorFrameMat);
  dfTop.position.set(0, 1.18, 0.06);
  const dfBot = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.10, 0.09), doorFrameMat);
  dfBot.position.set(0, 0.03, 0.06);
  const dfLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.20, 0.09), doorFrameMat);
  dfLeft.position.set(-0.95, 0.60, 0.06);
  const dfRight = dfLeft.clone();
  dfRight.position.x = 0.95;
  doorPivot.add(dfTop, dfBot, dfLeft, dfRight);

  // 5) 真实 3D 立体磁带对象（可飞入/滑入仓内，双卷轴独立转动）
  const cassetteGroup = new THREE.Group();
  cassetteGroup.visible = false;
  radioRoot.add(cassetteGroup);

  const tapeShellMat = M(0x1a2434, { roughness: 0.42, metalness: 0.06 });
  const tapeShell = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.08, 0.16), tapeShellMat);
  cassetteGroup.add(tapeShell);

  // 底部经典梯形加厚区
  const trapShape = new THREE.Shape();
  trapShape.moveTo(-0.56, 0);
  trapShape.lineTo(0.56, 0);
  trapShape.lineTo(0.46, 0.22);
  trapShape.lineTo(-0.46, 0.22);
  trapShape.closePath();
  const trapGeo = new THREE.ExtrudeGeometry(trapShape, { depth: 0.19, bevelEnabled: false });
  const trapMesh = new THREE.Mesh(trapGeo, M(0x2a3548, { roughness: 0.55 }));
  trapMesh.position.set(0, -0.54, -0.095);
  cassetteGroup.add(trapMesh);

  // 四角银色小螺丝点
  [[-0.77, 0.44], [0.77, 0.44], [-0.77, -0.44], [0.77, -0.44]].forEach(function (sc) {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.03, 10), metalSilver);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(sc[0], sc[1], 0.082);
    cassetteGroup.add(screw);
  });

  // 上半部贴纸标签（CanvasTexture 实时印每首歌名）
  const stickerCanvas = document.createElement("canvas");
  stickerCanvas.width = 512;
  stickerCanvas.height = 200;
  const stickerCtx = stickerCanvas.getContext("2d");
  const stickerTex = new THREE.CanvasTexture(stickerCanvas);
  const stickerMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.52, 0.48),
    new THREE.MeshBasicMaterial({ map: stickerTex })
  );
  stickerMesh.position.set(0, 0.24, 0.084);
  cassetteGroup.add(stickerMesh);

  // 中间透明长窗框 + 棕色磁带底
  const winBack = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.34, 0.03), M(0x0a1018, { roughness: 0.6 }));
  winBack.position.set(0, -0.14, 0.072);
  cassetteGroup.add(winBack);

  // 棕色磁带卷（左右两圈 + 中间磁带条）
  const ribbonMat = M(0x3cefff, { roughness: 0.55 });
  const tapeBar = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.025), ribbonMat);
  tapeBar.position.set(0, -0.14, 0.084);
  cassetteGroup.add(tapeBar);

  function buildToothedReel(xPos) {
    const reel = new THREE.Group();
    reel.position.set(xPos, -0.14, 0.092);

    // 棕色磁带卷外圈
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.02, 24), ribbonMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.z = -0.008;
    reel.add(coil);

    // 白色轮毂环
    const hub = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.028, 8, 20), trimCream);
    reel.add(hub);

    // 6 个清晰可见的驱动轮齿（转动时非常明显！）
    for (let t = 0; t < 6; t++) {
      const a = (t / 6) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.085, 0.03), t % 2 === 0 ? pinkAccentMat : trimCream);
      tooth.position.set(Math.cos(a) * 0.065, Math.sin(a) * 0.065, 0.008);
      tooth.rotation.z = a;
      reel.add(tooth);
    }

    // 中心深色轴孔
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.035, 12), metalDark);
    hole.rotation.x = Math.PI / 2;
    reel.add(hole);
    return reel;
  }

  const leftReel = buildToothedReel(-0.37);
  const rightReel = buildToothedReel(0.37);
  cassetteGroup.add(leftReel, rightReel);

  function updateCassetteArtwork(idx) {
    const song = SONGS[idx];
    const pal = PALETTES[idx % PALETTES.length];
    tapeShellMat.color.setHex(pal.shellHex);

    const ctx = stickerCtx;
    ctx.clearRect(0, 0, 512, 200);
    ctx.fillStyle = pal.stickerMid;
    ctx.fillRect(0, 0, 512, 200);

    // 顶部柔和彩色条
    ctx.fillStyle = pal.stickerTop;
    ctx.fillRect(0, 0, 512, 68);
    ctx.fillStyle = pal.stripe;
    ctx.fillRect(0, 64, 512, 8);

    ctx.strokeStyle = "#3cefff";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 506, 194);

    ctx.fillStyle = "#3cefff";
    ctx.font = "bold 26px monospace";
    ctx.fillText("SIDE A  #" + numStr(idx), 20, 44);
    ctx.fillText(song.part, 376, 44);

    ctx.fillStyle = "#b7c9de";
    ctx.font = "bold 40px 'Fusion Pixel', 'Noto Sans CJK SC', sans-serif";
    ctx.fillText(shortTitle(song.title, 12), 20, 146);

    stickerTex.needsUpdate = true;
  }

  // 6) 机身顶部 5 个真实凸起立体机械按键（可直接在 3D 场景点击！）
  const keyDefs = [
    { id: "prev",  icon: "⏮", x: -1.12, color: 0x243044 },
    { id: "play",  icon: "▶", x: -0.56, color: 0x3a1840 },
    { id: "pause", icon: "⏸", x:  0.00, color: 0x241848 },
    { id: "next",  icon: "⏭", x:  0.56, color: 0x243044 },
    { id: "eject", icon: "⏏", x:  1.12, color: 0x1a3040 }
  ];
  const keyMeshes = {};
  const clickableMeshes = [];

  keyDefs.forEach(function (kd) {
    // 键帽顶面图标纹理
    const kc = document.createElement("canvas");
    kc.width = 128;
    kc.height = 128;
    const kctx = kc.getContext("2d");
    kctx.fillStyle = "#" + kd.color.toString(16).padStart(6, "0");
    kctx.fillRect(0, 0, 128, 128);
    kctx.strokeStyle = "#3cefff";
    kctx.lineWidth = 8;
    kctx.strokeRect(4, 4, 120, 120);
    kctx.fillStyle = "#3cefff";
    kctx.font = "bold 58px sans-serif";
    kctx.textAlign = "center";
    kctx.textBaseline = "middle";
    kctx.fillText(kd.icon, 64, 68);
    const kTex = new THREE.CanvasTexture(kc);

    const sideMat = M(kd.color, { roughness: 0.4 });
    const topMat = new THREE.MeshBasicMaterial({ map: kTex });
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.24, 0.42),
      [sideMat, sideMat, topMat, sideMat, topMat, sideMat]
    );
    mesh.position.set(kd.x, 1.28, 0.22);
    mesh.userData.keyId = kd.id;
    mesh.userData.baseY = 1.28;
    radioRoot.add(mesh);
    keyMeshes[kd.id] = mesh;
    clickableMeshes.push(mesh);
  });

  // 槽位参考坐标（装入磁带后的位置）
  const SLOT_POS = new THREE.Vector3(0, -0.24, 0.70);
  const START_POS = new THREE.Vector3(0.15, 0.65, 2.35);

  function syncUiButtons() {
    Object.keys(btnEls).forEach(function (k) {
      const el = btnEls[k];
      if (!el) return;
      const isDown = (k === "play" && state.playing) || (state.pulseKey === k && performance.now() < state.pulseUntil);
      el.classList.toggle("is-down", isDown);
      el.setAttribute("aria-pressed", isDown ? "true" : "false");
    });

    if (state.playing) {
      ledMat.color.setHex(0xff4fd8);
      ledMat.emissive.setHex(0xff4fd8);
      ledMat.emissiveIntensity = 1.25;
    } else if (state.loaded) {
      ledMat.color.setHex(0xb794f6);
      ledMat.emissive.setHex(0xb794f6);
      ledMat.emissiveIntensity = 0.45;
    } else {
      ledMat.color.setHex(0x3a4a60);
      ledMat.emissive.setHex(0x000000);
      ledMat.emissiveIntensity = 0;
    }
  }

  function pulseKey(k) {
    state.pulseKey = k;
    state.pulseUntil = performance.now() + 260;
    syncUiButtons();
  }

  // ===== 磁带柜开关 =====
  function openCabinet() {
    state.cabinetOpen = true;
    state.doorOpen = true;
    state.targetDoorAngle = 0.78;
    cabinet.hidden = false;
    cabinet.setAttribute("aria-hidden", "false");
    document.body.classList.add("cabinet-open");
    renderCabinet();
    pulseKey("eject");
  }

  function closeCabinet() {
    state.cabinetOpen = false;
    cabinet.hidden = true;
    cabinet.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cabinet-open");
    if (!state.busy) {
      state.doorOpen = false;
      state.targetDoorAngle = 0;
    }
  }

  // ===== 选带 + 仓门打开 + 3D 磁带飞入 + 合盖动画 =====
  function selectSong(idx, opts) {
    const o = opts || {};
    const targetIdx = ((idx % SONGS.length) + SONGS.length) % SONGS.length;
    const keepPlaying = !!o.keepPlaying;

    if (o.closeAfter) {
      state.cabinetOpen = false;
      cabinet.hidden = true;
      cabinet.setAttribute("aria-hidden", "true");
      document.body.classList.remove("cabinet-open");
    }

    state.songIndex = targetIdx;
    state.loaded = true;
    state.playing = false;
    state.busy = true;
    updateCassetteArtwork(targetIdx);
    cassetteGroup.visible = true;
    cassetteGroup.position.copy(START_POS);
    cassetteGroup.rotation.set(-0.28, -0.22, 0.08);
    drawLcd(0);
    renderCabinet();
    syncUiButtons();

    // 动画阶段：0..280ms 开仓门 -> 280..740ms 磁带飞入 -> 740..1000ms 合上仓门
    state.anim = {
      start: performance.now(),
      keepPlaying: keepPlaying
    };
  }

  function play() {
    pulseKey("play");
    if (!state.loaded || state.songIndex < 0) {
      // 如果还没放带，自动放入第 1 首并开始播放
      selectSong(0, { keepPlaying: true });
      return;
    }
    state.playing = true;
    state.doorOpen = false;
    state.targetDoorAngle = 0;
    drawLcd(0);
    syncUiButtons();
  }

  function pause() {
    pulseKey("pause");
    state.playing = false;
    drawLcd(0);
    syncUiButtons();
  }

  function nextSong() {
    pulseKey("next");
    const wasPlaying = state.playing;
    const nextIdx = state.songIndex < 0 ? 0 : (state.songIndex + 1) % SONGS.length;
    selectSong(nextIdx, { keepPlaying: wasPlaying });
  }

  function prevSong() {
    pulseKey("prev");
    const wasPlaying = state.playing;
    const prevIdx = state.songIndex < 0 ? 0 : (state.songIndex - 1 + SONGS.length) % SONGS.length;
    selectSong(prevIdx, { keepPlaying: wasPlaying });
  }

  function triggerKey(keyId) {
    if (keyId === "play") play();
    else if (keyId === "pause") pause();
    else if (keyId === "next") nextSong();
    else if (keyId === "prev") prevSong();
    else if (keyId === "eject") openCabinet();
  }

  // 绑定底部机械按键条 & 磁带柜开关
  Object.keys(btnEls).forEach(function (k) {
    if (btnEls[k]) btnEls[k].addEventListener("click", function () { triggerKey(k); });
  });
  if (openBtn) openBtn.addEventListener("click", openCabinet);
  if (closeBtn) closeBtn.addEventListener("click", closeCabinet);
  cabinet.addEventListener("click", function (e) {
    if (e.target === cabinet) closeCabinet();
  });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.cabinetOpen) closeCabinet();
  });

  // 3D 舞台轻微鼠标微倾 / 拖动观赏 + Raycaster 直接点击 3D 实体机械按键
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let targetRotY = -0.15;
  let targetRotX = 0.08;
  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;

  renderer.domElement.addEventListener("pointerdown", function (e) {
    dragging = true;
    dragMoved = false;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
    targetRotY = Math.max(-0.42, Math.min(0.42, targetRotY + dx * 0.0045));
    targetRotX = Math.max(-0.20, Math.min(0.28, targetRotX + dy * 0.0035));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener("pointerup", function (e) {
    if (!dragging) return;
    dragging = false;
    if (!dragMoved) {
      const rect = renderer.domElement.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.keyId) {
          triggerKey(hits[0].object.userData.keyId);
        }
      }
    }
  });

  // 响应式尺寸
  window.addEventListener("resize", function () {
    const w = mount.clientWidth || 620;
    const h = mount.clientHeight || 310;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // ===== 主渲染循环 =====
  let lastT = performance.now();
  let lcdTick = 0;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    // 装带动画状态机
    if (state.anim) {
      const elapsed = now - state.anim.start;
      if (elapsed < 280) {
        state.doorOpen = true;
        state.targetDoorAngle = 0.85;
      } else if (elapsed < 740) {
        state.doorOpen = true;
        state.targetDoorAngle = 0.85;
        const p = easeOutCubic((elapsed - 280) / 460);
        cassetteGroup.position.lerpVectors(START_POS, SLOT_POS, p);
        cassetteGroup.rotation.x = -0.28 * (1 - p);
        cassetteGroup.rotation.y = -0.22 * (1 - p);
        cassetteGroup.rotation.z = 0.08 * (1 - p);
      } else if (elapsed < 1000) {
        cassetteGroup.position.copy(SLOT_POS);
        cassetteGroup.rotation.set(0, 0, 0);
        state.doorOpen = false;
        state.targetDoorAngle = 0;
      } else {
        cassetteGroup.position.copy(SLOT_POS);
        cassetteGroup.rotation.set(0, 0, 0);
        state.doorOpen = false;
        state.targetDoorAngle = 0;
        state.busy = false;
        if (state.anim.keepPlaying) {
          state.playing = true;
        }
        state.anim = null;
        drawLcd(now * 0.001);
        syncUiButtons();
      }
    }

    // 仓门平滑旋转
    state.doorAngle += (state.targetDoorAngle - state.doorAngle) * Math.min(1, dt * 14);
    doorPivot.rotation.x = state.doorAngle;

    // 3D 机械按键真实下压凹陷动画
    Object.keys(keyMeshes).forEach(function (k) {
      const km = keyMeshes[k];
      const down = (k === "play" && state.playing) || (state.pulseKey === k && now < state.pulseUntil);
      const targetY = km.userData.baseY - (down ? 0.11 : 0);
      km.position.y += (targetY - km.position.y) * Math.min(1, dt * 18);
    });
    if (state.pulseKey && now >= state.pulseUntil) {
      state.pulseKey = null;
      syncUiButtons();
    }

    // 播放时双带齿卷轴持续匀速转动
    if (state.playing && state.loaded) {
      state.reelAngle += dt * 3.6;
      leftReel.rotation.z = -state.reelAngle;
      rightReel.rotation.z = -state.reelAngle;
      lcdTick += dt;
      if (lcdTick > 0.14) {
        lcdTick = 0;
        drawLcd(now * 0.001);
      }
    }

    // 机身轻微呼吸悬浮 + 鼠标角度阻尼
    radioRoot.rotation.y += (targetRotY - radioRoot.rotation.y) * Math.min(1, dt * 8);
    radioRoot.rotation.x += (targetRotX - radioRoot.rotation.x) * Math.min(1, dt * 8);

    renderer.render(scene, camera);
  }

  drawLcd(0);
  syncUiButtons();
  requestAnimationFrame(tick);

  // ===== 暴露清晰状态检查接口 =====
  window.__jillyTape = {
    getState: function () {
      const song = state.songIndex >= 0 ? SONGS[state.songIndex] : null;
      return {
        songIndex: state.songIndex,
        songId: song ? song.id : null,
        title: song ? song.title : null,
        part: song ? song.part : null,
        loaded: state.loaded,
        playing: state.playing,
        doorOpen: state.doorOpen,
        doorAngle: Number(state.doorAngle.toFixed(3)),
        cabinetOpen: state.cabinetOpen,
        reelAngle: Number(state.reelAngle.toFixed(3)),
        busy: state.busy,
        totalSongs: SONGS.length
      };
    },
    openCabinet: openCabinet,
    closeCabinet: closeCabinet,
    selectSong: function (idx) { selectSong(idx, { closeAfter: true }); },
    play: play,
    pause: pause,
    next: nextSong,
    prev: prevSong
  };
})();

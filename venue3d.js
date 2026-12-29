/* Jilly宇宙 v5 · 城市页场馆 3D 示意 + 观众视角示意（本地 three.min.js）
   所有城市共用一套示意结构：碗形看台、内场、一端舞台。不是任何场馆的真实模型，
   也不能按真实座位号计算视线。标题写该城的场馆名，画面上标「示意」。 */
(function () {
  const viewers = [];

  function labelSprite(THREE, text, opt) {
    opt = opt || {};
    const pad = 14, fs = 44;
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");
    const font = '700 ' + fs + 'px "Fusion Pixel", "Noto Sans CJK SC", sans-serif';
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(text).width) + pad * 2;
    const h = fs + pad * 2;
    c.width = w; c.height = h + 16;
    ctx.font = font;
    ctx.fillStyle = opt.bg || "rgba(255,252,243,.96)";
    ctx.strokeStyle = "#6e88b8";
    ctx.lineWidth = 6;
    const r = 18;
    ctx.beginPath();
    ctx.moveTo(r, 3); ctx.lineTo(w - r, 3); ctx.quadraticCurveTo(w - 3, 3, w - 3, r);
    ctx.lineTo(w - 3, h - r); ctx.quadraticCurveTo(w - 3, h - 3, w - r, h - 3);
    ctx.lineTo(r, h - 3); ctx.quadraticCurveTo(3, h - 3, 3, h - r);
    ctx.lineTo(3, r); ctx.quadraticCurveTo(3, 3, r, 3); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = opt.fg || "#43577d";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2 + 2);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    const s = opt.scale || 1;
    sp.scale.set((c.width / c.height) * s, s, 1);
    sp.renderOrder = 10;
    return sp;
  }

  function screenTexture(THREE, venue) {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 256;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 512, 256);
    g.addColorStop(0, "#6d88bc"); g.addColorStop(0.55, "#9a8fd1"); g.addColorStop(1, "#e5a8c4");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#ffe596"; ctx.lineWidth = 14; ctx.strokeRect(10, 10, 492, 236);
    ctx.fillStyle = "#fff1ba";
    ctx.textAlign = "center";
    ctx.font = '700 54px "Fusion Pixel", "Noto Sans CJK SC", sans-serif';
    ctx.fillText("舞台 · 示意", 256, 100);
    ctx.font = '400 34px "Fusion Pixel", "Noto Sans CJK SC", sans-serif';
    ctx.fillStyle = "#fffdf6";
    let name = venue || "";
    if (name.length > 14) name = name.slice(0, 13) + "…";
    ctx.fillText(name, 256, 170);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }

  // 椭圆参数：内场半轴
  const FX = 7.2, FZ = 9.6;
  const STAGE_Z = -8.4;

  function build(THREE, venue) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf9f3df);
    scene.fog = new THREE.Fog(0xf9f3df, 48, 92);
    scene.add(new THREE.HemisphereLight(0xfffdf6, 0xd8e3f2, 0.98));
    const sun = new THREE.DirectionalLight(0xfff3c8, 0.78);
    sun.position.set(8, 18, 10);
    scene.add(sun);

    const root = new THREE.Group();
    scene.add(root);
    const lambert = (color) => new THREE.MeshLambertMaterial({ color });

    // 地面
    const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 48), lambert(0xf7f2de));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    root.add(ground);

    // 内场
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1, 64), lambert(0xfff4cc));
    floor.rotation.x = -Math.PI / 2;
    floor.scale.set(FX, FZ, 1);
    floor.position.y = 0.02;
    root.add(floor);

    // 内场座位：一排排小方块，靠近舞台的一端留给舞台
    const seatGeo = new THREE.BoxGeometry(0.46, 0.34, 0.42);
    const floorSeats = [];
    for (let z = -4.6; z <= 8.2; z += 0.78) {
      for (let x = -6.2; x <= 6.2; x += 0.66) {
        const nx = x / (FX - 0.7), nz = z / (FZ - 0.8);
        if (nx * nx + nz * nz > 1) continue;
        if (Math.abs(x) < 0.45) continue; // 中间过道
        floorSeats.push([x, z]);
      }
    }
    const floorMesh = new THREE.InstancedMesh(seatGeo, lambert(0xa6c4e6), floorSeats.length);
    const m = new THREE.Matrix4();
    floorSeats.forEach((p, i) => {
      m.makeTranslation(p[0], 0.2, p[1]);
      floorMesh.setMatrixAt(i, m);
    });
    root.add(floorMesh);

    // 看台：三层碗形，逐层向外、向上
    const tiers = [
      { r0: 1.04, rows: 5, y0: 0.35, dy: 0.42, dr: 0.075, color: 0x7b9ad0 },
      { r0: 1.46, rows: 5, y0: 2.9, dy: 0.5, dr: 0.07, color: 0xb7a6e0 },
      { r0: 1.86, rows: 4, y0: 5.9, dy: 0.56, dr: 0.065, color: 0xe8b4c9 }
    ];
    const sections = 12;
    const gap = 0.035; // 分区之间的过道
    const rowDepth = 0.62;
    const stepGeo = new THREE.BoxGeometry(1, 1, 1);
    const tierMeshes = [];
    tiers.forEach((t, ti) => {
      const items = [];
      for (let row = 0; row < t.rows; row++) {
        const rr = t.r0 + row * t.dr;
        const y = t.y0 + row * t.dy;
        for (let s = 0; s < sections; s++) {
          const a0 = (s / sections) * Math.PI * 2 + gap;
          const a1 = ((s + 1) / sections) * Math.PI * 2 - gap;
          const arcLen = ((a0 + a1) / 2);
          const rx = FX * rr, rz = FZ * rr;
          const per = Math.PI * (3 * (rx + rz) - Math.sqrt((3 * rx + rz) * (rx + 3 * rz)));
          const n = Math.max(4, Math.round((per * (a1 - a0)) / (Math.PI * 2) / 0.62));
          for (let k = 0; k < n; k++) {
            const a = a0 + ((k + 0.5) / n) * (a1 - a0);
            items.push({ a, rr, y, s, row });
          }
        }
      }
      const mesh = new THREE.InstancedMesh(stepGeo, lambert(0xffffff), items.length);
      const q = new THREE.Quaternion();
      const up = new THREE.Vector3(0, 1, 0);
      const pos = new THREE.Vector3();
      const scl = new THREE.Vector3();
      const col = new THREE.Color();
      const base = new THREE.Color(t.color);
      const alt = new THREE.Color(ti === 0 ? 0xffe38f : 0xfff0b8);
      items.forEach((it, i) => {
        const x = FX * it.rr * Math.sin(it.a);
        const z = FZ * it.rr * Math.cos(it.a);
        pos.set(x, it.y, z);
        // 面向圆心
        const yaw = Math.atan2(-x, -z);
        q.setFromAxisAngle(up, yaw);
        scl.set(0.5, 0.36, rowDepth);
        m.compose(pos, q, scl);
        mesh.setMatrixAt(i, m);
        // 分区交替上色，隔一个分区用黄色点一下，方便看出分区
        col.copy(it.s % 2 === 0 ? base : base.clone().lerp(alt, ti === 0 ? 0.55 : 0.35));
        if (it.row === 0) col.multiplyScalar(0.86);
        mesh.setColorAt(i, col);
      });
      root.add(mesh);
      tierMeshes.push(mesh);

      // 每层下面的看台斜面（碗壁）
      const wallR0 = t.r0 - 0.05, wallR1 = t.r0 + t.rows * t.dr;
      const wall = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, 1, 72, 1, true),
        new THREE.MeshLambertMaterial({ color: 0xf4eee0, side: THREE.DoubleSide })
      );
      const yTop = t.y0 + (t.rows - 1) * t.dy - 0.2;
      const yBot = ti === 0 ? 0 : t.y0 - 0.6;
      wall.scale.set(FX * (wallR0 + wallR1) / 2, Math.max(0.4, yTop - yBot), FZ * (wallR0 + wallR1) / 2);
      wall.position.y = (yTop + yBot) / 2;
      root.add(wall);
    });

    // 外墙
    const outer = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 0.92, 1, 72, 1, true),
      new THREE.MeshLambertMaterial({ color: 0xdce4f3, side: THREE.DoubleSide })
    );
    outer.scale.set(FX * 2.2, 8.6, FZ * 2.2);
    outer.position.y = 4.3;
    root.add(outer);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 8, 96), lambert(0x7590c2));
    rim.rotation.x = Math.PI / 2;
    rim.scale.set(FX * 2.2, FZ * 2.2, 1);
    rim.position.y = 8.6;
    root.add(rim);

    // 舞台（一端舞台示意）
    const stage = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.1, 4.2), lambert(0xffe38f));
    deck.position.set(0, 0.55, STAGE_Z);
    stage.add(deck);
    const deckEdge = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.18, 4.4), lambert(0x7590c2));
    deckEdge.position.set(0, 1.12, STAGE_Z);
    stage.add(deckEdge);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.6), new THREE.MeshBasicMaterial({ map: screenTexture(THREE, venue) }));
    screen.position.set(0, 3.4, STAGE_Z - 1.9);
    stage.add(screen);
    const back = new THREE.Mesh(new THREE.BoxGeometry(7.6, 4.0, 0.3), lambert(0x5b72a1));
    back.position.set(0, 3.4, STAGE_Z - 2.1);
    stage.add(back);
    [-4.9, 4.9].forEach(x => {
      const truss = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.2, 0.35), lambert(0x6e84ab));
      truss.position.set(x, 3.6, STAGE_Z - 1.6);
      stage.add(truss);
      const side = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4), new THREE.MeshBasicMaterial({ color: 0xfff5d1 }));
      side.position.set(x * 0.92, 4.6, STAGE_Z - 1.2);
      stage.add(side);
    });
    const top = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.4, 0.4), lambert(0x6e84ab));
    top.position.set(0, 7.1, STAGE_Z - 1.6);
    stage.add(top);
    // 延伸台
    const thrust = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 3.2), lambert(0xffecaa));
    thrust.position.set(0, 0.45, STAGE_Z + 3.4);
    stage.add(thrust);
    root.add(stage);

    // 标签
    const stageLabel = labelSprite(THREE, "舞台", { bg: "#ffe79e", scale: 1.5 });
    stageLabel.position.set(0, 6.3, STAGE_Z);
    root.add(stageLabel);
    const floorLabel = labelSprite(THREE, "内场", { scale: 1.3 });
    floorLabel.position.set(0, 1.2, 3.2);
    root.add(floorLabel);

    // 分区标签：示意分区，用字母，不对应真实分区号
    const letters = "ABCDEFGHIJKL".split("");
    const secLabels = [];
    for (let s = 0; s < sections; s++) {
      const a = ((s + 0.5) / sections) * Math.PI * 2;
      const rr = 2.12;
      const sp = labelSprite(THREE, letters[s] + "区", { scale: 0.95, bg: "rgba(255,253,246,.92)" });
      sp.position.set(FX * rr * Math.sin(a), 8.9, FZ * rr * Math.cos(a));
      root.add(sp);
      secLabels.push(sp);
    }

    // 示意观察点标记
    const marker = new THREE.Group();
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), lambert(0xe87a9c));
    pin.position.y = 0.5;
    marker.add(pin);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 8), lambert(0x8c5670));
    stick.position.y = 1.3;
    marker.add(stick);
    const pinTop = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), lambert(0xf088aa));
    pinTop.position.y = 2.2;
    marker.add(pinTop);
    root.add(marker);

    return { scene, root, marker, secLabels, floorLabel };
  }

  // 示意观察点：只是示意位置，不是真实座位
  const SPOTS = {
    floor: { label: "内场", pos: [0, 1.5, 6.2], look: [0, 2.8, STAGE_Z] },
    lower: { label: "看台下层", pos: [1.2, 3.4, FZ * 1.2], look: [0, 3.0, STAGE_Z] },
    upper: { label: "看台上层", pos: [-1.5, 7.4, FZ * 1.98], look: [0, 2.6, STAGE_Z] },
    side: { label: "舞台侧面", pos: [FX * 1.22, 3.2, -3.2], look: [0, 2.8, STAGE_Z + 0.6] }
  };

  function create(container, opts) {
    const THREE = window.THREE;
    if (!THREE) { container.innerHTML = '<p class="venue3d-fallback">3D 引擎没有加载，示意暂时看不到。</p>'; return null; }
    const venue = opts.venue || "";
    let built;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch (e) {
      container.innerHTML = '<p class="venue3d-fallback">这个浏览器打不开 3D，示意暂时看不到。</p>';
      return null;
    }
    built = build(THREE, venue);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.className = "venue3d-canvas";
    renderer.domElement.setAttribute("aria-label", venue + " 3D 场馆示意，可拖动旋转");
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    const state = { mode: "overview", spot: "lower", theta: 0.75, phi: 0.95, radius: 40, auto: !opts.reduced };
    const target = new THREE.Vector3(0, 2.2, -0.5);

    function placeMarker() {
      const s = SPOTS[state.spot];
      built.marker.position.set(s.pos[0], s.pos[1] - 1.3, s.pos[2]);
      built.marker.visible = state.mode === "overview";
    }

    function updateCamera() {
      if (state.mode === "overview") {
        const r = state.radius;
        camera.fov = 40;
        camera.position.set(
          target.x + r * Math.sin(state.phi) * Math.sin(state.theta),
          target.y + r * Math.cos(state.phi),
          target.z + r * Math.sin(state.phi) * Math.cos(state.theta)
        );
        camera.lookAt(target);
        built.secLabels.forEach(l => { l.visible = true; }); built.floorLabel.visible = true;
      } else {
        const s = SPOTS[state.spot];
        camera.fov = 62;
        camera.position.set(s.pos[0], s.pos[1] + 0.6, s.pos[2]);
        camera.lookAt(s.look[0], s.look[1], s.look[2]);
        built.secLabels.forEach(l => { l.visible = false; }); built.floorLabel.visible = false;
      }
      camera.updateProjectionMatrix();
    }

    function resize() {
      const w = container.clientWidth || 640;
      const h = Math.round(Math.max(300, Math.min(520, w * 0.58)));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      render();
    }

    function render() {
      updateCamera();
      renderer.render(built.scene, camera);
    }

    // 拖动：总览旋转；观众视角左右转头
    let dragging = false, lx = 0, ly = 0, vx = 0;
    const el = renderer.domElement;
    el.addEventListener("pointerdown", e => {
      dragging = true; lx = e.clientX; ly = e.clientY; vx = 0; state.auto = false;
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
    });
    el.addEventListener("pointermove", e => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      if (state.mode === "overview") {
        state.theta -= dx * 0.008;
        state.phi = Math.max(0.25, Math.min(1.35, state.phi - dy * 0.006));
        vx = -dx * 0.008;
      } else {
        state.yaw = (state.yaw || 0) - dx * 0.004;
      }
      render();
    });
    const end = () => { dragging = false; el.classList.remove("dragging"); };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("wheel", e => {
      if (state.mode !== "overview") return;
      e.preventDefault();
      state.radius = Math.max(24, Math.min(60, state.radius + e.deltaY * 0.02));
      render();
    }, { passive: false });

    let raf = 0, last = performance.now();
    function tick(now) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(50, now - last); last = now;
      if (state.mode === "overview" && !dragging) {
        if (state.auto) { state.theta += 0.00012 * dt; render(); }
        else if (Math.abs(vx) > 0.0002) { state.theta += vx; vx *= 0.92; render(); }
      }
    }
    raf = requestAnimationFrame(tick);

    const api = {
      setMode(mode) { state.mode = mode; placeMarker(); render(); },
      setSpot(spot) { if (SPOTS[spot]) { state.spot = spot; placeMarker(); render(); } },
      setVenue(v) { venue = v; },
      resize,
      state: () => ({ mode: state.mode, spot: state.spot, theta: state.theta }),
      destroy() { cancelAnimationFrame(raf); }
    };
    placeMarker();
    resize();
    window.addEventListener("resize", resize);
    viewers.push(api);
    return api;
  }

  window.JillyVenue3D = { create, SPOTS };
})();

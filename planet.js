/* Jilly宇宙 v3 · 卡通小星球（本地 three.min.js，可拖动旋转） */
(function () {
  const mount = document.getElementById("planet-mount");
  const labelsEl = document.getElementById("labels");
  const tip = document.getElementById("planet-tip");
  const listEl = document.getElementById("city-list");
  const J = window.JILLY;
  const A = (J.artists || []).find(a => !a.placeholder) || J.artist();
  const tour = { concerts: J.concerts(A), showCount: J.concerts(A).length, cityCount: J.cities(A).length };
  if (!mount || !window.THREE) { if (tip) tip.textContent = "星球引擎未加载"; return; }
  const THREE = window.THREE;

  // 城市 + 场次数
  const cities = [];
  tour.concerts.forEach(c => {
    let e = cities.find(x => x.city === c.city);
    if (!e) { e = { city: c.city, n: 0 }; cities.push(e); }
    e.n++;
  });

  const R = 1.6;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 1.7, 6.6);
  camera.lookAt(0, 0.1, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  mount.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xfffaf0, 0.84));
  const sun = new THREE.DirectionalLight(0xfff3cc, 0.78); sun.position.set(4, 6, 5); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xf6d5e6, 0.38); fill.position.set(-5, -2, -3); scene.add(fill);

  const root = new THREE.Group();
  scene.add(root);

  const M = (color, opts) => new THREE.MeshLambertMaterial(Object.assign({ color }, opts || {}));
  const C = {
    grass: 0xc8e0f5, grassDark: 0xb1d1ee, sand: 0xfff0b8,
    blue: 0x7a96c4, yellow: 0xffe38f, yellowDeep: 0xf4ce70, pink: 0xf4b8ce, lavender: 0xcab8f2,
    cream: 0xfffaf0, white: 0xffffff, wood: 0xe0b384, leaf: 0xa9c9ec, leafDeep: 0x86afd9
  };

  // 星球本体：浅蓝草地 + 黄色小陆地
  root.add(new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), M(C.grass)));

  const up = new THREE.Vector3(0, 1, 0);
  function place(obj, dir, lift) {
    obj.position.copy(dir.clone().multiplyScalar(R + (lift || 0)));
    obj.quaternion.setFromUnitVectors(up, dir);
    root.add(obj);
    return obj;
  }
  function dirOf(lat, lon) {
    const p = lat * Math.PI / 180, t = lon * Math.PI / 180;
    return new THREE.Vector3(Math.cos(p) * Math.sin(t), Math.sin(p), Math.cos(p) * Math.cos(t));
  }

  // 黄色陆地斑块（贴在球面的扁圆盘）
  function patch(lat, lon, r, color) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), M(color || C.sand));
    m.scale.y = 0.06;
    g.add(m);
    place(g, dirOf(lat, lon), -0.01);
  }
  [[60, 40, .55], [-55, 20, .5], [10, 170, .6], [-20, -150, .45], [35, -80, .5], [-40, 120, .4], [70, -160, .35], [-70, -60, .4]].forEach(p => patch(p[0], p[1], p[2]));

  // ---------- 小物件 ----------
  function house(roofColor, wallColor) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.18), M(wallColor || C.cream));
    body.position.y = 0.075; g.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.13, 4), M(roofColor));
    roof.rotation.y = Math.PI / 4; roof.position.y = 0.215; g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.01), M(C.blue));
    door.position.set(0, 0.04, 0.092); g.add(door);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.01), M(C.yellow));
    win.position.set(0.06, 0.09, 0.092); g.add(win);
    return g;
  }
  function tree() {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.09, 6), M(C.wood));
    trunk.position.y = 0.045; g.add(trunk);
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.17, 7), M(C.leafDeep));
    top.position.y = 0.17; g.add(top);
    const top2 = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 7), M(C.leaf));
    top2.position.y = 0.24; g.add(top2);
    return g;
  }
  function roundTree() {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.08, 6), M(C.wood));
    trunk.position.y = 0.04; g.add(trunk);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), M(C.yellowDeep));
    top.position.y = 0.14; g.add(top);
    return g;
  }
  function stage() {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 20), M(C.cream));
    base.position.y = 0.025; g.add(base);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.02), M(C.blue));
    back.position.set(0, 0.15, -0.12); g.add(back);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.26), M(C.yellow));
    roof.position.set(0, 0.27, -0.02); g.add(roof);
    [-0.17, 0.17].forEach(x => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), M(C.blue));
      pole.position.set(x, 0.15, 0.09); g.add(pole);
    });
    // 幕布条纹
    for (let i = -2; i <= 2; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.005), M(i % 2 ? C.yellow : C.yellowDeep));
      s.position.set(i * 0.06, 0.15, -0.107); g.add(s);
    }
    const spk1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.05), M(C.blue));
    spk1.position.set(-0.14, 0.09, 0.05); g.add(spk1);
    const spk2 = spk1.clone(); spk2.position.x = 0.14; g.add(spk2);
    return g;
  }
  function tent() {
    const g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.2, 8), M(C.yellow));
    t.position.y = 0.1; g.add(t);
    const stripe = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 8), M(C.cream));
    stripe.position.y = 0.105; stripe.scale.set(1, 1, 1); g.add(stripe);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.005), M(C.blue));
    flag.position.set(0.03, 0.22, 0); g.add(flag);
    return g;
  }
  function lamp() {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.2, 6), M(C.blue));
    pole.position.y = 0.1; g.add(pole);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), M(C.yellow));
    bulb.position.y = 0.21; g.add(bulb);
    return g;
  }
  function cat() {
    // 像素感小猫：方块身体 + 耳朵
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.08), M(C.blue));
    body.position.y = 0.04; g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.07), M(C.blue));
    head.position.set(0.05, 0.1, 0); g.add(head);
    [-0.025, 0.025].forEach(z => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.03, 0.02), M(C.blue));
      ear.position.set(0.05, 0.15, z); g.add(ear);
    });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.07, 0.02), M(C.blue));
    tail.position.set(-0.06, 0.08, 0); g.add(tail);
    return g;
  }

  // ---------- 城市：均匀分布在球面上（黄金角螺旋），保证分得开 ----------
  const GA = Math.PI * (3 - Math.sqrt(5));
  const cityDirs = [];
  cities.forEach((c, i) => {
    const y = 1 - (i + 0.5) / cities.length * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * GA + 0.6;
    const dir = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).normalize();
    cityDirs.push(dir);

    const plot = new THREE.Group();
    // 小圆地台
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.025, 24), M(C.sand));
    base.position.y = 0.012; plot.add(base);
    const kind = i % 3;
    if (kind === 0) {
      const s = stage(); s.position.set(0, 0.02, -0.02); plot.add(s);
      const t1 = tree(); t1.position.set(-0.2, 0.02, 0.1); plot.add(t1);
      const l = lamp(); l.position.set(0.2, 0.02, 0.1); plot.add(l);
    } else if (kind === 1) {
      const h = house(C.yellow, C.cream); h.position.set(-0.05, 0.02, -0.02); h.rotation.y = 0.3; plot.add(h);
      const h2 = house(C.lavender, C.yellow); h2.scale.setScalar(0.75); h2.position.set(0.14, 0.02, 0.06); h2.rotation.y = -0.4; plot.add(h2);
      const t = roundTree(); t.position.set(-0.19, 0.02, 0.1); plot.add(t);
    } else {
      const t = tent(); t.position.set(0, 0.02, -0.03); plot.add(t);
      const h = house(C.lavender, C.cream); h.scale.setScalar(0.8); h.position.set(-0.16, 0.02, 0.08); plot.add(h);
      const tr = tree(); tr.position.set(0.18, 0.02, 0.06); plot.add(tr);
    }
    // 小城市点：细杆 + 小黄点
    const pin = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.2, 6), M(C.blue));
    stem.position.y = 0.1; pin.add(stem);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), M(C.yellow));
    dot.position.y = 0.21; pin.add(dot);
    pin.position.set(0.0, 0.02, 0.2);
    plot.add(pin);
    plot.rotation.y = (i * 1.7) % (Math.PI * 2);
    plot.userData.city = c.city;
    place(plot, dir, 0);

    // 标签锚点
    const anchor = new THREE.Object3D();
    anchor.position.set(0, 0.3, 0.2);
    plot.add(anchor);
    c.anchor = anchor;

    const label = document.createElement("a");
    label.className = "city-label";
    label.href = J.cityHref(A, c.city);
    label.title = "进入" + c.city + "城市页";
    label.textContent = c.city;
    labelsEl.appendChild(label);
    c.label = label;
  });

  // 城市之间的装饰：小树、路灯、小猫
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let k = 0; k < 46; k++) {
    const d = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize();
    if (cityDirs.some(cd => cd.angleTo(d) < 0.3)) continue;
    const pick = k % 5;
    const obj = pick === 0 ? roundTree() : pick === 1 ? lamp() : pick === 4 && k % 10 === 4 ? cat() : tree();
    obj.rotation.y = rnd() * 6;
    place(obj, d, 0);
  }

  // 云朵（不随星球转）
  function cloud(x, y, z, s) {
    const g = new THREE.Group();
    [[0, 0, 0, .22], [.22, -.03, 0, .16], [-.22, -.04, 0, .15], [.08, .1, 0, .15]].forEach(p => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(p[3], 12, 10), M(0xffffff));
      m.position.set(p[0], p[1], p[2]); g.add(m);
    });
    g.position.set(x, y, z); g.scale.setScalar(s);
    scene.add(g);
    return g;
  }
  const clouds = [cloud(-3.1, 1.9, -1, 1.1), cloud(3.2, 2.1, -1.2, .9), cloud(2.8, -1.9, 0.5, 1), cloud(-3, -1.7, 0.2, .8)];

  // 小星星
  const starGeo = new THREE.BufferGeometry();
  const sp = [];
  for (let i = 0; i < 70; i++) sp.push((Math.random() - .5) * 14, (Math.random() - .5) * 9, -3 - Math.random() * 4);
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffe9b5, size: 0.065 })));

  // 初始角度：让第一座城市在正面偏上
  root.rotation.x = 0.25;
  root.rotation.y = -0.6;

  function resize() {
    const w = mount.clientWidth, h = mount.clientHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  // ---------- 拖动 ----------
  let downX = 0, downY = 0, downTarget = null;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dragging = false, lx = 0, ly = 0, vx = 0, vy = 0, auto = !reducedMotion, moved = false;
  let lastMove = 0;
  mount.addEventListener("pointerdown", e => {
    if (e.target.closest(".card")) return;
    dragging = true; auto = false; moved = false; lx = e.clientX; ly = e.clientY; downX = e.clientX; downY = e.clientY; downTarget = e.target;
    mount.setPointerCapture(e.pointerId);
  });
  mount.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lx, dy = e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
    if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 6) moved = true;
    const now = performance.now();
    const dt = Math.max(8, now - (lastMove || now));
    lastMove = now;
    const k = Math.min(1.6, 16 / dt);
    vx = vx * 0.35 + dx * 0.0065 * k * 0.65;
    vy = vy * 0.35 + dy * 0.0065 * k * 0.65;
    root.rotation.y += dx * 0.0065;
    root.rotation.x = Math.max(-1.1, Math.min(1.1, root.rotation.x + dy * 0.0065));
  });
  const raycaster = new THREE.Raycaster();
  const pickables = [];
  root.traverse(o => { if (o.userData && o.userData.city) pickables.push(o); });
  function pickCity(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickables, true);
    for (const h of hits) {
      let o = h.object;
      while (o && !(o.userData && o.userData.city)) o = o.parent;
      if (o) return o.userData.city;
    }
    return null;
  }
  function goCity(href) {
    if (reducedMotion) { location.href = href; return; }
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = href; }, 260);
  }
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    if (!moved && e && e.type === "pointerup" && downTarget && downTarget.closest && downTarget.closest(".city-label")) {
      goCity(downTarget.closest(".city-label").href);
      return;
    }
    if (!moved && e && e.type === "pointerup") {
      const city = pickCity(e);
      if (city) { goCity(J.cityHref(A, city)); return; }
    }
    if (performance.now() - lastMove > 80) { vx = 0; vy = 0; }
    if (tip) tip.textContent = moved ? "转起来啦 · 再拖还可以换角度" : "按住拖动星球旋转";
    setTimeout(() => { if (!reducedMotion) auto = true; }, 2500);
  };
  mount.addEventListener("pointerup", endDrag);
  mount.addEventListener("pointercancel", endDrag);

  // 城市列表
  if (listEl) {
    listEl.innerHTML = cities.length ? cities.map((c, i) =>
      '<a class="city-item" data-i="' + i + '" href="' + J.cityHref(A, c.city) + '"><span class="n">' + (i + 1) + '</span><span>' + c.city + '</span><span class="c">' + c.n + ' 场 ›</span></a>'
    ).join("") : '<p class="small">城市待补</p>';
    document.getElementById("city-count").textContent = cities.length + " 城";
  }
  if (tour.showCount) { document.getElementById("u-shows").textContent = tour.showCount; }
  if (tour.cityCount) { document.getElementById("u-cities").textContent = tour.cityCount; }

  // ---------- 标签投影 ----------
  const tmp = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  function updateLabels() {
    const w = mount.clientWidth, h = mount.clientHeight;
    camera.getWorldDirection(camDir);
    cities.forEach(c => {
      c.anchor.getWorldPosition(tmp);
      const normal = tmp.clone().normalize();
      const facing = normal.dot(camera.position.clone().normalize());
      const p = tmp.clone().project(camera);
      const x = (p.x + 1) / 2 * w, y = (1 - p.y) / 2 * h;
      c.label.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) translate(-50%, -140%)";
      const vis = facing > 0.25 && p.z < 1;
      c.label.style.opacity = vis ? String(Math.min(1, (facing - 0.25) / 0.2)) : "0";
      c.label.style.pointerEvents = vis ? "auto" : "none";
    });
  }

  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.city-item, a.city-label");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (a.classList.contains("city-label") && moved) return;
    e.preventDefault();
    goCity(a.href);
  });

  window.__jillyPlanet = {
    getRotation: () => ({ x: root.rotation.x, y: root.rotation.y }),
    setAuto: v => { auto = v; },
    visibleLabels: () => cities.filter(c => parseFloat(c.label.style.opacity || "0") > 0.5).map(c => c.city),
    labelPositions: () => cities.map(c => ({ city: c.city, t: c.label.style.transform, o: c.label.style.opacity }))
  };

  function tick() {
    requestAnimationFrame(tick);
    if (!dragging) {
      if (auto) root.rotation.y += 0.0018;
      else {
        root.rotation.y += vx;
        root.rotation.x = Math.max(-1.1, Math.min(1.1, root.rotation.x + vy));
        vx *= reducedMotion ? 0.8 : 0.945; vy *= reducedMotion ? 0.8 : 0.945;
        if (Math.abs(vx) < 0.00005) vx = 0;
        if (Math.abs(vy) < 0.00005) vy = 0;
      }
    }
    clouds.forEach((c, i) => { c.position.x += Math.sin(Date.now() / 3000 + i) * 0.0006; });
    root.updateMatrixWorld();
    updateLabels();
    renderer.render(scene, camera);
  }
  tick();


  // 同一颗星球：不按艺人切换。TOP 的待补位置在城市列表旁边。
  (function () {
    const desc = document.getElementById("u-desc");
    const names = J.artists.map(a => a.name).join("、");
    const t = (A.tours[0] || {}).title || "";
    const topA = J.artists.find(a => a.id === "top");
    const topDone = topA && !topA.placeholder && (topA.tours || []).length;
    desc.textContent = names + "放在同一颗小星球上。" + A.name + "「" + t + "」巡演的 " + tour.cityCount + " 座城市已经在这里。" + (topDone ? "TOP 登陆少年组合的 " + J.concerts(topA).length + " 场次列在旁边。" : "TOP 登陆少年组合的城市待补。");
    const box = document.getElementById("top-pending");
    if (box && topDone) {
      const cs = J.cities(topA);
      const fmtD = d => d.replace(/-/g, ".");
      box.classList.add("top-filled-box");
      box.innerHTML = "<b>" + J.esc(topA.name) + "</b><span>" + J.concerts(topA).length + " 场次 · " + cs.length + " 城</span>" +
        '<div class="top-cities">' + cs.map(c => "<div><span>" + J.esc(c.city) + "</span><span>" + c.shows.map(x => fmtD(x.date)).join("、") + "</span></div>").join("") + "</div>" +
        "<small>公开演唱会行程。星球上仍是" + J.esc(A.name) + "的巡演城市。</small>";
    }
    document.getElementById("u-tours").textContent = A.tours.length;
  })();
})();

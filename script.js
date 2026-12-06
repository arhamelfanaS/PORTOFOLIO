
const SKILLS = [
  { name: "CapCut (Video Editing)", value: 90 },
  { name: "Canva (Desain Grafis)", value: 70 },
  { name: "Adobe Photoshop", value: 55 },
  { name: "VS Code (Web Design)", value: 40 }
];

const WORKS = [
  {
    src: "images/poster-nike.jpg",
    category: "Desain Poster",
    title: "Poster Nike – Impossible is Nothing",
    description:
      "Eksplorasi desain poster olahraga bernuansa monokrom kontras tinggi dengan fokus tipografi tegas dan aksen warna sepatu.",
    tools: ["Photoshop", "Canva", "Tipografi"]
  },
  {
    src: "images/fotografi-mobil.jpg",
    category: "Fotografi",
    title: "Fotografi Mobil",
    description:
      "Pemotretan otomotif dengan penekanan komposisi warna kuning selaras antara subjek kendaraan dan struktur arsitektur latar.",
    tools: ["Fotografi", "Color Grading", "Photoshop"]
  },
  {
    src: "images/poster-indonesia-17-agustus.jpg",
    category: "Desain Poster",
    title: "Poster Indonesia 17 Agustus",
    description:
      "Poster peringatan Hari Kemerdekaan Indonesia dengan gaya editorial hitam-putih, kutipan Ir. Soekarno, dan aksen merah putih.",
    tools: ["Canva", "Photoshop", "Layout Editorial"]
  },
  {
    src: "images/poster-new-york.jpg",
    category: "Desain Poster",
    title: "Poster New York",
    description:
      "Poster bertema kota bergaya vintage-kolase yang menggabungkan beberapa potret suasana klasik New York dengan tipografi hangat.",
    tools: ["Canva", "Desain Visual", "Kolase"]
  },
  {
    src: "images/fotografi-arsitektur-kampus.jpg",
    category: "Fotografi",
    title: "Fotografi Arsitektur Kampus",
    description:
      "Eksperimen fotografi sudut rendah (low angle) dengan efek gerak lengkung untuk menonjolkan garis bangunan dan langit cerah.",
    tools: ["Fotografi", "Photoshop", "Komposisi"]
  },
  {
    src: "images/dokumentasi-acara-sekolah.jpg",
    category: "Dokumentasi",
    title: "Dokumentasi Acara Sekolah",
    description:
      "Liputan momen kegiatan budaya dan acara sekolah yang menangkap ekspresi peserta secara natural dan informatif.",
    tools: ["Fotografi Acara", "CapCut", "Editing Foto"]
  }
];

const TOOLS = [
  { icon: "images/tools/capcut.svg", name: "CapCut", role: "Video & Reels Editing" },
  { icon: "images/tools/canva.svg", name: "Canva", role: "Poster & Layout Grafis" },
  { icon: "images/tools/photoshop.svg", name: "Photoshop", role: "Retouch & Editing Foto" },
  { icon: "images/tools/vscode.svg", name: "VS Code", role: "HTML, CSS & JavaScript" },
  { icon: "images/tools/html5.svg", name: "HTML5", role: "Struktur Web Semantik" },
  { icon: "images/tools/css3.svg", name: "CSS3", role: "Animasi & Efek 3D" },
  { icon: "images/tools/javascript.svg", name: "JavaScript", role: "Interaktivitas Web" },
  { icon: "images/tools/fotografi.svg", name: "Fotografi", role: "Acara & Arsitektur" }
];

const ROLES = [
  "Pelajar SMK & Desainer Visual",
  "Fotografer Acara",
  "Pecinta Budaya Jawa",
  "Pembelajar Web Interaktif"
];

const TRACKS = [
  {
    title: "Danger Line",
    artist: "Avenged Sevenfold",
    file: "audio/danger-line.mp3",
    duration: "05:28",
    seconds: 328,
    tempoMs: 520,
    // Motif progresi D minor (Dm - Bb - C - A)
    notes: [293.66, 349.23, 440.0, 349.23, 233.08, 293.66, 349.23, 261.63, 329.63, 392.0, 220.0, 277.18]
  },
  {
    title: "Helena",
    artist: "My Chemical Romance",
    file: "audio/helena.mp3",
    duration: "03:22",
    seconds: 202,
    tempoMs: 420,
    // Motif progresi E minor / C - G - D
    notes: [329.63, 392.0, 493.88, 392.0, 261.63, 329.63, 392.0, 293.66, 369.99, 440.0, 329.63, 493.88]
  }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ==========================================================================
// 1. Layar Loading Awal
// ==========================================================================
function initLoader() {
  const loadEl = $("#load");
  const pcEl = $("#pc");
  const pbEl = $("#pb");

  if (!loadEl || !pcEl || !pbEl) {
    document.body.classList.add("go");
    initTyping();
    return;
  }

  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.ceil(Math.random() * 11));
    pcEl.textContent = progress;
    pbEl.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        loadEl.classList.add("done");
        document.body.classList.add("go");
        $$(".hero .rv").forEach((el) => el.classList.add("show"));
        initTyping();
      }, 280);
    }
  }, 55);
}

// ==========================================================================
// 2. Efek Mengetik di Hero
// ==========================================================================
function initTyping() {
  const target = $("#ty");
  if (!target) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function step() {
    const word = ROLES[roleIndex];
    charIndex += isDeleting ? -1 : 1;
    target.textContent = word.slice(0, charIndex);

    let delay = isDeleting ? 35 : 70;
    if (!isDeleting && charIndex === word.length) {
      isDeleting = true;
      delay = 1500;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      delay = 300;
    }

    setTimeout(step, delay);
  }

  step();
}

// ==========================================================================
// 3. Latar Belakang 3D Canvas (Partikel & Kristal Kawung 3D)
// ==========================================================================
function initCanvas3D() {
  const canvas = $("#cv");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let cachedScrollY = window.scrollY;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener(
    "scroll",
    () => {
      cachedScrollY = window.scrollY;
    },
    { passive: true }
  );

  window.addEventListener("pointermove", (event) => {
    targetMouseX = (event.clientX / Math.max(1, width) - 0.5) * 2;
    targetMouseY = (event.clientY / Math.max(1, height) - 0.5) * 2;
  });

  // Partikel 3D tersebar di ruang (x, y, z)
  const stars = Array.from({ length: 58 }, () => ({
    x: (Math.random() - 0.5) * 1600,
    y: (Math.random() - 0.5) * 1200,
    z: Math.random() * 900 + 120,
    r: Math.random() * 2.2 + 0.8,
    speed: Math.random() * 0.45 + 0.15,
    gold: Math.random() > 0.45
  }));

  // 2 objek oktahedron wireframe 3D lembut di latar belakang
  const shapes = [
    { cx: -340, cy: -160, cz: 460, size: 78, rx: 0.4, ry: 0.2, vx: 0.004, vy: 0.006 },
    { cx: 360, cy: 190, cz: 520, size: 95, rx: 0.8, ry: 0.5, vx: -0.003, vy: 0.005 }
  ];

  const octaVerts = [
    [0, -1, 0],
    [1, 0, 0],
    [0, 0, 1],
    [-1, 0, 0],
    [0, 0, -1],
    [0, 1, 0]
  ];
  const octaEdges = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [5, 1], [5, 2], [5, 3], [5, 4],
    [1, 2], [2, 3], [3, 4], [4, 1]
  ];

  function projectPoint(x, y, z) {
    const fov = 560;
    const scale = fov / Math.max(80, fov + z);
    return {
      x: width / 2 + (x - mouseX * 45) * scale,
      y: height / 2 + (y - mouseY * 35) * scale,
      scale
    };
  }

  function rotateVertex([x, y, z], rx, ry) {
    // Rotasi sumbu Y
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    // Rotasi sumbu X
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    return [x1, y2, z2];
  }

  function renderFrame() {
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    ctx.clearRect(0, 0, width, height);

    // Gambar partikel 3D
    for (const s of stars) {
      s.y -= s.speed;
      s.z -= s.speed * 0.35;
      if (s.y < -650 || s.z < 60) {
        s.y = 650;
        s.z = 920;
        s.x = (Math.random() - 0.5) * 1600;
      }

      const p = projectPoint(s.x, s.y, s.z);
      const alpha = Math.max(0.12, Math.min(0.55, p.scale * 0.65));
      ctx.fillStyle = s.gold
        ? `rgba(154, 116, 36, ${alpha})`
        : `rgba(139, 99, 80, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, s.r * p.scale * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gambar wireframe 3D halus (ikut merespons scroll + kursor)
    const scrollAngle = cachedScrollY * 0.0007;
    for (const shape of shapes) {
      shape.rx += shape.vx;
      shape.ry += shape.vy;

      const projected = octaVerts.map((v) => {
        const [rx, ry, rz] = rotateVertex(
          v,
          shape.rx + mouseY * 0.35 + scrollAngle,
          shape.ry + mouseX * 0.35 + scrollAngle * 1.2
        );
        return projectPoint(
          shape.cx + rx * shape.size,
          shape.cy + ry * shape.size,
          shape.cz + rz * shape.size
        );
      });

      ctx.strokeStyle = "rgba(154, 116, 36, 0.16)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (const [a, b] of octaEdges) {
        ctx.moveTo(projected[a].x, projected[a].y);
        ctx.lineTo(projected[b].x, projected[b].y);
      }
      ctx.stroke();
    }

    requestAnimationFrame(renderFrame);
  }

  if (!prefersReducedMotion()) {
    renderFrame();
  }
}

// ==========================================================================
// 4. Lanyard & ID Card 3D dengan Fisika Pegas (Drag, Swing & Flip)
// ==========================================================================
function initLanyard3D() {
  const rig = $("#lanyard-rig");
  const card = $("#id-card");
  const flipBtn = $("#flip-card-btn");
  if (!rig || !card) return;

  let isDragging = false;
  let movedDuringDrag = false;
  let startX = 0;
  let startY = 0;

  let swingZ = 0;
  let swingVelZ = 0;
  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let flipAngle = 0;
  let targetFlipAngle = 0;

  function toggleFlip() {
    targetFlipAngle = targetFlipAngle === 0 ? 180 : 0;
    swingVelZ += targetFlipAngle === 180 ? 2.8 : -2.8;
    if (prefersReducedMotion()) {
      flipAngle = targetFlipAngle;
      updateCardTransform();
    }
  }

  function updateCardTransform() {
    card.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${(
      tiltY + flipAngle
    ).toFixed(2)}deg)`;
  }

  rig.addEventListener("pointerdown", (event) => {
    isDragging = true;
    movedDuringDrag = false;
    startX = event.clientX;
    startY = event.clientY;
    card.classList.add("dragging");
    rig.setPointerCapture(event.pointerId);
  });

  rig.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const py = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    card.style.setProperty("--mx", `${Math.max(0, Math.min(100, px))}%`);
    card.style.setProperty("--my", `${Math.max(0, Math.min(100, py))}%`);

    if (isDragging) {
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        movedDuringDrag = true;
      }

      swingZ = Math.max(-22, Math.min(22, dx * 0.14));
      targetTiltY = Math.max(-35, Math.min(35, dx * 0.28));
      targetTiltX = Math.max(-22, Math.min(22, -dy * 0.18));
      return;
    }

    // Efek hover 3D ringan saat tidak drag
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    targetTiltY = nx * 22;
    targetTiltX = -ny * 16;
  });

  function endDrag(event) {
    if (!isDragging) return;
    isDragging = false;
    card.classList.remove("dragging");

    if (!movedDuringDrag) {
      toggleFlip();
    } else {
      swingVelZ = -swingZ * 0.18;
    }

    targetTiltX = 0;
    targetTiltY = 0;

    if (event && rig.hasPointerCapture(event.pointerId)) {
      rig.releasePointerCapture(event.pointerId);
    }
  }

  rig.addEventListener("pointerup", endDrag);
  rig.addEventListener("pointercancel", endDrag);
  rig.addEventListener("pointerleave", () => {
    if (!isDragging) {
      targetTiltX = 0;
      targetTiltY = 0;
    }
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFlip();
    }
  });

  if (flipBtn) {
    flipBtn.addEventListener("click", toggleFlip);
  }

  // Loop fisika ayunan pegas + napas lembut
  let t = 0;
  function animateLanyard() {
    t += 0.025;
    if (!isDragging) {
      const idleSwing = Math.sin(t) * 1.6;
      const springForce = (idleSwing - swingZ) * 0.065;
      swingVelZ = (swingVelZ + springForce) * 0.88;
      swingZ += swingVelZ;
    }

    tiltX += (targetTiltX - tiltX) * 0.14;
    tiltY += (targetTiltY - tiltY) * 0.14;
    flipAngle += (targetFlipAngle - flipAngle) * 0.12;

    rig.style.transform = `rotateZ(${swingZ.toFixed(2)}deg)`;
    updateCardTransform();

    requestAnimationFrame(animateLanyard);
  }

  if (!prefersReducedMotion()) {
    animateLanyard();
  }
}

// ==========================================================================
// 5. Efek 3D Tilt pada Kartu-Kartu Kaca
// ==========================================================================
function bindTiltToElement(el) {
  if (!el || el.dataset.tiltBound === "1" || prefersReducedMotion()) return;
  el.dataset.tiltBound = "1";

  el.addEventListener("pointermove", (event) => {
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const y = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rx = (-y * 10).toFixed(2);
    const ry = (x * 12).toFixed(2);
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015, 1.015, 1.015)`;
  });

  el.addEventListener("pointerleave", () => {
    el.style.transform = "";
  });
}

function initTiltCards() {
  $$(".tilt-card").forEach(bindTiltToElement);
}

// ==========================================================================
// 6. Render Skill Bars, Proyek, & Tools
// ==========================================================================
function renderSkills() {
  const barsContainer = $("#bars");
  if (!barsContainer) return;

  barsContainer.innerHTML = SKILLS.map(
    ({ name, value }) => `
      <div class="bar">
        <label>${name}<span>${value}%</span></label>
        <i><b data-v="${value}"></b></i>
      </div>`
  ).join("");
}

function renderProjects() {
  const gridContainer = $("#grid");
  if (!gridContainer) return;

  gridContainer.innerHTML = WORKS.map(
    (work, index) => {
      const delayClass = index % 3 === 1 ? " d1" : index % 3 === 2 ? " d2" : "";
      return `
      <article class="glass-card project-card tilt-card rv${delayClass}">
        <div class="project-thumb" data-open="${index}" role="button" tabindex="0" aria-label="Lihat detail ${work.title}">
          <img src="${work.src}" alt="${work.title}" loading="lazy" decoding="async">
          <span class="project-tag">${work.category}</span>
        </div>
        <div class="project-body">
          <h3>${work.title}</h3>
          <p>${work.description}</p>
          <div class="project-foot">
            <span class="tool-mini">${work.tools[0]}</span>
            <button type="button" class="btn btn-glass btn-sm" data-open="${index}">
              Details <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>`;
    }
  ).join("");

  $$("#grid .tilt-card").forEach(bindTiltToElement);
}

function renderTools() {
  const toolsContainer = $("#tools-grid");
  if (!toolsContainer) return;

  toolsContainer.innerHTML = TOOLS.map(
    ({ icon, name, role }) => `
      <div class="glass-card tool-tile tilt-card">
        <div class="tool-logo">
          <img src="${icon}" alt="Logo ${name}" loading="lazy" decoding="async">
        </div>
        <strong>${name}</strong>
        <span>${role}</span>
      </div>`
  ).join("");

  $$("#tools-grid .tilt-card").forEach(bindTiltToElement);
}

// ==========================================================================
// 7. Tab Portofolio & Modal Detail Karya
// ==========================================================================
function initTabs() {
  const tabButtons = $$(".tab-btn");
  const panels = $$(".tab-panel");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.tab;

      tabButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("on", active);
        btn.setAttribute("aria-selected", String(active));
      });

      panels.forEach((panel) => {
        const show = panel.id === `panel-${target}`;
        panel.classList.toggle("on", show);
        panel.hidden = !show;
      });
    });
  });
}

function initProjectModal() {
  const grid = $("#grid");
  const modal = $("#lb");
  const backBtn = $("#modal-back");
  const backdrop = $("#modal-close-bg");

  if (!grid || !modal) return;

  const titleEl = $("#modal-title");
  const catEl = $("#modal-category");
  const descEl = $("#modal-desc");
  const toolsEl = $("#modal-tools");
  const imgEl = $("#modal-img");

  function openModal(index) {
    const work = WORKS[index];
    if (!work) return;

    catEl.textContent = work.category;
    titleEl.textContent = work.title;
    descEl.textContent = work.description;
    imgEl.src = work.src;
    imgEl.alt = work.title;
    toolsEl.innerHTML = work.tools
      .map((tool) => `<span class="tech-badge">${tool}</span>`)
      .join("");

    modal.classList.add("on");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    backBtn?.focus();
  }

  function closeModal() {
    modal.classList.remove("on");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open]");
    if (!trigger) return;
    openModal(Number(trigger.dataset.open));
  });

  grid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const trigger = event.target.closest("[data-open]");
    if (!trigger) return;
    event.preventDefault();
    openModal(Number(trigger.dataset.open));
  });

  backBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("on")) {
      closeModal();
    }
  });
}

// ==========================================================================
// 8. Scroll Observer (Reveal, Nav Aktif, Skill Bars & Counter)
// ==========================================================================
function animateCounter(el) {
  if (el.dataset.counted === "1") return;
  el.dataset.counted = "1";

  const target = Number(el.dataset.count || 0);
  if (prefersReducedMotion()) {
    el.textContent = target;
    return;
  }

  let current = 0;
  const stepTime = Math.max(40, Math.floor(650 / Math.max(1, target)));
  const timer = setInterval(() => {
    current += 1;
    el.textContent = current;
    if (current >= target) {
      clearInterval(timer);
    }
  }, stepTime);
}

function initSmoothScroll() {
  const isTouchOnly = window.matchMedia("(pointer: coarse)").matches;
  if (prefersReducedMotion() || isTouchOnly) return;

  document.documentElement.classList.add("smooth-js");

  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let isAnimating = false;
  let lastTime = 0;
  let activeSpeed = 11;

  const getMaxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const clampY = (y) => Math.max(0, Math.min(getMaxScroll(), y));

  function tick(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const factor = 1 - Math.exp(-activeSpeed * dt);
    const diff = targetY - currentY;
    currentY += diff * factor;

    if (Math.abs(diff) < 0.25) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      isAnimating = false;
      lastTime = 0;
      return;
    }

    window.scrollTo(0, currentY);
    requestAnimationFrame(tick);
  }

  function startScrollAnim(speed = 11) {
    activeSpeed = speed;
    if (!isAnimating) {
      isAnimating = true;
      lastTime = 0;
      requestAnimationFrame(tick);
    }
  }

  window.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey || event.metaKey) return;
      if (document.body.style.overflow === "hidden") return;

      const innerScrollable = event.target.closest(
        ".track-list, .comments-list, .modal-panel"
      );
      if (innerScrollable && innerScrollable.scrollHeight > innerScrollable.clientHeight) {
        return;
      }

      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      event.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }

      const multiplier =
        event.deltaMode === 1 ? 36 : event.deltaMode === 2 ? window.innerHeight : 1;
      const rawDelta = event.deltaY * multiplier;
      const boost = Math.abs(rawDelta) >= 45 ? 1.18 : 1;
      targetY = clampY(targetY + rawDelta * boost);
      startScrollAnim(11.5);
    },
    { passive: false }
  );

  // Sinkronkan jika user menggeser scrollbar atau menekan tombol keyboard
  window.addEventListener(
    "scroll",
    () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true }
  );

  // Smooth scroll untuk klik link navigasi (#about, #portfolio, dll.)
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    const targetEl = document.querySelector(hash);
    if (!targetEl) return;

    event.preventDefault();
    currentY = window.scrollY;
    const offset = hash === "#home" ? 0 : 88;
    const destY = targetEl.getBoundingClientRect().top + window.scrollY - offset;
    targetY = clampY(destY);
    startScrollAnim(7.5);
    history.replaceState(null, "", hash);
  });
}

function initScrollAnimations() {
  const navLinks = $$(".nav-link");
  const sections = $$("main section");
  const revealEls = $$(".rv");
  const glow1 = $(".bg-glow-1");
  const glow2 = $(".bg-glow-2");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");

        if (entry.target.classList.contains("stat-card")) {
          const numEl = entry.target.querySelector(".stat-num");
          if (numEl) animateCounter(numEl);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle("on", link.hash === `#${entry.target.id}`);
        });

        if (entry.target.id === "about") {
          $$(".bar b").forEach((bar) => {
            bar.style.width = `${bar.dataset.v}%`;
          });
          $$(".stat-num").forEach(animateCounter);
        }
      });
    },
    { threshold: 0.22 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // Parallax lembut pada ambient glow saat scroll
  if (!prefersReducedMotion() && (glow1 || glow2)) {
    let glowY = 0;
    let parallaxTicking = false;

    const updateGlow = () => {
      parallaxTicking = false;
      glowY += (window.scrollY - glowY) * 0.12;
      if (glow1) {
        glow1.style.transform = `translate3d(0, ${(glowY * 0.08).toFixed(1)}px, 0)`;
      }
      if (glow2) {
        glow2.style.transform = `translate3d(0, ${(-glowY * 0.06).toFixed(1)}px, 0)`;
      }
      if (Math.abs(window.scrollY - glowY) > 0.5) {
        parallaxTicking = true;
        requestAnimationFrame(updateGlow);
      }
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!parallaxTicking) {
          parallaxTicking = true;
          requestAnimationFrame(updateGlow);
        }
      },
      { passive: true }
    );
  }
}

// ==========================================================================
// 9. Pemutar Musik (MP3 Lokal / Folder audio/ + Fallback Synth Web Audio)
// ==========================================================================
function initMusicPlayer() {
  const trackListEl = $("#track-list");
  const playBtn = $("#player-play");
  const navSoundBtn = $("#sound-toggle");
  const titleEl = $("#track-title");
  const artistEl = $("#track-artist");
  const timeEl = $("#player-time");
  const durationEl = $("#player-duration");
  const fillEl = $("#player-fill");
  const sourceEl = $("#player-source");
  const pickerEl = $("#mp3-picker");

  if (!trackListEl || !playBtn) return;

  let currentIndex = 0;
  let isPlaying = false;
  let usingMp3 = false;
  let elapsed = 0;
  let audioCtx = null;
  let noteTimer = null;
  let progressTimer = null;
  let noteStep = 0;

  const audioEl = new Audio();
  audioEl.preload = "none";

  function formatTime(sec) {
    const safeSec = Math.max(0, Number.isFinite(sec) ? sec : 0);
    const mins = Math.floor(safeSec / 60);
    const secs = Math.floor(safeSec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function renderTrackList() {
    trackListEl.innerHTML = TRACKS.map(
      (track, index) => `
        <li class="track-item ${index === currentIndex ? "active" : ""}" data-track="${index}">
          <span>${index + 1}. ${track.title} — ${track.artist}</span>
          <small>${track.duration}</small>
        </li>`
    ).join("");
  }

  function updateTrackUI() {
    const track = TRACKS[currentIndex];
    const totalSec =
      usingMp3 && Number.isFinite(audioEl.duration) && audioEl.duration > 0
        ? audioEl.duration
        : track.seconds;
    const currentSec = usingMp3 ? audioEl.currentTime : elapsed;

    titleEl.textContent = track.title;
    artistEl.textContent = track.artist;
    durationEl.textContent =
      usingMp3 && Number.isFinite(audioEl.duration) && audioEl.duration > 0
        ? formatTime(audioEl.duration)
        : track.duration;
    timeEl.textContent = formatTime(currentSec);
    fillEl.style.width = `${Math.min(100, (currentSec / Math.max(1, totalSec)) * 100)}%`;
    playBtn.textContent = isPlaying ? "❚❚" : "▶";

    if (navSoundBtn) {
      navSoundBtn.classList.toggle("playing", isPlaying);
      navSoundBtn.setAttribute("aria-pressed", String(isPlaying));
    }

    renderTrackList();
  }

  function playSoftNote() {
    if (!audioCtx) return;
    const track = TRACKS[currentIndex];
    const freq = track.notes[noteStep % track.notes.length];
    noteStep += 1;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  }

  function startSynthPlayback() {
    usingMp3 = false;
    audioEl.pause();

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass && !audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const track = TRACKS[currentIndex];
    isPlaying = true;
    noteStep = 0;
    playSoftNote();

    clearInterval(noteTimer);
    clearInterval(progressTimer);

    noteTimer = setInterval(playSoftNote, track.tempoMs || 500);
    progressTimer = setInterval(() => {
      elapsed += 1;
      if (elapsed >= track.seconds) {
        elapsed = 0;
        currentIndex = (currentIndex + 1) % TRACKS.length;
        startPlayback();
        return;
      }
      updateTrackUI();
    }, 1000);

    if (sourceEl) {
      sourceEl.textContent = "Mode synth instrumen (taruh MP3 di audio/ atau klik + Pilih MP3)";
    }
    updateTrackUI();
  }

  function startPlayback() {
    const track = TRACKS[currentIndex];
    const src = track.customUrl || track.file;

    clearInterval(noteTimer);
    clearInterval(progressTimer);

    if (audioEl.getAttribute("data-src") !== src) {
      audioEl.src = src;
      audioEl.setAttribute("data-src", src);
    }

    audioEl
      .play()
      .then(() => {
        usingMp3 = true;
        isPlaying = true;
        if (sourceEl) {
          sourceEl.textContent = `Memutar MP3: ${track.title} – ${track.artist}`;
        }
        updateTrackUI();
      })
      .catch(() => {
        startSynthPlayback();
      });
  }

  function stopPlayback() {
    isPlaying = false;
    audioEl.pause();
    clearInterval(noteTimer);
    clearInterval(progressTimer);
    updateTrackUI();
  }

  function togglePlay() {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  audioEl.addEventListener("timeupdate", () => {
    if (usingMp3) updateTrackUI();
  });

  audioEl.addEventListener("ended", () => {
    elapsed = 0;
    currentIndex = (currentIndex + 1) % TRACKS.length;
    startPlayback();
  });

  playBtn.addEventListener("click", togglePlay);
  navSoundBtn?.addEventListener("click", togglePlay);

  trackListEl.addEventListener("click", (event) => {
    const item = event.target.closest("[data-track]");
    if (!item) return;
    currentIndex = Number(item.dataset.track);
    elapsed = 0;
    startPlayback();
  });

  pickerEl?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const track = TRACKS[currentIndex];
    if (track.customUrl) {
      URL.revokeObjectURL(track.customUrl);
    }
    track.customUrl = URL.createObjectURL(file);
    elapsed = 0;
    startPlayback();
    pickerEl.value = "";
  });

  updateTrackUI();
}

// ==========================================================================
// 10. Form Kontak & Kolom Komentar Interaktif
// ==========================================================================
function initContactAndComments() {
  const contactForm = $("#contact-form");
  const contactStatus = $("#contact-status");
  const commentForm = $("#comment-form");
  const commentsList = $("#comments-list");
  const commentCount = $("#comment-count");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#contact-name")?.value.trim() || "Teman";
    contactStatus.textContent = `Terima kasih ${name}! Pesan Anda telah dicatat. Anda juga dapat menghubungi @arhamelfanaaa_12 di Instagram.`;
    contactForm.reset();
  });

  if (!commentForm || !commentsList) return;

  const STORAGE_KEY = "arham_portfolio_comments_v1";
  const defaultComments = [
    {
      name: "@arhamelfanaaa_12",
      time: "Pembuat",
      text: "Selamat datang di portofolio 3D saya! Silakan lihat karya dan tinggalkan kesan di sini."
    }
  ];

  function loadComments() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultComments;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : defaultComments;
    } catch {
      return defaultComments;
    }
  }

  function saveComments(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan jika penyimpanan browser dibatasi
    }
  }

  function renderComments(items) {
    commentsList.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "comment-item";

      const head = document.createElement("div");
      head.className = "comment-head";

      const author = document.createElement("strong");
      author.textContent = item.name;

      const time = document.createElement("small");
      time.textContent = item.time;

      const body = document.createElement("p");
      body.textContent = item.text;

      head.append(author, time);
      card.append(head, body);
      commentsList.append(card);
    });

    if (commentCount) {
      commentCount.textContent = String(items.length);
    }
  }

  let comments = loadComments();
  renderComments(comments);

  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = $("#comment-name");
    const msgInput = $("#comment-msg");
    const name = nameInput?.value.trim();
    const text = msgInput?.value.trim();

    if (!name || !text) return;

    comments = [
      {
        name,
        time: "Baru saja",
        text
      },
      ...comments
    ];

    saveComments(comments);
    renderComments(comments);
    commentForm.reset();
  });
}

// ==========================================================================
// Inisialisasi Semua Fitur
// ==========================================================================
renderSkills();
renderProjects();
renderTools();
initTabs();
initProjectModal();
initLanyard3D();
initTiltCards();
initCanvas3D();
initSmoothScroll();
initScrollAnimations();
initMusicPlayer();
initContactAndComments();
initLoader();

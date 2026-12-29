/* =========================================================================
   EcoSchool Quest — Interactive 2.5D School World & Mini-Game Engine
   ========================================================================= */

(function () {
  "use strict";

  const C = window.ECO_CONTENT;
  const SAVE_KEY = "ecoschool_quest_save_v1";

  // ================= STATE =================
  const defaultState = () => ({
    playerName: "Gita",
    avatarId: "gita",
    xp: 0,
    stars: 0,
    streak: 0,
    maxStreak: 0,
    muted: false,
    musicOn: true,
    songIdx: 0,
    collectedTrash: [],
    completedZones: { z1: false, z2: false, z3: false, z4: false, z5: false },
    badges: [],
    zoneScores: { z1: 0, z2: 0, z3: 0, z4: 0, z5: 0 },
    bestEvalScore: 0
  });

  let state = loadState();
  let inWorld = false;
  let activeModal = null; // null | 'z1' | 'z2' | 'z3' | 'z4' | 'z5' | 'guide' | 'badges'
  let zoneKeyHandler = null;
  let toastTimer = null;

  // Player position normalized (0..1) on the schoolyard canvas
  const player = {
    x: 0.50,
    y: 0.58,
    tx: 0.50,
    ty: 0.58,
    facing: 1,
    moving: false,
    walkPhase: 0,
    bounce: 0
  };

  const keys = { up: false, down: false, left: false, right: false };
  let clickRipple = null;
  let floatingTexts = [];
  let sparkles = [];
  let nearbyZone = null;

  // 5 Interactive Zones on the Schoolyard Map
  const ZONES = [
    {
      id: "z1",
      title: "Bank Sampah Ajaib",
      sub: "Lv.1 • IPAS 3R",
      emoji: "♻️",
      npc: "🤖 EcoBot",
      x: 0.19,
      y: 0.44,
      color: "#16a34a",
      glow: "#4ade80"
    },
    {
      id: "z2",
      title: "Taman & Energi Hijau",
      sub: "Lv.2 • Alam & Hemat",
      emoji: "🌿",
      npc: "🧑‍🌾 Pak Kebun",
      x: 0.19,
      y: 0.75,
      color: "#0d9488",
      glow: "#2dd4bf"
    },
    {
      id: "z3",
      title: "Koridor Tata Tertib",
      sub: "Lv.3 • Pancasila",
      emoji: "🚦",
      npc: "👩‍🏫 Bu Maya",
      x: 0.81,
      y: 0.44,
      color: "#0284c7",
      glow: "#38bdf8"
    },
    {
      id: "z4",
      title: "Festival Sekolah Hijau",
      sub: "Lv.4 • Arena Bos",
      emoji: "⚡",
      npc: "👾 Monster Sampah",
      x: 0.81,
      y: 0.75,
      color: "#7c3aed",
      glow: "#c084fc"
    },
    {
      id: "z5",
      title: "Akademi Evaluasi IV",
      sub: "Lv.5 • 10 Soal Resmi",
      emoji: "🎓",
      npc: "🦉 Prof. Hijau",
      x: 0.50,
      y: 0.76,
      color: "#ea580c",
      glow: "#fbbf24"
    }
  ];

  // Collectible trash lying around the schoolyard at the start
  const WORLD_TRASH = [
    { id: "t1", x: 0.35, y: 0.55, emoji: "🥤", name: "Gelas Plastik" },
    { id: "t2", x: 0.65, y: 0.55, emoji: "📄", name: "Kertas Bekas" },
    { id: "t3", x: 0.35, y: 0.74, emoji: "🍌", name: "Kulit Pisang" },
    { id: "t4", x: 0.65, y: 0.74, emoji: "🥫", name: "Kaleng Bekas" },
    { id: "t5", x: 0.36, y: 0.39, emoji: "🍂", name: "Daun Kering" }
  ];

  // Ambient butterflies & clouds
  const clouds = [
    { x: 0.1, y: 0.08, s: 1.0, v: 0.009 },
    { x: 0.45, y: 0.06, s: 0.82, v: 0.007 },
    { x: 0.8, y: 0.10, s: 1.15, v: 0.011 }
  ];
  const butterflies = Array.from({ length: 7 }, (_, i) => ({
    baseX: 0.12 + (i * 0.13) % 0.78,
    baseY: 0.36 + (i % 3) * 0.19,
    phase: i * 1.4,
    color: ["#f472b6", "#fde047", "#38bdf8", "#a78bfa", "#fb923c"][i % 5]
  }));

  // ================= DOM REFS =================
  const titleScreen = document.getElementById("titleScreen");
  const gameWorld = document.getElementById("gameWorld");
  const canvas = document.getElementById("worldCanvas");
  const ctx = canvas.getContext("2d");
  const confettiCanvas = document.getElementById("confettiCanvas");
  const cctx = confettiCanvas.getContext("2d");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalCard = document.getElementById("modalCard");
  const enterZoneBtn = document.getElementById("enterZoneBtn");
  const worldHint = document.getElementById("worldHint");
  const toastBox = document.getElementById("toastBox");

  // ================= AUDIO ENGINE (Web Audio API) =================
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, dur = 0.12, type = "triangle", gain = 0.08, delay = 0) {
    if (state.muted) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  const sfx = {
    click: () => playTone(540, 0.07, "sine", 0.06),
    pickup: () => {
      playTone(660, 0.09, "triangle", 0.09, 0);
      playTone(880, 0.12, "triangle", 0.09, 0.06);
      playTone(1175, 0.16, "sine", 0.08, 0.12);
    },
    correct: () => {
      playTone(523, 0.1, "triangle", 0.09, 0);
      playTone(659, 0.1, "triangle", 0.09, 0.07);
      playTone(784, 0.16, "sine", 0.1, 0.14);
    },
    wrong: () => {
      playTone(260, 0.14, "sawtooth", 0.045, 0);
      playTone(200, 0.18, "sawtooth", 0.04, 0.09);
    },
    badge: () => {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.22, "triangle", 0.09, i * 0.09));
    },
    victory: () => {
      [523, 659, 784, 659, 1046].forEach((f, i) => playTone(f, 0.24, "triangle", 0.1, i * 0.11));
    }
  };

  // ================= CHEERFUL KIDS MUSIC ENGINE (Web Audio API) =================
  const NOTE_HZ = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
  };

  // 3 playful, bouncy children's melodies (original compositions, zero external audio!)
  const SONGS = [
    {
      id: "ceria",
      title: "Taman Ceria",
      bpm: 126,
      lead: [
        "C5", "E5", "G5", "E5", "A5", "G5", "E5", null,
        "F5", "A5", "G5", "F5", "E5", "D5", "C5", null,
        "G4", "C5", "E5", "D5", "F5", "A5", "G5", null,
        "E5", "D5", "C5", "D5", "E5", "G5", "C5", null
      ],
      bass: [
        "C3", null, "G3", null, "A3", null, "E3", null,
        "F3", null, "C3", null, "G3", null, "C3", null,
        "C3", null, "G3", null, "F3", null, "G3", null,
        "C3", null, "F3", null, "G3", null, "C3", null
      ]
    },
    {
      id: "petualang",
      title: "Petualang Hijau",
      bpm: 134,
      lead: [
        "G4", "B4", "D5", "G5", "E5", "D5", "B4", "D5",
        "C5", "E5", "G5", "E5", "D5", "B4", "A4", null,
        "G4", "A4", "B4", "C5", "D5", "G5", "E5", null,
        "D5", "C5", "B4", "A4", "G4", "D5", "G4", null
      ],
      bass: [
        "G3", null, "D3", null, "G3", null, "D3", null,
        "C3", null, "G3", null, "D3", null, "A3", null,
        "G3", null, "E3", null, "C3", null, "D3", null,
        "D3", null, "G3", null, "D3", null, "G3", null
      ]
    },
    {
      id: "pelangi",
      title: "Pesta Pelangi",
      bpm: 140,
      lead: [
        "F4", "A4", "C5", "F5", "E5", "D5", "C5", null,
        "Bb4", "D5", "F5", "D5", "C5", "A4", "G4", null,
        "F4", "A4", "C5", "D5", "E5", "F5", "G5", "A5",
        "G5", "F5", "E5", "D5", "C5", "G4", "F4", null
      ],
      bass: [
        "F3", null, "C3", null, "F3", null, "A3", null,
        "Bb3", null, "F3", null, "C3", null, "G3", null,
        "F3", null, "C3", null, "Bb3", null, "C3", null,
        "C3", null, "G3", null, "C3", null, "F3", null
      ]
    }
  ];

  let musicTimer = null;
  let musicStep = 0;
  let overrideSongIdx = null; // temporarily swap to Pesta Pelangi for Level 4/5

  function playMusicNote(freq, dur, type, vol) {
    if (!audioCtx || state.muted || !state.musicOn) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0008, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playWoodTick() {
    if (!audioCtx || state.muted || !state.musicOn) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1100, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.03);
    g.gain.setValueAtTime(0.016, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.035);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  function currentSong() {
    const idx = overrideSongIdx !== null ? overrideSongIdx : (state.songIdx % SONGS.length);
    return SONGS[idx];
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function startMusicLoop() {
    stopMusicLoop();
    if (!state.musicOn || state.muted) return;
    ensureAudio();
    if (!audioCtx) return;
    const song = currentSong();
    const stepMs = Math.round((60 / song.bpm / 2) * 1000);
    musicTimer = setInterval(() => {
      if (!state.musicOn || state.muted || !audioCtx || audioCtx.state !== "running") return;
      const i = musicStep % song.lead.length;
      const ln = song.lead[i];
      const bn = song.bass[i];
      if (ln && NOTE_HZ[ln]) {
        // Warm marimba/glockenspiel combo
        playMusicNote(NOTE_HZ[ln], stepMs * 0.00145, "triangle", 0.045);
        playMusicNote(NOTE_HZ[ln] * 2, stepMs * 0.00065, "sine", 0.012);
      }
      if (bn && NOTE_HZ[bn]) {
        playMusicNote(NOTE_HZ[bn], stepMs * 0.0018, "sine", 0.038);
      }
      if (i % 2 === 1) playWoodTick();
      musicStep++;
    }, stepMs);
  }

  function updateMusicUI() {
    const btn = document.getElementById("btnMusic");
    const icon = document.getElementById("musicIcon");
    const title = document.getElementById("musicTitle");
    if (!btn || !icon || !title) return;
    const active = state.musicOn && !state.muted;
    btn.classList.toggle("playing", active);
    btn.classList.toggle("muted", !active);
    icon.textContent = active ? "🎵" : "🔕";
    title.textContent = currentSong().title;
  }

  // ================= CONFETTI =================
  let confettiParticles = [];
  function fireConfetti(count = 70) {
    const colors = ["#4ade80", "#facc15", "#38bdf8", "#fb7185", "#c084fc", "#fb923c", "#ffffff"];
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: confettiCanvas.width * (0.25 + Math.random() * 0.5),
        y: confettiCanvas.height * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 13 - 4,
        g: 0.34,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.3,
        life: 95 + Math.random() * 55
      });
    }
  }

  function updateConfetti() {
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.rot += p.vrot;
      p.life--;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.globalAlpha = Math.max(0, Math.min(1, p.life / 35));
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      cctx.restore();
      if (p.life <= 0 || p.y > confettiCanvas.height + 30) {
        confettiParticles.splice(i, 1);
      }
    }
  }

  // ================= SAVE / LOAD & PROGRESSION =================
  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        completedZones: { ...defaultState().completedZones, ...(parsed.completedZones || {}) },
        zoneScores: { ...defaultState().zoneScores, ...(parsed.zoneScores || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {}
  }

  function getAvatar() {
    return C.avatars.find((a) => a.id === state.avatarId) || C.avatars[0];
  }

  function getEcoPercent() {
    const trashScore = state.collectedTrash.length * 4; // max 20
    const zoneCount = ["z1", "z2", "z3", "z4", "z5"].filter((id) => state.completedZones[id]).length;
    return Math.min(100, trashScore + zoneCount * 16);
  }

  function getLevel() {
    return Math.floor(state.xp / 100) + 1;
  }

  function addXP(amount) {
    state.xp += amount;
    saveState();
    updateHUD();
  }

  function registerCorrect() {
    state.streak++;
    if (state.streak > state.maxStreak) state.maxStreak = state.streak;
    if (state.streak >= 5) unlockBadge("streak");
  }

  function registerWrong() {
    state.streak = 0;
  }

  function unlockBadge(badgeId) {
    if (state.badges.includes(badgeId)) return;
    state.badges.push(badgeId);
    saveState();
    const b = C.badges.find((x) => x.id === badgeId);
    if (b) {
      sfx.badge();
      showToast(`${b.emoji} Lencana Baru: ${b.name}!`);
      fireConfetti(45);
    }
  }

  function showToast(msg) {
    toastBox.textContent = msg;
    toastBox.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.add("hidden"), 3200);
  }

  function updateHUD() {
    const av = getAvatar();
    const eco = getEcoPercent();
    const lv = getLevel();
    document.getElementById("hudAvatar").textContent = av.emoji;
    document.getElementById("hudAvatar").style.background = av.bg;
    document.getElementById("hudName").textContent = state.playerName || av.name;
    document.getElementById("hudLevel").textContent = `Lv.${lv} • ${state.xp} XP`;
    document.getElementById("ecoBarFill").style.width = `${Math.max(8, eco)}%`;
    document.getElementById("ecoPercent").textContent = `${eco}%`;
    document.getElementById("hudStars").textContent = state.stars;
    document.getElementById("btnSound").textContent = state.muted ? "🔇" : "🔊";

    if (eco >= 100) {
      unlockBadge("eco100");
      worldHint.innerHTML = "🌈 <b>HEBAT 100%!</b> Semua 5 Zona Hijau Berkilau! Main lagi atau cetak rapormu di Akademi Evaluasi!";
    }

    ["z1", "z2", "z3", "z4", "z5"].forEach((id) => {
      const chip = document.querySelector(`.zone-chip[data-zone="${id}"]`);
      const mark = document.getElementById(`mark-${id}`);
      if (!chip || !mark) return;
      chip.classList.toggle("done", !!state.completedZones[id]);
      mark.textContent = state.completedZones[id] ? "✅" : "";
    });
    updateMusicUI();
  }

  // ================= UTILITY =================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function prepareQuizItem(item) {
    const correctText = item.choices[item.answer];
    const shuffled = shuffle(item.choices);
    return {
      ...item,
      choices: shuffled,
      answer: shuffled.indexOf(correctText)
    };
  }

  // ================= TITLE SCREEN SETUP =================
  function initTitleScreen() {
    const grid = document.getElementById("avatarGrid");
    const nameInput = document.getElementById("playerNameInput");
    nameInput.value = state.playerName || "";

    grid.innerHTML = C.avatars
      .map(
        (av) => `
        <button type="button" class="avatar-card ${av.id === state.avatarId ? "selected" : ""}" data-avatar="${av.id}">
          <div class="avatar-emoji" style="background:${av.bg}">${av.emoji}</div>
          <div class="avatar-name">${av.name}</div>
          <div class="avatar-role">${av.role}</div>
        </button>`
      )
      .join("");

    grid.querySelectorAll(".avatar-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        sfx.click();
        state.avatarId = btn.dataset.avatar;
        grid.querySelectorAll(".avatar-card").forEach((el) => el.classList.remove("selected"));
        btn.classList.add("selected");
        if (!nameInput.value.trim() || C.avatars.some((a) => a.name === nameInput.value.trim())) {
          const av = getAvatar();
          nameInput.value = av.name;
        }
      });
    });

    document.getElementById("startGameBtn").addEventListener("click", () => {
      ensureAudio();
      sfx.victory();
      const rawName = nameInput.value.trim();
      state.playerName = rawName || getAvatar().name;
      saveState();
      titleScreen.classList.add("hidden");
      gameWorld.classList.remove("hidden");
      inWorld = true;
      resizeCanvases();
      updateHUD();
      startMusicLoop();
      fireConfetti(35);
      showToast(`🎵 Selamat datang, ${state.playerName}! Lagu: ${currentSong().title}`);
    });

    document.getElementById("openGuideTitleBtn").addEventListener("click", () => {
      sfx.click();
      openGuideModal();
    });
  }

  // ================= WORLD RESIZE & INPUT =================
  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    confettiCanvas.width = w;
    confettiCanvas.height = h;
  }

  window.addEventListener("resize", resizeCanvases);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModal) {
      closeModal();
      return;
    }
    if (activeModal && zoneKeyHandler) {
      zoneKeyHandler(e);
      return;
    }
    if (!inWorld || activeModal) return;

    const k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") { keys.up = true; e.preventDefault(); }
    if (k === "arrowdown" || k === "s") { keys.down = true; e.preventDefault(); }
    if (k === "arrowleft" || k === "a") { keys.left = true; e.preventDefault(); }
    if (k === "arrowright" || k === "d") { keys.right = true; e.preventDefault(); }
    if ((k === "enter" || k === " ") && nearbyZone) {
      e.preventDefault();
      openZone(nearbyZone.id);
    }
  });

  window.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") keys.up = false;
    if (k === "arrowdown" || k === "s") keys.down = false;
    if (k === "arrowleft" || k === "a") keys.left = false;
    if (k === "arrowright" || k === "d") keys.right = false;
  });

  // Canvas click/tap: walk there OR enter clicked zone directly
  canvas.addEventListener("pointerdown", (e) => {
    if (!inWorld || activeModal) return;
    ensureAudio();
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    // Direct tap on a zone station? Walk & open if close!
    const clickedZone = ZONES.find((z) => Math.hypot(nx - z.x, ny - z.y) < 0.095);
    if (clickedZone) {
      sfx.click();
      player.tx = clickedZone.x;
      player.ty = clickedZone.y + 0.04;
      clickRipple = { x: clickedZone.x, y: clickedZone.y, r: 0, life: 28, color: clickedZone.glow };
      if (Math.hypot(player.x - clickedZone.x, player.y - clickedZone.y) < 0.14) {
        openZone(clickedZone.id);
      } else {
        player.autoOpenZone = clickedZone.id;
      }
      return;
    }

    player.autoOpenZone = null;
    player.tx = Math.max(0.06, Math.min(0.94, nx));
    player.ty = Math.max(0.32, Math.min(0.86, ny));
    clickRipple = { x: player.tx, y: player.ty, r: 0, life: 26, color: "#fde047" };
  });

  // On-screen D-Pad bindings
  document.querySelectorAll(".dpad-btn").forEach((btn) => {
    const dir = btn.dataset.dir;
    const start = (e) => { e.preventDefault(); ensureAudio(); keys[dir] = true; };
    const end = (e) => { e.preventDefault(); keys[dir] = false; };
    btn.addEventListener("pointerdown", start);
    btn.addEventListener("pointerup", end);
    btn.addEventListener("pointerleave", end);
    btn.addEventListener("pointercancel", end);
  });

  // HUD Buttons
  document.getElementById("btnMusic").addEventListener("click", () => {
    ensureAudio();
    state.musicOn = !state.musicOn;
    if (state.musicOn && state.muted) state.muted = false;
    saveState();
    if (state.musicOn) {
      startMusicLoop();
      sfx.click();
      showToast(`🎵 Musik Aktif: ${currentSong().title}`);
    } else {
      stopMusicLoop();
      showToast("🔕 Musik latar dijeda");
    }
    updateHUD();
  });
  document.getElementById("btnNextSong").addEventListener("click", () => {
    ensureAudio();
    overrideSongIdx = null;
    state.songIdx = (state.songIdx + 1) % SONGS.length;
    state.musicOn = true;
    if (state.muted) state.muted = false;
    saveState();
    musicStep = 0;
    startMusicLoop();
    sfx.pickup();
    updateHUD();
    showToast(`🎶 Ganti Lagu: ${currentSong().title}`);
  });
  document.getElementById("btnGuide").addEventListener("click", () => { sfx.click(); openGuideModal(); });
  document.getElementById("btnBadges").addEventListener("click", () => { sfx.click(); openBadgesModal(); });
  document.getElementById("btnSound").addEventListener("click", () => {
    state.muted = !state.muted;
    saveState();
    if (state.muted) stopMusicLoop();
    else if (state.musicOn) startMusicLoop();
    updateHUD();
    if (!state.muted) sfx.click();
  });
  document.getElementById("btnHome").addEventListener("click", () => {
    sfx.click();
    closeModal();
    inWorld = false;
    gameWorld.classList.add("hidden");
    titleScreen.classList.remove("hidden");
  });

  document.querySelectorAll(".zone-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      openZone(btn.dataset.zone);
    });
  });

  enterZoneBtn.addEventListener("click", () => {
    if (nearbyZone) openZone(nearbyZone.id);
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // ================= WORLD UPDATE LOOP =================
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (inWorld) {
      updateWorld(dt, now * 0.001);
      drawWorld(now * 0.001);
    }
    updateConfetti();
    requestAnimationFrame(loop);
  }

  function updateWorld(dt) {
    const speed = 0.28;
    let dx = 0, dy = 0;
    if (keys.left) dx -= 1;
    if (keys.right) dx += 1;
    if (keys.up) dy -= 1;
    if (keys.down) dy += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      player.x += (dx / len) * speed * dt;
      player.y += (dy / len) * speed * dt;
      player.tx = player.x;
      player.ty = player.y;
      player.autoOpenZone = null;
      if (dx !== 0) player.facing = dx > 0 ? 1 : -1;
      player.moving = true;
    } else {
      const tx = player.tx - player.x;
      const ty = player.ty - player.y;
      const dist = Math.hypot(tx, ty);
      if (dist > 0.008) {
        const step = Math.min(dist, speed * 1.15 * dt);
        player.x += (tx / dist) * step;
        player.y += (ty / dist) * step;
        if (Math.abs(tx) > 0.004) player.facing = tx > 0 ? 1 : -1;
        player.moving = true;
      } else {
        player.moving = false;
        if (player.autoOpenZone) {
          const zId = player.autoOpenZone;
          player.autoOpenZone = null;
          openZone(zId);
        }
      }
    }

    // Clamp to walkable schoolyard
    player.x = Math.max(0.06, Math.min(0.94, player.x));
    player.y = Math.max(0.32, Math.min(0.86, player.y));

    if (player.moving) {
      player.walkPhase += dt * 13;
      player.bounce = Math.abs(Math.sin(player.walkPhase)) * 6;
    } else {
      player.bounce *= 0.8;
    }

    // Clouds drift
    clouds.forEach((c) => {
      c.x += c.v * dt;
      if (c.x > 1.18) c.x = -0.18;
    });

    // Collectible trash pickup check
    WORLD_TRASH.forEach((t) => {
      if (state.collectedTrash.includes(t.id)) return;
      if (Math.hypot(player.x - t.x, player.y - t.y) < 0.055) {
        state.collectedTrash.push(t.id);
        state.stars += 1;
        addXP(15);
        sfx.pickup();
        floatingTexts.push({ x: t.x, y: t.y - 0.03, text: `+15 XP • ${t.name}!`, life: 1.4, color: "#15803d" });
        for (let i = 0; i < 10; i++) {
          sparkles.push({
            x: t.x, y: t.y,
            vx: (Math.random() - 0.5) * 0.14,
            vy: -Math.random() * 0.14 - 0.03,
            life: 0.75,
            color: i % 2 ? "#fde047" : "#4ade80"
          });
        }
        if (state.collectedTrash.length === WORLD_TRASH.length) {
          showToast("🌟 Hore! Halaman sekolah bebas sampah berserakan!");
          fireConfetti(40);
        }
      }
    });

    // Nearby zone check
    nearbyZone = ZONES.find((z) => Math.hypot(player.x - z.x, player.y - z.y) < 0.105) || null;
    if (nearbyZone && !activeModal) {
      enterZoneBtn.textContent = `${nearbyZone.emoji} Masuk: ${nearbyZone.title} (Enter)`;
      enterZoneBtn.classList.remove("hidden");
    } else {
      enterZoneBtn.classList.add("hidden");
    }

    // Update click ripple, floating text, sparkles
    if (clickRipple) {
      clickRipple.r += dt * 110;
      clickRipple.life -= dt * 45;
      if (clickRipple.life <= 0) clickRipple = null;
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      floatingTexts[i].y -= dt * 0.055;
      floatingTexts[i].life -= dt;
      if (floatingTexts[i].life <= 0) floatingTexts.splice(i, 1);
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) sparkles.splice(i, 1);
    }
  }

  // ================= WORLD RENDERER (Vibrant 2.5D Schoolyard) =================
  function drawWorld(t) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const eco = getEcoPercent(); // 0..100
    const horizonY = H * 0.27;

    // 1. Sky Gradient (brightens & turns richer with eco!)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 20);
    skyGrad.addColorStop(0, eco > 60 ? "#0284c7" : "#38bdf8");
    skyGrad.addColorStop(0.65, eco > 60 ? "#7dd3fc" : "#bae6fd");
    skyGrad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizonY + 20);

    // 2. Rainbow arc when Eco >= 60%
    if (eco >= 60) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.75, (eco - 50) / 70);
      const rbColors = ["#fb7185", "#fb923c", "#facc15", "#4ade80", "#38bdf8", "#a78bfa"];
      rbColors.forEach((col, i) => {
        ctx.beginPath();
        ctx.strokeStyle = col;
        ctx.lineWidth = Math.max(5, H * 0.012);
        ctx.arc(W * 0.5, horizonY + H * 0.06, Math.min(W, H) * 0.42 - i * 8, Math.PI, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();
    }

    // 3. Smiling Sun + Rotating Rays
    const sunX = W * 0.87;
    const sunY = H * 0.11;
    const sunR = Math.max(24, Math.min(W, H) * 0.052);
    ctx.save();
    ctx.translate(sunX, sunY);
    ctx.rotate(t * 0.25);
    ctx.strokeStyle = "rgba(253, 224, 71, 0.55)";
    ctx.lineWidth = 6;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (sunR + 6), Math.sin(a) * (sunR + 6));
      ctx.lineTo(Math.cos(a) * (sunR + 22), Math.sin(a) * (sunR + 22));
      ctx.stroke();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.fillStyle = "#fde047";
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.arc(sunX - sunR * 0.28, sunY - sunR * 0.1, 3, 0, Math.PI * 2);
    ctx.arc(sunX + sunR * 0.28, sunY - sunR * 0.1, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2.5;
    ctx.arc(sunX, sunY + sunR * 0.08, sunR * 0.3, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // 4. Drifting Fluffy Clouds
    clouds.forEach((c) => {
      const cx = c.x * W;
      const cy = c.y * H;
      const r = 18 * c.s;
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.9, cy - r * 0.35, r * 1.1, 0, Math.PI * 2);
      ctx.arc(cx + r * 1.9, cy, r * 0.9, 0, Math.PI * 2);
      ctx.fill();
    });

    // 5. Rolling Back Hills
    ctx.fillStyle = eco > 40 ? "#4ade80" : "#84cc16";
    ctx.beginPath();
    ctx.moveTo(0, horizonY + 12);
    ctx.quadraticCurveTo(W * 0.22, horizonY - 42, W * 0.48, horizonY + 4);
    ctx.quadraticCurveTo(W * 0.78, horizonY - 48, W, horizonY + 8);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // 6. Main Grass Schoolyard with Cheerful Stripes
    const grassGrad = ctx.createLinearGradient(0, horizonY, 0, H);
    grassGrad.addColorStop(0, eco > 50 ? "#4ade80" : "#a3e635");
    grassGrad.addColorStop(0.5, eco > 50 ? "#22c55e" : "#84cc16");
    grassGrad.addColorStop(1, "#16a34a");
    ctx.fillStyle = grassGrad;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    const stripeCount = 8;
    for (let i = 0; i < stripeCount; i += 2) {
      ctx.fillRect((W / stripeCount) * i, horizonY, W / stripeCount, H - horizonY);
    }

    // 7. Decorative School Fence along horizon
    ctx.fillStyle = "#fef3c7";
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 2;
    const fenceY = horizonY - 6;
    ctx.fillRect(0, fenceY + 8, W, 5);
    for (let fx = 10; fx < W; fx += 34) {
      ctx.fillRect(fx, fenceY, 8, 24);
    }

    // 8. Charming School Building (SD Nusantara Hijau)
    drawSchoolBuilding(W * 0.5, horizonY + H * 0.015, Math.min(W * 0.34, 280), Math.min(H * 0.22, 130), t);

    // 9. Winding Cream Stone Pathways connecting School & 4 Zones
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = Math.max(36, Math.min(W, H) * 0.072);
    drawPaths(W, H);
    ctx.strokeStyle = "#fef3c7";
    ctx.lineWidth = Math.max(28, Math.min(W, H) * 0.058);
    drawPaths(W, H);
    ctx.restore();

    // Central Schoolyard Plaza Circle
    const cx = W * 0.5, cy = H * 0.54;
    const plazaR = Math.max(36, Math.min(W, H) * 0.075);
    ctx.beginPath();
    ctx.fillStyle = "#fde68a";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 5;
    ctx.ellipse(cx, cy, plazaR * 1.45, plazaR * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eco emblem in center
    ctx.font = `${Math.max(24, plazaR * 0.6)}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(eco >= 100 ? "🌈" : eco >= 60 ? "🌻" : "🌱", cx, cy);

    // 10. Decorative Swaying Trees & Blooming Flowers (scale with eco!)
    const trees = [
      [0.06, 0.34], [0.12, 0.58], [0.07, 0.84],
      [0.93, 0.34], [0.89, 0.58], [0.94, 0.84],
      [0.32, 0.31], [0.68, 0.31]
    ];
    trees.forEach(([tx, ty], i) => {
      drawTree(tx * W, ty * H, Math.sin(t * 2 + i) * 3, eco > 30);
    });

    const flowerCount = 8 + Math.floor(eco / 6);
    const flowerEmojis = ["🌼", "🌸", "🌺", "🌷", "🌻"];
    ctx.font = "20px serif";
    for (let i = 0; i < flowerCount; i++) {
      const fx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
      const fy = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
      const px = (0.08 + fx * 0.84) * W;
      const py = (0.37 + fy * 0.48) * H;
      if (Math.hypot(px - cx, py - cy) < plazaR * 1.6) continue;
      const bob = Math.sin(t * 3 + i) * 2;
      ctx.fillText(flowerEmojis[i % flowerEmojis.length], px, py + bob);
    }

    // 11. Draw 4 Zone Portals
    ZONES.forEach((z) => drawZoneStation(z, W, H, t));

    // 12. Draw Collectible Scattered Trash
    WORLD_TRASH.forEach((tr, i) => {
      if (state.collectedTrash.includes(tr.id)) return;
      const px = tr.x * W;
      const py = tr.y * H + Math.sin(t * 4 + i) * 4;
      ctx.beginPath();
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.ellipse(px, tr.y * H + 14, 15, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = "rgba(254, 240, 138, 0.82)";
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.5;
      ctx.arc(px, py, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = "22px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tr.emoji, px, py + 1);
    });

    // 13. Click Ripple
    if (clickRipple) {
      ctx.beginPath();
      ctx.strokeStyle = clickRipple.color;
      ctx.globalAlpha = Math.max(0, clickRipple.life / 28);
      ctx.lineWidth = 4;
      ctx.ellipse(clickRipple.x * W, clickRipple.y * H, clickRipple.r, clickRipple.r * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // 14. Playable Player Avatar
    drawPlayer(player.x * W, player.y * H);

    // 15. Butterflies (more visible when eco grows!)
    const activeButterflies = Math.max(2, Math.floor((eco / 100) * butterflies.length));
    for (let i = 0; i < activeButterflies; i++) {
      const b = butterflies[i];
      const bx = (b.baseX + Math.sin(t * 0.9 + b.phase) * 0.04) * W;
      const by = (b.baseY + Math.cos(t * 1.5 + b.phase) * 0.025) * H;
      const flap = Math.abs(Math.sin(t * 11 + b.phase));
      ctx.save();
      ctx.translate(bx, by);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(-5, 0, 6 * flap + 2, 4, -0.3, 0, Math.PI * 2);
      ctx.ellipse(5, 0, 6 * flap + 2, 4, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 16. Sparkles
    sparkles.forEach((s) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 17. Floating Feedback Texts
    floatingTexts.forEach((ft) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, ft.life));
      ctx.font = "900 16px Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 5;
      ctx.strokeText(ft.text, ft.x * W, ft.y * H);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x * W, ft.y * H);
      ctx.restore();
    });
  }

  function drawPaths(W, H) {
    ctx.beginPath();
    ctx.moveTo(W * 0.5, H * 0.34);
    ctx.lineTo(W * 0.5, H * 0.54);
    ZONES.forEach((z) => {
      ctx.moveTo(W * 0.5, H * 0.54);
      ctx.quadraticCurveTo((W * 0.5 + z.x * W) / 2, H * 0.54, z.x * W, z.y * H);
    });
    ctx.stroke();
  }

  function drawSchoolBuilding(cx, baseY, bw, bh, t) {
    ctx.save();
    // Building shadow
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.fillRect(cx - bw / 2 - 4, baseY - 4, bw + 14, 16);

    // Walls
    ctx.fillStyle = "#fff7ed";
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(cx - bw / 2, baseY - bh * 0.7, bw, bh * 0.72, 10);
    ctx.fill();
    ctx.stroke();

    // Roof
    ctx.fillStyle = "#ef4444";
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - bw * 0.57, baseY - bh * 0.66);
    ctx.lineTo(cx, baseY - bh * 1.15);
    ctx.lineTo(cx + bw * 0.57, baseY - bh * 0.66);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // School sign
    ctx.fillStyle = "#0ea5e9";
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 72, baseY - bh * 0.62, 144, 24, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "700 12px Fredoka, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SD HIJAU CERIA", cx, baseY - bh * 0.62 + 12);

    // Door
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.roundRect(cx - 18, baseY - 38, 36, 40, [10, 10, 0, 0]);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(cx + 9, baseY - 18, 3, 0, Math.PI * 2);
    ctx.fill();

    // Windows
    const winPositions = [-bw * 0.34, -bw * 0.2, bw * 0.2, bw * 0.34];
    ctx.fillStyle = "#7dd3fc";
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2.5;
    winPositions.forEach((wx) => {
      ctx.beginPath();
      ctx.roundRect(cx + wx - 13, baseY - 40, 26, 24, 5);
      ctx.fill();
      ctx.stroke();
    });

    // Flagpole & Fluttering Merah Putih Flag
    const poleX = cx + bw * 0.5 + 26;
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(poleX, baseY + 6);
    ctx.lineTo(poleX, baseY - bh * 1.15);
    ctx.stroke();

    const wave = Math.sin(t * 5) * 3;
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(poleX + 2, baseY - bh * 1.15, 28, 10 + wave * 0.2);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(poleX + 2, baseY - bh * 1.15 + 10, 28, 10 + wave * 0.2);
    ctx.restore();
  }

  function drawTree(x, y, sway, blooming) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.14)";
    ctx.beginPath();
    ctx.ellipse(x, y + 6, 22, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#92400e";
    ctx.fillRect(x - 6, y - 22, 12, 28);

    ctx.translate(x + sway, y - 34);
    ctx.fillStyle = blooming ? "#16a34a" : "#65a30d";
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.arc(-16, 8, 18, 0, Math.PI * 2);
    ctx.arc(16, 8, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = blooming ? "#4ade80" : "#84cc16";
    ctx.beginPath();
    ctx.arc(-6, -10, 14, 0, Math.PI * 2);
    ctx.fill();
    if (blooming) {
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(12, -4, 4, 0, Math.PI * 2);
      ctx.arc(-14, 6, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawZoneStation(z, W, H, t) {
    const x = z.x * W;
    const y = z.y * H;
    const done = !!state.completedZones[z.id];
    const isNear = nearbyZone && nearbyZone.id === z.id;
    const pulse = 1 + Math.sin(t * 4 + x) * 0.08 + (isNear ? 0.12 : 0);

    ctx.save();
    // Glowing ground ring
    ctx.beginPath();
    ctx.strokeStyle = done ? "#fde047" : z.glow;
    ctx.lineWidth = isNear ? 7 : 5;
    ctx.globalAlpha = 0.72;
    ctx.ellipse(x, y + 6, 48 * pulse, 25 * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Platform base
    ctx.beginPath();
    ctx.fillStyle = z.color;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.ellipse(x, y, 42, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Floating Zone Badge Icon
    const floatY = y - 34 + Math.sin(t * 3 + z.x * 10) * 5;
    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = done ? "#f59e0b" : z.color;
    ctx.lineWidth = 4;
    ctx.arc(x, floatY, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = "28px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(z.emoji, x, floatY + 1);

    if (done) {
      ctx.font = "18px serif";
      ctx.fillText("⭐", x + 22, floatY - 18);
    }

    // Label pill
    ctx.fillStyle = done ? "#fef9c3" : "rgba(255,255,255,0.96)";
    ctx.strokeStyle = done ? "#f59e0b" : z.color;
    ctx.lineWidth = 3;
    const labelW = 148;
    ctx.beginPath();
    ctx.roundRect(x - labelW / 2, y + 18, labelW, 34, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 12px Fredoka, sans-serif";
    ctx.fillText(z.title, x, y + 30);
    ctx.fillStyle = z.color;
    ctx.font = "800 10px Nunito, sans-serif";
    ctx.fillText(done ? "✅ Selesai! (Main Lagi)" : z.sub, x, y + 44);
    ctx.restore();
  }

  function drawPlayer(x, y) {
    const av = getAvatar();
    ctx.save();
    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(x, y - player.bounce);

    // Body circle
    ctx.beginPath();
    ctx.fillStyle = av.shirt;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3.5;
    ctx.roundRect(-14, -8, 28, 22, 10);
    ctx.fill();
    ctx.stroke();

    // Head bubble with character emoji
    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = av.hat;
    ctx.lineWidth = 4;
    ctx.arc(0, -20, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = "28px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.scale(player.facing, 1);
    ctx.fillText(av.emoji, 0, -19);
    ctx.scale(player.facing, 1);

    // Player name tag
    const label = state.playerName || av.name;
    ctx.font = "800 11px Nunito, sans-serif";
    const tw = Math.max(46, ctx.measureText(label).width + 16);
    ctx.fillStyle = "rgba(15,23,42,0.78)";
    ctx.beginPath();
    ctx.roundRect(-tw / 2, -62, tw, 18, 9);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.fillText(label, 0, -53);
    ctx.restore();
  }

  // ================= MODAL HELPERS =================
  function openModal(html) {
    modalCard.innerHTML = html;
    modalOverlay.classList.remove("hidden");
    modalCard.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });
  }

  function closeModal() {
    modalOverlay.classList.add("hidden");
    activeModal = null;
    zoneKeyHandler = null;
    if (overrideSongIdx !== null) {
      overrideSongIdx = null;
      if (state.musicOn && !state.muted) startMusicLoop();
    }
    updateHUD();
  }

  function modalHeader(cls, icon, title, sub) {
    return `
      <div class="modal-header ${cls}">
        <div class="modal-title-wrap">
          <div class="modal-icon">${icon}</div>
          <div>
            <h2 class="modal-title">${title}</h2>
            <p class="modal-sub">${sub}</p>
          </div>
        </div>
        <button class="modal-close" data-close aria-label="Tutup">✕</button>
      </div>
    `;
  }

  function openZone(zoneId) {
    activeModal = zoneId;
    zoneKeyHandler = null;
    if (zoneId === "z4" || zoneId === "z5") {
      overrideSongIdx = 2; // Pesta Pelangi for Boss & Level 5!
      if (state.musicOn && !state.muted) startMusicLoop();
      updateMusicUI();
    }
    if (zoneId === "z1") runZone1();
    else if (zoneId === "z2") runZone2();
    else if (zoneId === "z3") runZone3();
    else if (zoneId === "z4") runZone4();
    else if (zoneId === "z5") runZone5();
  }

  // ================= ZONA 1: BANK SAMPAH AJAIB (Sort Arcade + IPAS Quiz) =================
  function runZone1() {
    const items = shuffle(C.trashItems).slice(0, 6);
    const quizItems = shuffle(C.zone1Quiz).map(prepareQuizItem);
    let idx = 0;
    let score = 0;
    let phase = "sort"; // sort -> quiz -> done

    function renderSort() {
      const it = items[idx];
      const pct = Math.round((idx / items.length) * 100);
      openModal(`
        ${modalHeader("z1", "♻️", "Bank Sampah Ajaib", "IPAS • Pilah Sampah & Prinsip 3R")}
        <div class="modal-body">
          <div class="npc-banner">
            <div class="npc-avatar">🤖</div>
            <div class="npc-text">
              <strong>EcoBot • Penjaga Bank Sampah</strong>
              <p>Ayo bantu aku memilah sampah ke tong yang tepat! Bisa klik tong atau tekan tombol <b>1</b>, <b>2</b>, atau <b>3</b>.</p>
            </div>
          </div>

          <div class="mini-progress">
            <span>Item ${idx + 1} / ${items.length}</span>
            <div class="pbar"><div class="pbar-fill" style="width:${pct}%"></div></div>
            <span>Skor: ${score}</span>
          </div>

          <div class="sort-stage">
            <div class="conveyor-box">
              <div class="trash-card">
                <div class="trash-emoji">${it.emoji}</div>
                <div class="trash-name">${it.name}</div>
                <div class="trash-hint">Masukkan ke tempat sampah mana ya?</div>
              </div>
            </div>

            <div class="bins-row">
              <button class="bin-btn organik" data-bin="organik">
                <span class="bin-icon">🟢</span>
                <span class="bin-title">ORGANIK</span>
                <span class="bin-desc">Sisa makanan &amp; daun</span>
                <span class="bin-key">Tombol 1</span>
              </button>
              <button class="bin-btn anorganik" data-bin="anorganik">
                <span class="bin-icon">🟡</span>
                <span class="bin-title">ANORGANIK</span>
                <span class="bin-desc">Plastik, kertas, kaleng</span>
                <span class="bin-key">Tombol 2</span>
              </button>
              <button class="bin-btn b3" data-bin="b3">
                <span class="bin-icon">🔴</span>
                <span class="bin-title">B3 BERBAHAYA</span>
                <span class="bin-desc">Baterai &amp; lampu rusak</span>
                <span class="bin-key">Tombol 3</span>
              </button>
            </div>

            <div id="z1Feedback"></div>
          </div>
        </div>
      `);

      let locked = false;
      const pick = (bin) => {
        if (locked) return;
        const fb = document.getElementById("z1Feedback");
        if (bin === it.type) {
          locked = true;
          score += 15;
          addXP(15);
          registerCorrect();
          sfx.correct();
          fb.innerHTML = `<div class="feedback-box ok">✅ Tepat sekali! ${it.fact}</div>`;
          setTimeout(() => {
            idx++;
            if (idx < items.length) renderSort();
            else {
              phase = "quiz";
              idx = 0;
              renderQuiz();
            }
          }, 1150);
        } else {
          registerWrong();
          sfx.wrong();
          fb.innerHTML = `<div class="feedback-box bad">🙈 Ups, coba lagi! Petunjuk: ${it.fact}</div>`;
        }
      };

      modalCard.querySelectorAll(".bin-btn").forEach((b) => {
        b.addEventListener("click", () => pick(b.dataset.bin));
      });
      zoneKeyHandler = (e) => {
        if (phase !== "sort") return;
        if (e.key === "1") pick("organik");
        if (e.key === "2") pick("anorganik");
        if (e.key === "3") pick("b3");
      };
    }

    function renderQuiz() {
      zoneKeyHandler = null;
      const q = quizItems[idx];
      renderQuestionModal({
        headerCls: "z1",
        icon: "♻️",
        title: "Bonus Kuis 3R!",
        sub: "IPAS • Jawab singkat biar makin jago",
        npcEmoji: "🤖",
        npcName: "EcoBot",
        npcLine: "Keren! Sekarang 2 tantangan kilat tentang 3R!",
        item: q,
        index: idx,
        total: quizItems.length,
        score,
        onCorrect: () => { score += 20; addXP(20); registerCorrect(); },
        onWrong: () => registerWrong(),
        onNext: () => {
          idx++;
          if (idx < quizItems.length) renderQuiz();
          else finishZone("z1", "Bank Sampah Ajaib", score, "sorter", "♻️");
        }
      });
    }

    renderSort();
  }

  // ================= ZONA 2: TAMAN & ENERGI HIJAU =================
  function runZone2() {
    const fixed = new Set();
    let score = 0;
    const quizItems = shuffle(C.zone2Quiz).map(prepareQuizItem);
    let qIdx = 0;

    function renderGarden() {
      const pct = Math.round((fixed.size / C.gardenPlots.length) * 100);
      openModal(`
        ${modalHeader("z2", "🌿", "Taman & Energi Hijau", "IPAS • Rawat Tanaman, Hemat Air & Listrik")}
        <div class="modal-body">
          <div class="npc-banner">
            <div class="npc-avatar">🧑‍🌾</div>
            <div class="npc-text">
              <strong>Pak Kebun • Sahabat Tumbuhan</strong>
              <p>Ayo klik semua <b>6 titik masalah</b> di taman supaya sekolah kembali hijau, hemat energi, dan sejuk!</p>
            </div>
          </div>

          <div class="mini-progress">
            <span>Diperbaiki: ${fixed.size} / ${C.gardenPlots.length}</span>
            <div class="pbar"><div class="pbar-fill" style="width:${pct}%"></div></div>
            <span>Skor: ${score}</span>
          </div>

          <div class="garden-grid">
            ${C.gardenPlots
              .map((p) => {
                const isDone = fixed.has(p.id);
                return `
                  <button class="garden-plot ${isDone ? "fixed" : ""}" data-plot="${p.id}" ${isDone ? "disabled" : ""}>
                    <div class="plot-emoji">${isDone ? p.fixedEmoji : p.brokenEmoji}</div>
                    <div class="plot-title">${isDone ? p.fixedTitle : p.brokenTitle}</div>
                    <span class="plot-action">${isDone ? "✅ Beres!" : p.actionText}</span>
                  </button>`;
              })
              .join("")}
          </div>

          <div id="z2Feedback"></div>
          ${fixed.size === C.gardenPlots.length ? `<div style="text-align:center;margin-top:14px;"><button id="toZ2Quiz" class="btn btn-teal btn-big">➡️ Lanjut ke Kuis Taman!</button></div>` : ""}
        </div>
      `);

      modalCard.querySelectorAll(".garden-plot:not(.fixed)").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = C.gardenPlots.find((x) => x.id === btn.dataset.plot);
          if (!p) return;
          fixed.add(p.id);
          score += 15;
          addXP(15);
          registerCorrect();
          sfx.pickup();
          renderGarden();
          const fb = document.getElementById("z2Feedback");
          if (fb) fb.innerHTML = `<div class="feedback-box ok">🌟 ${p.fact}</div>`;
        });
      });

      const nextBtn = document.getElementById("toZ2Quiz");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          sfx.click();
          renderQuiz();
        });
      }
    }

    function renderQuiz() {
      renderQuestionModal({
        headerCls: "z2",
        icon: "🌿",
        title: "Tantangan Alam & Energi",
        sub: "IPAS • Fotosintesis, Energi Surya & Air",
        npcEmoji: "🧑‍🌾",
        npcName: "Pak Kebun",
        npcLine: "Taman sudah mekar indah! Yuk jawab 3 pertanyaan seru ini!",
        item: quizItems[qIdx],
        index: qIdx,
        total: quizItems.length,
        score,
        onCorrect: () => { score += 20; addXP(20); registerCorrect(); },
        onWrong: () => registerWrong(),
        onNext: () => {
          qIdx++;
          if (qIdx < quizItems.length) renderQuiz();
          else finishZone("z2", "Taman & Energi Hijau", score, "gardener", "🌿");
        }
      });
    }

    renderGarden();
  }

  // ================= ZONA 3: KORIDOR TATA TERTIB (PKn) =================
  function runZone3() {
    const scenarios = shuffle(C.zone3Scenarios).map(prepareQuizItem);
    let idx = 0;
    let score = 0;

    function renderStep() {
      renderQuestionModal({
        headerCls: "z3",
        icon: "🚦",
        title: "Koridor Tata Tertib",
        sub: "Pendidikan Kewarganegaraan • Pilih Sikap Pahlawan!",
        npcEmoji: "👩‍🏫",
        npcName: "Bu Maya",
        npcLine: "Pilih tindakan terbaik sebagai warga sekolah yang taat aturan & Pancasila!",
        item: scenarios[idx],
        index: idx,
        total: scenarios.length,
        score,
        singleCol: true,
        onCorrect: () => { score += 25; addXP(25); registerCorrect(); },
        onWrong: () => registerWrong(),
        onNext: () => {
          idx++;
          if (idx < scenarios.length) renderStep();
          else finishZone("z3", "Koridor Tata Tertib", score, "citizen", "⚖️");
        }
      });
    }
    renderStep();
  }

  // ================= ZONA 4: BOSS FESTIVAL SEKOLAH HIJAU =================
  function runZone4() {
    const questions = shuffle(C.bossQuestions).map(prepareQuizItem);
    let idx = 0;
    let score = 0;
    let bossHp = questions.length;

    function renderBoss() {
      const q = questions[idx];
      const hpPct = Math.round((bossHp / questions.length) * 100);
      const bossEmoji = bossHp <= 1 ? "😵‍💫" : bossHp <= 3 ? "😨" : "👾";
      const letters = ["A", "B", "C", "D"];

      openModal(`
        ${modalHeader("z4", "⚡", "Festival Sekolah Hijau — Arena Bos!", "Gabungan IPAS & Pendidikan Kewarganegaraan")}
        <div class="modal-body">
          <div class="boss-arena">
            <div id="bossFig" class="boss-figure">${bossEmoji}</div>
            <div class="boss-hp-wrap">
              <div class="boss-name">Monster Sampah &amp; Malas (HP: ${bossHp}/${questions.length})</div>
              <div class="boss-hp-bar"><div class="boss-hp-fill" style="width:${hpPct}%"></div></div>
            </div>
            <div style="text-align:right;font-family:var(--font-display);font-size:1.1rem;">
              ⭐ ${score}
            </div>
          </div>

          <div class="quiz-stage">
            <div class="scenario-scene">
              <span class="scene-tag ${q.tag.startsWith("IPAS") ? "ipas" : ""}">${q.tag}</span>
              <div class="scene-emoji">${q.emoji}</div>
              <h3 class="scene-question">${q.q}</h3>
            </div>

            <div class="choices-grid single">
              ${q.choices
                .map(
                  (c, i) => `
                  <button class="choice-btn" data-idx="${i}">
                    <span class="choice-letter">${letters[i]}</span>
                    <span>${c}</span>
                  </button>`
                )
                .join("")}
            </div>

            <div id="bossFeedback"></div>
          </div>
        </div>
      `);

      let answered = false;
      modalCard.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          const pick = Number(btn.dataset.idx);
          const fb = document.getElementById("bossFeedback");
          if (pick === q.answer) {
            answered = true;
            btn.classList.add("correct");
            bossHp--;
            score += 30;
            addXP(30);
            registerCorrect();
            sfx.correct();
            const bf = document.getElementById("bossFig");
            if (bf) bf.classList.add("hit");
            fb.innerHTML = `<div class="feedback-box ok">💥 Serangan Super! ${q.explain}</div>`;
            setTimeout(() => {
              idx++;
              if (bossHp <= 0 || idx >= questions.length) {
                finishZone("z4", "Festival Sekolah Hijau", score, "champion", "🏆", true);
              } else {
                renderBoss();
              }
            }, 1250);
          } else {
            btn.classList.add("wrong");
            btn.disabled = true;
            registerWrong();
            sfx.wrong();
            fb.innerHTML = `<div class="feedback-box bad">🛡️ Monster menangkis! Coba pilih jawaban yang paling ramah lingkungan &amp; tertib.</div>`;
          }
        });
      });
    }

    renderBoss();
  }

  // ================= LEVEL 5: AKADEMI EVALUASI KELAS IV (10 SOAL RESMI) =================
  function runZone5() {
    const questions = C.evaluasiKelas4.slice(); // keep official numbering 1–10!
    let idx = 0;
    let firstTryScore = 0; // Official rubric: 10 points per question answered right on first try (max 100)
    let combo = 0;
    let fiftyLeft = 2;
    let hintLeft = 2;
    const results = []; // { q, firstRight }

    function renderStep() {
      const q = questions[idx];
      const letters = ["A", "B", "C", "D"];
      let attemptedWrong = false;
      let removedSet = new Set();

      const dotsHtml = questions
        .map((item, i) => {
          let cls = "";
          if (i < results.length) cls = results[i].firstRight ? "right" : "retry";
          else if (i === idx) cls = "current";
          return `<div class="eval-dot ${cls}">${item.no}</div>`;
        })
        .join("");

      openModal(`
        ${modalHeader("z5", "🎓", "Level 5 • Akademi Evaluasi Kelas IV", "Pelestarian Alam & Tanggung Jawab Warga Sekolah (10 Soal • Nilai Maks 100)")}
        <div class="modal-body">
          <div class="npc-banner">
            <div class="npc-avatar">🦉</div>
            <div class="npc-text">
              <strong>Prof. Hijau • Dewan Juri Akademi Bintang</strong>
              <p>Jawab <b>10 tantangan resmi</b> untuk meraih nilai <b>100</b>! Gunakan alat bantu <b>50:50</b> atau <b>Petunjuk</b> jika butuh bantuan.</p>
            </div>
          </div>

          <div class="eval-dots">${dotsHtml}</div>

          <div class="eval-toolbar">
            <span class="streak-badge ${combo >= 2 ? "hot" : ""}">
              ${combo >= 2 ? `🔥 Combo x${combo}!` : `⭐ Nilai Resmi: ${firstTryScore}/100`}
            </span>
            <div class="powerup-group">
              <button id="btnFifty" class="power-btn p50" ${fiftyLeft <= 0 ? "disabled" : ""}>✂️ 50:50 (${fiftyLeft})</button>
              <button id="btnHint" class="power-btn phint" ${hintLeft <= 0 ? "disabled" : ""}>💡 Petunjuk (${hintLeft})</button>
            </div>
          </div>

          <div class="quiz-stage">
            <div class="scenario-scene">
              <div>
                <span class="scene-tag ${q.mapel.includes("IPAS") && !q.mapel.includes("Pancasila") ? "ipas" : ""}">${q.mapel} • Soal ${q.no}/10</span>
                <span class="cog-badge ${q.level === "C3" ? "c3" : "c2"}">${q.level === "C3" ? "🔥 C3 • Penerapan" : "✨ C2 • Pemahaman"}</span>
              </div>
              <div class="scene-emoji">${q.emoji}</div>
              <h3 class="scene-question">${q.no}. ${q.q}</h3>
              <div style="font-size:0.78rem;font-weight:800;color:#64748b;">Topik: ${q.topic} (Bobot 10 poin)</div>
            </div>

            <div class="choices-grid single">
              ${q.choices
                .map(
                  (c, i) => `
                  <button class="choice-btn" data-idx="${i}">
                    <span class="choice-letter">${letters[i]}</span>
                    <span>${c}</span>
                  </button>`
                )
                .join("")}
            </div>

            <div id="evalHintBox"></div>
            <div id="evalFeedback"></div>
            <div id="evalNextWrap" style="text-align:center;margin-top:12px;"></div>
          </div>
        </div>
      `);

      let solved = false;
      const hintBox = document.getElementById("evalHintBox");
      const fb = document.getElementById("evalFeedback");
      const nextWrap = document.getElementById("evalNextWrap");
      const fiftyBtn = document.getElementById("btnFifty");
      const hintBtn = document.getElementById("btnHint");

      if (fiftyBtn) {
        fiftyBtn.addEventListener("click", () => {
          if (solved || fiftyLeft <= 0) return;
          const wrongIndices = q.choices
            .map((_, i) => i)
            .filter((i) => i !== q.answer && !removedSet.has(i));
          const toHide = shuffle(wrongIndices).slice(0, 2);
          toHide.forEach((i) => {
            removedSet.add(i);
            const btn = modalCard.querySelector(`.choice-btn[data-idx="${i}"]`);
            if (btn) {
              btn.disabled = true;
              btn.style.opacity = "0.35";
            }
          });
          fiftyLeft--;
          fiftyBtn.textContent = `✂️ 50:50 (${fiftyLeft})`;
          if (fiftyLeft <= 0) fiftyBtn.disabled = true;
          sfx.click();
        });
      }

      if (hintBtn) {
        hintBtn.addEventListener("click", () => {
          if (solved || hintLeft <= 0) return;
          hintLeft--;
          hintBtn.textContent = `💡 Petunjuk (${hintLeft})`;
          hintBtn.disabled = true;
          sfx.click();
          hintBox.innerHTML = `<div class="feedback-box info">💡 <b>Petunjuk Prof. Hijau:</b> ${q.hint}</div>`;
        });
      }

      modalCard.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (solved) return;
          const pick = Number(btn.dataset.idx);
          if (pick === q.answer) {
            solved = true;
            btn.classList.add("correct");
            modalCard.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
            if (fiftyBtn) fiftyBtn.disabled = true;
            if (hintBtn) hintBtn.disabled = true;

            const isFirstRight = !attemptedWrong;
            results.push({ q, firstRight: isFirstRight });
            if (isFirstRight) {
              firstTryScore += 10;
              combo++;
              addXP(20 + Math.min(15, combo * 3));
              registerCorrect();
            } else {
              combo = 0;
              addXP(8);
            }
            sfx.correct();
            fb.innerHTML = `<div class="feedback-box ok">${isFirstRight ? "🎉 Hebat! +10 Nilai Resmi!" : "✅ Nah, benar sekarang!"} ${q.explain}</div>`;
            nextWrap.innerHTML = `<button id="evalNextBtn" class="btn btn-green btn-big">${idx === questions.length - 1 ? "🏆 Lihat Nilai & Sertifikat!" : "➡️ Soal Berikutnya!"}</button>`;
            document.getElementById("evalNextBtn").addEventListener("click", () => {
              sfx.click();
              idx++;
              if (idx < questions.length) renderStep();
              else renderEvalReport();
            });
          } else {
            attemptedWrong = true;
            combo = 0;
            btn.classList.add("wrong");
            btn.disabled = true;
            registerWrong();
            sfx.wrong();
            fb.innerHTML = `<div class="feedback-box bad">🙈 Belum tepat! Coba lagi ya — <i>${q.hint}</i></div>`;
          }
        });
      });
    }

    function renderEvalReport() {
      const firstTime = !state.completedZones.z5;
      state.completedZones.z5 = true;
      state.zoneScores.z5 = Math.max(state.zoneScores.z5 || 0, firstTryScore);
      state.bestEvalScore = Math.max(state.bestEvalScore || 0, firstTryScore);
      state.stars += firstTime ? 4 : 1;
      addXP(firstTime ? 60 : 20);
      unlockBadge("eval4");
      if (firstTryScore === 100) unlockBadge("perfect100");
      saveState();
      updateHUD();
      sfx.victory();
      fireConfetti(firstTryScore >= 80 ? 120 : 70);

      const av = getAvatar();
      const predikat =
        firstTryScore >= 90
          ? "Sangat Baik (Bintang Emas)"
          : firstTryScore >= 75
          ? "Baik (Bintang Perak)"
          : firstTryScore >= 60
          ? "Cukup (Terus Semangat!)"
          : "Ayo Latihan Lagi!";

      const indicatorRows = C.evaluasiIndicators
        .map((ind) => {
          const subset = results.filter((r) => r.q.indicator === ind.id);
          const rightCount = subset.filter((r) => r.firstRight).length;
          const pts = rightCount * 10;
          return `
            <tr>
              <td><b>${ind.id}. ${ind.name}</b><br /><small style="color:#64748b">${ind.mapel} • ${ind.level}</small></td>
              <td style="text-align:center;">${rightCount}/${subset.length}</td>
              <td style="text-align:center;"><b>${pts}/${ind.bobot}</b></td>
            </tr>`;
        })
        .join("");

      const reviewHtml = results
        .map((r) => {
          const ansText = r.q.choices[r.q.answer];
          return `
            <div class="review-item ${r.firstRight ? "ok" : "miss"}">
              <b>${r.firstRight ? "✅" : "🔁"} Soal ${r.q.no} (${r.q.mapel} • ${r.q.level})</b><br />
              <span>Jawaban Benar: <b>${ansText}</b></span><br />
              <small style="color:#475569">${r.q.explain}</small>
            </div>`;
        })
        .join("");

      openModal(`
        ${modalHeader("z5", "🏆", "Rapor & Sertifikat Evaluasi Kelas IV", "Pelestarian Alam: Lingkungan Hijau & Tanggung Jawab Warga Sekolah")}
        <div class="modal-body">
          <div id="certificatePrintArea" class="certificate">
            <div class="cert-seal">${firstTryScore === 100 ? "💯🏆🌈" : "🎓⭐🌿"}</div>
            <div style="font-weight:800;font-size:0.82rem;color:#c2410c;letter-spacing:1px;">SERTIFIKAT &amp; LAPORAN EVALUASI</div>
            <h4 class="cert-heading">${predikat}</h4>
            <div class="cert-name">${av.emoji} ${state.playerName}</div>
            <p style="margin:4px 0;font-weight:700;color:#334155;">
              Nilai Evaluasi Resmi (Percobaan Pertama): <b style="font-size:1.35rem;color:#15803d;">${firstTryScore} / 100</b>
            </p>
            <div class="cert-stats">
              <span class="cert-stat">✅ Benar Pertama: ${firstTryScore / 10}/10</span>
              <span class="cert-stat">🏆 Rekor Terbaik: ${state.bestEvalScore}/100</span>
              <span class="cert-stat">🌳 Sekolah ${getEcoPercent()}% Hijau</span>
            </div>

            <table class="report-table">
              <thead>
                <tr>
                  <th>Indikator Kisi-Kisi</th>
                  <th style="text-align:center;">Benar</th>
                  <th style="text-align:center;">Skor</th>
                </tr>
              </thead>
              <tbody>${indicatorRows}</tbody>
            </table>
          </div>

          <h4 style="font-family:var(--font-display);margin:10px 0 6px;color:#0f766e;">📖 Pembahasan 10 Soal</h4>
          <div class="review-list">${reviewHtml}</div>

          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:16px;">
            <button id="printEvalBtn" class="btn btn-amber">🖨️ Cetak Rapor &amp; Sertifikat</button>
            <button id="retryEvalBtn" class="btn btn-purple">🔁 Ulangi Evaluasi</button>
            <button class="btn btn-green" data-close>🗺️ Kembali ke Sekolah</button>
          </div>
        </div>
      `);

      document.getElementById("printEvalBtn").addEventListener("click", () => window.print());
      document.getElementById("retryEvalBtn").addEventListener("click", () => {
        sfx.click();
        runZone5();
      });
    }

    renderStep();
  }

  // ================= SHARED QUESTION RENDERER =================
  function renderQuestionModal(opts) {
    const q = opts.item;
    const pct = Math.round((opts.index / opts.total) * 100);
    const letters = ["A", "B", "C", "D"];

    openModal(`
      ${modalHeader(opts.headerCls, opts.icon, opts.title, opts.sub)}
      <div class="modal-body">
        <div class="npc-banner">
          <div class="npc-avatar">${opts.npcEmoji}</div>
          <div class="npc-text">
            <strong>${opts.npcName}</strong>
            <p>${opts.npcLine}</p>
          </div>
        </div>

        <div class="mini-progress">
          <span>Tantangan ${opts.index + 1} / ${opts.total}</span>
          <div class="pbar"><div class="pbar-fill" style="width:${pct}%"></div></div>
          <span>Skor: ${opts.score}</span>
        </div>

        <div class="quiz-stage">
          <div class="scenario-scene">
            <span class="scene-tag ${q.tag.startsWith("IPAS") ? "ipas" : ""}">${q.tag}</span>
            <div class="scene-emoji">${q.emoji}</div>
            <h3 class="scene-question">${q.q}</h3>
          </div>

          <div class="choices-grid ${opts.singleCol ? "single" : ""}">
            ${q.choices
              .map(
                (c, i) => `
                <button class="choice-btn" data-idx="${i}">
                  <span class="choice-letter">${letters[i]}</span>
                  <span>${c}</span>
                </button>`
              )
              .join("")}
          </div>

          <div id="qFeedback"></div>
          <div id="qNextWrap" style="text-align:center;margin-top:12px;"></div>
        </div>
      </div>
    `);

    let done = false;
    modalCard.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (done) return;
        const pick = Number(btn.dataset.idx);
        const fb = document.getElementById("qFeedback");
        if (pick === q.answer) {
          done = true;
          btn.classList.add("correct");
          modalCard.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
          sfx.correct();
          opts.onCorrect();
          fb.innerHTML = `<div class="feedback-box ok">🎉 Benar sekali! ${q.explain}</div>`;
          document.getElementById("qNextWrap").innerHTML = `<button id="qNextBtn" class="btn btn-green">➡️ Lanjut!</button>`;
          document.getElementById("qNextBtn").addEventListener("click", () => {
            sfx.click();
            opts.onNext();
          });
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          sfx.wrong();
          opts.onWrong();
          fb.innerHTML = `<div class="feedback-box bad">💡 Belum tepat, yuk coba pilihan lain!</div>`;
        }
      });
    });
  }

  // ================= FINISH ZONE & CERTIFICATE =================
  function finishZone(zoneId, zoneName, score, badgeId, emoji, showCert = false) {
    const firstTime = !state.completedZones[zoneId];
    state.completedZones[zoneId] = true;
    state.zoneScores[zoneId] = Math.max(state.zoneScores[zoneId] || 0, score);
    if (firstTime) {
      state.stars += 3;
      addXP(40);
    } else {
      state.stars += 1;
      addXP(15);
    }
    unlockBadge(badgeId);
    saveState();
    updateHUD();
    sfx.victory();
    fireConfetti(showCert ? 110 : 65);

    const av = getAvatar();
    const eco = getEcoPercent();
    const titleEarned =
      eco >= 100
        ? "Guardian Pelangi Nusantara"
        : eco >= 75
        ? "Pahlawan Sekolah Hijau"
        : "Duta Muda Cinta Lingkungan";

    openModal(`
      ${modalHeader(zoneId, emoji, showCert ? "SELAMAT! Monster Sampah Kalah!" : `${zoneName} Selesai!`, "Sekolah jadi makin bersih, hijau, dan tertib!")}
      <div class="modal-body">
        <div class="result-box">
          <div class="result-stars">⭐⭐⭐</div>
          <h3 class="result-title">Luar Biasa, ${state.playerName}!</h3>
          <p style="font-weight:800;color:var(--ink-soft);margin:4px 0 14px;">
            Kamu berhasil meraih <b>${score} poin</b> di ${zoneName}! Kebersihan sekolah sekarang <b>${eco}%</b>!
          </p>

          ${
            showCert
              ? `
              <div id="certificatePrintArea" class="certificate">
                <div class="cert-seal">🏆🌈</div>
                <div style="font-weight:800;font-size:0.85rem;color:#0f766e;letter-spacing:1px;">SERTIFIKAT PENGHARGAAN</div>
                <h4 class="cert-heading">${titleEarned}</h4>
                <p style="margin:4px 0;font-weight:700;color:#475569;">Diberikan dengan bangga kepada:</p>
                <div class="cert-name">${av.emoji} ${state.playerName}</div>
                <p style="margin:4px 0 8px;font-weight:700;color:#334155;">
                  Telah menyelesaikan petualangan <b>EcoSchool Quest</b> (IPAS &amp; Pendidikan Kewarganegaraan)!
                </p>
                <div class="cert-stats">
                  <span class="cert-stat">⭐ ${state.stars} Bintang</span>
                  <span class="cert-stat">✨ ${state.xp} XP</span>
                  <span class="cert-stat">🏅 ${state.badges.length} Lencana</span>
                  <span class="cert-stat">🌳 Sekolah ${eco}% Hijau</span>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
                <button id="printCertBtn" class="btn btn-amber">🖨️ Cetak Sertifikat</button>
                <button class="btn btn-green" data-close>🗺️ Kembali ke Sekolah!</button>
              </div>
            `
              : `<button class="btn btn-green btn-big" data-close>🗺️ Kembali Jelajahi Sekolah!</button>`
          }
        </div>
      </div>
    `);

    const printBtn = document.getElementById("printCertBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
  }

  // ================= BUKU SAKU ECO (GUIDE) =================
  function openGuideModal() {
    activeModal = "guide";
    let tab = "ipas";

    const render = () => {
      const list = tab === "ipas" ? C.guideIpas : C.guidePkn;
      openModal(`
        ${modalHeader("guide", "📘", "Buku Saku EcoSchool", "Ringkasan seru & singkat IPAS & Pendidikan Kewarganegaraan")}
        <div class="modal-body">
          <div class="guide-tabs">
            <button class="btn btn-sm ${tab === "ipas" ? "btn-green" : "btn-white"}" data-tab="ipas">🌿 Materi IPAS</button>
            <button class="btn btn-sm ${tab === "pkn" ? "btn-blue" : "btn-white"}" data-tab="pkn">⚖️ Materi PKn</button>
          </div>
          <div class="guide-grid">
            ${list
              .map(
                (g) => `
                <div class="guide-card ${g.color}">
                  <h4><span>${g.icon}</span> ${g.title}</h4>
                  <p>${g.text}</p>
                </div>`
              )
              .join("")}
          </div>
          <div class="feedback-box info" style="margin-top:14px;">
            🎵 <span><b>Lagu Anak di Game:</b> Tekan tombol <b>🎵</b> di atas untuk memutar/menjeda musik &amp; tombol <b>⏭️</b> untuk ganti antara <i>Taman Ceria</i>, <i>Petualang Hijau</i>, dan <i>Pesta Pelangi</i>!</span>
          </div>
          <div style="text-align:center;margin-top:14px;">
            <button class="btn btn-amber" data-close>👍 Mengerti, Ayo Main!</button>
          </div>
        </div>
      `);

      modalCard.querySelectorAll("[data-tab]").forEach((b) => {
        b.addEventListener("click", () => {
          sfx.click();
          tab = b.dataset.tab;
          render();
        });
      });
      modalCard.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeModal));
    };

    render();
  }

  // ================= BADGES & PROGRESS MODAL =================
  function openBadgesModal() {
    activeModal = "badges";
    const eco = getEcoPercent();
    openModal(`
      ${modalHeader("badges", "🏅", "Koleksi Lencana & Rekor", `${state.playerName} • Lv.${getLevel()} • ${state.xp} XP • Sekolah ${eco}% Hijau`)}
      <div class="modal-body">
        <div class="badge-grid">
          ${C.badges
            .map((b) => {
              const ok = state.badges.includes(b.id);
              return `
                <div class="badge-card ${ok ? "unlocked" : ""}">
                  <div class="badge-emoji">${ok ? b.emoji : "🔒"}</div>
                  <div class="badge-name">${b.name}</div>
                  <div class="badge-desc">${b.desc}</div>
                </div>`;
            })
            .join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:16px;">
          <button id="resetProgressBtn" class="btn btn-pink btn-sm">🔄 Ulangi dari Awal</button>
          <button class="btn btn-green" data-close>🗺️ Lanjut Bermain</button>
        </div>
      </div>
    `);

    modalCard.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeModal));
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      sfx.wrong();
      localStorage.removeItem(SAVE_KEY);
      stopMusicLoop();
      state = defaultState();
      player.x = 0.50; player.y = 0.58; player.tx = 0.50; player.ty = 0.58;
      updateHUD();
      closeModal();
      showToast("Progres direset! Ayo mulai petualangan baru!");
    });
  }

  // ================= BOOT =================
  initTitleScreen();
  updateHUD();
  resizeCanvases();
  requestAnimationFrame(loop);
})();

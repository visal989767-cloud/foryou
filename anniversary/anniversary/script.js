/* ============================================================
   ✏️  EDIT THIS PART — make it yours
   ============================================================ */
const CONFIG = {
  names: "Lenlen",             // shown in nav & footer
  month: 12,                   // anniversary month (12 = December)
  day: 15,                     // anniversary day
  startYear: 2024,             // year you got together (used for "Year N")
  heroSub: "Lenlen, this one is all for you — flowers that glow, petals that drift, and a promise for every tomorrow.",
  letterTitle: "My Lenlen,",
  letter: [
    "Happy anniversary, my love.",
    "Thank you, Lenlen, for every quiet morning, every silly laugh, and every time you chose me again.",
    "Loving you is my favourite thing I've ever done.",
    "Here's to every day ahead — I want all of them with you, Lenlen."
  ],
  letterSign: "Forever yours ♥",
  gifts: [
    ["🌹", "Flowers, Always",     "A bouquet whenever you least expect it."],
    ["💌", "Love Notes",          "Little handwritten words, hidden where you'll find them."],
    ["🍷", "Dinner for Two",      "Candles, music, and nobody else but us."],
    ["🌅", "Sunset Walks",        "Hand in hand until the sky turns pink."],
    ["📸", "Our Memories",        "Every moment kept, every smile saved."],
    ["♾️", "My Promise",          "To keep choosing you, every single day."]
  ],
};
/* ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Responsive navigation */
const nav = $("#nav");
const navToggle = $("#navToggle");
function setMenuOpen(open) {
  nav.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.textContent = open ? "Close" : "Menu";
}
navToggle.onclick = () => setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
$$("a", $("#mainNav")).forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") setMenuOpen(false);
});

/* Background music */
const music = $("#backgroundMusic");
const musicToggle = $("#musicToggle");
function updateMusicButton(playing, unavailable = false) {
  musicToggle.textContent = playing ? "Ⅱ" : "♫";
  musicToggle.setAttribute("aria-pressed", String(playing));
  const label = unavailable ? "Music playback unavailable" : playing ? "Pause anniversary music" : "Play anniversary music";
  musicToggle.setAttribute("aria-label", label);
  musicToggle.title = label;
}
function startMusic() {
  music.play().then(() => updateMusicButton(true)).catch(error => {
    if (error.name === "NotAllowedError") {
      updateMusicButton(false);
      return;
    }
    updateMusicButton(false, true);
    console.error("Could not play the anniversary song.", error);
  });
}
music.addEventListener("error", () => {
  updateMusicButton(false, true);
  console.error("The anniversary song could not be loaded.", music.error);
});
music.addEventListener("pause", () => updateMusicButton(false));
music.addEventListener("playing", () => updateMusicButton(true));
musicToggle.onclick = () => music.paused ? startMusic() : music.pause();
startMusic();

/* Text from config */
$("#brandName").textContent = CONFIG.names + " ♥";
$("#footNames").textContent = CONFIG.names;
$("#heroSub").textContent = CONFIG.heroSub;
$("#letterTitle").textContent = CONFIG.letterTitle;
$("#letterSign").textContent = CONFIG.letterSign;
$("#letterBody").innerHTML = CONFIG.letter.map(t => `<p>${t}</p>`).join("");
const monthName = new Date(2000, CONFIG.month - 1, 1).toLocaleString("en", { month: "long" });
$("#heroEyebrow").textContent = `${monthName} ${CONFIG.day}`;
$("#gifts6").innerHTML = CONFIG.gifts.map((g, i) =>
  `<div class="gcard reveal"><span class="num">${i + 1}</span><div class="ic">${g[0]}</div><h4>${g[1]}</h4><p>${g[2]}</p></div>`).join("");


/* Curtain */
$("#openCurtain").onclick = () => { startMusic(); $("#curtains").classList.add("open"); document.body.classList.remove("locked"); burst(60); };
document.body.classList.add("locked");


/* Countdown to next anniversary */
function nextDate() {
  const n = new Date();
  let d = new Date(n.getFullYear(), CONFIG.month - 1, CONFIG.day);
  if (d < new Date(n.getFullYear(), n.getMonth(), n.getDate())) d = new Date(n.getFullYear() + 1, CONFIG.month - 1, CONFIG.day);
  return d;
}
function tick() {
  const now = new Date(), target = nextDate();
  const isToday = now.getMonth() === CONFIG.month - 1 && now.getDate() === CONFIG.day;
  if (isToday) {
    const yrs = now.getFullYear() - CONFIG.startYear;
    $("#countdown").innerHTML = `<div class="cd" style="min-width:auto;padding:14px 22px"><b style="font-size:18px">🎉 Today is our day${yrs > 0 ? " — Year " + yrs : ""} 🎉</b></div>`;
    return;
  }
  let diff = Math.max(0, target - now);
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  $("#countdown").innerHTML = [[d, "days"], [h, "hours"], [m, "min"], [s, "sec"]].map(([v, l]) => `<div class="cd"><b>${v}</b><span>${l}</span></div>`).join("");
}
tick(); setInterval(tick, 1000);

/* Calendar */
(function () {
  const y = new Date().getFullYear(), first = new Date(y, CONFIG.month - 1, 1).getDay();
  const days = new Date(y, CONFIG.month, 0).getDate();
  let h = "SMTWTFS".split("").map(d => `<span class="dn">${d}</span>`).join("");
  h += "<span></span>".repeat(first);
  for (let i = 1; i <= days; i++) h += `<span class="${i === CONFIG.day ? "day15" : ""}">${i}</span>`;
  $("#calGrid").innerHTML = h;
  $(".calendar h4").textContent = monthName + " " + y;
})();



/* ============ Dreamy cherry-blossom lake scene ============ */
const rnd = (a, b) => a + Math.random() * (b - a);
let sceneN = 0;
function buildScene(el) {
  const id = ++sceneN;
  const blossomCount = matchMedia("(max-width: 820px)").matches ? 70 : 150;
  el.innerHTML = `
    <div class="sky"></div>
    <svg class="mount" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
      <defs><linearGradient id="mg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a0bd"/><stop offset="1" stop-color="#8a4a7c"/></linearGradient>
      <filter id="mb${id}"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
      <g filter="url(#mb${id})" opacity=".85">
        <path d="M0 300V255L300 190L430 140L520 92L560 78L600 70L640 78L680 92L770 140L900 190L1200 255V300Z" fill="url(#mg${id})"/>
        <path d="M520 92L560 78L600 70L640 78L680 92L655 108L625 96L600 112L575 96L545 108Z" fill="#fbe3ec" opacity=".9"/>
      </g>
    </svg>
    <div class="canopy cl"></div><div class="canopy cr"></div><div class="canopy ct"></div>
    <div class="vines"></div>
    <div class="lake"><i></i><i></i><i></i></div>
    <div class="bokeh"></div>`;
  const blossom = box => {
    const cols = ["#ffd9e4", "#ffb3c8", "#f58aae", "#e36592", "#ffc7d6", "#c24a7c"];
    let out = "";
    for (let i = 0; i < blossomCount; i++) {
      const sz = rnd(12, 38), c = cols[Math.floor(Math.random() * cols.length)];
      out += `<b style="left:${rnd(0, 100)}%;top:${Math.pow(Math.random(), 1.3) * 100}%;width:${sz}px;height:${sz}px;opacity:${rnd(.55, 1)};background:radial-gradient(circle at 50% 50%,#fff6f0 0 12%,${c} 14%,${c} 55%,#a8466f 100%)"></b>`;
    }
    box.innerHTML = out;
  };
  $$(".canopy", el).forEach(blossom);
  // hanging vines with flowers
  const vines = $(".vines", el); let v = "";
  const fl = ["#ffb3c8", "#ff9a7a", "#ffd3a8", "#f58aae", "#ffe3ea"];
  for (let i = 0; i < 22; i++) {
    const len = rnd(80, 250); let inner = "";
    for (let y = 14; y < len; y += rnd(16, 26)) {
      const side = Math.random() < .5 ? -1 : 1;
      inner += `<u style="top:${y}px;left:${side * rnd(2, 8)}px;background:#4e7a4b;transform:rotate(${side * rnd(20, 60)}deg)"></u>`;
      if (Math.random() < .35) inner += `<s style="top:${y + 4}px;left:${side * 6}px;background:${fl[Math.floor(Math.random() * fl.length)]}"></s>`;
    }
    v += `<div class="vine" style="left:${(i + rnd(.1, .9)) / 22 * 100}%;height:${len}px;animation-delay:${-rnd(0, 6)}s">${inner}<s class="tip" style="background:${fl[i % fl.length]}"></s></div>`;
  }
  vines.innerHTML = v;
  // bokeh
  $(".bokeh", el).innerHTML = Array.from({ length: 14 }, () =>
    `<i style="left:${rnd(0, 100)}%;top:${rnd(20, 95)}%;width:${rnd(30, 90)}px;height:${rnd(30, 90)}px;animation-delay:${-rnd(0, 12)}s;animation-duration:${rnd(9, 18)}s"></i>`).join("");
}
$$("[data-scene]").forEach(buildScene);

/* String lights (hero bottom) */
$("#lights").innerHTML = Array.from({ length: 46 }, (_, i) =>
  `<i style="left:${i * 2.25}%;top:${24 + Math.sin(i / 2.6) * 16}px;animation-delay:${(i % 7) * .35}s"></i>`).join("");

/* Hero glowing bouquet (arrows cycle photos) + fairy lights */
$("#fairy").innerHTML = Array.from({ length: 34 }, () =>
  `<i style="left:${rnd(18, 82)}%;top:${rnd(14, 86)}%;animation-delay:${-rnd(0, 4)}s"></i>`).join("");
(function () {
  const imgs = ["images/bouquet.jpg", "images/roses.jpg", "images/sunset-roses.jpg"]; let k = 0;
  const el = $("#orbImg");
  const go = n => { k = (n + imgs.length) % imgs.length; el.style.opacity = 0; setTimeout(() => { el.src = imgs[k]; el.style.opacity = 1; }, 350); };
  $("#orbPrev").onclick = () => go(k - 1); $("#orbNext").onclick = () => go(k + 1);
  setInterval(() => go(k + 1), 7000);
})();

/* 3D coverflow carousel with lake reflection */
(function () {
  const data = [
    ["images/bouquet.jpg", "No. 1", "Pink Peonies", "A cloud of blush petals wrapped in peach paper and tied with a silk ribbon."],
    ["images/roses.jpg", "No. 2", "Blush Roses", "Soft pink roses — as gentle and beautiful as you."],
    ["images/sunset-roses.jpg", "No. 3", "Sunset Roses", "Roses in golden light, just like the way you glow."],
    ["images/us-ruins.jpg", "No. 4", "Our Story", "Pink outfits, old stones and you beside me — my favourite chapter."]
  ];
  const wrap = $("#coverflow"), dots = $("#dots"), motionPreference = matchMedia("(prefers-reduced-motion: reduce)"); let i = 1, timer;
  wrap.innerHTML = data.map(d => `<figure class="cf"><img src="${d[0]}" alt="${d[2]}" data-zoom></figure>`).join("");
  const items = $$(".cf", wrap);
  data.forEach((_, k) => { const d = document.createElement("i"); d.onclick = () => go(k); dots.appendChild(d); });
  function layout() {
    const gap = Math.min(300, Math.max(120, innerWidth * .32)), n = items.length;
    items.forEach((el, k) => {
      let d = k - i; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      el.style.transform = `translateX(-50%) translateX(${d * gap}px) translateZ(${-a * 160}px) rotateY(${-d * 24}deg) scale(${1 - a * .3})`;
      el.style.opacity = a === 0 ? 1 : a === 1 ? .92 : 0;
      el.style.pointerEvents = a <= 1 ? "auto" : "none";
      el.style.zIndex = 10 - a;
      el.classList.toggle("active", a === 0);
    });
    $$("i", dots).forEach((d, k) => d.classList.toggle("on", k === i));
  }
  function go(n) {
    i = (n + data.length) % data.length; layout();
    const info = $("#cfInfo"); info.classList.add("swap");
    setTimeout(() => {
      $("#cfNo").textContent = data[i][1]; $("#cfTitle").textContent = data[i][2]; $("#cfText").textContent = data[i][3];
      info.classList.remove("swap");
    }, 280);
    clearInterval(timer);
    if (!motionPreference.matches) timer = setInterval(() => go(i + 1), 4800);
  }
  $("#prev").onclick = () => go(i - 1); $("#next").onclick = () => go(i + 1);
  const bloomAroundCarousel = () => burst(24, innerWidth / 2, innerHeight * .42);
  $("#prev").addEventListener("click", bloomAroundCarousel);
  $("#next").addEventListener("click", bloomAroundCarousel);
  dots.addEventListener("click", bloomAroundCarousel);
  addEventListener("resize", layout);
  go(i);
})();

/* Scroll reveal + nav style */
$$(".section h2, .board > *, .hang .tagcard, .quote-card, .card, .mem, .clip").forEach(e => e.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .15 });
$$(".reveal").forEach(e => io.observe(e));

/* Lightbox */
const lb = $("#lightbox");
$$("[data-zoom]").forEach(el => el.addEventListener("click", () => {
  lb.querySelector("img").src = el.dataset.zoom || el.src; lb.classList.add("show");
}));
lb.onclick = () => lb.classList.remove("show");


/* Letter modal */
$("#openLetter").onclick = () => { $("#modal").classList.add("show"); $("#giftbox").classList.add("open"); burst(120); };
$("#closeLetter").onclick = () => $("#modal").classList.remove("show");
$("#modal").onclick = e => { if (e.target.id === "modal") $("#modal").classList.remove("show"); };
document.addEventListener("keydown", e => e.key === "Escape" && $("#modal").classList.remove("show"));

/* Falling petals canvas */
const cv = $("#petals"), cx = cv.getContext("2d"), reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches; let W, H, petals = [];
function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", resize); resize();
const mk = (burstMode, originX = W / 2, originY = H / 2) => ({
  x: burstMode ? originX : Math.random() * W, y: burstMode ? originY : -20,
  r: 5 + Math.random() * 9, vx: burstMode ? (Math.random() - .5) * 14 : (Math.random() - .5) * 1.2,
  vy: burstMode ? (Math.random() - .8) * 12 : .6 + Math.random() * 1.4, rot: Math.random() * 6, vr: (Math.random() - .5) * .08,
  c: ["#ffb3c8", "#ff8fb0", "#ffd6e0", "#ff5d85", "#ffe3a3"][Math.floor(Math.random() * 5)], life: burstMode ? 1 : 0
});
for (let i = 0; i < 40; i++) { const p = mk(); p.y = Math.random() * H; petals.push(p); }
function burst(n, x = W / 2, y = H / 2) {
  if (reduceMotion) return;
  const active = petals.filter(p => p.life).length;
  const count = Math.min(n, Math.max(0, 180 - active));
  for (let i = 0; i < count; i++) petals.push(mk(true, x, y));
}
$("#bloomButton").onclick = event => {
  const bounds = event.currentTarget.getBoundingClientRect();
  burst(80, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
};
function loop() {
  if (reduceMotion || document.hidden) return;
  cx.clearRect(0, 0, W, H);
  petals.forEach((p, i) => {
    p.x += p.vx + Math.sin(p.y / 40) * .5; p.y += p.vy; p.rot += p.vr;
    if (p.life) { p.vx *= .985; p.vy += .12; }
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c; cx.globalAlpha = .85;
    cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7); cx.fill(); cx.restore();
    if (p.y > H + 30 || p.x < -50 || p.x > W + 50) { if (p.life) petals.splice(i, 1); else Object.assign(p, mk()); }
  });
  requestAnimationFrame(loop);
}
if (!reduceMotion) {
  loop();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loop(); });
}


/* Memory clips: autoplay muted when visible, tap button for sound */
(function () {
  const clips = $$(".clip");
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector("video");
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: .45 });
  clips.forEach(c => {
    const v = c.querySelector("video"), b = c.querySelector(".snd");
    vio.observe(c);
    const toggle = () => {
      v.muted = !v.muted; b.textContent = v.muted ? "🔇" : "🔊";
      if (!v.muted) clips.forEach(o => { if (o !== c) { const ov = o.querySelector("video"); ov.muted = true; o.querySelector(".snd").textContent = "🔇"; } });
    };
    b.onclick = e => { e.stopPropagation(); toggle(); };
    v.onclick = toggle;
  });
})();

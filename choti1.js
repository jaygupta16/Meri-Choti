
// ===== PERSONAL DETAILS =====

const SISTER = "Choti";
const YOU = "Tumhara apna";

// ============================

const $ = id => document.getElementById(id);

// Set names

document.querySelectorAll(".nm").forEach(el => {
  el.textContent = SISTER;
});

$("from").textContent = YOU;


// ===== FLOATING HEARTS =====

for (let i = 0; i < 25; i++) {

  const heart = document.createElement("span");

  heart.className = "heart";
  heart.textContent = "♥";

  heart.style.cssText = `
    left: ${Math.random() * 95}%;
    font-size: ${10 + Math.random() * 18}px;
    animation-duration: ${7 + Math.random() * 8}s;
    animation-delay: -${Math.random() * 10}s;
  `;

  document.body.appendChild(heart);
}


// ===== NEW YEAR STATUS =====

$("ctitle").textContent = "Welcome to 2027! 🎉";


// ===== SCRATCH CARD =====

const sc = $("scratch");
const ctx = sc.getContext("2d");

function setupScratch() {

  const rect = sc.getBoundingClientRect();

  const dpr = window.devicePixelRatio || 1;

  sc.width = Math.round(rect.width * dpr);
  sc.height = Math.round(rect.height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.globalCompositeOperation = "source-over";

  ctx.fillStyle = "#f062a8";
  ctx.fillRect(0, 0, rect.width, rect.height);

  ctx.fillStyle = "#fff";
  ctx.font = "20px serif";
  ctx.textAlign = "center";

  ctx.fillText(
    "Yahan scratch karo ✨",
    rect.width / 2,
    rect.height / 2
  );

  ctx.globalCompositeOperation = "destination-out";
}

setupScratch();

let scratching = false;

function scratch(e) {

  const rect = sc.getBoundingClientRect();

  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  ctx.beginPath();
  ctx.arc(px, py, 22, 0, Math.PI * 2);
  ctx.fill();
}

sc.addEventListener("pointerdown", e => {
  scratching = true;
  sc.setPointerCapture(e.pointerId);
  scratch(e);
});

sc.addEventListener("pointermove", e => {
  if (scratching) scratch(e);
});

sc.addEventListener("pointerup", () => {
  scratching = false;
});

sc.addEventListener("pointercancel", () => {
  scratching = false;
});


// ===== FIREWORKS =====

const sky = $("sky");
const x = sky.getContext("2d");

let parts = [];

function size() {

  const dpr = window.devicePixelRatio || 1;

  sky.width = window.innerWidth * dpr;
  sky.height = window.innerHeight * dpr;

  x.setTransform(dpr, 0, 0, dpr, 0, 0);
}

size();

window.addEventListener("resize", size);

function boom() {

  const px = Math.random() * window.innerWidth;
  const py = Math.random() * window.innerHeight * 0.6;

  const col = `hsl(${Math.random() * 360}, 90%, 60%)`;

  for (let i = 0; i < 60; i++) {

    const a = Math.random() * Math.PI * 2;
    const v = Math.random() * 5 + 1;

    parts.push({
      x: px,
      y: py,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 60,
      col
    });
  }
}

function show() {

  for (let i = 0; i < 8; i++) {
    setTimeout(boom, i * 300);
  }
}

function draw() {

  x.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  parts = parts.filter(p => p.life > 0);

  for (const p of parts) {

    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.life--;

    x.globalAlpha = p.life / 60;
    x.fillStyle = p.col;

    x.fillRect(p.x, p.y, 4, 4);
  }

  x.globalAlpha = 1;

  requestAnimationFrame(draw);
}

draw();


// ===== OPEN LETTER =====

$("openBtn").addEventListener("click", () => {

  $("cover").classList.add("open");

  show();

});


// ===== FIREWORKS BUTTON =====

$("fireBtn").addEventListener("click", show);

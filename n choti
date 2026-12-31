// ===== YAHAN NAAM BADLO =====
const SISTER = "Choti";
const YOU = "Tumhara apna";
// ============================
const $ = id => document.getElementById(id);
document.querySelectorAll('.nm').forEach(e => e.textContent = SISTER);
$('from').textContent = YOU;

for (let i = 0; i < 25; i++){
  const h = document.createElement('span');
  h.className = 'heart'; h.textContent = '♥';
  h.style.cssText = `left:${Math.random()*95}%;font-size:${10+Math.random()*18}px;animation-duration:${7+Math.random()*8}s;animation-delay:-${Math.random()*10}s`;
  document.body.appendChild(h);
}
const target = new Date(2027, 0, 1);
function tick(){
  let t = Math.max(0, Math.floor((target - Date.now()) / 1000));
  $('d').textContent = Math.floor(t / 86400);
  $('h').textContent = Math.floor(t / 3600) % 24;
  $('m').textContent = Math.floor(t / 60) % 60;
  $('s').textContent = t % 60;
  if (!t) $('ctitle').textContent = "2027 aa gaya! 🎉";
}
tick(); setInterval(tick, 1000);

const sc = $('scratch'), c = sc.getContext('2d');
c.fillStyle = '#f062a8'; c.fillRect(0, 0, 280, 260);
c.fillStyle = '#fff'; c.font = '24px serif'; c.textAlign = 'center';
c.fillText('Yahan ungli ghumao ✨', 140, 108);
c.globalCompositeOperation = 'destination-out';
function scratch(e){
  if (e.type === 'pointermove' && e.pointerType === 'mouse' && !e.buttons) return;
  const r = sc.getBoundingClientRect();
  c.beginPath(); c.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, 7); c.fill();
}
sc.onpointerdown = sc.onpointermove = scratch;

const sky = $('sky'), x = sky.getContext('2d');
let parts = [];
function size(){ sky.width = innerWidth; sky.height = innerHeight; }
size(); onresize = size;
function boom(){
  const px = Math.random() * sky.width, py = Math.random() * sky.height * .6;
  const col = `hsl(${Math.random() * 360},90%,60%)`;
  for (let i = 0; i < 60; i++){
    const a = Math.random() * 6.28, v = Math.random() * 5 + 1;
    parts.push({x:px, y:py, vx:Math.cos(a)*v, vy:Math.sin(a)*v, life:60, col});
  }
}
function show(){ for (let i = 0; i < 8; i++) setTimeout(boom, i * 300); }
(function draw(){
  x.clearRect(0, 0, sky.width, sky.height);
  parts = parts.filter(p => p.life-- > 0);
  for (const p of parts){
    p.x += p.vx; p.y += p.vy; p.vy += .06;
    x.globalAlpha = p.life / 60; x.fillStyle = p.col;
    x.fillRect(p.x, p.y, 4, 4);
  }
  requestAnimationFrame(draw);
})();

$('openBtn').onclick = () => { $('cover').className = 'open'; show(); };
$('fireBtn').onclick = show;

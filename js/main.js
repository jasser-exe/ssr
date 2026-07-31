// ---------- reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ---------- gallery: tap to reveal color ----------
document.querySelectorAll('.grid a.shot').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    a.classList.toggle('on');
  });
});

// ---------- meow-o-meter ----------
const range = document.getElementById('meowRange');
const readout = document.getElementById('meter-readout');
const label = document.getElementById('meter-label');

const stages = [
  { at: 0,  text: 'i meow you',              label: 'drag right for accuracy' },
  { at: 20, text: 'i meow you a lot',         label: 'getting warmer' },
  { at: 40, text: 'i meow you SO much',       label: 'this is not a drill' },
  { at: 60, text: 'i meow you an unhealthy amount', label: 'sir this is concerning' },
  { at: 80, text: 'i meow you infinitely',    label: 'meter has left the chart' },
  { at: 97, text: '\u221E',                    label: 'error: value exceeds known math' },
];

function updateMeter(v) {
  let current = stages[0];
  for (const s of stages) { if (v >= s.at) current = s; }
  readout.textContent = current.text;
  label.textContent = current.label;
}
if (range) {
  updateMeter(parseInt(range.value, 10));
  range.addEventListener('input', () => updateMeter(parseInt(range.value, 10)));
}

// ---------- music: tap the pill to play ----------
const bgFrame = document.getElementById('bgFrame');
const nowPlaying = document.getElementById('nowPlaying');
const playerSheet = document.getElementById('playerSheet');
const npLabel = document.getElementById('npLabel');
const SPOTIFY_TRACK_ID = '6IeECiLESgmQDy5IKt5tiA'; // '03 Bonnie & Clyde
const SPOTIFY_SRC = `https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator&autoplay=1`;

let musicStarted = false;
function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  bgFrame.src = SPOTIFY_SRC;
  playerSheet.classList.add('show');
  nowPlaying.classList.add('lifted');
  npLabel.textContent = "now playing \u2014 '03 bonnie & clyde";
}

if (nowPlaying) {
  nowPlaying.addEventListener('click', startMusic);
}

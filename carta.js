"use strict";

const memories = [
  [0, "Tú conmigo", "Hay fotos que parecen pequeñas, pero guardan todo lo bonito de un instante contigo."],
  [1, "Nuestra selfie", "Esta sonrisa ya es mi lugar favorito. Siempre encuentro paz cuando estamos juntos."],
  [2, "Un poquito más cerca", "Siempre quiero estar así: cerca, riéndonos y haciendo planes sin prisa."],
  [3, "Ese besito", "Un beso tuyo tiene la capacidad de arreglarme cualquier día."],
  [4, "Qué par de miradas", "Mirándote así me doy cuenta de que tenerte cerca es una suerte inmensa."],
  [5, "Mi compañía", "Contigo hasta sentarnos debajo de unas plantas se convierte en un recuerdo perfecto."],
  [6, "Mis dos ternuras", "Estas fotos con nuestras tonterías son las que más quiero guardar para siempre."],
  [7, "Uno más para la cámara", "Podemos mandarle besos al mundo entero, porque mi corazón ya sabe a quién pertenece."],
  [8, "Así de serios", "Intentamos hacer la pose seria, pero contigo hasta el silencio termina en risa."],
  [9, "Te vi por encima", "Una mirada tuya por encima de los lentes y mi corazón pierde otra vez."],
  [10, "Sin soltarnos", "No necesito más que apoyarme en ti y sentir que todo está bien."],
  [11, "Un abrazo de esos", "Cuando me abrazas así, quisiera que el mundo se detuviera unos minutos."],
  [12, "Aguanta la risa", "Nuestra manera de hacer locuras es una de mis cosas favoritas de nosotros."],
  [13, "Cerquita de ti", "Cada lugar se siente mejor si es contigo y te puedo tener cerca."],
  [14, "Al solecito", "Sentados bajo este cielo entendí que los días simples contigo son los más especiales."],
  [15, "Que salgamos los dos", "No importa la pose ni la cámara: lo bonito eres tú, yo y esta historia que estamos haciendo."],
  [16, "A tu ladito", "Mi lugar seguro tiene tu nombre, tu risa y el sonido de tu voz."],
  [17, "Cinco minutos más", "Quiero quedarme contigo cinco minutos más… y después otros cinco, y otros mil."],
  [18, "Qué bonito coincidir", "De todos los caminos posibles, me encanta que el mío terminó encontrándose contigo."]
];

const page = document.querySelector("#page");
const footerLabel = document.querySelector("#where");
const dots = document.querySelector("#dots");
const musicButton = document.querySelector("#music-switch");
const musicLabel = document.querySelector("#music-label");
const songPanel = document.querySelector("#song-panel");
const player = document.querySelector("#player");
const muteButton = document.querySelector("#mute-song");
const stopButton = document.querySelector("#stop-song");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

let step = 0;
let songRequested = false;
let muted = false;
let touchStartX = 0;
let audioContext = null;
let musicTimer = null;
let musicGain = null;

function photoPath(number) {
  return "recuerdos/" + String(number).padStart(2, "0") + ".webp";
}

function coverSlide() {
  return `<article class="slide cover" aria-labelledby="cover-title">
    <div class="cover-copy">
      <p class="eyebrow"><span></span>De mí, para ti</p>
      <h1 id="cover-title" tabindex="-1">Te guardo <em>aquí</em></h1>
      <p class="cover-message">Amor, junté algunas de nuestras fotos y los mensajes que me gustaría darte cuando las vuelvas a mirar.</p>
      <button class="primary" id="start-letter" type="button">
        <svg class="icon" aria-hidden="true"><use href="#play"/></svg>
        Comenzar con música
      </button>
    </div>
    <div class="cover-art" aria-label="Dos fotos nuestras">
      <figure class="cover-photo main"><img src="${photoPath(1)}" alt="Nuestra selfie frente al espejo"><figcaption class="photo-title">Tú y yo ♡</figcaption></figure>
      <figure class="cover-photo side"><img src="${photoPath(14)}" alt="Sentados juntos sobre el pasto"><figcaption class="photo-title">Al solecito</figcaption></figure>
    </div>
  </article>`;
}

function memorySlide(memory, index) {
  const [id, title, message] = memory;
  return `<article class="slide memory" aria-labelledby="memory-${index}">
    <figure class="memory-photo">
      <img src="${photoPath(id)}" alt="${title}">
      <figcaption class="photo-title">${title}</figcaption>
    </figure>
    <div class="memory-copy">
      <span class="memory-number">${String(index + 1).padStart(2, "0")}</span>
      <h1 id="memory-${index}" tabindex="-1">${title}</h1>
      <p class="eyebrow"><span></span>Un recuerdo bonito</p>
      <p class="message">${message}</p>
      <div class="nav-row">
        <button class="arrow" type="button" data-direction="-1" aria-label="Foto anterior" ${index === 0 ? "disabled" : ""}>‹</button>
        <button class="arrow" type="button" data-direction="1" aria-label="Foto siguiente">›</button>
      </div>
    </div>
  </article>`;
}

function finalSlide() {
  return `<article class="slide" aria-labelledby="final-title">
    <div class="final-copy">
      <p class="eyebrow"><span></span>Mi última nota</p>
      <h1 id="final-title" tabindex="-1">Siempre, <em>tú</em></h1>
      <p class="message">Me quedan fotos por tomar contigo, canciones por compartirte y muchos besos pendientes.</p>
      <button class="primary" id="replay-letter" type="button">Volver al principio</button>
    </div>
    <div class="final-letter">
      <p class="salutation">Mi amor,</p>
      <p>De todas estas fotos, las que más quiero son las que casi olvidaríamos. La mueca, la pose rara, la foto tomada sin pensar. Ahí estamos como somos de verdad.</p>
      <p>Cuando me extrañes, vuelve a esta cartita. Te espero con un abrazo largo.</p>
      <p class="signed">Te amo, mi vida ♡</p>
    </div>
  </article>`;
}

function render() {
  const slides = [coverSlide(), ...memories.map(memorySlide), finalSlide()];
  page.innerHTML = '<div class="deck"><div class="track">' + slides.join("") + '</div></div>';
  updatePosition(false);
  page.querySelector(".track").addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  page.querySelector(".track").addEventListener("touchend", event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 55) go(step + (distance < 0 ? 1 : -1));
  }, { passive: true });
}

function updatePosition(animate = true) {
  const track = page.querySelector(".track");
  if (!track) return;
  track.style.transition = animate && !reduced.matches ? "" : "none";
  track.style.transform = `translateX(-${step * 100}%)`;
  const names = ["Portada", ...memories.map((_, i) => `Foto ${i + 1}`), "Última nota"];
  footerLabel.textContent = names[step];
  dots.innerHTML = names.map((_, i) => `<i class="${i === step ? "current" : ""}"></i>`).join("");
  const heading = page.querySelectorAll(".slide")[step]?.querySelector("h1");
  if (animate) heading?.focus({ preventScroll: true });
  page.querySelectorAll(".slide").forEach((slide, index) => slide.classList.toggle("active-memory", step === index && step > 0));
  const arrows = page.querySelectorAll("[data-direction]");
  arrows.forEach(button => button.disabled = false);
}

function go(nextStep) {
  step = Math.max(0, Math.min(memories.length + 1, nextStep));
  updatePosition();
}

function startSong() {
  if (!songRequested) createSoftMusic();
  else if (audioContext?.state === "suspended") audioContext.resume();
  songPanel.classList.remove("hidden-by-default");
  musicButton.setAttribute("aria-expanded", "true");
  musicLabel.textContent = "Silenciar";
}

function createSoftMusic() {
  songRequested = true;
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  musicGain = audioContext.createGain();
  musicGain.gain.value = muted ? 0 : 0.12;
  musicGain.connect(audioContext.destination);

  const melody = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
  let noteIndex = 0;

  const playNote = () => {
    if (!audioContext || !musicGain) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = melody[noteIndex % melody.length];
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.25, now + 0.04);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    oscillator.connect(envelope);
    envelope.connect(musicGain);
    oscillator.start(now);
    oscillator.stop(now + 1.18);
    noteIndex++;
  };

  playNote();
  musicTimer = window.setInterval(playNote, 620);
}

function sendPlayerCommand(command) {
  if (!musicGain || !audioContext) return;
  if (command === "mute") musicGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.04);
  if (command === "unMute") musicGain.gain.setTargetAtTime(0.12, audioContext.currentTime, 0.04);
  if (command === "pauseVideo") {
    if (musicTimer) window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

musicButton.addEventListener("click", () => {
  if (!songRequested) return startSong();
  muted = !muted;
  sendPlayerCommand(muted ? "mute" : "unMute");
  muteButton.textContent = muted ? "♪" : "I";
  muteButton.setAttribute("aria-label", muted ? "Activar sonido" : "Silenciar canción");
  musicLabel.textContent = muted ? "Activar sonido" : "Silenciar";
});

muteButton.addEventListener("click", () => musicButton.click());

stopButton.addEventListener("click", () => {
  muted = true;
  sendPlayerCommand("mute");
  muteButton.textContent = "♪";
  muteButton.setAttribute("aria-label", "Activar sonido");
  songPanel.classList.add("hidden-by-default");
  musicButton.setAttribute("aria-expanded", "false");
  musicLabel.textContent = "Nuestra canción";
});

page.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "start-letter") {
    startSong();
    go(1);
  } else if (button.id === "replay-letter") {
    go(0);
  } else if (button.dataset.direction) {
    go(step + Number(button.dataset.direction));
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" || event.key === "PageDown") go(step + 1);
  if (event.key === "ArrowLeft" || event.key === "PageUp") go(step - 1);
});

let wheelLocked = false;
page.addEventListener("wheel", event => {
  if (wheelLocked || Math.abs(event.deltaY) < 20) return;
  wheelLocked = true;
  go(step + (event.deltaY > 0 ? 1 : -1));
  window.setTimeout(() => wheelLocked = false, 700);
}, { passive: true });

render();

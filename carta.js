"use strict";

const memories = [
  [0, "Tan cerquita", "Mirar esta foto me recuerda lo fácil que es sentirme cerca de ti. Si pudiera guardar una sensación, sería esta: tu rostro junto al mío y la calma de saber que estás aquí."],
  [1, "Tú y yo frente al espejo", "Tú tirándole un besito al espejo y yo con una sonrisa que me ocupa media cara. Creo que el espejo me delató. Así me pongo cuando estás conmigo."],
  [2, "Cabezas juntitas", "Aquí nuestras caras casi no caben en la foto y, aun así, yo quisiera acercarme un poquito más. Hay una ternura enorme en estar así, sin dejar espacio entre los dos."],
  [3, "Ese besito", "Tu sonrisa, mi beso en tu mejilla y ese instante que quisiera repetir cuando te extraño. Ojalá nunca se te olvide cuánto me gusta hacerte reír así."],
  [4, "Nuestras caritas", "Los dos intentamos poner cara seria. Ahora miro tus cejas, después las mías, y se me escapa la risa. Cómo me gusta tener a alguien con quien jugar así."],
  [5, "Debajo de las hojas", "En el techo se ven las hojas y detrás de ti asoma un pedacito de azul. Yo salí con esa sonrisa chiquita que me da cuando te arrimas para que quepamos los dos."],
  [6, "Con el pequeñito", "Nosotros descansando juntitos y el pequeñito apareciendo en medio del abrazo. Este recuerdo tiene esa paz sencilla que quisiera llevar conmigo a todas partes."],
  [7, "Sin posar", "Entre las muecas, los besos al aire y nuestras poses improvisadas, esta foto se siente tan nuestra. Gracias por hacer que hasta no hacer nada juntos sea especial."],
  [8, "Pura complicidad", "Tú sacando la lengua y yo levantando el pulgar como si acabáramos de hacer la mejor foto del mundo. La miro otra vez y, ¿sabes qué? Para mí sí es de las mejores."],
  [9, "Tu mirada con lentes", "Tu mirada por encima de los lentes y esa carita pícara me pueden. Es imposible no sonreír cada vez que vuelvo a encontrarme con esta versión tan tuya."],
  [10, "Hombro con hombro", "Me gusta ese mechón que te cae en la frente y cómo se juntan nuestros hombros en la foto. Cuando salimos, siempre termino buscando el sitio a tu lado."],
  [11, "Mi lugar seguro", "Así, abrazaditos, todo lo demás puede esperar. Me gusta poder descansar en tus brazos y sentir que, por un ratito, el mundo está en su sitio."],
  [12, "Tu carita traviesa", "Tu mueca traviesa y mi cara pegada a la tuya: esta foto me recuerda que contigo hasta las tonterías se convierten en ternura."],
  [13, "En mi hombro", "Apoyaste la cabeza en mi hombro justo para la foto. Me dan ganas de decirle al que sale ahí que se quede quieto un ratico más. Todavía te tengo cerquita cuando la miro."],
  [14, "Al solecito", "Hay tanto cielo azul encima de nosotros y yo apenas ocupé una esquinita para salir contigo. Si me preguntas dónde me gustaría estar hoy, te señalaría ese pedacito de pasto."],
  [15, "Nuestro abrazo", "Frente al espejo quedó nuestro abrazo completo. Me encanta vernos así, encontrándonos en medio de un día cualquiera y eligiéndonos sin decir mucho."],
  [16, "Rato de mimos", "Con nuestras toallas y las caritas relajadas, hasta este ratito tranquilo se volvió un recuerdo que me da ternura. Qué bonito es compartir lo cotidiano."],
  [17, "Me quedo aquí", "Tú con la cara apoyada en mí y yo con los ojos casi cerrados. Hay algo de ese ratito que quisiera para los dos cada noche, así dure lo que dura una canción."],
  [18, "Qué bonito coincidir", "Estamos tan juntitos que pareciera que no existe nada más alrededor. Si pudiera quedarme dentro de una foto, escogería una en la que estés tú."]
];

const page = document.querySelector("#page");
const footerLabel = document.querySelector("#where");
const dots = document.querySelector("#dots");
const musicButton = document.querySelector("#music-switch");
const musicLabel = document.querySelector("#music-label");
const songAudio = document.querySelector("#song-audio");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

let step = 0;
let songRequested = false;
let muted = false;
let touchStartX = 0;
let touchStartY = 0;

function photoPath(number) {
  return "recuerdos/" + String(number).padStart(2, "0") + ".webp";
}

function memorySlide(memory, index) {
  const [id, title, message] = memory;
  return `<article class="slide memory" aria-labelledby="memory-${index}">
    <div class="photo-space"><figure class="memory-photo">
      <img src="${photoPath(id)}" alt="${title}">
      <figcaption class="photo-title">${title}</figcaption>
    </figure></div>
    <div class="memory-copy">
      <span class="memory-number">${String(index + 1).padStart(2, "0")}</span>
      <h1 id="memory-${index}" tabindex="-1">${title}</h1>
      <p class="message">${message}</p>
      <div class="nav-row">
        <button class="arrow" type="button" data-direction="-1" aria-label="${index === 0 ? "Volver a la portada" : "Foto anterior"}">‹</button>
        <button class="arrow" type="button" data-direction="1" aria-label="${index === memories.length - 1 ? "Leer la carta final" : "Foto siguiente"}">›</button>
      </div>
    </div>
  </article>`;
}

function finalSlide() {
  return `<article class="slide final" aria-labelledby="final-title">
    <div class="final-copy">
      <p class="eyebrow"><span></span>Mi última nota</p>
      <h1 id="final-title" tabindex="-1">Siempre, <em>tú</em></h1>
      <p class="message">Y antes de que termine esta carta, quiero que te quedes con algo que estas fotos no alcanzan a decir.</p>
    </div>
    <div class="final-letter">
      <p class="salutation">Mi amor,</p>
      <p>Mientras escogía estas fotos me quedé un buen rato en la del pasto. El cielo ocupa casi toda la foto y nosotros apenas un pedacito. Y aun así, si hoy me dejaran volver a cualquier lugar, escogería ese pedacito a tu lado.</p>
      <p>Después llegué a la del espejo, esa en la que estamos abrazados y el celular nos tapa un poquito. Me dieron ganas de meterme en la foto y pedirte «otro ratico». A veces es más fácil pedirte ese minuto que explicarte lo que quiero decirte de verdad. En tus brazos descanso, amor. Gracias por darme un lugar así.</p>
      <p>Quiero aprender a cuidarte con esa misma ternura. Escucharte hasta el final cuando tengas mucho que contar. Guardarte el puesto a mi lado. Y cuando tengas un día en el que hasta hablar te cueste, acercarme, darte la mano y quedarme el tiempo que necesites.</p>
      <p>Me hace ilusión pensar que algún día vamos a volver a mirar estas fotos juntos. Seguro nos reímos de alguna pose. Yo espero estar lo bastante cerca para darte otro beso en la mejilla y verte sonreír como en esa foto que tanto me gusta.</p>
      <p class="signed">Te amo, mi amor.<br>¿Me regalas otro ratico contigo? ♡</p>
      <button class="primary" id="replay-letter" type="button">Volver al principio</button>
    </div>
  </article>`;
}

function render() {
  page.querySelector(".track").insertAdjacentHTML("beforeend", memories.map(memorySlide).join("") + finalSlide());
  updatePosition(false);
  page.querySelector(".track").addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  page.querySelector(".track").addEventListener("touchend", event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    const vertical = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(distance) > 55 && Math.abs(distance) > Math.abs(vertical) * 1.3) {
      go(step + (distance < 0 ? 1 : -1));
    }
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
  const slides = track.children;
  for (const [index, slide] of Array.from(slides).entries()) {
    slide.inert = index !== step;
    slide.classList.toggle("active-memory", index === step && step > 0);
  }
  if (animate) {
    slides[step].scrollTop = 0;
    slides[step].querySelector("h1").focus({ preventScroll: true });
  }
}

function go(nextStep) {
  const next = Math.max(0, Math.min(memories.length + 1, nextStep));
  if (next === step) return;
  step = next;
  updatePosition();
}

function startSong() {
  muted = false;
  songAudio.muted = false;
  musicButton.setAttribute("aria-pressed", "true");
  musicButton.setAttribute("aria-label", "Silenciar canción");
  musicLabel.textContent = "Silenciar";
  songAudio.play().then(() => {
    songRequested = true;
  }).catch(error => {
    songRequested = false;
    musicLabel.textContent = "Reintentar música";
    musicButton.setAttribute("aria-label", "Reintentar reproducción");
    console.error("No se pudo reproducir Ya Borracho.", error);
  });
}

musicButton.addEventListener("click", () => {
  if (!songRequested) return startSong();
  muted = !muted;
  songAudio.muted = muted;
  musicButton.setAttribute("aria-pressed", String(!muted));
  musicButton.setAttribute("aria-label", muted ? "Activar sonido" : "Silenciar canción");
  musicLabel.textContent = muted ? "Activar sonido" : "Silenciar";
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
  if (step === memories.length + 1 && (event.key === "PageDown" || event.key === "PageUp")) return;
  if (event.key === "ArrowRight" || event.key === "PageDown") go(step + 1);
  if (event.key === "ArrowLeft" || event.key === "PageUp") go(step - 1);
});

let wheelLocked = false;
page.addEventListener("wheel", event => {
  if (step === memories.length + 1 || wheelLocked || Math.abs(event.deltaY) < 20) return;
  wheelLocked = true;
  go(step + (event.deltaY > 0 ? 1 : -1));
  window.setTimeout(() => wheelLocked = false, 700);
}, { passive: true });

render();

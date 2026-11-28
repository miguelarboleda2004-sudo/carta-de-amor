"use strict";

const chapters = [
  {
    title: "En el <em>espejo.</em>",
    message: "Me encanta esa foto en la que tú miras el celular y yo apenas puedo aguantar la sonrisa. Íbamos a guardar una foto de cómo nos veíamos y acabamos guardando lo feliz que me haces.",
    photos: [
      [1, "Así me haces sonreír", "Nuestra selfie frente al espejo"],
      [2, "Un poquito más cerca", "Los dos con las mejillas casi juntas"],
      [3, "Ese besito", "Un beso en la mejilla y una sonrisa"],
      [4, "Qué par de miradas", "Los dos mirando muy de cerca a la cámara"],
      [15, "Que salgamos los dos", "Un abrazo frente al espejo"]
    ]
  },
  {
    title: "Esa cara <em>tuya.</em>",
    message: "¿Quién de los dos empezó con las caras? Ya ni me acuerdo. Solo sé que contigo puedo salir fatal en una foto y aun así querer guardarla para siempre. Ojalá nunca perdamos esa maña de hacernos reír.",
    photos: [
      [8, "Así de serios", "Una pose con el pulgar arriba y una mueca"],
      [7, "Uno más para la cámara", "Los dos mandando besos a la cámara"],
      [9, "Te vi por encima de las gafas", "Una mirada por encima de los lentes"],
      [12, "Aguanta la risa", "Una selfie de lado, haciendo caras"],
      [6, "Mis dos ternuras", "Una selfie juntos con un animalito blanco"]
    ]
  },
  {
    title: "Un rato <em>contigo.</em>",
    message: "Mira ese cielo y míranos ahí, sentados en el pasto. Si pudiera meterme un ratito en una de estas fotos, escogería esa. Me sentaría a tu lado otra vez y dejaría el celular guardado un poco más.",
    photos: [
      [14, "Al solecito", "Sentados juntos sobre el pasto, con el cielo azul detrás"],
      [5, "Mi compañía favorita", "Los dos sentados bajo unas plantas"],
      [13, "Cerquita de ti", "Juntos, con las cabezas apoyadas"],
      [16, "A tu ladito", "Un retrato de los dos con gorras"]
    ]
  },
  {
    title: "Aquí me <em>quedo.</em>",
    message: "Hay algo en la forma en que apoyas la cabeza en mí que me llega directo al corazón. Hasta en una foto se siente. Cuando termines de leer esto, considérate oficialmente pendiente de un abrazo largo.",
    photos: [
      [11, "Un abrazo de esos", "Un abrazo con el brazo alrededor del cuello"],
      [17, "Cinco minutos más", "Descansando con las cabezas juntas"],
      [18, "Qué bonito coincidir", "Una selfie con tu cabeza junto a la mía"],
      [10, "Sin soltarnos", "Los dos sonriendo con los hombros juntos"],
      [0, "Tú conmigo", "Un retrato de los dos muy cerca"]
    ]
  }
];

const page = document.querySelector("#page");
const cover = page.innerHTML;
const footerLabel = document.querySelector("#where");
const dots = document.querySelector("#dots");
const panel = document.querySelector("#song-panel");
const musicButton = document.querySelector("#music-switch");
const player = document.querySelector("#player");
const videoStep = chapters.length + 1;
const finalStep = videoStep + 1;
const positions = chapters.map(() => 0);
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let step = 0;
let songRequested = false;

function icon(name) {
  return '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';
}

function photoPath(number) {
  return "recuerdos/" + String(number).padStart(2, "0") + ".webp";
}

function eyebrow(text) {
  return '<p class="eyebrow"><span></span>' + text + "</p>";
}

function actions(nextLabel, replay = false) {
  return '<div class="page-actions"><button type="button" class="primary" data-move="' +
    (replay ? "replay" : "next") + '">' + icon(replay ? "replay" : "envelope") + nextLabel +
    '</button><button type="button" class="text-button" data-move="back">Volver</button></div>';
}

function album(chapter, selected) {
  const [photo, caption, alt] = chapter.photos[selected];
  const thumbs = chapter.photos.map(([id, name], i) =>
    '<button type="button" class="thumb" data-photo="' + i + '" aria-label="Foto ' +
    (i + 1) + ' de ' + chapter.photos.length + ', ' + name + '" aria-pressed="' + (i === selected) +
    '"><img src="' + photoPath(id) + '" alt=""></button>').join("");
  return '<div class="album"><figure class="album-print"><i class="tape" aria-hidden="true"></i>' +
    '<img id="moment-photo" src="' + photoPath(photo) + '" alt="' + alt + '">' +
    '<figcaption aria-live="polite" id="caption">' + caption + '</figcaption></figure>' +
    '<div class="gallery-nav"><button type="button" class="flip" aria-label="Foto anterior" data-turn="-1">‹</button>' +
    '<div class="thumbs" role="group" aria-label="Elegir foto">' + thumbs + '</div>' +
    '<button type="button" class="flip" aria-label="Foto siguiente" data-turn="1">›</button></div></div>';
}

function chapterPage() {
  const chapter = chapters[step - 1];
  return '<article class="spread memory" aria-labelledby="page-title"><div class="words">' +
    eyebrow("Recuerdo " + step + " de " + chapters.length) +
    '<h1 id="page-title" tabindex="-1">' + chapter.title + '</h1><p class="message">' + chapter.message +
    "</p>" + actions(step === chapters.length ? "Ver nuestro video" : "Siguiente recuerdo") +
    "</div>" + album(chapter, positions[step - 1]) + "</article>";
}

function videoPage() {
  return '<article class="spread memory" aria-labelledby="page-title"><div class="words">' +
    eyebrow("Nuestro video") + '<h1 id="page-title" tabindex="-1">Dale <em>play.</em></h1>' +
    '<p class="message">Me da ternura vernos así. Las fotos me encantan, pero aquí puedo volver a verte en movimiento. Te dejaría una nota en medio del video si pudiera. Diría «ven, dame un beso».</p>' +
    actions("Leer mi última nota") + '</div><div class="album"><figure class="album-print video-print"><i class="tape" aria-hidden="true"></i>' +
    '<video id="our-video" controls playsinline preload="metadata" poster="recuerdos/instante.webp" aria-label="Video de los dos juntos"' +
    (songRequested ? " muted" : "") + '><source src="recuerdos/juntos.mp4" type="video/mp4"></video>' +
    '<figcaption>Nosotros en movimiento</figcaption></figure></div></article>';
}

function finalPage() {
  return '<article class="spread final" aria-labelledby="page-title"><div class="words">' +
    eyebrow("Mi última nota") + '<h1 id="page-title" tabindex="-1">Siempre, <em>tú.</em></h1>' +
    '<p class="message">Me quedan fotos por tomar contigo, canciones por dedicarte y besos que pienso darte en persona. Mientras tanto, te dejo esto por escrito.</p>' +
    actions("Volver a abrir la carta", true) + '</div><div class="letter-paper"><i class="tape" aria-hidden="true"></i>' +
    '<p class="salutation">Mi amor,</p><p>De todas estas fotos, las que más quiero son las que casi borraríamos. La de la mueca. La del pelo revuelto. La que tomamos porque sí. Ahí estamos tal como somos cuando estamos juntos.</p>' +
    '<p>Cuando me extrañes, vuelve a esta cartita. Y si estoy cerquita, ven y apoya la cabeza aquí otra vez.</p><p class="signed">Te amo, mi vida. ♡</p></div></article>';
}

function updateProgress() {
  const names = ["Portada", ...chapters.map((_, i) => "Recuerdo " + (i + 1)), "Nuestro video", "Última nota"];
  footerLabel.textContent = names[step];
  dots.innerHTML = names.map((_, i) => '<i class="' + (i === step ? "current" : "") + '"></i>').join("");
}

function showPage() {
  if (step === 0) page.innerHTML = cover;
  else if (step === videoStep) page.innerHTML = videoPage();
  else if (step === finalStep) page.innerHTML = finalPage();
  else page.innerHTML = chapterPage();
  page.firstElementChild.classList.add("arrive");
  updateProgress();
  document.querySelector("#page-title").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reduced.matches ? "instant" : "smooth" });
}

function selectPhoto(index) {
  const photos = chapters[step - 1].photos;
  const selected = (index + photos.length) % photos.length;
  positions[step - 1] = selected;
  const [id, caption, alt] = photos[selected];
  const img = document.querySelector("#moment-photo");
  img.src = photoPath(id);
  img.alt = alt;
  document.querySelector("#caption").textContent = caption;
  page.querySelectorAll(".thumb").forEach((thumb, i) => thumb.setAttribute("aria-pressed", String(i === selected)));
}

function startSong() {
  if (songRequested) return;
  songRequested = true;
  panel.hidden = false;
  musicButton.setAttribute("aria-expanded", "true");
  const frame = document.createElement("iframe");
  frame.title = "Ya Borracho de Herencia de Grandes, reproductor oficial de YouTube";
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  const url = new URL("https://www.youtube-nocookie.com/embed/7SsmyjVF1Oo");
  url.search = new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0", enablejsapi: "1" });
  if (location.protocol.startsWith("http")) url.searchParams.set("origin", location.origin);
  frame.src = url.href;
  player.append(frame);
}

musicButton.addEventListener("click", () => {
  startSong();
  document.querySelector("#song-title").focus({ preventScroll: true });
  panel.scrollIntoView({ block: "center", behavior: reduced.matches ? "instant" : "smooth" });
});

document.querySelector("#stop-song").addEventListener("click", () => {
  player.replaceChildren();
  panel.hidden = true;
  musicButton.setAttribute("aria-expanded", "false");
  musicButton.focus({ preventScroll: true });
  songRequested = false;
  window.scrollTo({ top: 0, behavior: reduced.matches ? "instant" : "smooth" });
});

// Let the original clip be heard on its own when its sound is enabled.
function pauseMusicForVideo(event) {
  const video = event.target;
  if (video.id !== "our-video" || video.paused || video.muted || !video.volume) return;
  player.firstElementChild?.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
    "https://www.youtube-nocookie.com"
  );
}
page.addEventListener("play", pauseMusicForVideo, true);
page.addEventListener("volumechange", pauseMusicForVideo, true);

page.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-photo")) return selectPhoto(Number(button.dataset.photo));
  if (button.hasAttribute("data-turn")) return selectPhoto(positions[step - 1] + Number(button.dataset.turn));
  switch (button.dataset.move) {
    case "open": startSong(); step = 1; break;
    case "next": step = Math.min(step + 1, finalStep); break;
    case "back": step = Math.max(step - 1, 0); break;
    case "replay": positions.fill(0); step = 0; break;
    default: return;
  }
  showPage();
});

updateProgress();

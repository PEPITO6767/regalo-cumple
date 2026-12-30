// Los textos se insertan como texto plano para admitir comillas y caracteres especiales.
function texto(selector, valor) {
  document.querySelector(selector).textContent = valor;
}
document.title = regalo.portada;
texto("h1", regalo.portada);
texto("small", "✦  " + regalo.subtitulo + "  ✦");
texto(".note", regalo.sobre);
texto(".paper h2", regalo.saludo);
texto(".paper b", regalo.firma);
texto("section:nth-of-type(4) h2", regalo.ramo);
texto("#wish", regalo.deseo);
const firma = document.querySelector(".paper b");
for (const parrafo of regalo.carta.split(/\n\s*\n/)) {
  const p = document.createElement("p");
  p.textContent = parrafo;
  firma.before(p);
}
for (const frase of regalo.flores) {
  const p = document.createElement("p");
  p.textContent = frase;
  document.querySelector(".garden").append(p);
}
document.querySelector("#song").src = regalo.audio;
document.querySelector(".rotor img").src = regalo.disco;
texto(".track", [regalo.cancion, regalo.artista].filter(Boolean).join(" · "));
const etiquetas = document.querySelectorAll(".rotor textPath");
etiquetas[0].textContent = regalo.cancion.toUpperCase();
etiquetas[1].textContent = regalo.artista.toUpperCase();
for (const etiqueta of etiquetas)
  if (etiqueta.textContent.length > 17)
    etiqueta.style.fontSize = 100 / etiqueta.textContent.length + "px";

document.querySelectorAll("[data-foto]").forEach((marco) => {
  const ruta = regalo.fotos[Number(marco.dataset.foto) - 1];
  if (!ruta) return;
  const imagen = new Image();
  imagen.alt = "Recuerdo " + marco.dataset.foto;
  imagen.onload = () => marco.replaceChildren(imagen);
  imagen.src = ruta;
});
const pages = [...document.querySelectorAll("section")],
  song = document.querySelector("audio"),
  music = document.querySelector("#music"),
  cake = document.querySelector("#pastel");
const vinyl = document.querySelector(".vinyl");
function syncVinyl() {
  vinyl.classList.toggle("playing", !song.paused);
  vinyl.setAttribute("aria-label", (song.paused ? "Reproducir" : "Pausar") + " " + regalo.cancion);
}
song.addEventListener("play", syncVinyl);
song.addEventListener("pause", syncVinyl);
vinyl.onclick = () => music.click();

music.onclick = () =>
  song.paused
    ? song.play().catch(() => (music.lastChild.textContent = "Audio no disponible"))
    : song.pause();
song.onplay = song.onpause = () => {
  music.classList.toggle("on", !song.paused);
  music.lastChild.textContent = song.paused ? "Reproducir música" : "Pausar música";
};
pages
  .slice(2)
  .forEach((s) =>
    s.insertAdjacentHTML(
      "beforeend",
      '<button class="back" onclick="go(1)">← Volver a las sorpresas</button>',
    ),
  );
const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
  ease = "cubic-bezier(.18,.78,.2,1)",
  envelope = document.querySelector("#open");
let current = 0,
  busy = false;
function move(el, frames, duration, delay = 0, easing = ease) {
  if (reduced.matches) return Promise.resolve();
  return el.animate(frames, { duration, delay, easing, fill: "backwards" }).finished.catch(() => {});
}
function reveal(el, delay = 0, from = "translateY(25px)", time = 720) {
  return move(
    el,
    [
      { opacity: 0, transform: from },
      { opacity: 1, transform: getComputedStyle(el).transform },
    ],
    time,
    delay,
  );
}
function arrive(i) {
  const s = pages[i],
    each = (q, fn) => s.querySelectorAll(q).forEach(fn);
  if (i === 0) {
    reveal(s.querySelector("small"), 0);
    reveal(s.querySelector("h1"), 90, "translateY(18px) scale(.93)", 950);
    reveal(envelope, 190, "translateY(48px) rotate(-5deg) scale(.86)", 920);
    each(".sides", (e, n) =>
      move(
        e,
        [
          { opacity: 0, translate: "0 60px", scale: 0.6 },
          { opacity: 1, translate: "0 0", scale: 1 },
        ],
        1000,
        330 + n * 100,
      ),
    );
  } else {
    if (i !== 2) reveal(s.querySelector("h2"), 0, "translateY(-15px) scale(.95)");
    reveal(s.querySelector(".back"), 420);
  }
  if (i === 1)
    each(".choices button", (e, n) =>
      reveal(e, 100 + n * 120, "translateY(48px) rotate(" + (n - 1) * 9 + "deg) scale(.77)", 800),
    );
  if (i === 2) {
    reveal(
      s.querySelector(".paper"),
      0,
      "perspective(950px) translateY(28%) rotateX(22deg) rotate(-5deg) scale(.62)",
      890,
    );
    each(".paper>*", (e, n) => reveal(e, 250 + n * 135, "translateY(14px)", 650));
  }
  if (i === 3) {
    const bouquet = s.querySelector(".garden img");
    move(
      bouquet,
      [
        { opacity: 0, scale: 0.32, rotate: "-14deg" },
        { opacity: 1, scale: 1.04, rotate: "2deg", offset: 0.73 },
        { scale: 1, rotate: "0deg" },
      ],
      950,
      90,
    );
    each(".garden p", (e, n) =>
      reveal(e, 300 + n * 130, "translate(" + (n % 2 ? -30 : 30) + "px,24px) scale(.6)", 680),
    );
  }
  if (i === 4) {
    reveal(s.querySelector(".album"), 180, "translateY(30px) rotate(-8deg)");
    reveal(s.querySelector(".player"), 270, "translateY(30px) rotate(8deg)");
    reveal(cake, 100, "scale(.55) rotate(-24deg)", 950);
    reveal(s.querySelector(".hint"), 420);
  }
}
function scatter(el, party) {
  if (reduced.matches) return;
  let r = el.getBoundingClientRect(),
    x = r.left + r.width / 2,
    y = r.top + (party ? -9 : r.height / 2);
  for (let i = 0; i < (party ? 52 : 13); i++) {
    let p = document.createElement("span"),
      side = i % 2 ? 1 : -1,
      dx = side * (0.08 + Math.random() * 0.48) * Math.min(innerWidth, 850),
      dy = 50 + Math.random() * (party ? 240 : 95);
    p.className = "particle";
    p.textContent = (party ? "♥✦❀" : "✦♡")[i % (party ? 3 : 2)];
    Object.assign(p.style, {
      left: x + "px",
      top: y + "px",
      fontSize: 9 + Math.random() * 14 + "px",
      color: ["#bb224c", "#f88da7", "#dba64e", "#fffbcd"][i % 4],
    });
    document.body.append(p);
    let frames = [];
    for (let j = 0; j <= 24; j++) {
      let t = j / 24,
        X = dx * (1 - Math.pow(1 - t, 2)),
        Y = party ? -4 * dy * t * (1 - t) + (innerHeight - y + 65) * t * t * t : -dy * t;
      frames.push({
        transform:
          "translate(" +
          X +
          "px," +
          Y +
          "px) rotate(" +
          side * t * (party ? 430 : 65) +
          "deg) scale(" +
          Math.min(1, t * 9) +
          ")",
        opacity: Math.min(1, (1 - t) * 3),
      });
    }
    move(p, frames, (party ? 1550 : 780) + Math.random() * 550, Math.random() * 140, "linear").then(() =>
      p.remove(),
    );
  }
}
let firstOpening = true;
async function go(i) {
  if (busy || current === i) return;
  busy = true;
  let s = pages[current];
  if (firstOpening && current === 0 && i === 1) {
    firstOpening = false;
    if (song.paused) song.play().catch(() => (music.lastChild.textContent = "Reproducir música"));
  }
  if (!current && i === 1 && !reduced.matches) {
    envelope.classList.add("unfold");
    scatter(envelope.querySelector(".seal"), false);
    s.querySelectorAll("h1,small,.hint").forEach((e) =>
      e.animate([{ opacity: 1 }, { opacity: 0, translate: "0 -18px" }], {
        duration: 380,
        fill: "forwards",
      }),
    );
    await new Promise((resolve) => setTimeout(resolve, 1190));
  }
  await move(
    s,
    [{ opacity: 1 }, { opacity: 0, transform: "scale(.96) translateY(-12px)" }],
    240,
    0,
    "ease-in",
  );
  s.hidden = true;
  s.querySelectorAll("h1,small,.hint").forEach((e) => e.getAnimations().forEach((a) => a.cancel()));
  envelope.classList.remove("unfold");
  document.querySelectorAll(".particle").forEach((p) => p.remove());
  current = i;
  pages[i].hidden = false;
  document.body.className = ["", "dark", "check", "dark", "check"][i];
  window.scrollTo(0, 0);
  let h = pages[i].querySelector("h1,h2");
  h.tabIndex = -1;
  h.style.outline = "none";
  h.focus({ preventScroll: true });
  arrive(i);
  busy = false;
}
arrive(0);

for (let [x, y] of [
  [6, 22],
  [25, 70],
  [91, 28],
  [78, 40],
  [14, 87],
  [87, 93],
])
  pages[0].insertAdjacentHTML(
    "beforeend",
    '<i class="star" style="left:' + x + "%;top:" + y + '%">✦</i>',
  );
cake.onclick = () => {
  let off = cake.classList.toggle("out");
  document.querySelector("#wish").textContent = off ? regalo.final : regalo.deseo;
  document.querySelector("#instruction").textContent = off
    ? "Toca el pastel para encender otra vez la vela"
    : "Toca la vela para apagarla";
  cake.setAttribute("aria-label", off ? "Encender la vela" : "Apagar la vela");
  reveal(document.querySelector("#wish"), 0, "scale(.86) translateY(10px)");
  if (off) scatter(cake.querySelector(".candle"), true);
};

// El editor solo simula el envío. El sitio publicado usa el webhook configurado.
const formulario = document.querySelector("#wishForm");
const campo = document.querySelector("#wishText");
const estado = document.querySelector("#wishStatus");
const enviar = formulario.querySelector("button");
const destino = regalo.discord || "";
if (/^https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(destino)) {
  formulario.hidden = false;
  formulario.onsubmit = async (event) => {
    event.preventDefault();
    const deseo = campo.value.trim();
    if (!deseo) {
      estado.textContent = "Escribe tu deseo antes de enviarlo.";
      campo.focus();
      return;
    }
    if (enviar.disabled) return;
    if (regalo.vistaPrevia) {
      estado.textContent = "Vista previa · No se envió nada a Discord.";
      return;
    }
    enviar.disabled = true;
    campo.readOnly = true;
    estado.textContent = "Enviando…";
    const datos = new FormData();
    datos.append(
      "payload_json",
      JSON.stringify({
        content: "🎂 **Deseo de cumpleaños**\n" + deseo,
        allowed_mentions: { parse: [] },
        flags: 4,
      }),
    );
    const control = new AbortController();
    const limite = setTimeout(() => control.abort(), 15000);
    try {
      const respuesta = await fetch(destino + "?wait=true", {
        method: "POST",
        body: datos,
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: control.signal,
      });
      if (!respuesta.ok) throw new Error();
      enviar.hidden = true;
      campo.hidden = true;
      campo.style.display = "none";
      formulario.querySelector("label").textContent = "¡Deseo enviado! ♡";
      document.querySelector("#wishNotice").hidden = true;
      estado.textContent = "Tu deseo llegó a Discord.";
      if (!cake.classList.contains("out")) cake.click();
    } catch {
      estado.textContent =
        "No pudimos confirmar el envío. Tu deseo sigue aquí por si quieres volver a intentarlo.";
      campo.readOnly = false;
      enviar.disabled = false;
    } finally {
      clearTimeout(limite);
    }
  };
}

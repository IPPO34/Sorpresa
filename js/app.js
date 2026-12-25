/* =====================================================================
   app.js  ·  lógica del calendario
   Necesita que dias.js se cargue antes (define CONFIG y DIAS).
   Modo prueba: abre la página con  ?prueba=1  para desbloquear todo.
   Para borrar lo abierto/canjeado en tu navegador:  ?reset=1
   ===================================================================== */
(function () {
  "use strict";

  const params = new URLSearchParams(location.search);
  const PRUEBA = params.get("prueba") === "1";

  /* ---------- almacenamiento seguro (puede fallar en modo privado) ---------- */
  const LS = {
    get(k, def) { try { const v = localStorage.getItem("adv_" + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem("adv_" + k, JSON.stringify(v)); } catch (e) { /* sin memoria, no pasa nada */ } },
    clear() { try { Object.keys(localStorage).filter(k => k.startsWith("adv_")).forEach(k => localStorage.removeItem(k)); } catch (e) {} }
  };
  if (params.get("reset") === "1") LS.clear();

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

  /* ---------- iconos (SVG de trazo) ---------- */
  const IC = {
    mail:  '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    gift:  '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    lock:  '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    help:  '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    list:  '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/>',
    phones:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>'
  };
  const svg = (name, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[name]}</svg>`;

  const TIPOS = {
    carta:    { icono: "mail",   nombre: "Carta" },
    foto:     { icono: "camera", nombre: "Recuerdo" },
    cupon:    { icono: "ticket", nombre: "Cupón" },
    audio:    { icono: "music",  nombre: "Audio" },
    acertijo: { icono: "help",   nombre: "Acertijo" },
    video:    { icono: "video",  nombre: "Video" },
    razones:  { icono: "list",   nombre: "Razones" },
    regalo:   { icono: "gift",   nombre: "Regalo" },
    timeline: { icono: "clock",  nombre: "Línea de tiempo" },
    playlist: { icono: "phones", nombre: "Playlist" },
    enlace:   { icono: "gift",   nombre: "Sorpresa" },
    final:    { icono: "heart",  nombre: "Sorpresa final" }
  };

  /* ---------- fechas ---------- */
  function disponible(dia) {
    if (PRUEBA) return true;
    return new Date() >= new Date(CONFIG.anio, 11, dia, 0, 0, 0);
  }

  /* ---------- estado ---------- */
  let abiertos = LS.get("abiertos", []);
  let canjeados = LS.get("canjeados", []);
  let resueltos = LS.get("resueltos", []);
  const yaAbierto = d => abiertos.includes(d);

  /* =================================================================
     PANTALLAS Y CLAVE
     ================================================================= */
  const pClave = $("#pantalla-clave");
  const pCarta = $("#pantalla-carta");
  const pCal = $("#pantalla-calendario");

  function mostrar(p) {
    [pClave, pCarta, pCal].forEach(x => x.classList.remove("activa"));
    p.classList.add("activa");
    window.scrollTo(0, 0);
  }

  function clavesValidas() {
    const out = [];
    CONFIG.fechasClave.forEach(f => { out.push(f); if (f.length === 8) out.push(f.slice(0, 4) + f.slice(6)); });
    return out;
  }

  $("#form-clave").addEventListener("submit", e => {
    e.preventDefault();
    const val = $("#input-clave").value.replace(/\D/g, "");
    
if (clavesValidas().includes(val)) {
  LS.set("musica", true);
  intentarMusica();

  if (LS.get("carta_vista", false)) {
    entrar(false);
  } else {
    mostrarCarta(false);
  }
}
 else {
      const inp = $("#input-clave");
      $("#msg-clave").textContent = "Mmm, esa no es. Pista: " + CONFIG.pistaClave.toLowerCase() + " ♡";
      inp.classList.remove("sacudir"); void inp.offsetWidth; inp.classList.add("sacudir");
    }
  });

  function entrar(conMusica) {
    mostrar(pCal);
    construirCalendario();
    if (conMusica && LS.get("musica", true) !== false) intentarMusica();
  }

  /* =================================================================
     CALENDARIO
     ================================================================= */
  function estadoPuerta(d) {
    if (!disponible(d)) return "bloqueada";
    return yaAbierto(d) ? "abierta" : "nueva";
  }

  function puertaHTML(item) {
    const st = estadoPuerta(item.dia);
    const t = TIPOS[item.tipo] || TIPOS.carta;
    const icono = st === "bloqueada" ? "lock" : st === "nueva" ? "heart" : t.icono;
    const lbl = st === "bloqueada" ? `Día ${item.dia}, bloqueado` : `Día ${item.dia}, ${t.nombre}`;
    return `<button type="button" class="puerta ${st}" data-dia="${item.dia}" aria-label="${esc(lbl)}">
              <span class="num">${item.dia}</span>${svg(icono)}</button>`;
  }

  function construirCalendario() {
    $("#rejilla").innerHTML = DIAS.filter(x => x.dia <= 24).map(puertaHTML).join("");
    pintarFinal();
    if (PRUEBA) avisoPrueba();
  }

  function pintarFinal() {
    const item = DIAS.find(x => x.dia === 25);
    const b = $("#puerta-final");
    if (!item) { b.parentElement.hidden = true; return; }
    const st = estadoPuerta(25);
    b.className = "puerta-final " + st;
    b.dataset.dia = 25;
    b.innerHTML = svg(st === "bloqueada" ? "lock" : "heart") + (st === "bloqueada" ? "25 de diciembre" : "Sorpresa final");
  }

  function refrescarPuerta(d) {
    const item = DIAS.find(x => x.dia === d);
    if (!item) return;
    if (d === 25) { pintarFinal(); return; }
    const el = $(`.puerta[data-dia="${d}"]`);
    if (el) el.outerHTML = puertaHTML(item);
  }

  function clickPuerta(e) {
    const b = e.target.closest("[data-dia]");
    if (!b) return;
    const d = Number(b.dataset.dia);
    if (!disponible(d)) {
      b.classList.remove("sacude"); void b.offsetWidth; b.classList.add("sacude");
      toast(d === 25 ? "La sorpresa final se abre el 25 de diciembre ♡" : `Esta puerta se abre el ${d} de diciembre. ¡Paciencia, mi amor! ♡`);
      return;
    }
    abrirDia(d);
  }
  $("#rejilla").addEventListener("click", clickPuerta);
  $("#puerta-final").addEventListener("click", clickPuerta);

  function avisoPrueba() {
    const pend = DIAS.filter(x => JSON.stringify(x).includes("[[")).map(x => x.dia);
    const box = $("#aviso-prueba");
    box.hidden = false;
    box.innerHTML = "<b>MODO PRUEBA</b> (todo desbloqueado). " +
      (pend.length ? "Días con [[texto pendiente]] por completar: <b>" + pend.join(", ") + "</b>." : "No quedan [[pendientes]] en el texto. ✔") +
      ' <button type="button" id="cerrar-aviso" style="margin-left:8px">ocultar</button>';
    $("#cerrar-aviso").onclick = () => { box.hidden = true; };
  }

  /* =================================================================
     MODAL
     ================================================================= */
  const modal = $("#modal");
  const cont = $("#modal-contenido");
  let diaActual = null;

  const parrafos = t => String(t || "").split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join("");

  function mediaVacia(msg) { return `<div class="no-media">${esc(msg)}</div>`; }

  const render = {
    carta(i) {
      const foto = i.foto ? `<div class="pol-clip"><img src="${esc(i.foto)}" alt=""></div>` : "";
      return `<article class="papel">
        <div class="sello">${svg("heart")}</div>
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${foto}${parrafos(i.texto)}
        ${i.cierre ? `<p class="cierre">${esc(i.cierre)}</p>` : ""}<p class="firma">${esc(CONFIG.firma)}</p>
      </article>`;
    },
    foto(i) {
      return `<article class="panel">
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        <img class="foto-grande" src="${esc(i.foto)}" alt="">
        ${parrafos(i.texto)}
      </article>`;
    },
    cupon(i) {
      const ok = canjeados.includes(i.dia);
      return `<article class="cupon ${ok ? "canjeado" : ""}" id="cupon-${i.dia}">
        <div class="etq">Cupón de amor</div>
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        <p>${esc(i.descripcion)}</p>
        ${i.vence ? `<div class="vence">Válido hasta el ${esc(i.vence)}</div>` : ""}
        <button type="button" class="btn-cupon" data-canjear="${i.dia}" ${ok ? "disabled" : ""}>${ok ? "Ya canjeado ✔" : "Canjear ♡"}</button>
        <div class="sello-canjeado">¡Canjeado!</div>
      </article>`;
    },
    audio(i) {
      return `<article class="panel">
        ${svg("music", "icono-grande")}
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${i.texto ? parrafos(i.texto) : ""}
        <audio controls preload="metadata" src="${esc(i.archivo)}"></audio>
      </article>`;
    },
    video(i) {
      return `<article class="panel">
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${i.texto ? parrafos(i.texto) : ""}
        <video controls playsinline preload="metadata" src="${esc(i.archivo)}"></video>
      </article>`;
    },
    acertijo(i) {
      const hecho = resueltos.includes(i.dia);
      const pregs = i.preguntas.map((p, n) => `
        <div class="pregunta ${hecho ? "ok" : ""}" data-n="${n}">
          <label for="r-${n}">${esc(p.q)}</label>
          <div class="fila-resp"><input id="r-${n}" type="text" autocomplete="off" ${hecho ? "disabled" : ""}><button type="button" data-chk="${n}" ${hecho ? "disabled" : ""}>Probar</button></div>
          <div class="res"></div>
        </div>`).join("");
      return `<article class="panel">
        ${svg("help", "icono-grande")}
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        <p>${esc(i.intro || "")}</p>
        ${pregs}
        <div class="premio ${hecho ? "visible" : ""}" id="premio">${esc(i.premio)}</div>
      </article>`;
    },
    razones(i) {
      return `<article class="panel">
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        <ol class="lista-razones">${i.razones.map(r => `<li>${esc(r)}</li>`).join("")}</ol>
        ${i.texto ? parrafos(i.texto) : ""}
      </article>`;
    },
    regalo(i) {
      return `<article class="panel">
        ${svg("gift", "icono-grande")}
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${parrafos(i.texto)}
        <div class="pista">${esc(i.pista)}</div>
      </article>`;
    },
    timeline(i) {
      return `<article class="panel">
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        <ul class="linea-tiempo">${i.items.map(x => `
          <li><div class="fecha-tl">${esc(x.fecha)}</div><p>${esc(x.texto)}</p>${x.foto ? `<img src="${esc(x.foto)}" alt="" onerror="this.remove()">` : ""}</li>`).join("")}
        </ul>
      </article>`;
    },
    playlist(i) {
      const link = i.enlace ? `<p><a class="btn-oro enlace-btn" href="${esc(i.enlace)}" target="_blank" rel="noopener">Escuchar la playlist ♪</a></p>` : "";
      return `<article class="panel">
        ${svg("phones", "icono-grande")}
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${i.texto ? parrafos(i.texto) : ""}${link}
        <ul class="canciones">${i.canciones.map(c => `<li><b>${esc(c.nombre)}</b><br>${esc(c.motivo)}</li>`).join("")}</ul>
      </article>`;
    },
    enlace(i) {
      return `<article class="panel">
        ${svg("gift", "icono-grande")}
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${i.texto ? parrafos(i.texto) : ""}
        <p style="text-align:center;margin:22px 0 8px"><a class="btn-oro enlace-btn" href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.boton || "Abrir ♡")}</a></p>
      </article>`;
    },
    final(i) {
      return `<article class="papel">
        <div class="sello">${svg("heart")}</div>
        <h2 id="modal-titulo">${esc(i.titulo)}</h2>
        ${parrafos(i.texto)}
        <p class="firma">${esc(CONFIG.firma)}</p>
      </article>`;
    }
  };

  function abrirDia(d) {
    const item = DIAS.find(x => x.dia === d);
    if (!item) return;
    diaActual = d;
    const t = TIPOS[item.tipo] || TIPOS.carta;
    cont.innerHTML = (render[item.tipo] || render.carta)(item);
    $("#modal-etiqueta").textContent = d === 25 ? "Día 25 · Sorpresa final" : `Día ${d} · ${t.nombre}`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal-caja").scrollTop = 0;
    $(".modal-x").focus({ preventScroll: true });

    // si falta una imagen o un audio/video, avisar con cariño en vez de dejarlo roto
    cont.querySelectorAll("audio, video").forEach(m => m.addEventListener("error", () => {
      m.outerHTML = mediaVacia("Este contenido todavía no está cargado. (Falta el archivo " + (item.archivo || "") + ")");
    }, true));
    cont.querySelectorAll("img.foto-grande, .pol-clip img").forEach(im => im.addEventListener("error", () => { im.style.display = "none"; }));

    if (!yaAbierto(d)) { abiertos.push(d); LS.set("abiertos", abiertos); refrescarPuerta(d); }
    if (d === 25) lanzarConfeti();
  }

  function cerrar() {
    cont.querySelectorAll("audio, video").forEach(m => { try { m.pause(); } catch (e) {} });
    modal.hidden = true;
    cont.innerHTML = "";
    document.body.style.overflow = "";
    diaActual = null;
  }

  modal.addEventListener("click", e => {
    if (e.target.closest("[data-cerrar]")) { cerrar(); return; }

    const canj = e.target.closest("[data-canjear]");
    if (canj) {
      const d = Number(canj.dataset.canjear);
      if (!canjeados.includes(d)) { canjeados.push(d); LS.set("canjeados", canjeados); }
      const item = DIAS.find(x => x.dia === d);
      canj.disabled = true; canj.textContent = "Ya canjeado ✔";
      $("#cupon-" + d).classList.add("canjeado");
      lanzarConfeti(60);
      if (CONFIG.whatsapp) {
        const txt = encodeURIComponent(`¡Hola! Quiero canjear mi cupón del día ${d}: "${item.titulo}" ♡`);
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${txt}`, "_blank", "noopener");
      } else {
        toast("¡Cupón canjeado! Avísale a Carlos para hacerlo realidad ♡");
      }
      return;
    }

    const chk = e.target.closest("[data-chk]");
    if (chk) comprobar(Number(chk.dataset.chk));
  });

  cont.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches(".fila-resp input")) {
      e.preventDefault();
      comprobar(Number(e.target.closest(".pregunta").dataset.n));
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) cerrar(); });

  function comprobar(n) {
    const item = DIAS.find(x => x.dia === diaActual);
    if (!item) return;
    const bloque = cont.querySelector(`.pregunta[data-n="${n}"]`);
    const input = bloque.querySelector("input");
    const res = bloque.querySelector(".res");
    const resp = norm(input.value);
    const p = item.preguntas[n];
    let ok;
    if (!resp) { res.textContent = "Escribe tu respuesta primero ♡"; bloque.classList.remove("ok"); bloque.classList.add("mal"); return; }
    ok = p.respuestas === null ? true : p.respuestas.some(r => { const x = norm(r); return resp === x || (x.length >= 4 && resp.includes(x)); });
    if (ok) {
      bloque.classList.remove("mal"); bloque.classList.add("ok");
      res.textContent = "¡Correcto! ♡";
      input.disabled = true; bloque.querySelector("button").disabled = true;
      if (cont.querySelectorAll(".pregunta.ok").length === item.preguntas.length) {
        $("#premio").classList.add("visible");
        resueltos.push(item.dia); LS.set("resueltos", resueltos);
        lanzarConfeti(90);
      }
    } else {
      bloque.classList.remove("ok"); bloque.classList.add("mal");
      res.textContent = "Mmm, casi... inténtalo otra vez ♡";
      input.classList.remove("sacudir"); void input.offsetWidth; input.classList.add("sacudir");
    }
  }

  /* =================================================================
     TOAST
     ================================================================= */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.hidden = true; }, 3400);
  }

  /* =================================================================
     MÚSICA
     ================================================================= */
  const musica = $("#musica");
  const btnMusica = $("#btn-musica");
  musica.src = CONFIG.musicaFondo;
  musica.volume = 0.5;
  const pintarMusica = () => btnMusica.setAttribute("aria-pressed", String(!musica.paused));
  musica.addEventListener("play", pintarMusica);
  musica.addEventListener("pause", pintarMusica);
  musica.addEventListener("error", () => { btnMusica.setAttribute("aria-pressed", "false"); });
  function intentarMusica() { const p = musica.play(); if (p && p.catch) p.catch(() => {}); }
  btnMusica.addEventListener("click", () => {
    if (musica.paused) {
      const p = musica.play();
      if (p && p.catch) p.catch(() => toast("No encontré la música de fondo (media/musica.mp3)."));
      LS.set("musica", true);
    } else {
      musica.pause(); LS.set("musica", false);
    }
  });
  // pausar la música cuando suena un audio/video de una puerta, y reanudar al cerrar
  let musicaPausadaPorMedia = false;
  modal.addEventListener("play", e => {
    if (e.target.matches("audio, video") && !musica.paused) { musica.pause(); musicaPausadaPorMedia = true; }
  }, true);
  const reanudar = () => { if (musicaPausadaPorMedia && LS.get("musica", true) !== false) { intentarMusica(); } musicaPausadaPorMedia = false; };
  new MutationObserver(() => { if (modal.hidden) reanudar(); }).observe(modal, { attributes: true, attributeFilter: ["hidden"] });

  /* =================================================================
     FOTOS DE LAS ESQUINAS: si falta la imagen, se ve un corazón
     ================================================================= */
  document.querySelectorAll(".polaroid img").forEach(img => {
    const fallo = () => img.parentElement.classList.add("sin-foto");
    img.addEventListener("error", fallo);
    if (img.complete && img.naturalWidth === 0) fallo();
  });

  /* =================================================================
     POLVO DORADO (fondo) Y CONFETI
     ================================================================= */
  const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  (function polvo() {
    const c = $("#polvo"), ctx = c.getContext("2d");
    let w, h, ps = [];
    function medir() { w = c.width = innerWidth; h = c.height = innerHeight; }
    medir(); addEventListener("resize", medir);
    const chico = innerWidth < 700;
    const N = chico ? 70 : 130;           // motitas de polvo dorado
    const E = chico ? 16 : 30;            // estrellas brillantes de 4 puntas
    for (let i = 0; i < N; i++) ps.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + .3, v: Math.random() * .22 + .05, a: Math.random() * Math.PI * 2, t: Math.random() * .6 + .25 });
    const es = Array.from({ length: E }, () => ({ x: Math.random() * w, y: Math.random() * h, s: Math.random() * 9 + 5, f: Math.random() * 6.28, v: .012 + Math.random() * .02 }));
    function estrella(x, y, s, o) {
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = o;
      ctx.shadowColor = "rgba(255,225,160,1)"; ctx.shadowBlur = 12; ctx.fillStyle = "#fff1c8";
      ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * .13, -s * .13, s, 0); ctx.quadraticCurveTo(s * .13, s * .13, 0, s);
      ctx.quadraticCurveTo(-s * .13, s * .13, -s, 0); ctx.quadraticCurveTo(-s * .13, -s * .13, 0, -s);
      ctx.fill(); ctx.restore();
    }
    function dibujar() {
      ctx.clearRect(0, 0, w, h);
      ps.forEach(p => {
        const o = (Math.sin(p.a * 2) + 1) / 2 * p.t + .15;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = `rgba(240,210,143,${o})`; ctx.shadowColor = "rgba(240,210,143,.8)"; ctx.shadowBlur = 8; ctx.fill();
      });
      es.forEach(e => estrella(e.x, e.y, e.s, Math.max(.05, (Math.sin(e.f) + 1) / 2)));
    }
    if (reducido) { dibujar(); return; }
    (function paso() {
      ps.forEach(p => {
        p.y -= p.v; p.a += .02; p.x += Math.sin(p.a) * .25;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      });
      es.forEach(e => { e.f += e.v; });
      dibujar();
      requestAnimationFrame(paso);
    })();
  })();

  function lanzarConfeti(cantidad = 140) {
    if (reducido) return;
    const c = $("#confeti"), ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    const col = ["#D4AF6A", "#f0d28f", "#C45B6E", "#FFF1E0", "#8a1c30"];
    const ps = Array.from({ length: cantidad }, () => ({
      x: c.width / 2 + (Math.random() - .5) * 120, y: c.height * .55,
      vx: (Math.random() - .5) * 12, vy: -Math.random() * 13 - 4, g: .32 + Math.random() * .12,
      s: Math.random() * 7 + 4, r: Math.random() * 6.28, vr: (Math.random() - .5) * .35,
      c: col[(Math.random() * col.length) | 0], corazon: Math.random() < .35
    }));
    let f = 0;
    (function paso() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach(p => {
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vx *= .99;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.corazon) { ctx.font = p.s * 2 + "px serif"; ctx.fillText("♥", -p.s, p.s); }
        else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      });
      if (++f < 170) requestAnimationFrame(paso); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* =================================================================
     ARRANQUE
     ================================================================= */
  /* ---------- decoración: luna brillante, corazones dorados, lazos ---------- */
  document.querySelectorAll(".luna").forEach(l => {
    l.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#luna"/>' +
      '<use class="tw" href="#brillo" x="74" y="-8" width="20" height="20"/>' +
      '<use class="tw t2" href="#brillo" x="96" y="26" width="12" height="12"/>' +
      '<use class="tw t3" href="#brillo" x="-14" y="62" width="14" height="14"/></svg>';
  });

  (function corazones() {
    const capa = document.createElement("div");
    capa.id = "corazones";
    $("#decor").appendChild(capa);
    const n = innerWidth < 700 ? 15 : 24;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      const t = 11 + Math.random() * 17;
      const borde = Math.random() < .65;     // la mayoría cerca de los bordes, como en el diseño
      const x = borde ? (Math.random() < .5 ? Math.random() * 16 : 84 + Math.random() * 14) : Math.random() * 94;
      s.style.cssText = `left:${x}%;top:${Math.random() * 94}%;width:${t}px;height:${t}px;` +
        `animation-duration:${5 + Math.random() * 5}s;animation-delay:${-Math.random() * 8}s`;
      s.innerHTML = '<svg viewBox="0 0 24 24"><use href="#corazon"/></svg>';
      capa.appendChild(s);
    }
  })();

  document.querySelectorAll(".polaroid").forEach((p, i) => {
    const z = document.createElement("i");
    z.className = "lazo " + (i % 2 ? "der" : "izq");
    z.innerHTML = '<svg viewBox="0 0 60 50"><use href="#lazo"/></svg>';
    p.appendChild(z);
  });

    /* ---------- música: arranca con el primer toque (el navegador no permite sonido sin un toque) ---------- */
   

function musicaConPrimerToque(e) {
  if (e.target.closest && e.target.closest("#btn-musica")) return;

  if (LS.get("musica", true) === false) return;

  if (!musica.paused) return;

  intentarMusica();

  const comprobarReproduccion = () => {
    if (!musica.paused) {
      document.removeEventListener("click", musicaConPrimerToque, true);
      document.removeEventListener("pointerdown", musicaConPrimerToque, true);
      document.removeEventListener("touchstart", musicaConPrimerToque, true);
      document.removeEventListener("keydown", musicaConPrimerToque, true);
    }
  };

  musica.addEventListener("playing", comprobarReproduccion, { once: true });
}

document.addEventListener("click", musicaConPrimerToque, true);
document.addEventListener("pointerdown", musicaConPrimerToque, true);
document.addEventListener("touchstart", musicaConPrimerToque, true);
document.addEventListener("keydown", musicaConPrimerToque, true);


    /* ---------- corazones que salen al tocar o hacer clic ---------- */
  function corazonesEn(x, y, n) {
    const cols = ["#f0d28f", "#e8c27a", "#ff8a9a", "#C45B6E", "#FFF1E0"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "chispa-corazon";
      s.textContent = Math.random() < .6 ? "♥" : "♡";
      const ang = Math.random() * 6.283, d = 30 + Math.random() * 70;
      s.style.cssText = `left:${x}px;top:${y}px;font-size:${10 + Math.random() * 16}px;color:${cols[(Math.random() * cols.length) | 0]};` +
        `--dx:${Math.cos(ang) * d}px;--dy:${Math.sin(ang) * d - 50}px;--giro:${(Math.random() - .5) * 60}deg`;
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }
  document.addEventListener("pointerdown", e => {
    if (e.target.closest("video, audio, input, textarea")) return;
    corazonesEn(e.clientX, e.clientY, e.target.closest("button, .puerta") ? 12 : 6);
  });

    /* ---------- LA CARTA (clave → carta → calendario) ---------- */
  function construirCarta() {
    let n = 0;
    const cuerpo = CARTA.contenido.map(b => {
      if (typeof b === "string") return `<p>${esc(b)}</p>`;
      n++;
      return `<figure class="foto-carta ${n % 2 ? "izq" : "der"}"><img src="${esc(b.foto)}" alt="" onerror="this.closest('figure').remove()">` +
             (b.pie ? `<figcaption>${esc(b.pie)}</figcaption>` : "") + `</figure>`;
    }).join("");
    $("#carta-papel").innerHTML =
      `<div class="sello">${svg("heart")}</div><h2>${esc(CARTA.titulo)}</h2>${cuerpo}<p class="firma">${esc(CONFIG.firma)}</p>`;
  }

  // abierta = true muestra directamente la carta leída (para "Releer mi carta")
  function mostrarCarta(abierta) {
    construirCarta();
    $("#carta-cerrada").hidden = !!abierta;
    $("#carta-abierta").hidden = !abierta;
    mostrar(pCarta);
  }

  $("#btn-abrir").addEventListener("click", () => {
    const sobre = $(".carta-sobre");
    sobre.classList.add("saliendo");
    setTimeout(() => {
      sobre.classList.remove("saliendo");
      $("#carta-cerrada").hidden = true;
      $("#carta-abierta").hidden = false;
      window.scrollTo(0, 0);
    }, 600);
  });

  $("#btn-sorpresa").addEventListener("click", () => {
    LS.set("carta_vista", true);
    lanzarConfeti(90);
    entrar(false);
  });

  $("#btn-releer").addEventListener("click", () => mostrarCarta(true));

  mostrar(pClave);
})();

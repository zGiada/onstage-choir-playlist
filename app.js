/* OnStage Choir Playlist — logica dell'app. Di norma non serve modificare questo file: i dati sono in data.js */
(function () {
  "use strict";

  const D = window.OMC_DATA;
  const STORE_KEY = "omc-studio:v1";
  const SPEEDS = [1, 0.9, 0.8, 0.7];

  const SEZ = Object.fromEntries(D.sezioni.map((s) => [s.id, s]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Stato salvato sul dispositivo ---------------- */
  const blank = { utente: null, ospiteVoce: null, voceOverride: {}, scelte: {}, studiate: {}, velocita: 1 };
  let S = load();
  function load() {
    try { return Object.assign({}, blank, JSON.parse(localStorage.getItem(STORE_KEY) || "{}")); }
    catch (e) { return Object.assign({}, blank); }
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* storage non disponibile */ } }

  /* ---------------- Utente e voce ---------------- */
  const userKey = () => S.utente || "__ospite__";
  const person = () => D.persone.find((p) => p.nome === S.utente) || null;
  const isLogged = () => !!(S.utente ? person() : S.ospiteVoce);
  function currentVoice() {
    return S.voceOverride[userKey()] || (person() && person().voce) || S.ospiteVoce || D.sezioni[0].id;
  }
  const voiceColor = (v) => (SEZ[v] ? SEZ[v].colore : "#8b8798");
  const trackColor = (t) => (t.voci && t.voci.length ? voiceColor(t.voci[0]) : "#8b8798");

  /* ---------------- Scelta della traccia ---------------- */
  function defaultTrack(songId) {
    const song = D.canzoni[songId];
    const tr = song.tracce || [];
    if (!tr.length) return { track: null, why: "nessuna" };
    const p = person();
    const exc = p && p.eccezioni && p.eccezioni[songId];
    if (exc) {
      const byId = tr.find((t) => t.id === exc);
      if (byId) return { track: byId, why: "eccezione" };
      const byVoice = tr.find((t) => t.voci.includes(exc));
      if (byVoice) return { track: byVoice, why: "eccezione", voce: exc };
    }
    const v = currentVoice();
    const mine = tr.find((t) => t.voci.includes(v));
    if (mine) return { track: mine, why: "voce" };
    for (const alt of D.ripiego[v] || []) {
      const t = tr.find((x) => x.voci.includes(alt));
      if (t) return { track: t, why: "ripiego", voce: alt };
    }
    const generic = tr.find((t) => !t.voci.length);
    const hasSections = tr.some((t) => t.voci.length);
    return { track: generic || tr[0], why: hasSections ? "assente" : "generica" };
  }
  function chosenTrack(songId) {
    const saved = (S.scelte[userKey()] || {})[songId];
    const song = D.canzoni[songId];
    const t = saved && (song.tracce || []).find((x) => x.id === saved);
    const def = defaultTrack(songId);
    if (t && def.track && t.id !== def.track.id) return { track: t, why: "scelta", def };
    return Object.assign({ def }, def);
  }
  function setChoice(songId, trackId) {
    const k = userKey();
    S.scelte[k] = S.scelte[k] || {};
    const dt = defaultTrack(songId).track;
    if (dt && dt.id === trackId) delete S.scelte[k][songId];
    else S.scelte[k][songId] = trackId;
    save();
  }

  /* ---------------- Studiate ---------------- */
  const isStudied = (songId) => !!(S.studiate[userKey()] || {})[songId];
  function toggleStudied(songId) {
    const k = userKey();
    S.studiate[k] = S.studiate[k] || {};
    if (S.studiate[k][songId]) delete S.studiate[k][songId];
    else S.studiate[k][songId] = true;
    save();
  }

  /* ---------------- Date ---------------- */
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  const MESI_BREVI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
  const GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function parseDate(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
  function today() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function daysTo(s) { return Math.round((parseDate(s) - today()) / 86400000); }
  function countdown(s) {
    const n = daysTo(s);
    if (n === 0) return "Oggi!";
    if (n === 1) return "Domani";
    if (n > 1) return "tra " + n + " giorni";
    return "Passata";
  }
  const scalette = D.scalette.slice().sort((a, b) => a.data.localeCompare(b.data));
  function defaultScaletta() {
    const fromHash = decodeURIComponent(location.hash.slice(1));
    if (scalette.some((s) => s.data === fromHash)) return fromHash;
    const next = scalette.find((s) => daysTo(s.data) >= 0);
    return (next || scalette[scalette.length - 1] || {}).data;
  }
  let currentScaletta = defaultScaletta();

  /* ---------------- Drive ---------------- */
  const audioUrl = (id) => "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(id);
  const previewUrl = (id) => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
  const fileUrl = (id) => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/view";
  const folderUrl = (id) => "https://drive.google.com/drive/folders/" + encodeURIComponent(id);

  /* ======================================================================
     RENDER
     ====================================================================== */
  const app = $("#app");

  function render() {
    if (!isLogged()) { S.utente = null; renderLogin(); }
    else renderMain();
    syncPlayingMarks();
  }

  /* ---------- Login ---------- */
  let loginFilter = "";
  let guestMode = false;
  function renderLogin() {
    const groups = D.sezioni.map((s) => ({
      s,
      people: D.persone.filter((p) => p.voce === s.id && p.nome.toLowerCase().includes(loginFilter.toLowerCase()))
    })).filter((g) => g.people.length);

    app.innerHTML = `
      <main class="login">
        <div class="login-hero">
          <img class="logo-full" src="assets/logo.png" alt="OnStage Modern Choir">
          <h1>Ciao! <span>Chi sei?</span></h1>
          <p>Scegli il tuo nome: ti preparo le canzoni da studiare con le tracce della tua voce.</p>
        </div>

        ${guestMode ? `
          <section class="card guest">
            <h2>Entra come ospite</h2>
            <p class="muted">Scegli la sezione in cui canti.</p>
            <div class="voice-grid">
              ${D.sezioni.map((s) => `<button class="voice-pick" data-guest="${s.id}" style="--c:${s.colore}"><span class="dot"></span>${esc(s.nome)}</button>`).join("")}
            </div>
            <button class="link-btn" data-action="guest-cancel">← Torna alla lista</button>
          </section>
        ` : `
          ${D.persone.length > 8 ? `<div class="search"><svg viewBox="0 0 24 24"><path d="M10 4a6 6 0 1 0 3.87 10.59l4.27 4.27 1.41-1.41-4.27-4.27A6 6 0 0 0 10 4zm0 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg><input id="login-search" type="search" placeholder="Cerca il tuo nome…" value="${esc(loginFilter)}" autocomplete="off"></div>` : ""}
          <div class="people">
            ${groups.map((g) => `
              <section class="people-group">
                <h3 style="--c:${g.s.colore}"><span class="dot"></span>${esc(g.s.nome)}</h3>
                <div class="people-grid">
                  ${g.people.map((p) => `
                    <button class="person" data-person="${esc(p.nome)}" style="--c:${g.s.colore}">
                      <span class="avatar">${esc(initials(p.nome))}</span>
                      <span class="person-name">${esc(p.nome)}</span>
                    </button>`).join("")}
                </div>
              </section>`).join("") || `<p class="muted center">Nessun nome trovato.</p>`}
          </div>
          <button class="link-btn center-block" data-action="guest">Non sei in lista? Entra come ospite →</button>
        `}
        <footer class="foot"><a href="https://www.musiconstage.eu/" target="_blank" rel="noopener">${esc(D.coro)} · Music OnStage ↗</a></footer>
      </main>`;

    const search = $("#login-search");
    if (search) {
      search.addEventListener("input", (e) => {
        loginFilter = e.target.value;
        const pos = e.target.selectionStart;
        renderLogin();
        const s2 = $("#login-search"); s2.focus(); s2.setSelectionRange(pos, pos);
      });
    }
  }

  /* ---------- Vista principale ---------- */
  function renderMain() {
    const p = person();
    const name = p ? p.nome : "Ospite";
    const v = currentVoice();
    const sc = scalette.find((s) => s.data === currentScaletta) || scalette[0];

    if (!sc) {
      app.innerHTML = `<main class="main">${topbar(name, v)}<p class="muted center">Nessuna scaletta definita in data.js.</p></main>`;
      return;
    }

    const songs = sc.canzoni.filter((id) => D.canzoni[id]);
    const done = songs.filter(isStudied).length;
    const pct = songs.length ? Math.round((done / songs.length) * 100) : 0;
    const d = parseDate(sc.data);
    const dd = daysTo(sc.data);

    app.innerHTML = `
      <main class="main">
        ${topbar(name, v)}

        <nav class="tabs" role="tablist">
          ${scalette.map((s) => {
            const sd = parseDate(s.data);
            const past = daysTo(s.data) < 0;
            return `<button role="tab" class="tab ${s.data === sc.data ? "active" : ""} ${past ? "past" : ""}" data-scaletta="${s.data}" aria-selected="${s.data === sc.data}">
              <span class="tab-day">${sd.getDate()}</span><span class="tab-month">${MESI_BREVI[sd.getMonth()]}</span>
            </button>`;
          }).join("")}
        </nav>

        <section class="hero card">
          <div class="hero-top">
            <div>
              <div class="eyebrow">${esc(GIORNI[d.getDay()])} ${d.getDate()} ${esc(MESI[d.getMonth()])}</div>
              <h1 class="hero-title">${esc(sc.titolo || "Scaletta")}</h1>
              ${sc.nota ? `<div class="hero-note">${esc(sc.nota)}</div>` : ""}
            </div>
            <div class="countdown ${dd < 0 ? "past" : dd <= 3 ? "soon" : ""}">${esc(countdown(sc.data))}</div>
          </div>
          <div class="progress-wrap">
            <div class="progress-label"><span>${done} di ${songs.length} studiate</span><span>${pct}%</span></div>
            <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>
          </div>
        </section>

        <ol class="songs">
          ${songs.map((id, i) => songCard(id, i)).join("")}
        </ol>

        <footer class="foot">
          <a href="${folderUrl("1KFqOWWlBx4YM9vbiXUMuuzQ8kL5UaIBT")}" target="_blank" rel="noopener">Cartella completa su Drive ↗</a>
          <span>·</span><a href="https://www.musiconstage.eu/" target="_blank" rel="noopener">musiconstage.eu ↗</a>
          <span>·</span><span>Le tue scelte restano salvate su questo dispositivo</span>
        </footer>
      </main>
      ${sheetOpen ? profileSheet() : ""}`;
  }

  function topbar(name, v) {
    return `
      <header class="topbar">
        <div class="brand">${logo()}<span>OnStage <b>Playlist</b></span></div>
        <button class="me" data-action="profile" style="--c:${voiceColor(v)}" aria-label="Profilo">
          <span class="me-text"><span class="me-name">${esc(name)}</span><span class="me-voice">${esc(SEZ[v] ? SEZ[v].nome : v)}</span></span>
          <span class="avatar">${esc(initials(name))}</span>
        </button>
      </header>`;
  }

  function songCard(id, i) {
    const song = D.canzoni[id];
    const ch = chosenTrack(id);
    const t = ch.track;
    const studied = isStudied(id);
    if (!t) return emptyCard(id, song, i, studied);
    const col = trackColor(t);

    let hint = "";
    if (ch.why === "voce") hint = "la tua voce";
    else if (ch.why === "eccezione") hint = "la tua parte in questo brano";
    else if (ch.why === "ripiego") hint = "non c'è la traccia della tua sezione";
    else if (ch.why === "generica") hint = "traccia unica per tutti";
    else if (ch.why === "assente") hint = "nessuna traccia per la tua sezione";
    else if (ch.why === "scelta") hint = "scelta da te";

    return `
      <li class="song card ${studied ? "studied" : ""}" data-song="${id}" style="--c:${col}">
        <div class="song-head">
          <span class="song-num">${String(i + 1).padStart(2, "0")}</span>
          <div class="song-title-wrap">
            <h2 class="song-title">${esc(song.titolo)}</h2>
            <div class="song-meta">
              <span class="pill" style="--c:${col}"><span class="dot"></span>${esc(t.nome)}</span>
              <span class="hint">${esc(hint)}</span>
              ${ch.why === "scelta" ? `<button class="link-btn small" data-reset="${id}">ripristina ${esc(ch.def.track.nome)}</button>` : ""}
            </div>
          </div>
          <button class="song-play" data-play="${id}" data-track="${t.id}" aria-label="Riproduci ${esc(song.titolo)}">
            <svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            <svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>
            <span class="eq"><i></i><i></i><i></i></span>
          </button>
        </div>

        <div class="tracks" role="radiogroup" aria-label="Tracce disponibili">
          ${song.tracce.map((x) => `
            <button class="track ${x.id === t.id ? "active" : ""}" data-pick="${id}" data-track="${x.id}" style="--c:${trackColor(x)}" role="radio" aria-checked="${x.id === t.id}">
              <span class="dot"></span>${esc(x.nome)}
            </button>`).join("")}
        </div>

        <div class="song-foot">
          <label class="check">
            <input type="checkbox" data-studied="${id}" ${studied ? "checked" : ""}>
            <span class="box"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></span>
            <span>Studiata</span>
          </label>
          <div class="links">
            ${(song.materiali || []).map((m) => `<a href="${fileUrl(m.id)}" target="_blank" rel="noopener">${esc(m.nome)}</a>`).join("")}
            ${song.cartella ? `<a href="${folderUrl(song.cartella)}" target="_blank" rel="noopener">Cartella ↗</a>` : ""}
          </div>
        </div>
      </li>`;
  }

  function emptyCard(id, song, i, studied) {
    return `
      <li class="song card empty ${studied ? "studied" : ""}" data-song="${id}" style="--c:#6d687c">
        <div class="song-head">
          <span class="song-num">${String(i + 1).padStart(2, "0")}</span>
          <div class="song-title-wrap">
            <h2 class="song-title">${esc(song.titolo)}</h2>
            <div class="song-meta"><span class="hint">Traccia audio non ancora disponibile sul Drive</span></div>
          </div>
        </div>
        <div class="song-foot">
          <label class="check">
            <input type="checkbox" data-studied="${id}" ${studied ? "checked" : ""}>
            <span class="box"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></span>
            <span>Studiata</span>
          </label>
          <div class="links">
            ${(song.materiali || []).map((m) => `<a href="${fileUrl(m.id)}" target="_blank" rel="noopener">${esc(m.nome)}</a>`).join("")}
            ${song.cartella ? `<a href="${folderUrl(song.cartella)}" target="_blank" rel="noopener">Cartella ↗</a>` : ""}
          </div>
        </div>
      </li>`;
  }

  /* ---------- Profilo ---------- */
  let sheetOpen = false;
  function profileSheet() {
    const p = person();
    const v = currentVoice();
    const base = p ? p.voce : S.ospiteVoce;
    const exc = p && p.eccezioni ? Object.entries(p.eccezioni).filter(([id]) => D.canzoni[id]) : [];
    return `
      <div class="sheet-backdrop" data-action="close-sheet"></div>
      <aside class="sheet" role="dialog" aria-label="Profilo">
        <div class="sheet-handle"></div>
        <h2>${esc(p ? p.nome : "Ospite")}</h2>
        <p class="muted">Sezione di default per tutte le canzoni:</p>
        <div class="voice-grid">
          ${D.sezioni.map((s) => `<button class="voice-pick ${s.id === v ? "active" : ""}" data-voice="${s.id}" style="--c:${s.colore}"><span class="dot"></span>${esc(s.nome)}${s.id === base ? '<small>dalla lista</small>' : ""}</button>`).join("")}
        </div>
        ${exc.length ? `
          <p class="muted">Parti diverse già impostate:</p>
          <ul class="exc">${exc.map(([id, val]) => `<li><b>${esc(D.canzoni[id].titolo)}</b> → ${esc(SEZ[val] ? SEZ[val].nome : (D.canzoni[id].tracce.find((t) => t.id === val) || {}).nome || val)}</li>`).join("")}</ul>` : ""}
        <p class="muted small">Per un singolo brano puoi sempre scegliere un'altra traccia direttamente dalla scheda della canzone.</p>
        <div class="sheet-actions">
          <button class="btn ghost" data-action="reset-choices">Azzera le mie scelte</button>
          <button class="btn" data-action="logout">Cambia persona</button>
        </div>
      </aside>`;
  }

  function logo() { return `<img class="logo" src="assets/mark.png" alt="">`; }
  function initials(n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase(); }

  /* ======================================================================
     EVENTI
     ====================================================================== */
  app.addEventListener("click", (e) => {
    const el = e.target.closest("button, [data-action]");
    if (!el) return;
    const ds = el.dataset;

    if (ds.person) { S.utente = ds.person; S.ospiteVoce = null; save(); render(); scrollTo(0, 0); return; }
    if (ds.guest) { S.utente = null; S.ospiteVoce = ds.guest; save(); guestMode = false; render(); return; }
    if (ds.scaletta) { currentScaletta = ds.scaletta; history.replaceState(null, "", "#" + ds.scaletta); render(); return; }
    if (ds.play) { playSong(ds.play, ds.track); return; }
    if (ds.pick) {
      setChoice(ds.pick, ds.track);
      render();
      playSong(ds.pick, ds.track, true);
      return;
    }
    if (ds.reset) { delete (S.scelte[userKey()] || {})[ds.reset]; save(); render(); return; }
    if (ds.voice) {
      const p = person();
      const base = p ? p.voce : S.ospiteVoce;
      if (ds.voice === base) delete S.voceOverride[userKey()]; else S.voceOverride[userKey()] = ds.voice;
      save(); render(); return;
    }

    switch (ds.action) {
      case "guest": guestMode = true; renderLogin(); break;
      case "guest-cancel": guestMode = false; renderLogin(); break;
      case "profile": sheetOpen = true; render(); break;
      case "close-sheet": sheetOpen = false; render(); break;
      case "logout": sheetOpen = false; S.utente = null; S.ospiteVoce = null; save(); stop(); render(); break;
      case "reset-choices":
        if (confirmReset()) { delete S.scelte[userKey()]; delete S.voceOverride[userKey()]; save(); sheetOpen = false; render(); }
        break;
    }
  });
  function confirmReset() {
    const b = $('[data-action="reset-choices"]');
    if (b && b.dataset.armed) return true;
    if (b) { b.dataset.armed = "1"; b.textContent = "Tocca di nuovo per confermare"; }
    return false;
  }

  app.addEventListener("change", (e) => {
    const id = e.target.dataset.studied;
    if (id) { toggleStudied(id); render(); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheetOpen) { sheetOpen = false; render(); }
    if (e.code === "Space" && !player.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.activeElement.closest("button")) {
      e.preventDefault(); togglePlay();
    }
  });

  /* ======================================================================
     PLAYER
     ====================================================================== */
  const audio = $("#audio");
  const player = $("#player");
  const seek = $("#seek");
  const fallback = $("#p-fallback");
  let now = null; // { songId, trackId }
  let seeking = false;

  audio.playbackRate = S.velocita || 1;
  $("#p-speed").textContent = fmtSpeed(audio.playbackRate);

  function playSong(songId, trackId, forceRestart) {
    const song = D.canzoni[songId];
    const t = song.tracce.find((x) => x.id === trackId) || chosenTrack(songId).track;
    if (now && now.trackId === t.id && !forceRestart) { togglePlay(); return; }
    if (now && now.trackId === t.id && forceRestart) { return; }

    // se cambio traccia nella stessa canzone, provo a mantenere il punto
    const keepAt = now && now.songId === songId && !audio.error ? audio.currentTime : 0;

    now = { songId, trackId: t.id };
    fallback.hidden = true; fallback.innerHTML = "";
    player.hidden = false;
    document.body.classList.add("has-player");
    $("#p-title").textContent = song.titolo;
    $("#p-sub").textContent = t.nome;
    $("#p-dot").style.background = trackColor(t);
    player.style.setProperty("--c", trackColor(t));
    seek.value = 0; $("#p-time").textContent = "0:00";

    player.classList.add("loading");
    audio.src = audioUrl(t.id);
    audio.playbackRate = S.velocita || 1;
    if (keepAt) audio.addEventListener("loadedmetadata", () => { try { audio.currentTime = keepAt; } catch (e) {} }, { once: true });
    audio.play().catch(() => {});
    setMediaSession(song, t);
    syncPlayingMarks();
  }

  function togglePlay() {
    if (!now) return;
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  }
  function stop() {
    audio.pause(); audio.removeAttribute("src"); audio.load();
    now = null; player.hidden = true; document.body.classList.remove("has-player");
  }

  function showFallback() {
    if (!now) return;
    player.classList.remove("loading", "playing");
    fallback.hidden = false;
    fallback.innerHTML = `
      <div class="fb-text">Il browser non riesce a leggere il file direttamente: uso il player di Google Drive.
        <a href="${fileUrl(now.trackId)}" target="_blank" rel="noopener">Apri in Drive ↗</a></div>
      <iframe src="${previewUrl(now.trackId)}" allow="autoplay" title="Player Google Drive"></iframe>`;
    syncPlayingMarks();
  }

  audio.addEventListener("playing", () => { player.classList.remove("loading"); player.classList.add("playing"); syncPlayingMarks(); });
  audio.addEventListener("waiting", () => player.classList.add("loading"));
  audio.addEventListener("pause", () => { player.classList.remove("playing"); syncPlayingMarks(); });
  audio.addEventListener("ended", () => { player.classList.remove("playing"); syncPlayingMarks(); });
  audio.addEventListener("error", () => { if (audio.getAttribute("src")) showFallback(); });
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration || seeking) return;
    seek.value = Math.round((audio.currentTime / audio.duration) * 1000);
    $("#p-time").textContent = fmtTime(audio.currentTime) + " / " + fmtTime(audio.duration);
    seek.style.setProperty("--p", seek.value / 10 + "%");
  });

  seek.addEventListener("input", () => {
    seeking = true;
    seek.style.setProperty("--p", seek.value / 10 + "%");
    if (audio.duration) $("#p-time").textContent = fmtTime((seek.value / 1000) * audio.duration) + " / " + fmtTime(audio.duration);
  });
  seek.addEventListener("change", () => {
    if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
    seeking = false;
  });

  $("#p-play").addEventListener("click", togglePlay);
  $("#p-back").addEventListener("click", () => { audio.currentTime = Math.max(0, audio.currentTime - 10); });
  $("#p-fwd").addEventListener("click", () => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); });
  $("#p-speed").addEventListener("click", (e) => {
    const i = SPEEDS.indexOf(S.velocita || 1);
    S.velocita = SPEEDS[(i + 1) % SPEEDS.length];
    audio.playbackRate = S.velocita;
    e.currentTarget.textContent = fmtSpeed(S.velocita);
    e.currentTarget.classList.toggle("on", S.velocita !== 1);
    save();
  });
  $("#p-loop").addEventListener("click", (e) => {
    audio.loop = !audio.loop;
    e.currentTarget.classList.toggle("on", audio.loop);
  });
  $("#p-speed").classList.toggle("on", (S.velocita || 1) !== 1);

  function syncPlayingMarks() {
    document.querySelectorAll(".song").forEach((li) => {
      const btn = li.querySelector(".song-play");
      const isNow = now && now.songId === li.dataset.song && btn && btn.dataset.track === now.trackId;
      li.classList.toggle("now", !!isNow);
      li.classList.toggle("is-playing", !!(isNow && !audio.paused));
    });
  }

  function setMediaSession(song, t) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: song.titolo, artist: t.nome, album: "OnStage Modern Choir" });
      navigator.mediaSession.setActionHandler("play", () => audio.play());
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
      navigator.mediaSession.setActionHandler("seekbackward", () => { audio.currentTime = Math.max(0, audio.currentTime - 10); });
      navigator.mediaSession.setActionHandler("seekforward", () => { audio.currentTime += 10; });
    } catch (e) { /* non supportato */ }
  }

  function fmtTime(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function fmtSpeed(r) { return (r === 1 ? "1" : String(r).replace(".", ",")) + "×"; }

  window.addEventListener("hashchange", () => { currentScaletta = defaultScaletta(); render(); });

  render();
})();

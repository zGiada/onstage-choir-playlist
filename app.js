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
  const blank = { utente: null, ospiteVoce: null, voceOverride: {}, scelte: {}, studiate: {}, solista: {}, velocita: 1 };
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
  const SOLO_COLOR = "#ffc94d";
  const isSoloTrack = (t) => /solist/i.test(t.nome);
  const trackColor = (t) => (!t ? "#6d687c" : isSoloTrack(t) ? SOLO_COLOR : t.voci && t.voci.length ? voiceColor(t.voci[0]) : "#8b8798");

  /* ---------------- Solista (personale, più persone possono esserlo) ---------------- */
  const isSolo = (songId) => !!(S.solista[userKey()] || {})[songId];
  function toggleSolo(songId) {
    const k = userKey();
    S.solista[k] = S.solista[k] || {};
    if (S.solista[k][songId]) delete S.solista[k][songId];
    else S.solista[k][songId] = true;
    save();
  }

  /* ---------------- Scelta della traccia ---------------- */
  function defaultTrack(songId) {
    const song = D.canzoni[songId];
    const tr = song.tracce || [];
    if (!tr.length) return { track: null, why: "nessuna" };
    if (isSolo(songId)) {
      const solo = tr.find(isSoloTrack);
      if (solo) return { track: solo, why: "solista" };
    }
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
  function hintFor(ch) {
    return ({
      voce: "la tua voce",
      eccezione: "la tua parte in questo brano",
      solista: "traccia del solista",
      ripiego: "non c'è la traccia della tua sezione",
      assente: "nessuna traccia per la tua sezione",
      generica: "traccia unica per tutti",
      scelta: "scelta da te"
    })[ch.why] || "";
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
  const hashName = () => decodeURIComponent(location.hash.slice(1));
  const scalettaFromHash = () => { const h = hashName(); return scalette.some((s) => s.data === h) ? h : null; };
  let currentScaletta = scalettaFromHash();
  function navigate(h) {
    if (h) location.hash = h;
    else { history.pushState(null, "", location.pathname + location.search); render(); scrollTo(0, 0); }
  }

  /* ---------------- Vista testo: #testo-<id canzone> ---------------- */
  function lyricsSong() {
    const h = hashName();
    if (!h.startsWith("testo-")) return null;
    const id = h.slice(6);
    return D.canzoni[id] && (D.canzoni[id].materiali || []).length ? id : null;
  }
  let lyricsMat = 0;
  let openedFromApp = false;

  /* ---------------- Drive ---------------- */
  // Indirizzi diversi per leggere lo stesso file: alcuni browser (es. iPhone) ne accettano solo alcuni
  const AUDIO_SOURCES = [
    (id) => "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download",
    (id) => "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(id),
    (id) => "https://docs.google.com/uc?export=open&id=" + encodeURIComponent(id)
  ];
  const previewUrl = (id) => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
  const fileUrl = (id) => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/view";
  const folderUrl = (id) => "https://drive.google.com/drive/folders/" + encodeURIComponent(id);

  /* ======================================================================
     RENDER
     ====================================================================== */
  const app = $("#app");

  function render() {
    const lid = lyricsSong();
    document.body.classList.toggle("lyrics-mode", !!(lid && isLogged()));
    if (!isLogged()) { S.utente = null; renderLogin(); }
    else if (lid) renderLyrics(lid);
    else if (scalettaFromHash()) renderScaletta(scalettaFromHash());
    else renderHome();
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
  /* ---------- Statistiche ---------- */
  const upcoming = () => scalette.filter((s) => daysTo(s.data) >= 0);
  function stats(list) {
    const ids = [...new Set(list.flatMap((s) => s.canzoni).filter((id) => D.canzoni[id]))];
    return { total: ids.length, done: ids.filter(isStudied).length, solo: ids.filter(isSolo).length };
  }

  /* ---------- Home personale ---------- */
  function renderHome() {
    const p = person();
    const name = p ? p.nome : "Ospite";
    const v = currentVoice();
    const next = upcoming();
    const pool = next.length ? next : scalette;
    const st = stats(pool);
    const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
    const R = 46, C = 2 * Math.PI * R;
    const past = scalette.filter((s) => daysTo(s.data) < 0).reverse();
    const firstName = name.split(" ")[0];

    app.innerHTML = `
      <main class="main">
        ${topbar(name, v)}

        <section class="me-hero card" style="--c:${voiceColor(v)}">
          <div class="me-hero-id">
            <span class="avatar big">${esc(initials(name))}</span>
            <div>
              <div class="hello">Ciao,</div>
              <h1 class="me-hero-name">${esc(firstName)}</h1>
              <button class="voice-chip" data-action="profile"><span class="dot"></span>${esc(SEZ[v] ? SEZ[v].nome : v)}<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></button>
            </div>
          </div>
          <div class="me-stats">
            <div class="ring" role="img" aria-label="${st.done} canzoni studiate su ${st.total}">
              <svg viewBox="0 0 110 110">
                <circle cx="55" cy="55" r="${R}" class="ring-bg"/>
                <circle cx="55" cy="55" r="${R}" class="ring-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct / 100)).toFixed(1)}"/>
              </svg>
              <div class="ring-text"><b>${pct}%</b><span>studiato</span></div>
            </div>
            <dl class="nums">
              <div><dt>Canzoni da studiare</dt><dd>${st.total}</dd></div>
              <div><dt>Già studiate</dt><dd class="ok">${st.done}</dd></div>
              <div><dt>Ancora da fare</dt><dd>${st.total - st.done}</dd></div>
              ${st.solo ? `<div><dt>Da solista</dt><dd class="gold">★ ${st.solo}</dd></div>` : ""}
            </dl>
          </div>
          <p class="me-hero-note">${next.length ? `Conteggio sui prossimi ${next.length === 1 ? "concerto" : next.length + " concerti"}, senza doppioni.` : "Nessun concerto in arrivo: conteggio su tutte le scalette."}</p>
        </section>

        <h2 class="section-title">Le tue scalette</h2>
        <div class="sc-list">
          ${next.map(scalettaCard).join("") || `<p class="muted">Nessuna scaletta in arrivo.</p>`}
        </div>
        ${past.length ? `<h2 class="section-title muted">Passate</h2><div class="sc-list past">${past.map(scalettaCard).join("")}</div>` : ""}

        ${footer()}
      </main>
      ${sheetOpen ? profileSheet() : ""}`;
  }

  function scalettaCard(sc) {
    const st = stats([sc]);
    const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
    const d = parseDate(sc.data);
    const dd = daysTo(sc.data);
    return `
      <button class="sc-card card ${dd < 0 ? "is-past" : ""}" data-open-scaletta="${sc.data}">
        <span class="sc-date"><b>${d.getDate()}</b><span>${MESI_BREVI[d.getMonth()]}</span></span>
        <span class="sc-body">
          <span class="sc-top"><span class="sc-title">${esc(sc.titolo || "Scaletta")}</span><span class="countdown ${dd < 0 ? "past" : dd <= 3 ? "soon" : ""}">${esc(countdown(sc.data))}</span></span>
          <span class="sc-meta"><span class="cap">${esc(GIORNI[d.getDay()])}</span> · ${st.total} canzoni${st.solo ? ` · <span class="solo-count">★ ${st.solo}</span>` : ""}</span>
          <span class="sc-progress"><span class="progress"><span class="progress-bar" style="width:${pct}%"></span></span><span class="sc-count">${st.done}/${st.total}</span></span>
        </span>
        <svg class="sc-arrow" viewBox="0 0 24 24"><path d="M8.6 16.6 13.2 12 8.6 7.4 10 6l6 6-6 6z"/></svg>
      </button>`;
  }

  function footer() {
    return `
        <footer class="foot">
          <a href="${folderUrl("1KFqOWWlBx4YM9vbiXUMuuzQ8kL5UaIBT")}" target="_blank" rel="noopener">Cartella completa su Drive ↗</a>
          <span>·</span><a href="https://www.musiconstage.eu/" target="_blank" rel="noopener">musiconstage.eu ↗</a>
          <span>·</span><span>Le tue scelte restano salvate su questo dispositivo</span>
        </footer>`;
  }

  /* ---------- Scaletta ---------- */
  function renderScaletta(data) {
    const p = person();
    const name = p ? p.nome : "Ospite";
    const v = currentVoice();
    const sc = scalette.find((s) => s.data === data);

    const songs = sc.canzoni.filter((id) => D.canzoni[id]);
    const done = songs.filter(isStudied).length;
    const solos = songs.filter(isSolo).length;
    const pct = songs.length ? Math.round((done / songs.length) * 100) : 0;
    const d = parseDate(sc.data);
    const dd = daysTo(sc.data);

    app.innerHTML = `
      <main class="main">
        ${topbar(name, v)}

        <button class="crumb" data-action="home"><svg viewBox="0 0 24 24"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg>Le mie scalette</button>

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
            <div class="progress-label"><span>${done} di ${songs.length} studiate${solos ? ` · <span class="solo-count">★ solista in ${solos}</span>` : ""}</span><span>${pct}%</span></div>
            <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>
          </div>
        </section>

        <ol class="songs">
          ${songs.map((id, i) => songCard(id, i)).join("")}
        </ol>

        ${footer()}
      </main>
      ${sheetOpen ? profileSheet() : ""}`;
  }

  function topbar(name, v) {
    return `
      <header class="topbar">
        <button class="brand" data-action="home" aria-label="Home">${logo()}<span>OnStage <b>Playlist</b></span></button>
        <button class="me" data-action="profile" style="--c:${voiceColor(v)}" aria-label="Profilo">
          <span class="me-text"><span class="me-name">${esc(name)}</span><span class="me-voice">${esc(SEZ[v] ? SEZ[v].nome : v)}</span></span>
          <span class="avatar">${esc(initials(name))}</span>
        </button>
      </header>`;
  }

  /* Select della traccia (usata nella scheda e nella vista testo) */
  function trackSelect(id, ch) {
    const song = D.canzoni[id];
    const t = ch.track;
    const defId = ch.def && ch.def.track ? ch.def.track.id : null;
    return `
      <label class="track-select" style="--c:${trackColor(t)}">
        <span class="dot"></span>
        <select data-select="${id}" aria-label="Traccia per ${esc(song.titolo)}">
          ${song.tracce.map((x) => `<option value="${x.id}" ${x.id === t.id ? "selected" : ""}>${esc(x.nome)}${x.id === defId ? " ✓" : ""}</option>`).join("")}
        </select>
        <svg class="chev" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </label>`;
  }

  function soloButton(id) {
    const on = isSolo(id);
    return `<button class="solo-btn ${on ? "on" : ""}" data-solo="${id}" aria-pressed="${on}">
      <svg viewBox="0 0 24 24"><path d="M12 17.3l-6.2 3.7 1.6-7L2 9.3l7.1-.6L12 2l2.9 6.7 7.1.6-5.4 4.7 1.6 7z"/></svg>
      <span>${on ? "Sono solista" : "Solista?"}</span>
    </button>`;
  }

  function materialLinks(id, song) {
    const mats = song.materiali || [];
    return `
      ${mats.map((m, k) => `<button class="lyr-btn" data-lyrics="${id}" data-mat="${k}">
        <svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6zM14 3.5V8h4.5M9 12h8M9 15.5h8M9 19h5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>${esc(m.nome)}</button>`).join("")}
      ${song.cartella ? `<a class="folder-link" href="${folderUrl(song.cartella)}" target="_blank" rel="noopener">Drive ↗</a>` : ""}`;
  }

  function songCard(id, i) {
    const song = D.canzoni[id];
    const ch = chosenTrack(id);
    const t = ch.track;
    const studied = isStudied(id);
    const solo = isSolo(id);
    const col = trackColor(t);

    return `
      <li class="song card ${studied ? "studied" : ""} ${t ? "" : "empty"} ${solo ? "is-solo" : ""}" data-song="${id}" style="--c:${col}">
        <div class="song-head">
          <span class="song-num">${String(i + 1).padStart(2, "0")}</span>
          <div class="song-title-wrap">
            <h2 class="song-title">${esc(song.titolo)}${solo ? ` <span class="solo-badge" title="Sei solista">★</span>` : ""}</h2>
            <div class="song-meta">
              <span class="hint">${t ? esc(hintFor(ch)) : "Traccia audio non ancora disponibile sul Drive"}</span>
              ${ch.why === "scelta" ? `<button class="link-btn small" data-reset="${id}">ripristina ${esc(ch.def.track.nome)}</button>` : ""}
            </div>
          </div>
          ${t ? `<button class="song-play" data-play="${id}" data-track="${t.id}" aria-label="Riproduci ${esc(song.titolo)}">
            <svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            <svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>
          </button>` : ""}
        </div>

        <div class="song-controls">
          ${t ? trackSelect(id, ch) : ""}
          ${soloButton(id)}
        </div>

        <div class="song-foot">
          <label class="check">
            <input type="checkbox" data-studied="${id}" ${studied ? "checked" : ""}>
            <span class="box"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></span>
            <span>Studiata</span>
          </label>
          <div class="links">${materialLinks(id, song)}</div>
        </div>
      </li>`;
  }

  /* ---------- Vista testo + player ---------- */
  function renderLyrics(id) {
    const song = D.canzoni[id];
    const mats = song.materiali || [];
    if (lyricsMat >= mats.length) lyricsMat = 0;
    const m = mats[lyricsMat];
    const ch = chosenTrack(id);
    const t = ch.track;

    // prepara il player con la traccia di questa canzone (senza farla partire da sola)
    if (t && (!now || now.songId !== id)) loadTrack(id, t, { autoplay: false });

    app.innerHTML = `
      <main class="lyrics">
        <header class="lyrics-bar">
          <button class="back-btn" data-action="back" aria-label="Torna alla scaletta">
            <svg viewBox="0 0 24 24"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg>
          </button>
          <div class="lyrics-title">
            <h1>${esc(song.titolo)}${isSolo(id) ? ` <span class="solo-badge">★</span>` : ""}</h1>
            <span class="hint">${t ? esc(hintFor(ch)) : "Nessuna traccia audio per ora"}</span>
          </div>
          ${t ? trackSelect(id, ch) : ""}
        </header>
        <div class="lyrics-tools">
          ${mats.length > 1 ? `<nav class="mat-tabs">${mats.map((x, k) => `<button class="mat-tab ${k === lyricsMat ? "active" : ""}" data-mat-tab="${k}">${esc(x.nome)}</button>`).join("")}</nav>` : `<span class="mat-name">${esc(m.nome)}</span>`}
          <div class="zoom" role="group" aria-label="Zoom del documento">
            <button data-zoom="-1" aria-label="Riduci">−</button>
            <span class="zoom-val">${Math.round(zoomLevel() * 100)}%</span>
            <button data-zoom="1" aria-label="Ingrandisci">+</button>
          </div>
          <a class="drive-icon" href="${fileUrl(m.id)}" target="_blank" rel="noopener" aria-label="Apri in Drive" title="Apri in Drive">
            <svg viewBox="0 0 24 24"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14zM5 5h6v2H5v12h12v-6h2v8H3V5z"/></svg>
          </a>
        </div>
        <div class="lyrics-frame" style="--z:${zoomLevel()}">
          <div class="frame-loading">Carico ${esc(m.nome.toLowerCase())}…</div>
          <iframe src="${previewUrl(m.id)}" title="${esc(m.nome)} — ${esc(song.titolo)}" allow="autoplay"></iframe>
        </div>
      </main>`;
  }

  const ZOOMS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  const zoomLevel = () => (ZOOMS.includes(S.zoom) ? S.zoom : 1);
  // cambia lo zoom senza ricaricare il documento: si allarga il riquadro e il visualizzatore di Drive ingrandisce le pagine
  function setZoom(dir) {
    const i = ZOOMS.indexOf(zoomLevel());
    S.zoom = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, i + dir))];
    save();
    const fr = $(".lyrics-frame");
    if (fr) fr.style.setProperty("--z", S.zoom);
    const v = $(".zoom-val");
    if (v) v.textContent = Math.round(S.zoom * 100) + "%";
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
        <p class="muted small">Per un singolo brano puoi sempre scegliere un'altra traccia, o segnarti come solista, direttamente dalla scheda della canzone.</p>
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
    if (ds.openScaletta) { homeScroll = window.scrollY; navigate(ds.openScaletta); scrollTo(0, 0); return; }
    if (ds.play) { playSong(ds.play, ds.track); return; }
    if (ds.solo) {
      const wasPlayingThis = now && now.songId === ds.solo && !audio.paused;
      toggleSolo(ds.solo);
      render();
      if (now && now.songId === ds.solo) switchTrack(ds.solo, chosenTrack(ds.solo).track, wasPlayingThis);
      return;
    }
    if (ds.lyrics) {
      lyricsMat = Number(ds.mat) || 0;
      openedFromApp = true;
      listScroll = window.scrollY;
      location.hash = "testo-" + ds.lyrics;
      return;
    }
    if (ds.matTab) { lyricsMat = Number(ds.matTab); render(); return; }
    if (ds.zoom) { setZoom(Number(ds.zoom)); return; }
    if (ds.reset) {
      delete (S.scelte[userKey()] || {})[ds.reset]; save(); render();
      if (now && now.songId === ds.reset) switchTrack(ds.reset, chosenTrack(ds.reset).track, !audio.paused);
      return;
    }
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
      case "back": goBack(); break;
      case "home": sheetOpen = false; if (scalettaFromHash() || lyricsSong()) navigate(""); else scrollTo({ top: 0, behavior: "smooth" }); break;
      case "logout": sheetOpen = false; S.utente = null; S.ospiteVoce = null; save(); stop(); render(); break;
      case "reset-choices":
        if (confirmReset()) { delete S.scelte[userKey()]; delete S.voceOverride[userKey()]; delete S.solista[userKey()]; save(); sheetOpen = false; render(); }
        break;
    }
  });
  function confirmReset() {
    const b = $('[data-action="reset-choices"]');
    if (b && b.dataset.armed) return true;
    if (b) { b.dataset.armed = "1"; b.textContent = "Tocca di nuovo per confermare"; }
    return false;
  }

  let listScroll = 0;
  let homeScroll = 0;
  function goBack() {
    if (openedFromApp) { openedFromApp = false; history.back(); }
    else navigate(currentScaletta || "");
  }

  app.addEventListener("change", (e) => {
    const ds = e.target.dataset;
    if (ds.studied) { toggleStudied(ds.studied); render(); return; }
    if (ds.select) {
      const id = ds.select;
      const song = D.canzoni[id];
      const t = song.tracce.find((x) => x.id === e.target.value);
      const wasPlayingThis = now && now.songId === id && !audio.paused;
      setChoice(id, t.id);
      render();
      if (now && now.songId === id) switchTrack(id, t, wasPlayingThis);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheetOpen) { sheetOpen = false; render(); }
    else if (e.key === "Escape" && lyricsSong()) goBack();
    if (e.code === "Space" && !player.hidden && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.closest("button")) {
      e.preventDefault(); togglePlay();
    }
  });

  window.addEventListener("hashchange", () => {
    if (scalettaFromHash()) currentScaletta = scalettaFromHash();
    const wasLyrics = document.body.classList.contains("lyrics-mode");
    render();
    if (lyricsSong()) scrollTo(0, 0);
    else if (wasLyrics) requestAnimationFrame(() => scrollTo(0, listScroll));
    else if (!scalettaFromHash()) requestAnimationFrame(() => scrollTo(0, homeScroll));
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

  // tiene lo spazio in fondo alla pagina uguale all'altezza reale del player
  if ("ResizeObserver" in window) {
    const playerRO = new ResizeObserver(() => document.body.style.setProperty("--player-h", player.offsetHeight + "px"));
    playerRO.observe(player);
  }

  audio.playbackRate = S.velocita || 1;
  $("#p-speed").textContent = fmtSpeed(audio.playbackRate);

  function playSong(songId, trackId) {
    const song = D.canzoni[songId];
    const t = song.tracce.find((x) => x.id === trackId) || chosenTrack(songId).track;
    if (!t) return;
    if (now && now.trackId === t.id) { if (!player.classList.contains("drive-mode")) togglePlay(); return; }
    loadTrack(songId, t, { autoplay: true });
  }

  // cambia traccia nella stessa canzone mantenendo il punto
  function switchTrack(songId, t, autoplay) {
    if (!t || (now && now.trackId === t.id)) return;
    const keepAt = now && now.songId === songId && !audio.error ? audio.currentTime : 0;
    loadTrack(songId, t, { autoplay, keepAt });
  }

  function loadTrack(songId, t, opts) {
    const o = opts || {};
    const song = D.canzoni[songId];
    now = { songId, trackId: t.id };
    fallback.hidden = true; fallback.innerHTML = "";
    player.classList.remove("drive-mode");
    player.hidden = false;
    document.body.classList.add("has-player");
    $("#p-title").textContent = song.titolo;
    $("#p-sub").textContent = t.nome;
    $("#p-dot").style.background = trackColor(t);
    player.style.setProperty("--c", trackColor(t));
    seek.value = 0; seek.style.setProperty("--p", "0%");
    $("#p-time").textContent = "0:00";
    player.classList.remove("playing");

    srcList = sourcesFor(t.id);
    srcTry = 0;
    wantPlay = !!o.autoplay;
    pendingSeek = o.keepAt || 0;
    setSource();
    setMediaSession(song, t);
    syncPlayingMarks();
  }

  let srcList = [], srcTry = 0, wantPlay = false, pendingSeek = 0;
  let goodSource = 0;
  try { goodSource = Math.min(AUDIO_SOURCES.length - 1, Math.max(0, Number(localStorage.getItem(STORE_KEY + ":src")) || 0)); } catch (e) {}

  // prima la copia nel sito (audio/<id>.mp3), poi Drive partendo dall'indirizzo che ha già funzionato
  function sourcesFor(id) {
    const local = (window.OMC_AUDIO || {})[id] ? [{ url: "audio/" + encodeURIComponent(id) + ".mp3", drive: -1 }] : [];
    const order = [goodSource, ...AUDIO_SOURCES.map((_, i) => i).filter((i) => i !== goodSource)];
    return local.concat(order.map((i) => ({ url: AUDIO_SOURCES[i](id), drive: i })));
  }

  function setSource() {
    audio.src = srcList[srcTry].url;
    audio.playbackRate = S.velocita || 1;
    if (wantPlay) { player.classList.add("loading"); audio.play().catch(() => {}); }
    else { player.classList.remove("loading"); audio.load(); }
  }

  function togglePlay() {
    if (!now || player.classList.contains("drive-mode")) return;
    if (audio.paused) { wantPlay = true; player.classList.add("loading"); audio.play().catch(() => player.classList.remove("loading")); }
    else { wantPlay = false; audio.pause(); }
  }
  function stop() {
    audio.pause(); audio.removeAttribute("src"); audio.load();
    fallback.hidden = true; fallback.innerHTML = "";
    player.classList.remove("drive-mode", "playing", "loading");
    now = null; player.hidden = true; document.body.classList.remove("has-player");
    syncPlayingMarks();
  }

  function showFallback() {
    if (!now) return;
    player.classList.remove("loading", "playing");
    player.classList.add("drive-mode");
    audio.removeAttribute("src");
    fallback.hidden = false;
    fallback.innerHTML = `
      <div class="fb-frame"><iframe src="${previewUrl(now.trackId)}" allow="autoplay" title="Player Google Drive"></iframe></div>
      <div class="fb-text">Player di Google Drive · <a href="${fileUrl(now.trackId)}" target="_blank" rel="noopener">apri in Drive ↗</a></div>`;
    syncPlayingMarks();
  }

  audio.addEventListener("playing", () => { player.classList.remove("loading"); player.classList.add("playing"); syncPlayingMarks(); });
  audio.addEventListener("waiting", () => { if (!audio.paused) player.classList.add("loading"); });
  audio.addEventListener("pause", () => { player.classList.remove("playing", "loading"); syncPlayingMarks(); });
  audio.addEventListener("ended", () => { player.classList.remove("playing"); syncPlayingMarks(); });
  audio.addEventListener("error", () => {
    if (!now || !audio.getAttribute("src")) return;
    if (srcTry < srcList.length - 1) { srcTry++; setSource(); }
    else showFallback();
  });
  audio.addEventListener("loadeddata", () => {
    // questo indirizzo funziona: lo ricordo per le prossime tracce
    const used = srcList[srcTry];
    if (used && used.drive >= 0) {
      goodSource = used.drive;
      try { localStorage.setItem(STORE_KEY + ":src", String(goodSource)); } catch (e) {}
    }
    if (pendingSeek) { try { audio.currentTime = pendingSeek; } catch (e) {} pendingSeek = 0; }
  });
  audio.addEventListener("loadedmetadata", () => { $("#p-time").textContent = "0:00 / " + fmtTime(audio.duration); });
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
  $("#p-close").addEventListener("click", stop);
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
      const isNow = now && btn && now.songId === li.dataset.song && btn.dataset.track === now.trackId;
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

  render();
})();

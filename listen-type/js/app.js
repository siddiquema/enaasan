(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const root = document.getElementById("lt");
  const app = $("#app");
  const C = window.CONTENT, S = window.Scoring;

  // ---------- storage (always guarded; results never leave this browser) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const state = {
    track: store.get("lt_track", "desk"),
    accent: store.get("lt_accent", "random"),
    rate: store.get("lt_rate", 1),
    noise: store.get("lt_noise", "off"),
    name: store.get("lt_name", ""),
    level: store.get("lt_level", 0),          // 0 = any difficulty
    topic: store.get("lt_topic", "all"),
    replays: store.get("lt_replays", "inf"),  // inf | 2 | 1 | 0
    size: store.get("lt_size", "normal"),     // normal | large
    live: store.get("lt_live", "on"),         // highlight mistakes while typing
    hint: store.get("lt_hint", "off")         // show word count in Listen & type
  };
  const save = () => { Object.keys(state).forEach(k => store.set("lt_" + k, state[k])); };
  const history = () => store.get("lt_history", []);
  function record(entry) {
    const h = history();
    h.push(Object.assign({ at: new Date().toISOString(), track: state.track, learner: state.name }, entry));
    store.set("lt_history", h.slice(-500));
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pct = x => Math.round(x * 100) + "%";
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  // ---------- interface text (site i18n; practice content stays in English) ----------
  let MSG = {};
  const T = (key, en, vars) => {
    let s = MSG[key] !== undefined ? MSG[key] : en;
    if (vars) Object.keys(vars).forEach(k => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  };
  function currentLang() { try { return localStorage.getItem("enaasan_lang") || "en"; } catch (e) { return "en"; } }
  function loadMessages(cb, lang) {
    lang = lang || currentLang();
    if (lang === "en") { MSG = {}; cb(); return; }
    fetch("/locales/" + lang + ".json").then(r => r.json()).then(d => { MSG = d; cb(); }).catch(() => { MSG = {}; cb(); });
  }

  // ---------- analytics (only if the visitor allowed it; event names and choices, never typed text) ----------
  function track(name, params) {
    if (!window.dataLayer) return;
    (function () { window.dataLayer.push(arguments); })("event", name, params || {});
  }

  // ---------- labels ----------
  const levelName = n => ({ 1: T("lt.lvl.1", "Easy"), 2: T("lt.lvl.2", "Medium"), 3: T("lt.lvl.3", "Hard") }[n] || "");
  const modeNum = { typing: 1, dictation: 2, capture: 3 };

  // ---------- passage deck: new passages first, no repeats until all are seen ----------
  const lastId = {};
  function topicsFor(mode) {
    const have = new Set(C[mode][state.track].map(i => i.topic));
    return C.topics[state.track].filter(t => have.has(t));
  }
  function poolFor(mode) {
    return C[mode][state.track].filter(i => (!state.level || i.level === state.level) && (state.topic === "all" || i.topic === state.topic));
  }
  function nextItem(mode) {
    const all = C[mode][state.track];
    let p = poolFor(mode), relaxed = false;
    if (!p.length) { p = all; relaxed = true; }
    const key = mode + ":" + state.track;
    const seenAll = store.get("lt_seen", {});
    let seen = (seenAll[key] || []).filter(id => p.some(i => i.id === id));
    let fresh = p.filter(i => seen.indexOf(i.id) === -1);
    if (!fresh.length) { seen = []; fresh = p.slice(); }
    const choices = fresh.length > 1 ? fresh.filter(i => i.id !== lastId[mode]) : fresh;
    const item = pick(choices);
    lastId[mode] = item.id;
    seenAll[key] = (seenAll[key] || []).filter(id => !p.some(i => i.id === id)).concat(seen, [item.id]);
    store.set("lt_seen", seenAll);
    return { item, relaxed, matching: p.length, total: all.length, fresh: Math.max(0, fresh.length - 1) };
  }

  // ---------- voices ----------
  let voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    speechSynthesis.onvoiceschanged = () => {
      loadVoices();
      const r = (location.hash || "#home").slice(1);
      if (r === "home") render();
      else refreshAccentOptions();
    };
  }
  const tag = v => v.lang.replace("_", "-");
  function accentOf(v) {
    const t = tag(v);
    return ACCENTS[t] || ACCENTS[Object.keys(ACCENTS).find(k => k.toLowerCase() === t.toLowerCase())] || t;
  }
  function accentList() {
    const m = {};
    voices.forEach(v => { m[tag(v)] = accentOf(v); });
    return Object.entries(m).sort((a, b) => a[1].localeCompare(b[1]));
  }
  function chooseVoice() {
    if (!voices.length) return null;
    if (state.accent === "random") return pick(voices);
    const pool = voices.filter(v => tag(v) === state.accent);
    return pool.length ? pick(pool) : pick(voices);
  }
  function accentOptionsHtml() {
    return `<option value="random">${esc(T("lt.accent.mixed", "Mixed (random)"))}</option>` +
      accentList().map(([t, n]) => `<option value="${t}" ${state.accent === t ? "selected" : ""}>${esc(n)} (${t})</option>`).join("");
  }
  function refreshAccentOptions() {
    const a = $("#set-accent");
    if (!a) return;
    a.innerHTML = accentOptionsHtml();
    a.value = state.accent;
  }

  // ---------- background noise (Web Audio) ----------
  let actx = null, noiseNode = null;
  function startNoise() {
    if (state.noise === "off") return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const len = actx.sampleRate * 2, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = state.noise === "office" ? last * 3.5 : w; }
      const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filt = actx.createBiquadFilter();
      filt.type = state.noise === "line" ? "bandpass" : "lowpass";
      filt.frequency.value = state.noise === "line" ? 1800 : 900;
      const g = actx.createGain(); g.gain.value = state.noise === "line" ? 0.05 : 0.18;
      src.connect(filt).connect(g).connect(actx.destination);
      src.start(); noiseNode = src;
    } catch (e) { noiseNode = null; }
  }
  function stopNoise() { try { noiseNode && noiseNode.stop(); } catch (e) {} noiseNode = null; }

  // Speech playback. Browsers drop a new utterance if it is queued right after cancel(),
  // online voices (Edge) sometimes never start, and long utterances can cut off in Chrome.
  // So: wait after cancelling, speak sentence by sentence, keep references alive,
  // and retry once (then fall back to an offline voice of the same accent) if nothing starts.
  let playId = 0, live = [], last = { text: null, accent: null, name: null };
  const statusEl = () => document.getElementById("plays");
  const playBtn = () => document.getElementById("play");
  function setPlaying(on) { const b = playBtn(); if (b) { b.disabled = on; b.textContent = on ? T("lt.playing", "Playing…") : (b.dataset.label || T("lt.play", "▶ Play")); } }

  function speak(text, onEnd) {
    if (!("speechSynthesis" in window)) { const pl = statusEl(); if (pl) pl.textContent = T("lt.err.nospeech", "This browser can't play speech. Please use Chrome or Edge."); return null; }
    const b = playBtn(); if (b && !b.dataset.label) b.dataset.label = b.textContent;
    // Same text and same accent: reuse the voice (looked up fresh by name, because Edge
    // refreshes its voice list and old voice objects can go silent).
    const fresh = name => voices.find(x => x.name === name);
    let v = (last.text === text && last.accent === state.accent && last.name && fresh(last.name)) || chooseVoice();
    last = { text, accent: state.accent, name: v ? v.name : null };
    const id = ++playId;
    const chunks = text.match(/[^.!?]+[.!?]*/g).map(s => s.trim()).filter(Boolean);
    // Only cancel when something is actually playing: cancel() on an idle engine can
    // leave Edge's online voices silent for the next utterance.
    const wasBusy = speechSynthesis.speaking || speechSynthesis.pending;
    if (wasBusy) speechSynthesis.cancel();
    stopNoise();
    setPlaying(true);
    let started = false, retried = false;

    function finish() { if (id !== playId) return; live = []; stopNoise(); setPlaying(false); onEnd && onEnd(); }
    function run(voice) {
      if (id !== playId) return;
      speechSynthesis.resume();
      live = chunks.map((c, i) => {
        const u = new SpeechSynthesisUtterance(c);
        if (voice) { u.voice = voice; u.lang = voice.lang; }
        u.rate = state.rate;
        u.onstart = () => {
          if (id !== playId || started) return;
          started = true; startNoise();
          // Safety net: some voices never fire "end"; free the Play button after the
          // longest time this text could reasonably take.
          const maxMs = (text.length * 110) / state.rate + 5000;
          setTimeout(() => { if (id === playId) finish(); }, maxMs);
        };
        if (i === chunks.length - 1) u.onend = finish;
        u.onerror = e => {
          if (id !== playId || e.error === "interrupted" || e.error === "canceled") return;
          if (!started) return; // let the watchdog retry
          const pl = statusEl(); if (pl) pl.textContent = T("lt.err.voice", "Voice error: {e}. Try again or pick another accent.", { e: e.error || "unknown" });
          finish();
        };
        return u;
      });
      live.forEach(u => speechSynthesis.speak(u));
      // Watchdog: if nothing has started in 4 s, retry once, then try an offline voice.
      setTimeout(() => {
        if (id !== playId || started) return;
        if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
        if (!retried) {
          retried = true;
          const offline = voice && !voice.localService && voices.find(x => tag(x) === tag(voice) && x.localService);
          const next = offline || (voice && fresh(voice.name)) || voice;
          if (offline) last.name = offline.name;
          const pl = statusEl(); if (pl) pl.textContent = offline ? T("lt.err.offline", "Online voice didn't respond, using an offline voice…") : T("lt.err.retry", "Retrying…");
          setTimeout(() => run(next), 300);
        } else {
          const pl = statusEl(); if (pl) pl.textContent = T("lt.err.nostart", "The voice didn't start. Pick another accent or reload the page.");
          playId++; live = []; setPlaying(false);
        }
      }, 4000);
    }
    setTimeout(() => run(v), wasBusy ? 400 : 150);
    return v ? accentOf(v) : "Default";
  }
  function stopAudio() { playId++; live = []; if ("speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); stopNoise(); setPlaying(false); }

  // How many times the learner may press Play, from the "Replays allowed" control.
  const maxPlays = () => state.replays === "inf" ? Infinity : 1 + (+state.replays);

  // ---------- shared UI pieces ----------
  const sel = (id, label, options, value) =>
    `<label>${esc(label)}<select id="${id}">${options.map(([v, l]) => `<option value="${esc(v)}" ${String(value) === String(v) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;

  function filterBar(mode, info) {
    const topics = topicsFor(mode);
    if (state.topic !== "all" && topics.indexOf(state.topic) === -1) state.topic = "all";
    return `<fieldset class="ctl"><legend>${esc(T("lt.ctl.choose", "Choose what to practise"))}</legend>
      <div class="settings">
        ${sel("f-level", T("lt.ctl.level", "Difficulty"), [["0", T("lt.lvl.any", "Any")], ["1", levelName(1)], ["2", levelName(2)], ["3", levelName(3)]], state.level)}
        ${sel("f-topic", T("lt.ctl.topic", "Topic"), [["all", T("lt.topic.any", "Any topic")]].concat(topics.map(t => [t, t])), state.topic)}
      </div>
      ${info ? `<p class="hint">${esc(info)}</p>` : ""}</fieldset>`;
  }
  function bindFilters(reload) {
    const l = $("#f-level"), t = $("#f-topic");
    if (l) l.onchange = () => { state.level = +l.value; save(); stopAudio(); reload(); };
    if (t) t.onchange = () => { state.topic = t.value; save(); stopAudio(); reload(); };
  }
  function deckInfo(d) {
    return d.relaxed
      ? T("lt.deck.relaxed", "No passage matches that mix, so this one is from the whole set. Try another difficulty or topic.")
      : T("lt.deck.info", "{m} of {t} passages match · {n} still new for you", { m: d.matching, t: d.total, n: d.fresh });
  }

  function voiceBar() {
    const accents = accentList();
    const have = t => accents.some(([tg]) => tg.toLowerCase() === t);
    const missing = ["en-gb", "en-au"].filter(t => !have(t)).map(t => t === "en-gb" ? T("lt.accent.british", "British") : T("lt.accent.australian", "Australian"));
    const tip = missing.length ? `<p class="warn">${esc(T("lt.tip.missing", "This browser has no {a} voice. For more accents, open this page in Microsoft Edge (widest choice) or Chrome on a laptop.", { a: missing.join(" / ") }))}</p>` : "";
    return `${tip}
      <fieldset class="ctl"><legend>${esc(T("lt.ctl.voice", "Voice and sound"))}</legend>
      <div class="settings">
        <label>${esc(T("lt.ctl.accent", "Accent"))}
          <select id="set-accent">${accentOptionsHtml()}</select>
        </label>
        <label>${esc(T("lt.ctl.speed", "Speed"))} <span id="rate-val">${state.rate.toFixed(2)}×</span>
          <input id="set-rate" type="range" min="0.7" max="1.4" step="0.05" value="${state.rate}">
        </label>
        ${sel("set-noise", T("lt.ctl.noise", "Background"), [["off", T("lt.noise.off", "Quiet")], ["office", T("lt.noise.office", "Busy office")], ["line", T("lt.noise.line", "Noisy phone line")]], state.noise)}
        ${sel("set-replays", T("lt.ctl.replays", "Replays allowed"), [["inf", T("lt.rep.inf", "Unlimited")], ["2", T("lt.rep.2", "Up to 2")], ["1", T("lt.rep.1", "Up to 1")], ["0", T("lt.rep.0", "None (like a real call)")]], state.replays)}
      </div></fieldset>`;
  }
  function bindVoice() {
    const a = $("#set-accent"), r = $("#set-rate"), n = $("#set-noise"), p = $("#set-replays");
    if (a) a.onchange = () => { stopAudio(); last.name = null; state.accent = a.value; save(); };
    if (r) r.oninput = () => { state.rate = +r.value; $("#rate-val").textContent = state.rate.toFixed(2) + "×"; save(); };
    if (n) n.onchange = () => { state.noise = n.value; save(); };
    if (p) p.onchange = () => { state.replays = p.value; save(); };
  }

  // Controls live in a collapsible box: open on wide screens, closed on phones so Play stays near the top.
  function optBox(inner) {
    const open = window.matchMedia && window.matchMedia("(min-width: 700px)").matches;
    return `<details class="optbox" ${open ? "open" : ""}><summary>${esc(T("lt.ctl.summary", "Controls: difficulty, topic, voice and more"))}</summary>${inner}</details>`;
  }
  const back = () => `<a class="back" href="#home">${esc(T("lt.back", "← All exercises"))}</a>`;
  const badge = item => `<span class="chips"><span class="chip lv${item.level}">${esc(levelName(item.level))}</span><span class="chip">${esc(item.topic)}</span></span>`;
  const feedbackLine = () => `<p class="feedback">${esc(T("lt.feedback.pre", "Send feedback:"))} <a href="mailto:hello@enaasan.online?subject=Listen%20%26%20Type%20feedback">${esc(T("lt.feedback.link", "email us"))}</a> ${esc(T("lt.feedback.or", "or write to"))} <span class="sel">hello@enaasan.online</span></p>`;
  function resultBox(rows, tip) {
    return `<div class="result">${rows.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>${tip ? `<p class="tip">${esc(tip)}</p>` : ""}`;
  }
  const soonBtn = () => `<button class="soon-btn" type="button" disabled aria-disabled="true">${esc(T("lt.soon.btn", "Coming soon"))}</button>`;

  // ---------- home ----------
  function home() {
    const h = history().filter(x => x.track === state.track);
    const avg = m => { const r = h.filter(x => x.mode === m); return r.length ? pct(r.reduce((s, x) => s + x.accuracy, 0) / r.length) : "—"; };
    const count = m => C[m][state.track].length;
    const noVoices = ("speechSynthesis" in window) && voices.length === 0;
    app.innerHTML = `
      <section class="hero">
        <h2 class="hero-title">${esc(T("lt.home.h1", "Hear it right. Type it right."))}</h2>
        <p>${esc(T("lt.home.intro", "Short daily drills for typing speed, listening across English accents, and capturing the facts that matter, for support desk jobs, interviews and college."))}</p>
        <div class="who">
          <label>${esc(T("lt.home.name", "Your name (optional, for your results file)"))}
            <input id="learner" value="${esc(state.name)}" placeholder="${esc(T("lt.home.name.ph", "e.g. Ravi K"))}" maxlength="40">
          </label>
          <div class="track" role="radiogroup" aria-label="${esc(T("lt.home.track.aria", "Choose your track"))}">
            <button data-track="desk" class="${state.track === "desk" ? "on" : ""}">${esc(T("lt.track.desk", "Service desk"))}</button>
            <button data-track="student" class="${state.track === "student" ? "on" : ""}">${esc(T("lt.track.student", "Student"))}</button>
          </div>
        </div>
        <div class="who">
          <div class="seg" role="radiogroup" aria-label="${esc(T("lt.ctl.level", "Difficulty"))}">
            ${[[0, T("lt.lvl.any", "Any")], [1, levelName(1)], [2, levelName(2)], [3, levelName(3)]].map(([v, l]) => `<button data-lv="${v}" class="${state.level === v ? "on" : ""}">${esc(l)}</button>`).join("")}
          </div>
          <div class="seg" role="radiogroup" aria-label="${esc(T("lt.ctl.size", "Text size"))}">
            <button data-size="normal" class="${state.size === "normal" ? "on" : ""}">${esc(T("lt.size.normal", "Normal text"))}</button>
            <button data-size="large" class="${state.size === "large" ? "on" : ""}">${esc(T("lt.size.large", "Large text"))}</button>
          </div>
        </div>
      </section>
      ${noVoices ? `<p class="warn">${esc(T("lt.tip.novoices", "No English voices found on this device yet. Listening drills work best in Chrome or Edge on a laptop."))}</p>` : ""}
      <section class="cards">
        <a class="card" href="#typing">
          <span class="lvl">${esc(T("lt.l1", "Level 1"))}</span><h2>${esc(T("lt.l1.title", "Typing drill"))}</h2>
          <p>${esc(T("lt.l1.desc", "Type a real-world passage. Speed counts, but accuracy counts more."))}</p>
          <span class="stat">${esc(T("lt.stat.passages", "{n} passages", { n: count("typing") }))} · ${esc(T("lt.stat.acc", "Avg accuracy:"))} <b>${avg("typing")}</b></span>
        </a>
        <a class="card" href="#dictation">
          <span class="lvl">${esc(T("lt.l2", "Level 2"))}</span><h2>${esc(T("lt.l2.title", "Listen & type"))}</h2>
          <p>${esc(T("lt.l2.desc", "Hear one sentence in an English accent. Type exactly what was said."))}</p>
          <span class="stat">${esc(T("lt.stat.sentences", "{n} sentences", { n: count("dictation") }))} · ${esc(T("lt.stat.acc", "Avg accuracy:"))} <b>${avg("dictation")}</b></span>
        </a>
        <a class="card" href="#capture">
          <span class="lvl">${esc(T("lt.l3", "Level 3"))}</span><h2>${esc(T("lt.l3.title", "Listen or read & capture"))}</h2>
          <p>${esc(T("lt.l3.desc", "Hear (or read) a longer message, then write down the key facts without seeing it again."))}</p>
          <span class="stat">${esc(T("lt.stat.messages", "{n} messages", { n: count("capture") }))} · ${esc(T("lt.stat.facts", "Avg facts captured:"))} <b>${avg("capture")}</b></span>
        </a>
      </section>
      <section class="soon" aria-labelledby="soonTitle">
        <h2 id="soonTitle">${esc(T("lt.soon.heading", "Coming soon"))}</h2>
        <div class="cards">
          <div class="card soon-card"><span class="lvl">${esc(T("lt.l4", "Level 4"))}</span><h3>${esc(T("lt.soon.l4.title", "Write it up"))}</h3>
            <p>${esc(T("lt.soon.l4.desc", "Listen to or read a longer message, then write the ticket summary or email yourself. Scored against a checklist."))}</p>${soonBtn()}</div>
          <div class="card soon-card"><span class="lvl">${esc(T("lt.soon.m.tag", "Progress"))}</span><h3>${esc(T("lt.soon.m.title", "Track your metrics"))}</h3>
            <p>${esc(T("lt.soon.m.desc", "Trends over time, personal bests, daily streaks and saving your progress across devices."))}</p>${soonBtn()}</div>
          <div class="card soon-card"><span class="lvl">${esc(T("lt.soon.v.tag", "Audio"))}</span><h3>${esc(T("lt.soon.v.title", "Studio voices"))}</h3>
            <p>${esc(T("lt.soon.v.desc", "Pre-recorded accents that sound the same on every device, with background noise mixed in."))}</p>${soonBtn()}</div>
        </div>
      </section>`;
    $("#learner").oninput = e => { state.name = e.target.value.trim(); save(); };
    app.querySelectorAll("[data-track]").forEach(b => b.onclick = () => { state.track = b.dataset.track; state.topic = "all"; save(); render(); });
    app.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { state.level = +b.dataset.lv; save(); render(); });
    app.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { state.size = b.dataset.size; save(); render(); });
  }

  // ---------- typing ----------
  function typing() {
    const d = nextItem("typing"), item = d.item;
    track("lt_start", { level: 1, mode: "typing", track: state.track, difficulty: item.level });
    app.innerHTML = `${back()}
      <section class="panel">
        <div class="phead"><span class="lvl">${esc(T("lt.typing.head", "Level 1 · Typing drill"))}</span><h2>${esc(item.title)}</h2>${badge(item)}</div>
        ${optBox(filterBar("typing", deckInfo(d)) + `<fieldset class="ctl"><legend>${esc(T("lt.ctl.display", "Display"))}</legend>
          <div class="settings">
            ${sel("set-size", T("lt.ctl.size", "Text size"), [["normal", T("lt.size.normal", "Normal text")], ["large", T("lt.size.large", "Large text")]], state.size)}
            ${sel("set-live", T("lt.ctl.live", "Show mistakes while typing"), [["on", T("lt.on", "On")], ["off", T("lt.off", "Off (reveal at the end)")]], state.live)}
          </div></fieldset>`)}
        <p class="hint">${esc(T("lt.typing.hint", "The timer starts with your first key. Press Enter or Submit when done."))}</p>
        <div class="target" id="target">${item.text.split("").map(ch => `<span>${esc(ch)}</span>`).join("")}</div>
        <textarea id="typed" rows="4" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="${esc(T("lt.typing.aria", "Type the passage here"))}" placeholder="${esc(T("lt.typing.ph", "Start typing here…"))}"></textarea>
        <div class="live"><span>${esc(T("lt.live.time", "Time"))} <b id="t">0s</b></span><span>${esc(T("lt.live.speed", "Speed"))} <b id="w">0</b> wpm</span><span>${esc(T("lt.live.acc", "Accuracy"))} <b id="a">—</b></span></div>
        <div class="actions"><button id="submit" class="primary">${esc(T("lt.submit", "Submit"))}</button><button id="next">${esc(T("lt.typing.next", "New passage"))}</button></div>
        <div id="result" aria-live="polite"></div>
      </section>`;
    bindFilters(typing);
    $("#set-size").onchange = e => { state.size = e.target.value; save(); applySize(); };
    $("#set-live").onchange = e => { state.live = e.target.value; save(); paint(); };
    const ta = $("#typed"), spans = $("#target").children;
    let start = null, timer = null, done = false;
    const elapsed = () => start ? (Date.now() - start) / 1000 : 0;
    ta.focus();
    function paint() {
      const v = ta.value;
      for (let i = 0; i < spans.length; i++) {
        let c = i === v.length ? "cur" : "";
        if (i < v.length && (state.live === "on" || done)) c = v[i] === item.text[i] ? "ok" : "bad";
        spans[i].className = c;
      }
    }
    ta.addEventListener("input", () => {
      if (done) return;
      if (!start) { start = Date.now(); timer = setInterval(tick, 250); }
      paint(); tick();
      if (ta.value.length >= item.text.length) finish();
    });
    ta.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); finish(); } });
    function tick() {
      const r = S.typing(item.text, ta.value, elapsed());
      $("#t").textContent = Math.round(elapsed()) + "s";
      $("#w").textContent = Math.round(r.netWpm);
      $("#a").textContent = ta.value.length ? pct(r.accuracy) : "—";
    }
    function finish() {
      if (done || !ta.value.length) return;
      done = true; clearInterval(timer); ta.disabled = true; paint();
      const r = S.typing(item.text, ta.value, elapsed());
      record({ mode: "typing", item: item.id, difficulty: item.level, topic: item.topic, accuracy: r.accuracy, completion: r.completion, wpm: Math.round(r.netWpm), seconds: Math.round(elapsed()) });
      track("lt_complete", { level: 1, mode: "typing", track: state.track, difficulty: item.level, score: Math.round(r.accuracy * 100), accent: "" });
      $("#result").innerHTML = resultBox([
        [T("lt.r.speed", "Net speed"), Math.round(r.netWpm) + " wpm"], [T("lt.r.acc", "Accuracy"), pct(r.accuracy)], [T("lt.r.wrong", "Wrong keys"), r.errors], [T("lt.r.completed", "Completed"), pct(r.completion)], [T("lt.live.time", "Time"), Math.round(elapsed()) + "s"]
      ], r.accuracy >= 0.97 ? T("lt.typing.tip.good", "Clean work. Try to go a little faster next time.") : T("lt.typing.tip.slow", "Slow down slightly. In a ticket, one wrong character can change the meaning.")) + feedbackLine();
    }
    $("#submit").onclick = finish;
    $("#next").onclick = typing;
  }

  // ---------- dictation ----------
  function dictation() {
    const d = nextItem("dictation"), item = d.item;
    let plays = 0, accent = "", firstEnd = null;
    track("lt_start", { level: 2, mode: "dictation", track: state.track, difficulty: item.level });
    const words = item.text.split(/\s+/).length;
    app.innerHTML = `${back()}
      <section class="panel">
        <div class="phead"><span class="lvl">${esc(T("lt.dict.head", "Level 2 · Listen & type"))}</span><h2>${esc(T("lt.dict.title", "Type exactly what you hear"))}</h2>${badge(item)}</div>
        ${optBox(filterBar("dictation", deckInfo(d)) + voiceBar() + `<fieldset class="ctl"><legend>${esc(T("lt.ctl.help", "Help"))}</legend>
          <div class="settings">${sel("set-hint", T("lt.ctl.hint", "Word count hint"), [["off", T("lt.off2", "Off")], ["on", T("lt.on2", "Show how many words")]], state.hint)}</div></fieldset>`)}
        <div class="actions"><button id="play" class="primary big">${esc(T("lt.play", "▶ Play"))}</button><span class="plays" id="plays">${esc(T("lt.notplayed", "Not played yet"))}</span></div>
        <p class="hint" id="wc" ${state.hint === "on" ? "" : "hidden"}>${esc(T("lt.dict.words", "{n} words", { n: words }))}</p>
        <textarea id="typed" rows="3" spellcheck="false" autocomplete="off" aria-label="${esc(T("lt.dict.aria", "Type what you heard"))}" placeholder="${esc(T("lt.dict.ph", "Type what you heard…"))}"></textarea>
        <div class="actions"><button id="submit" class="primary">${esc(T("lt.check", "Check"))}</button><button id="next">${esc(T("lt.dict.next", "Next sentence"))}</button></div>
        <div id="result" aria-live="polite"></div>
      </section>`;
    bindFilters(dictation);
    bindVoice();
    $("#set-hint").onchange = e => { state.hint = e.target.value; save(); $("#wc").hidden = state.hint !== "on"; };
    $("#play").onclick = () => {
      if (plays >= maxPlays()) { $("#plays").textContent = T("lt.noreplays", "No replays left. Change \"Replays allowed\" if you want more."); return; }
      plays++;
      $("#plays").textContent = plays > 1 ? T("lt.played.rec", "Played {n}× · replays are saved with your result", { n: plays }) : T("lt.played.1", "Played 1×");
      accent = speak(item.text, () => {
        if (!firstEnd) firstEnd = Date.now();
        $("#typed").focus();
        if (plays >= maxPlays()) { const b = playBtn(); if (b) b.disabled = true; }
      }) || accent;
    };
    $("#typed").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check(); } });
    let done = false;
    function check() {
      if (done) return;
      if (!plays) { $("#plays").textContent = T("lt.pressplay", "Press Play first"); return; }
      done = true; stopAudio();
      const r = S.dictation(item.text, $("#typed").value);
      const secs = firstEnd ? Math.round((Date.now() - firstEnd) / 1000) : 0;
      record({ mode: "dictation", item: item.id, difficulty: item.level, topic: item.topic, accuracy: r.accuracy, seconds: secs, replays: plays - 1, accent, rate: state.rate, noise: state.noise });
      track("lt_complete", { level: 2, mode: "dictation", track: state.track, difficulty: item.level, score: Math.round(r.accuracy * 100), accent: accent || "" });
      const diff = r.ops.map(o =>
        o.t === "ok" ? `<span class="w ok">${esc(o.w)}</span>` :
        o.t === "sub" ? `<span class="w sub" title="${esc(T("lt.dict.youtyped", "You typed: {w}", { w: o.got }))}">${esc(o.w)}</span>` :
        o.t === "miss" ? `<span class="w miss" title="${esc(T("lt.dict.missed", "Missed"))}">${esc(o.w)}</span>` :
        `<span class="w extra" title="${esc(T("lt.dict.extra", "Extra word"))}">${esc(o.got)}</span>`).join(" ");
      $("#result").innerHTML = resultBox([
        [T("lt.r.wordacc", "Word accuracy"), pct(r.accuracy)], [T("lt.r.replays", "Replays"), plays - 1], [T("lt.r.timetotype", "Time to type"), secs + "s"], [T("lt.ctl.accent", "Accent"), accent || "—"]
      ], "") + `<div class="diff"><p class="hint">${esc(T("lt.dict.legend", "Green: correct · Amber: misheard (hover to see what you typed) · Red, struck through: missed · Grey: extra"))}</p>${diff}</div>
        <p class="said">${esc(T("lt.dict.itsaid", "It said:"))} “${esc(item.text)}”</p>` + feedbackLine();
    }
    $("#submit").onclick = check;
    $("#next").onclick = () => { stopAudio(); dictation(); };
  }

  // ---------- capture ----------
  function capture() {
    const d = nextItem("capture"), item = d.item;
    let plays = 0, accent = "", startAt = null, mode = "listen", reading = false;
    track("lt_start", { level: 3, mode: "capture", track: state.track, difficulty: item.level });
    app.innerHTML = `${back()}
      <section class="panel">
        <div class="phead"><span class="lvl">${esc(T("lt.cap.head", "Level 3 · Capture the facts"))}</span><h2>${esc(item.title)}</h2>${badge(item)}</div>
        ${optBox(filterBar("capture", deckInfo(d)) + voiceBar())}
        <div class="seg" role="radiogroup" aria-label="${esc(T("lt.cap.how", "How do you want to receive the message?"))}">
          <button data-m="listen" class="on">${esc(T("lt.cap.listen", "Listen"))}</button><button data-m="read">${esc(T("lt.cap.read", "Read"))}</button>
        </div>
        <div id="src"></div>
        <form id="facts" class="facts" autocomplete="off">
          ${item.facts.map((f, i) => `<label>${esc(f.label)}<input name="f${i}" spellcheck="false"></label>`).join("")}
        </form>
        <div class="actions"><button id="submit" class="primary">${esc(T("lt.cap.check", "Check my notes"))}</button><button id="next">${esc(T("lt.cap.next", "New message"))}</button></div>
        <div id="result" aria-live="polite"></div>
      </section>`;
    bindFilters(capture);
    bindVoice();
    function drawSrc() {
      if (mode === "listen") {
        $("#src").innerHTML = `<div class="actions"><button id="play" class="primary big">${esc(T("lt.cap.play", "▶ Play message"))}</button><span class="plays" id="plays">${plays ? esc(T("lt.played.1n", "Played {n}×", { n: plays })) : esc(T("lt.cap.once", "Listen once if you can. Real callers rarely repeat themselves."))}</span></div>`;
        $("#play").onclick = () => {
          if (plays >= maxPlays()) { $("#plays").textContent = T("lt.noreplays", "No replays left. Change \"Replays allowed\" if you want more."); return; }
          plays++; $("#plays").textContent = T("lt.played.1n", "Played {n}×", { n: plays });
          accent = speak(item.script, () => {
            if (!startAt) startAt = Date.now();
            if (plays >= maxPlays()) { const b = playBtn(); if (b) b.disabled = true; }
          }) || accent;
        };
      } else {
        $("#src").innerHTML = `<p class="hint">${esc(T("lt.cap.readhint", "Read the message, then press Hide and fill in the facts from memory."))}</p>
          <blockquote id="script">${esc(item.script)}</blockquote>
          <div class="actions"><button id="hide" class="primary">${esc(T("lt.cap.hide", "Hide and answer"))}</button></div>`;
        reading = true;
        $("#hide").onclick = () => { $("#script").classList.add("hidden"); $("#hide").remove(); reading = false; if (!startAt) startAt = Date.now(); };
      }
    }
    app.querySelectorAll(".seg button").forEach(b => b.onclick = () => {
      if (plays || startAt) return;
      stopAudio(); mode = b.dataset.m;
      app.querySelectorAll(".seg button").forEach(x => x.classList.toggle("on", x === b));
      drawSrc();
    });
    drawSrc();
    let done = false;
    $("#submit").onclick = () => {
      if (done) return;
      if (mode === "listen" && !plays) { $("#plays").textContent = T("lt.pressplay", "Press Play first"); return; }
      if (mode === "read" && reading) { $("#hide").textContent = T("lt.cap.hidefirst", "Hide and answer first"); $("#hide").focus(); return; }
      done = true; stopAudio();
      const answers = item.facts.map((_, i) => $(`[name=f${i}]`).value);
      const r = S.capture(item.facts, answers);
      const secs = startAt ? Math.round((Date.now() - startAt) / 1000) : 0;
      record({ mode: "capture", via: mode, item: item.id, difficulty: item.level, topic: item.topic, accuracy: r.accuracy, seconds: secs, replays: Math.max(0, plays - 1), accent: mode === "listen" ? accent : "", rate: state.rate, noise: mode === "listen" ? state.noise : "" });
      track("lt_complete", { level: 3, mode: "capture", track: state.track, difficulty: item.level, score: Math.round(r.accuracy * 100), accent: mode === "listen" ? (accent || "") : "" });
      $("#result").innerHTML = resultBox([
        [T("lt.r.facts", "Facts captured"), `${r.hits} / ${r.total}`], [T("lt.r.score", "Score"), pct(r.accuracy)], [T("lt.r.timecap", "Time to capture"), secs + "s"], [mode === "listen" ? T("lt.r.replays", "Replays") : T("lt.r.mode", "Mode"), mode === "listen" ? Math.max(0, plays - 1) : T("lt.cap.read", "Read")]
      ], "") + `<table class="ftable"><thead><tr><th>${esc(T("lt.r.fact", "Fact"))}</th><th>${esc(T("lt.r.youwrote", "You wrote"))}</th><th></th></tr></thead><tbody>
        ${r.results.map(x => `<tr><td>${esc(x.label)}</td><td>${esc(x.answer) || "<i>" + esc(T("lt.r.blank", "blank")) + "</i>"}</td><td class="${x.hit ? "ok" : "bad"}">${x.hit ? "✓" : "✗ " + esc(T("lt.r.eg", "e.g.")) + " " + esc(x.expected)}</td></tr>`).join("")}
        </tbody></table>
        <p class="hint">${esc(T("lt.cap.keyword", "Marking looks for key words, so a correct answer worded differently can show ✗. Check the full message below."))}</p>
        <details><summary>${esc(T("lt.cap.showfull", "Show the full message"))}</summary><blockquote>${esc(item.script)}</blockquote></details>` + feedbackLine();
      $("#facts").querySelectorAll("input").forEach(i => i.disabled = true);
    };
    $("#next").onclick = () => { stopAudio(); capture(); };
  }

  // ---------- progress ----------
  function progress() {
    const all = history(), h = all.slice().reverse();
    const label = { typing: T("lt.m.typing", "Typing"), dictation: T("lt.m.dictation", "Listen & type"), capture: T("lt.m.capture", "Capture") };
    const avgOf = m => { const r = all.filter(x => x.mode === m); return r.length ? pct(r.reduce((s, x) => s + x.accuracy, 0) / r.length) : "—"; };
    const best = all.reduce((m, x) => Math.max(m, x.wpm || 0), 0);
    const mins = Math.round(all.reduce((s, x) => s + (x.seconds || 0), 0) / 60);
    app.innerHTML = `${back()}
      <section class="panel">
        <div class="phead"><span class="lvl">${esc(T("lt.prog.head", "My progress"))}</span><h2>${esc(T("lt.prog.count", "{n} attempts on this device", { n: all.length }))}</h2></div>
        ${all.length ? resultBox([
          [T("lt.prog.typing", "Typing accuracy"), avgOf("typing")], [T("lt.prog.best", "Best typing speed"), best ? best + " wpm" : "—"],
          [T("lt.prog.dict", "Listen & type accuracy"), avgOf("dictation")], [T("lt.prog.cap", "Facts captured"), avgOf("capture")], [T("lt.prog.time", "Practice time"), mins + " min"]
        ], "") : ""}
        <p class="hint">${esc(T("lt.prog.hint", "Testing for us? Download or copy your results and send them back. Nothing is uploaded automatically."))}</p>
        <div class="actions"><button id="csv" class="primary" ${all.length ? "" : "disabled"}>${esc(T("lt.prog.csv", "Download results (CSV)"))}</button><button id="copy" ${all.length ? "" : "disabled"}>${esc(T("lt.prog.copy", "Copy results"))}</button><button id="clear" ${all.length ? "" : "disabled"}>${esc(T("lt.prog.clear", "Clear history"))}</button><span class="plays" id="copied"></span></div>
        <div class="actions soonrow"><span class="plays">${esc(T("lt.prog.trends", "Trends, streaks and saving across devices:"))}</span>${soonBtn()}</div>
        <textarea id="csvbox" rows="5" hidden readonly aria-label="${esc(T("lt.prog.csvbox", "Your results as text"))}"></textarea>
        ${all.length ? `<div class="tablewrap"><table class="ptable"><thead><tr><th>${esc(T("lt.t.when", "When"))}</th><th>${esc(T("lt.t.track", "Track"))}</th><th>${esc(T("lt.t.ex", "Exercise"))}</th><th>${esc(T("lt.ctl.level", "Difficulty"))}</th><th>${esc(T("lt.t.score", "Score"))}</th><th>${esc(T("lt.t.speed", "Speed"))}</th><th>${esc(T("lt.live.time", "Time"))}</th><th>${esc(T("lt.ctl.accent", "Accent"))}</th></tr></thead><tbody>
          ${h.slice(0, 100).map(x => `<tr><td>${new Date(x.at).toLocaleString([], { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</td><td>${x.track === "desk" ? esc(T("lt.track.desk", "Service desk")) : esc(T("lt.track.student", "Student"))}</td><td>${esc(label[x.mode] || x.mode)}${x.via === "read" ? " (" + esc(T("lt.cap.read", "Read")).toLowerCase() + ")" : ""}</td><td>${esc(levelName(x.difficulty) || "—")}</td><td>${pct(x.accuracy)}</td><td>${x.wpm ? x.wpm + " wpm" : "—"}</td><td>${x.seconds}s</td><td>${esc(x.accent || "—")}</td></tr>`).join("")}
        </tbody></table></div>` : `<p>${esc(T("lt.prog.none", "No attempts yet."))} <a href="#home">${esc(T("lt.prog.start", "Start practising"))}</a>.</p>`}
        ${feedbackLine()}
      </section>`;
    // A spreadsheet can treat a cell that starts with = + - @ as a formula, so defuse those.
    const cell = v => { let s = String(v == null ? "" : v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const toCsv = () => {
      const cols = ["at", "learner", "track", "mode", "via", "difficulty", "topic", "item", "accuracy", "completion", "wpm", "seconds", "replays", "accent", "rate", "noise"];
      return [cols.join(",")].concat(history().map(x => cols.map(c => cell(x[c])).join(","))).join("\n");
    };
    $("#csv").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([toCsv()], { type: "text/csv" }));
      a.download = `listen-type-results-${(state.name || "learner").replace(/\W+/g, "-")}.csv`;
      document.body.appendChild(a); a.click(); a.remove();
      track("lt_results_download", { rows: history().length });
    };
    $("#copy").onclick = () => {
      const csv = toCsv(), msg = $("#copied");
      const fallback = () => { const t = $("#csvbox"); t.hidden = false; t.value = csv; t.select(); msg.textContent = T("lt.prog.copyfallback", "Select-all and copy the text below, then paste it into an email."); };
      try { navigator.clipboard.writeText(csv).then(() => { msg.textContent = T("lt.prog.copied", "Copied. Paste it into an email or a spreadsheet."); }, fallback); } catch (e) { fallback(); }
    };
    let armed = false;
    $("#clear").onclick = () => {
      if (!armed) { armed = true; $("#clear").textContent = T("lt.prog.clear2", "Click again to delete all"); return; }
      store.set("lt_history", []); progress();
    };
  }

  // ---------- router ----------
  function applySize() { root.classList.toggle("large", state.size === "large"); }
  const routes = { home, typing, dictation, capture, progress };
  function render() {
    stopAudio();
    applySize();
    const r = (location.hash || "#home").slice(1);
    (routes[r] || home)();
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === (r === "progress" ? "progress" : "home")));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  // The site language switcher fires "langchange". Redraw the calm screens only,
  // so switching language never throws away an exercise the learner is in the middle of.
  document.addEventListener("langchange", e => {
    loadMessages(() => {
      const r = (location.hash || "#home").slice(1);
      if (r === "home" || r === "progress" || !routes[r]) render();
    }, e && e.detail && e.detail.lang);
  });
  loadMessages(render);
})();

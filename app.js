(function () {
  "use strict";

  const {SHEET_URL, FORM_URL, collator, songKey, words, matches, safeURL, cleanSong, mergeSongs, parseCsv, fromRows, CATEGORY_FILTERS, categoriesFor, visibleSongs} = globalThis.SongbookData;
  const PAGE_SIZE = 60;
  const CACHE_PREFIX = "silvias-songbook:v1:";
  const VIEW_KEY = "silvias-songbook:view-mode";
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const enc = encodeURIComponent;
  const number = new Intl.NumberFormat("de-CH");
  const dateFormat = new Intl.DateTimeFormat("de-CH", {dateStyle: "short", timeStyle: "short"});

  let songs = [], searchTimer = null, page = 0, picked = null, highlighted = null;
  let loading = false, queuedPick = false, loadFailed = false;
  const lastKnown = new Map();
  const filters = {q: "", art: "", category: ""};

  function filmOf(s) {
    const note = s.m.note || "";
    if (note.startsWith("Disney · ")) return note.slice(9).replace(/\s*\(.*\)$/, "");
    if (note.includes("Musical · ABBA · Mamma Mia!")) return "Mamma Mia!";
    return "";
  }
  function links(s) {
    const direct = safeURL(s.m.url);
    const film = filmOf(s), q = enc([s.t, s.a, film].filter(Boolean).join(" "));
    const qt = enc(s.t), qa = q;
    const result = [
      ["Akkorde suchen", "https://www.google.com/search?q=" + qa + "%20chords%20lyrics"],
      ["Akkorde (nur Titel)", "https://www.google.com/search?q=" + qt + "%20chords%20lyrics"],
      ["Chordify", "https://chordify.net/search/" + qa],
      ["Text", "https://genius.com/search?q=" + q],
      ["Spotify", "https://open.spotify.com/search/" + q],
      ["YouTube", "https://www.youtube.com/results?search_query=" + q]
    ];
    if (direct) result.unshift([s.m.linkKeyboard ? "Keyboard-Akkorde öffnen" : "Akkorde öffnen", direct]);
    return result.filter((l,i) => result.findIndex(v => v[1] === l[1]) === i);
  }
  function linkHTML(l, primary=false) {
    return '<a class="btn' + (primary ? ' solid' : '') + '" target="_blank" rel="noopener noreferrer" href="' +
      esc(l[1]) + '">' + esc(l[0]) + '</a>';
  }
  function card(s) {
    const note = (s.m.note || "").split(" · ").filter(x => x !== "Girly Pop" && x !== "Girl Ballads").join(" · "), key = s.m.key || "";
    const actions = links(s);
    return '<article class="card' + (highlighted === s.id ? ' open' : '') +
      '" tabindex="-1" data-id="' + esc(s.id) + '">' +
      '<div class="song-info"><h2 class="songTitle">' + esc(s.t) + '</h2>' +
      (s.a ? '<p class="songArtist">' + esc(s.a) + '</p>' : '') +
      (note ? '<p class="songNote">' + esc(note) + '</p>' : '') +
      (key ? '<div class="tags"><span class="tag">Tonart ' + esc(key) + '</span></div>' : '') +
      '</div><div class="links">' + linkHTML(actions[0],true) +
      '<details class="more-links"><summary>Weitere Links</summary><div class="secondary-links">' +
      actions.slice(1).map(l => linkHTML(l)).join("") + '</div></details></div></article>';
  }
  function filtered() {
    const query = words(filters.q), artist = words(filters.art);
    return songs.filter(s => matches(query, s._search) && matches(artist, s._artist) && (!filters.category || s._categories.includes(filters.category)));
  }
  function status(message, warn = false) {
    const el = $("#status");
    el.textContent = message;
    el.className = "status" + (warn ? " warn" : "");
  }
  function updateArtists() {
    const names = [...new Set(songs.map(s => s.a).filter(Boolean))].sort(collator.compare);
    $("#artists").innerHTML = names.map(a => '<option value="' + esc(a) + '">').join("");
  }
  function updateCategories() {
    const select = $("#category");
    const counts = CATEGORY_FILTERS.map(([id,label]) => [id,label,id?songs.filter(s=>s._categories.includes(id)).length:songs.length]);
    select.innerHTML = counts.map(([id,label,count]) =>
      '<option value="'+esc(id)+'">'+esc(label)+' ('+number.format(count)+')</option>').join("");
    select.value=filters.category;
    $("#categoryList").innerHTML=counts.map(([id,label,count]) =>
      '<button type="button" data-category="'+esc(id)+'" aria-pressed="'+(id===filters.category)+'"><span>'+
      esc(label)+'</span><span class="category-number">'+number.format(count)+'</span></button>').join("");
  }
  function syncCategoryButtons() {
    for(const el of $("#categoryList").querySelectorAll("[data-category]")) {
      el.setAttribute("aria-pressed",String(el.dataset.category===filters.category));
    }
  }
  function setViewMode(enabled,save=false) {
    $("#main").setAttribute("data-mode",enabled?"piano":"normal");
    $("#viewMode").setAttribute("aria-pressed",String(enabled));
    if(save) try {localStorage.setItem(VIEW_KEY,enabled?"piano":"normal");} catch(_) {}
  }
  function clearSuggestion() {
    $("#pick").setAttribute("data-state","idle");
    picked = null;
    highlighted = null;
    $("#pSong").textContent = "Was singen wir heute?";
    $("#pArt").textContent = "Zufällig aus deiner aktuellen Auswahl.";
    $("#pActs").innerHTML = "";
  }
  function render() {
    $("#list").setAttribute("aria-busy", String(loading));
    const results = filtered();
    page = Math.max(0, Math.min(page, Math.max(0, Math.ceil(results.length/PAGE_SIZE)-1)));
    if (!songs.length && loading) {
      $("#count").textContent = "Lieder werden geladen …";
      $("#list").innerHTML = "";
      $("#pages").hidden = true;
      return;
    }
    if (loadFailed && !songs.length) {
      $("#count").textContent = "Lieder konnten nicht geladen werden.";
      $("#list").innerHTML = '<p class="empty">Bitte versuche es mit Aktualisieren erneut.</p>';
      $("#pages").hidden = true;
      return;
    }
    const part = results.slice(page*PAGE_SIZE, (page+1)*PAGE_SIZE);
    $("#count").textContent = number.format(results.length) + (results.length === 1 ? " Lied" : " Lieder");
    $("#list").innerHTML = part.length ? part.map(card).join("") :
      '<p class="empty">Keine Lieder gefunden. Versuch es mit einem anderen Titel, Interpreten, Film oder Kategorie.</p>';
    $("#pages").hidden = results.length <= PAGE_SIZE;
    $("#prev").disabled = page === 0;
    $("#more").disabled = (page + 1) * PAGE_SIZE >= results.length;
    $("#pageLabel").textContent = results.length ?
      number.format(page*PAGE_SIZE+1) + "–" + number.format(Math.min((page+1)*PAGE_SIZE, results.length)) + " von " + number.format(results.length) : "";
  }
  function syncFilters() {
    const q = $("#q").value, art = $("#art").value, category = $("#category").value;
    if (filters.q === q && filters.art === art && filters.category === category) return false;
    filters.q = q;
    filters.art = art;
    filters.category = category;
    syncCategoryButtons();
    page = 0;
    clearSuggestion();
    return true;
  }
  function flushSearch() {
    const pending = searchTimer !== null;
    clearTimeout(searchTimer);
    searchTimer = null;
    const changed = syncFilters();
    if (pending || changed) render();
  }
  function pick() {
    flushSearch();
    if (loading && !songs.length) {
      queuedPick = true;
      $("#pick").setAttribute("data-state","notice");
      $("#pSong").textContent = "Lieder werden geladen …";
      $("#pArt").textContent = "Dein Vorschlag erscheint gleich.";
      $("#pActs").innerHTML = "";
      return;
    }
    if (loadFailed && !songs.length) {
      $("#pick").setAttribute("data-state","notice");
      $("#pSong").textContent = "Lieder konnten nicht geladen werden.";
      $("#pArt").textContent = "Bitte aktualisiere die Liederliste.";
      $("#pActs").innerHTML = "";
      return;
    }
    const results = filtered();
    if (!results.length) {
      clearSuggestion();
      $("#pick").setAttribute("data-state","notice");
      $("#pSong").textContent = "Kein Lied gefunden.";
      $("#pArt").textContent = "Versuch es mit einem anderen Suchbegriff.";
      return;
    }
    const alternatives = results.length > 1 ? results.filter(s => s.id !== picked) : results;
    const s = alternatives[Math.floor(Math.random() * alternatives.length)];
    picked = s.id;
    $("#pick").setAttribute("data-state","song");
    if (highlighted) { highlighted = null; render(); }
    $("#pSong").textContent = s.t;
    $("#pArt").textContent = s.a;
    $("#pActs").innerHTML = linkHTML(links(s)[0],true) +
      '<button class="btn" data-act="popen" type="button">In der Liste anzeigen</button>';
  }
  function scrollTo(el, block = "start") {
    if (!el) return;
    el.focus({preventScroll: true});
    el.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block});
  }
  function showPicked() {
    flushSearch();
    if (!picked) return;
    const index = filtered().findIndex(s => s.id === picked);
    if (index < 0) return;
    page = Math.floor(index/PAGE_SIZE);
    highlighted = picked;
    render();
    const card = [...$("#list").querySelectorAll("[data-id]")].find(e => e.dataset.id === picked);
    scrollTo(card, "center");
  }
  $("#q").addEventListener("input", () => {
    // Apply the filter synchronously. Only the costly list render is debounced.
    syncFilters();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {searchTimer = null; render();}, 120);
  });
  $("#art").addEventListener("input", () => {syncFilters(); flushSearch(); render();});
  $("#category").addEventListener("change", () => {syncFilters(); flushSearch(); render();});
  $("#categoryList").addEventListener("click", e => {
    const button=e.target.closest("[data-category]");
    if(!button)return;
    $("#category").value=button.dataset.category;
    syncFilters(); flushSearch(); render();
  });
  $("#viewMode").addEventListener("click",()=>setViewMode($("#viewMode").getAttribute("aria-pressed")!=="true",true));
  try {setViewMode(localStorage.getItem(VIEW_KEY)==="piano");} catch(_) {setViewMode(false);}
  $("#reset").addEventListener("click", () => {
    $("#q").value = $("#art").value = $("#category").value = "";
    clearTimeout(searchTimer);
    searchTimer = null;
    syncFilters();
    page = 0;
    queuedPick = false;
    clearSuggestion();
    render();
  });
  $("#dice").addEventListener("click", pick);
  $("#pActs").addEventListener("click", e => {
    if (e.target.closest('[data-act="popen"]')) showPicked();
  });
  $("#prev").addEventListener("click", () => {
    flushSearch();
    if (page > 0) {page--; highlighted = null; render(); scrollTo($("#count"));}
  });
  $("#more").addEventListener("click", () => {
    flushSearch();
    if ((page+1)*PAGE_SIZE < filtered().length) {page++; highlighted = null; render(); scrollTo($("#count"));}
  });
  $("#refresh").addEventListener("click", loadAll);


  async function fetchBody(url, type, ms) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      const response = await fetch(url, {cache: "no-store", signal: controller.signal});
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response[type]();
    } finally { clearTimeout(timer); }
  }
  function getCache(source) {
    try {
      const raw = JSON.parse(localStorage.getItem(CACHE_PREFIX + source) || "null");
      if (!raw || !Array.isArray(raw.songs) || !Number.isFinite(raw.at)) return null;
      const clean = raw.songs.map(cleanSong).filter(Boolean);
      if (clean.length !== raw.songs.length || (source === "main" && !clean.length)) return null;
      return {songs: clean, at: raw.at, mode: "cache"};
    } catch (_) { return null; }
  }
  function writeCache(source, entry) {
    try {localStorage.setItem(CACHE_PREFIX + source, JSON.stringify({songs: entry.songs, at: entry.at}));}
    catch (_) { /* Private browsing or storage quota: bundled backup remains available. */ }
  }
  async function getSource(source, url) {
    try {
      const text = await fetchBody(url + "&t=" + Date.now(), "text", 7000);
      const list = fromRows(parseCsv(text), source);
      const entry = {songs: list, at: Date.now(), mode: "live"};
      lastKnown.set(source, entry);
      writeCache(source, entry);
      return entry;
    } catch (_) {
      const remembered = lastKnown.get(source);
      return remembered ? (remembered.mode === "live" ? {...remembered, mode: "cache"} : remembered) : getCache(source);
    }
  }
  async function getBackup() {
    try {
      const raw = await fetchBody("songs.json", "json", 3000);
      if (!Array.isArray(raw) || !raw.length) throw new Error("invalid backup");
      const result = {main: [], form: []};
      for (const s of raw) {
        const clean = cleanSong(s);
        if (!clean) throw new Error("invalid song");
        result[s.source === "form" || /^f\d+$/.test(String(s.id)) ? "form" : "main"].push(clean);
      }
      if (!result.main.length) throw new Error("missing main backup");
      return result;
    } catch (_) {return null;}
  }
  const labelFor = (entry, name) => !entry ? name + " nicht verfügbar" :
    entry.mode === "cache" ? name + " vom " + dateFormat.format(entry.at) + " (lokal gespeichert)" :
    entry.mode === "backup" ? name + " aus mitgelieferter Sicherung" : name + " abgerufen";
  async function loadAll() {
    if (loading) return;
    loading = true;
    loadFailed = false;
    $("#refresh").disabled = true;
    status(songs.length ? "Lieder werden aktualisiert …" : "Lieder werden geladen …");
    render();
    try {
      let [main, form] = await Promise.all([getSource("main", SHEET_URL), getSource("form", FORM_URL)]);
      if (!main || !form) {
        const backup = await getBackup();
        if (!main && backup) main = {songs: backup.main, mode: "backup"};
        if (!form && backup) form = {songs: backup.form, mode: "backup"};
      }
      if (!main && !form) throw new Error("all data sources unavailable");
      if (main) lastKnown.set("main", main);
      if (form) lastKnown.set("form", form);
      const merged = mergeSongs(main?.songs || [], form?.songs || []);
      if (!merged.length) throw new Error("no songs available");
      songs = visibleSongs(merged).map(s=>({...s,_categories:categoriesFor(s)}));
      updateArtists();
      updateCategories();
      if (picked && !filtered().some(s => s.id === picked)) clearSuggestion();
      if (main?.mode === "live" && form?.mode === "live") {
        status("Daten abgerufen: " + dateFormat.format(Math.min(main.at, form.at)) + ".");
      } else {
        status(labelFor(main, "Liederliste") + " · " + labelFor(form, "Neue Lieder") +
          ". Der Stand ist möglicherweise nicht aktuell.", true);
      }
    } catch (_) {
      loadFailed = true;
      status(songs.length ?
        "Aktualisierung fehlgeschlagen. Der bisherige Stand bleibt sichtbar." :
        "Lieder konnten nicht geladen werden. Bitte aktualisieren.", true);
    } finally {
      loading = false;
      $("#refresh").disabled = false;
      render();
      if (queuedPick) {queuedPick = false; pick();}
    }
  }
  loadAll();
})();

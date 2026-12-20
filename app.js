(function () {
  "use strict";

  const {SHEET_URL, FORM_URL, collator, songKey, searchKey, words, matches, safeURL, cleanSong, mergeSongs, parseCsv, fromRows, CATEGORY_FILTERS, categoriesFor, visibleSongs} = globalThis.SongbookData;
  const P = globalThis.SongbookPersonal;
  const PERSONAL_CATEGORIES = [["favorites","Meine Favoriten"],["setlist","Meine Abendliste"]];
  const CATEGORIES = [CATEGORY_FILTERS[0],...PERSONAL_CATEGORIES,...CATEGORY_FILTERS.slice(1)];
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

  let songs = [], songIndex=new Map(), searchTimer = null, page = 0, picked = null, highlighted = null;
  let loading = false, queuedPick = false, loadFailed = false;
  const lastKnown = new Map();
  const filters = {q: "", art: "", category: ""};
  let personal=P.empty(), editSong=null, storageBlocked=false;
  const openedDetails=new Set();
  try {
    const stored=localStorage.getItem(P.STORAGE_KEY);
    if(stored)personal=P.parse(stored);
  } catch(_) {storageBlocked=true;}
  function personalStatus(message,warn=false) {
    const el=$("#personalStatus");el.hidden=!message;el.textContent=message||"";
    el.className="personal-status"+(warn?" warn":"");
  }
  if(storageBlocked)personalStatus("Persönliche Daten konnten nicht gelesen werden. Die vorhandene Sicherung wird nicht überschrieben.",true);
  function savePersonal(next,message) {
    personal=next;
    try {
      if(storageBlocked)throw new Error("Speicher blockiert");
      localStorage.setItem(P.STORAGE_KEY,JSON.stringify(personal));
      personalStatus(message||"");
      return true;
    } catch(_) {
      personalStatus("Änderung ist nur in dieser Sitzung verfügbar. Bitte eine Sicherung herunterladen.",true);
      return false;
    }
  }
  const hasFavorite=s=>P.has(personal,"favorites",s.id);
  const inSetlist=s=>P.has(personal,"setlist",s.id);
  const ownDetail=s=>P.getDetail(personal,s.id);
  const songById=id=>songIndex.get(id);
  const matchesCategory=(s,id)=>id==="favorites"?hasFavorite(s):id==="setlist"?inSetlist(s):!id||s._categories.includes(id);

  function filmOf(s) {
    const note = s.m.note || "";
    if (note.startsWith("Disney · ")) return note.slice(9).replace(/\s*\(.*\)$/, "");
    if (note.includes("Musical · ABBA · Mamma Mia!")) return "Mamma Mia!";
    return "";
  }
  function links(s) {
    const direct = safeURL(s.m.url), own=safeURL(ownDetail(s)?.url);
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
    if (own) result.unshift(["Meine Akkorde öffnen",own]);
    return result.filter((l,i) => result.findIndex(v => v[1] === l[1]) === i);
  }
  function linkHTML(l, primary=false) {
    return '<a class="btn' + (primary ? ' solid' : '') + '" target="_blank" rel="noopener noreferrer" href="' +
      esc(l[1]) + '">' + esc(l[0]) + '</a>';
  }
  function favoriteButton(s,compact=true) {
    const active=hasFavorite(s);
    return '<button type="button" class="'+(compact?'fav-toggle':'btn')+'" data-act="favorite" aria-pressed="'+active+'" aria-label="'+
      (active?'Aus Favoriten entfernen':'Als Favorit merken')+'" title="'+(active?'Aus Favoriten entfernen':'Als Favorit merken')+'">'+
      (active?'★':'☆')+(compact?'':' Favorit')+'</button>';
  }
  function setButton(s){
    const active=inSetlist(s);
    return '<button type="button" class="btn" data-act="setlist" aria-pressed="'+active+'">'+(active?'✓ In Abendliste':'+ Abendliste')+'</button>';
  }
  function card(s) {
    const note = (s.m.note || "").split(" · ").filter(x => x !== "Girly Pop" && x !== "Girl Ballads").join(" · "), key = s.m.key || "";
    const actions = links(s), own=ownDetail(s), inList=filters.category==="setlist";
    const blocked=!!(filters.q||filters.art);
    const visibleOrder=inList?personal.setlist.filter(x=>songById(x.id)):[];
    const visiblePosition=inList?visibleOrder.findIndex(x=>x.id===s.id):-1;
    const setControls=inList?'<div class="set-controls"><span class="set-position">Lied '+(visiblePosition+1)+'</span>'+
      '<button type="button" class="btn" data-act="up" aria-label="Lied nach oben verschieben"'+(blocked||visiblePosition===0?' disabled':'')+'>↑ Hoch</button>'+
      '<button type="button" class="btn" data-act="down" aria-label="Lied nach unten verschieben"'+(blocked||visiblePosition===visibleOrder.length-1?' disabled':'')+'>↓ Runter</button>'+
      '<button type="button" class="btn" data-act="setlist">Entfernen</button></div>':'';
    return '<article class="card' + (highlighted === s.id ? ' open' : '') +
      '" tabindex="-1" data-id="' + esc(s.id) + '">' +
      '<div class="song-info"><h2 class="songTitle">' + esc(s.t) + '</h2>' + favoriteButton(s) +
      (s.a ? '<p class="songArtist">' + esc(s.a) + '</p>' : '') +
      (note ? '<p class="songNote">' + esc(note) + '</p>' : '') +
      (key||own?.key?'<div class="tags">'+(key?'<span class="tag">Tonart '+esc(key)+'</span>':'')+(own?.key?'<span class="tag">Meine Tonart '+esc(own.key)+'</span>':'')+'</div>':'') +
      (own?.note?'<p class="personal-note">'+esc(own.note)+'</p>':'')+
      '</div><div class="links">' + linkHTML(actions[0],true) +
      '<details class="more-links"'+(openedDetails.has(s.id)?' open':'')+'><summary>Weitere Links</summary><div class="secondary-links">' +
      actions.slice(1).map(l => linkHTML(l)).join("") + '</div><div class="personal-actions">'+setButton(s)+
      '<button type="button" class="btn" data-act="edit">Meine Angaben</button></div></details></div>'+setControls+'</article>';
  }
  function filtered() {
    const query = words(filters.q), artist = words(filters.art);
    const pool=filters.category==="setlist"?personal.setlist.map(x=>songById(x.id)).filter(Boolean):songs;
    return pool.filter(s => matches(query, s._search+" "+searchKey([ownDetail(s)?.note,ownDetail(s)?.key].filter(Boolean).join(" "))) &&
      matches(artist, s._artist) && matchesCategory(s,filters.category));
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
    const counts = CATEGORIES.map(([id,label]) => [id,label,songs.filter(s=>matchesCategory(s,id)).length]);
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
    const hint=$("#setlistHint"), setView=filters.category==="setlist", favView=filters.category==="favorites";
    const missing=setView?personal.setlist.filter(x=>!songById(x.id)).length:favView?personal.favorites.filter(x=>!songById(x.id)).length:0;
    hint.hidden=!(setView||missing);
    hint.textContent=(setView?(filters.q||filters.art?"Zum Sortieren bitte die Suche zurücksetzen.":"Lieder in der gewünschten Reihenfolge sortieren."):"")+
      (missing?" "+missing+" gespeicherte Titel sind aktuell nicht im sichtbaren Bestand. Sie bleiben in der Sicherung erhalten.":"");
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
      '<p class="empty">'+esc(filters.category==="favorites"&&!personal.favorites.length?"Noch keine Favoriten. Merke ein Lied mit dem Stern.":
        filters.category==="setlist"&&!personal.setlist.length?"Deine Abendliste ist leer. Füge unter Weitere Links ein Lied hinzu.":
        "Keine Lieder gefunden. Versuch es mit einem anderen Titel, Interpreten, Film oder Kategorie.")+'</p>';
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
    openedDetails.clear();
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
    pickActions(s);
  }
  function pickActions(s) {
    $("#pActs").innerHTML = linkHTML(links(s)[0],true) + favoriteButton(s,false) + setButton(s) +
      '<button class="btn" data-act="popen" type="button">In der Liste anzeigen</button>';
  }
  function focusAction(id,act){
    const row=[...$("#list").querySelectorAll("[data-id]")].find(e=>e.dataset.id===id);
    const control=row?.querySelector?.('[data-act="'+act+'"]');
    if(control&&!control.disabled)control.focus({preventScroll:true});
    else if(row)row.focus({preventScroll:true});
    else $("#count").focus({preventScroll:true});
  }
  function openDialog(d){if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");}
  function closeDialog(d){if(typeof d.close==="function")d.close();else d.removeAttribute?.("open");}
  function openEditor(s){
    editSong=s.id;
    const d=ownDetail(s);
    $("#personalSong").textContent=[s.t,s.a].filter(Boolean).join(" · ");
    $("#personalKey").value=d?.key||"";$("#personalNote").value=d?.note||"";$("#personalUrl").value=d?.url||"";
    $("#personalError").textContent="";$("#personalError").hidden=true;
    openDialog($("#personalDialog"));
  }
  function personalAction(act,s,fromPick=false){
    if(!s)return;
    if(act==="edit"){openedDetails.add(s.id);openEditor(s);return;}
    let next=personal;
    try {
      if(act==="favorite")next=P.toggle(personal,"favorites",s);
      else if(act==="setlist")next=P.toggle(personal,"setlist",s);
      else if((act==="up"||act==="down")&&filters.category==="setlist"&&!filters.q&&!filters.art){
        // Move across unavailable titles as well, without removing their references.
        const order=personal.setlist.filter(x=>songById(x.id));
        const i=order.findIndex(x=>x.id===s.id), other=order[i+(act==="up"?-1:1)];
        if(other){
          const list=[...personal.setlist], a=list.findIndex(x=>x.id===s.id), b=list.findIndex(x=>x.id===other.id);
          [list[a],list[b]]=[list[b],list[a]];next={...personal,setlist:list};
        }
      }
      else return;
    }catch(error){personalStatus(error.message,true);return;}
    if(next===personal)return;
    if(act==="setlist"&&!fromPick)openedDetails.add(s.id);
    savePersonal(next,"");
    updateCategories();render();
    if(picked){
      const current=songById(picked);
      if(!current||!filtered().some(x=>x.id===picked))clearSuggestion();
      else pickActions(current);
    }
    if(fromPick){
      const btn=$("#pActs").querySelector?.('[data-act="'+act+'"]');btn?.focus?.({preventScroll:true});
    }else focusAction(s.id,act);
  }
  $("#personalForm").addEventListener("submit",e=>{
    e.preventDefault();
    const s=songById(editSong);if(!s){$("#personalError").hidden=false;$("#personalError").textContent="Das Lied ist derzeit nicht verfügbar.";return;}
    try {
      const next=P.saveDetail(personal,s,{key:$("#personalKey").value,note:$("#personalNote").value,url:$("#personalUrl").value});
      savePersonal(next,"");closeDialog($("#personalDialog"));render();
      if(picked===s.id)pickActions(s);
      focusAction(s.id,"edit");
    } catch(error){$("#personalError").hidden=false;$("#personalError").textContent=error.message;}
  });
  $("#closePersonal").addEventListener("click",()=>closeDialog($("#personalDialog")));
  $("#personalBackup").addEventListener("click",()=>{$("#backupFeedback").hidden=true;openDialog($("#backupDialog"));});
  $("#closeBackup").addEventListener("click",()=>closeDialog($("#backupDialog")));
  $("#exportPersonal").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(personal,null,2)+"\n"],{type:"application/json"});
    const url=URL.createObjectURL(blob), a=document.createElement("a");
    a.href=url;a.download="Silvias-Songbook-Sicherung.json";document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  $("#importPersonal").addEventListener("change",async e=>{
    const file=e.target.files?.[0], feedback=$("#backupFeedback");if(!file)return;
    try{
      if(file.size>1_500_000)throw new Error("Die Sicherungsdatei ist zu gross.");
      const next=P.merge(personal,P.parse(await file.text()));
      const saved=savePersonal(next,"");updateCategories();render();
      if(picked&&songById(picked))pickActions(songById(picked));
      feedback.textContent=saved?"Sicherung hinzugefügt. Bestehende Angaben bleiben erhalten.":"Sicherung nur für diese Sitzung hinzugefügt. Bitte erneut exportieren.";
    }catch(error){feedback.textContent="Sicherung konnte nicht hinzugefügt werden. "+error.message;}
    finally{feedback.hidden=false; e.target.value="";}
  });
  $("#list").addEventListener("toggle",e=>{
    if(!e.target.matches?.(".more-links"))return;
    const id=e.target.closest("[data-id]")?.dataset.id;if(!id)return;
    if(e.target.open)openedDetails.add(id);else openedDetails.delete(id);
  },true);
  $("#list").addEventListener("click",e=>{
    const control=e.target.closest("[data-act]");if(!control)return;
    const id=control.closest("[data-id]")?.dataset.id;
    personalAction(control.dataset.act,songById(id));
  });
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
    if (e.target.closest('[data-act="popen"]')) {showPicked();return;}
    const control=e.target.closest("[data-act]");if(control&&picked)personalAction(control.dataset.act,songById(picked),true);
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
      songIndex=new Map(songs.map(s=>[s.id,s]));
      updateArtists();
      updateCategories();
      if (picked && !filtered().some(s => s.id === picked)) clearSuggestion();
      if (main?.mode === "live" && form?.mode === "live") {
        status("Daten abgerufen: " + dateFormat.format(Math.min(main.at, form.at)) + ".");
      } else {
        status((navigator.onLine === false ? "Offline · " : main?.mode !== "live" && form?.mode !== "live" ? "Keine Live-Verbindung · " : "") + labelFor(main, "Liederliste") + " · " + labelFor(form, "Neue Lieder") +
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
  // An installed shell stays usable without internet. A new release is activated
  // only after every packaged file is available; it never clears personal data.
  async function prepareOffline() {
    const info = $("#offlineInfo"), banner = $("#appUpdate"), button = $("#applyUpdate");
    const limit = " Externe Akkordlinks, Spotify, YouTube und das Formular benötigen Internet.";
    if (!("serviceWorker" in navigator) || !isSecureContext) {
      info.textContent = "Offline-Start ist in diesem Browser nicht verfügbar." + limit;
      return;
    }
    const sw = navigator.serviceWorker;
    let wasControlled = !!sw.controller, reloadRequested = false, reloading = false;
    sw.addEventListener("controllerchange", () => {
      if ((wasControlled || reloadRequested) && !reloading) {
        reloading = true;
        location.reload();
      } else wasControlled = !!sw.controller;
    });
    try {
      const reg = await sw.register("sw.js", {scope:"./", updateViaCache:"none"});
      const show = () => {banner.hidden = !reg.waiting || !sw.controller;};
      show();
      reg.addEventListener("updatefound", () => {
        const worker = reg.installing;
        worker?.addEventListener("statechange", show);
      });
      button.addEventListener("click", () => {
        if (reg.waiting) {
          reloadRequested = true;
          button.disabled = true;
          reg.waiting.postMessage({type:"ACTIVATE_SONGBOOK_UPDATE"});
        }
      });
      const ready = () => {
        if (sw.controller) info.textContent = "Songbook ist für den Offline-Start gespeichert." + limit;
        else if (reg.installing?.state === "redundant") info.textContent = "Offline-Kopie konnte nicht gespeichert werden." + limit;
      };
      if (reg.active) ready();
      sw.addEventListener("controllerchange", ready);
      if (reg.installing) reg.installing.addEventListener("statechange", ready);
      // Check on return to the app (without requiring a new launch).
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && navigator.onLine) reg.update().catch(()=>{});
      });
    } catch (_) {
      info.textContent = "Offline-Kopie konnte nicht gespeichert werden." + limit;
    }
  }
  loadAll();
  prepareOffline();
})();

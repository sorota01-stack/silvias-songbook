// Shared pure data logic for the web app, snapshot tool and regression tests.
(function(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SongbookData = api;
})(globalThis, function() {
  "use strict";
  // The published CSV endpoints already used by the original Songbook.
  const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRSv4c-Qo5AwtRygAOCRXboFAxyuhtQvNM4TeuxzIs7xV6rIHL66gDcEwIn42WlnRqmAqlMm2m7Tuu5/pub?gid=0&single=true&output=csv";
  const FORM_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRSv4c-Qo5AwtRygAOCRXboFAxyuhtQvNM4TeuxzIs7xV6rIHL66gDcEwIn42WlnRqmAqlMm2m7Tuu5/pub?gid=2063683961&single=true&output=csv";
  const CATS = ["Weihnachten", "Duette", "Party"];
  const enc = encodeURIComponent;
  const collator = new Intl.Collator("de-CH", {sensitivity: "base", ignorePunctuation: true});
  const searchKey = value => String(value ?? "").normalize("NFKD")
    .replace(/\p{M}/gu, "").toLowerCase().replace(/[’‘']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const aliases = value => {
    const k = searchKey(value);
    return /^(the|dixie) chicks$/.test(k) ? "The Chicks Dixie Chicks" :
      /^(lady a|lady antebellum)$/.test(k) ? "Lady A Lady Antebellum" : value || "";
  };
  const canonicalArtist = value => {
    const a = String(value ?? "").trim().replace(/\s+/g, " ");
    return /^cam$/i.test(a) ? "Cam" : a;
  };
  const songKey = song => searchKey(song.t) + "|" + searchKey(aliases(song.a));
  const songId = song => "song-" + enc(songKey(song));
  const words = value => searchKey(value).split(/\s+/).filter(Boolean);
  const matches = (tokens, haystack) => tokens.every(token => haystack.includes(token));
  const safeURL = value => {
    if (!/^https?:\/\//i.test(String(value ?? ""))) return "";
    try {
      const u = new URL(value);
      return u.hostname && ["http:", "https:"].includes(u.protocol) ? u.href : "";
    } catch (_) { return ""; }
  };
  function cleanSong(value) {
    if (!value || typeof value.t !== "string" || !value.t.trim()) return null;
    const t = value.t.trim(), a = canonicalArtist(value.a);
    const song = {id: songId({t, a}), t, a};
    if (typeof value.c === "string" && value.c.trim()) song.c = value.c.trim();
    const meta = value.m && typeof value.m === "object" ? value.m : {};
    song.m = {};
    if (typeof meta.note === "string" && meta.note.trim()) song.m.note = meta.note.trim();
    if (typeof meta.key === "string" && meta.key.trim()) song.m.key = meta.key.trim();
    if (Array.isArray(meta.cats)) song.m.cats = meta.cats.filter(c => CATS.includes(c));
    const url = safeURL(meta.url);
    if (url) song.m.url = url;
    return song;
  }
  function mergeSongs(main, form) {
    const map = new Map();
    for (const raw of [...main, ...form]) {
      const s = cleanSong(raw);
      if (!s) continue;
      const key = songKey(s);
      // A title and artist already present in the main library win over duplicate form replies.
      if (!map.has(key)) map.set(key, s);
      else {
        const prev = map.get(key);
        prev.m = {...s.m, ...prev.m};
        if (!prev.c && s.c) prev.c = s.c;
      }
    }
    return [...map.values()].sort((a, b) => collator.compare(a.t, b.t) || collator.compare(a.a, b.a))
      .map(s => ({...s, _artist: searchKey(aliases(s.a)), _search: searchKey([s.t, aliases(s.a), s.m.note || ""].join(" "))}));
  }
  function parseCsv(text) {
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    const rows = [];
    let row = [], cell = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i+1] === '"') {cell += '"'; i++;}
          else quoted = false;
        } else cell += c;
      } else if (c === '"') {
        if (cell !== "") throw new Error("invalid CSV quote");
        quoted = true;
      } else if (c === ",") {
        row.push(cell); cell = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i+1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (quoted) throw new Error("incomplete CSV");
    if (cell !== "" || row.length) {row.push(cell); rows.push(row);}
    return rows;
  }
  const yes = v => /^(x|ja|true|wahr|1|✓|✔)$/i.test(String(v || "").trim());
  function fromRows(rows, source) {
    const header = (rows[0] || []).map(x => String(x).trim().toLowerCase());
    const idx = name => header.indexOf(name);
    const t = idx("titel"), a = idx("interpret");
    if (t < 0 || a < 0) throw new Error("required columns missing");
    const u = idx("akkordlink") >= 0 ? idx("akkordlink") : idx("link");
    const g = idx("genre"), n = idx("notiz"), key = idx("tonart");
    const list = rows.slice(1).map(row => cleanSong({
      t: row[t] || "", a: row[a] || "", c: row[g] || "",
      m: {url: row[u] || "", note: row[n] || "", key: row[key] || "",
        cats: CATS.filter(c => idx(c.toLowerCase()) >= 0 && yes(row[idx(c.toLowerCase())]))}
    })).filter(Boolean);
    if (source === "main" && !list.length) throw new Error("empty main library");
    return list;
  }
  return {SHEET_URL, FORM_URL, collator, searchKey, aliases, canonicalArtist, songKey, songId, words, matches, safeURL, cleanSong, mergeSongs, parseCsv, fromRows};
});

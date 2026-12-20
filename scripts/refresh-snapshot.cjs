// Read-only towards Google Sheets. Only the local songs.json is replaced after validation.
const fs = require("node:fs/promises");
const path = require("node:path");
const {SHEET_URL, FORM_URL, fromRows, parseCsv, songKey, cleanSong, mergeSongs} = require("../data.js");

function buildSnapshot(mainCsv, formCsv) {
  const main = fromRows(parseCsv(mainCsv), "main");
  const form = fromRows(parseCsv(formCsv), "form");
  const mainKeys = new Set(main.map(songKey));
  return mergeSongs(main, form).map(({_artist, _search, ...song})=>({
    ...song, source: mainKeys.has(songKey(song)) ? "main" : "form"
  }));
}
function compareSnapshot(oldSongs, nextSongs) {
  const key = s => songKey(cleanSong(s));
  const nextKeys = new Set(nextSongs.map(key));
  return {previous:oldSongs.length, next:nextSongs.length,
    removed:oldSongs.filter(song=>!nextKeys.has(key(song))).map(({t,a})=>({t,a}))};
}
async function getCsv(url) {
  const response = await fetch(url + "&t=" + Date.now(), {cache:"no-store", signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw new Error("HTTP "+response.status);
  return response.text();
}
async function main() {
  const out = path.resolve(__dirname,"../songs.json");
  const old = JSON.parse(await fs.readFile(out,"utf8"));
  // Both feeds must be successfully read; never replace the snapshot with partial data.
  const [mainCsv,formCsv] = await Promise.all([getCsv(SHEET_URL), getCsv(FORM_URL)]);
  const next=buildSnapshot(mainCsv,formCsv), diff=compareSnapshot(old,next);
  console.log(JSON.stringify(diff,null,2));
  if(diff.removed.length&&!process.argv.includes("--allow-removals")) {
    throw new Error("Abbruch: Bestehende Lieder wären entfernt. Erst manuell prüfen; bei gewollten Änderungen --allow-removals verwenden.");
  }
  if(process.argv.includes("--dry-run")) {console.log("Nur geprüft; songs.json unverändert.");return;}
  const temp=out+".tmp";
  await fs.writeFile(temp,JSON.stringify(next)+"\n",{flag:"wx"});
  try {await fs.rename(temp,out);} catch(error){await fs.unlink(temp).catch(()=>{});throw error;}
  console.log("Sicherung aktualisiert. Diff prüfen und bewusst committen.");
}
module.exports={buildSnapshot,compareSnapshot};
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});

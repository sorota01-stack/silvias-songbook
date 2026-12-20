const {test, before, after} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const {chromium} = require("playwright");

const root = path.resolve(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "songs.json"), "utf8"));
const quote = x => '"' + String(x ?? "").replace(/"/g,'""') + '"';
const csv = (rows) => rows.map(r => r.map(quote).join(",")).join("\r\n");
const mainSongs = data.filter(s => !/^f\d+$/.test(s.id));
const formSongs = data.filter(s => /^f\d+$/.test(s.id));
const policy=require("../data.js");
const visible=policy.visibleSongs(policy.mergeSongs(data,[]));
const activeCount=visible.length;
const activeMainCount=policy.visibleSongs(policy.mergeSongs(mainSongs,[])).length;
const activeBeyonce=visible.filter(s=>s._artist.includes("beyonce")).length;
const mainCSV = csv([["Titel","Interpret","Akkordlink","Genre","Weihnachten","Duette","Party","Notiz"], ...mainSongs.map(s => [
  s.t,s.a,s.m?.url,s.c,...["Weihnachten","Duette","Party"].map(c => s.m?.cats?.includes(c) ? "x": ""),s.m?.note
])]);
const formCSV = csv([["Zeitstempel","Titel","Interpret"], ...formSongs.map(s=>["",s.t,s.a])]);
const emptyForm = csv([["Zeitstempel","Titel","Interpret"]]);
let browser, server, url;
let updatedWorker=false, missingAsset=false;
before(async () => {
  server = http.createServer((req,res) => {
    const files = {"/": ["index.html","text/html"], "/index.html":["index.html","text/html"], "/app.js":["app.js","application/javascript"], "/styles.css":["styles.css","text/css"], "/data.js":["data.js","application/javascript"], "/personal.js":["personal.js","application/javascript"], "/repertoire.js":["repertoire.js","application/javascript"], "/songs.json":["songs.json","application/json"],"/sw.js":["sw.js","application/javascript"],"/manifest.webmanifest":["manifest.webmanifest","application/manifest+json"],"/apple-touch-icon.png":["apple-touch-icon.png","image/png"]};
    const requestPath = new URL(req.url,"http://localhost").pathname.replace(/^\/silvias-songbook(?=\/)/,"");
    const found = files[requestPath];
    if(missingAsset && requestPath==="/data.js"){res.writeHead(503);res.end();return;}
    if (!found) {res.writeHead(404);res.end();return;}
    res.setHeader("Content-Type", found[1] + "; charset=utf-8");
    if(updatedWorker && requestPath==="/sw.js"){
      res.end(fs.readFileSync(path.join(root,found[0]),"utf8").replace(/const VERSION = "[^"]+";/, 'const VERSION = "test-release-update";'));
    } else if(updatedWorker && requestPath==="/index.html"){
      res.end(fs.readFileSync(path.join(root,found[0]),"utf8").replace("Unser Familienrepertoire","Aktualisiertes Familienrepertoire"));
    } else res.end(fs.readFileSync(path.join(root,found[0])));
  });
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  url = "http://127.0.0.1:" + server.address().port + "/silvias-songbook/";
  browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH}: {})});
});
after(async () => {if(browser) await browser.close(); if(server) await new Promise(resolve=>server.close(resolve));});

async function open(t, config = {}, viewport = {width:1280,height:800}) {
  const context = await browser.newContext({viewport,serviceWorkers:"block"});
  t.after(() => context.close());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/fonts.googleapis.com/**", route => route.abort());
  await page.route("**/fonts.gstatic.com/**", route => route.abort());
  await page.route("https://docs.google.com/spreadsheets/**", async route => {
    const type = new URL(route.request().url()).searchParams.get("gid") === "0" ? "main" : "form";
    const body = config[type] === undefined ? (type === "main" ? mainCSV : formCSV) : config[type];
    if(body === false) return route.abort("failed");
    if(body === "TIMEOUT") {await new Promise(r=>setTimeout(r,7500)); return route.abort().catch(()=>{});}
    return route.fulfill({status:200, contentType:"text/csv; charset=utf-8",headers:{"access-control-allow-origin":"*"},body});
  });
  await page.route("**/songs.json", route => config.noBackup ? route.abort() : route.continue());
  await page.goto(url);
  await ready(page);
  t.after(() => assert.deepEqual(errors, [], "unexpected JavaScript errors"));
  return page;
}
const text = (p,s) => p.locator(s).innerText();
const count = async p => Number((await text(p,"#count")).replace(/[^\d]/g,""));
const ready = p => p.waitForFunction(() => document.querySelector("#refresh").disabled === false && document.querySelector("#list").getAttribute("aria-busy") === "false",null,{timeout:15000});
const search = async (p,q) => {await p.locator("#q").fill(q); await p.waitForTimeout(160);};
const countCards = p => p.locator(".card").count();

test("all real backup titles survive successful two-source load", async t => {
  const p = await open(t);
  assert.equal(await count(p), activeCount);
  assert.equal(await countCards(p), 60);
  assert.match(await text(p,"#status"), /^Daten abgerufen:/);
  assert.equal(await p.locator("#addSong").getAttribute("target"), "_blank");
  assert.match(await p.locator("#addSong").getAttribute("href"), /\/viewform$/);
  await search(p,"Diane Cam");
  assert.ok(await p.getByRole("heading",{name:"Diane",exact:true}).count() > 0);
});
test("immediate pick uses new filter and next pick never repeats",async t=>{
  const p=await open(t);
  await p.evaluate(()=>{const q=document.querySelector("#q");q.value="beyonce";q.dispatchEvent(new Event("input"));document.querySelector("#dice").click();});
  assert.equal(await count(p),activeBeyonce);
  assert.equal(await text(p,"#pArt"),"Beyoncé");
  const first=await text(p,"#pSong");
  await p.locator("#dice").click();
  assert.equal(await text(p,"#pArt"),"Beyoncé");
  assert.notEqual(await text(p,"#pSong"),first);
  await p.getByRole("button",{name:"In der Liste anzeigen"}).click();
  assert.equal(await p.locator("#q").inputValue(),"beyonce");
  assert.equal(await text(p,".card.open .songTitle"),await text(p,"#pSong"));
  assert.equal(await countCards(p),activeBeyonce);
});
test("single result and empty result never hang or leave stale links",async t=>{
  const p=await open(t);
  await search(p,"Franziska");
  await p.locator("#dice").click();
  await p.locator("#dice").click();
  assert.equal(await text(p,"#pSong"),"Franziska");
  await search(p,"zzzzkeinlied999");
  await p.locator("#dice").click();
  assert.equal(await count(p),0);
  assert.equal(await text(p,"#pSong"),"Kein Lied gefunden.");
  assert.equal(await p.locator("#pActs a").count(),0);
  await p.locator("#reset").click();
  assert.equal(await count(p),activeCount);
});
test("pagination keeps at most 60 cards, jumps to last-page pick",async t=>{
  const p=await open(t);
  await p.locator("#more").click();
  assert.equal(await countCards(p),60);
  assert.match(await text(p,"#pageLabel"),/61–120/);
  await p.locator("#prev").click();
  assert.match(await text(p,"#pageLabel"),/1–60/);
  await p.evaluate(()=>{Math.random=()=>0.99999;document.querySelector("#dice").click();});
  const chosen=await text(p,"#pSong");
  await p.getByRole("button",{name:"In der Liste anzeigen"}).click();
  assert.equal(await text(p,".card.open .songTitle"),chosen);
  assert.ok(await countCards(p)<=60);
  assert.ok(await p.locator("#more").isDisabled());
});
test("main unavailable: bundled main and reachable form are merged",async t=>{
  const p=await open(t,{main:false,form:formCSV+"\r\n"+csv([["","Testaufnahme","Testinterpret"]])});
  assert.equal(await count(p),activeCount+1);
  assert.match(await text(p,"#status"),/mitgelieferter Sicherung.*nicht aktuell/);
  await search(p,"Testaufnahme");
  assert.equal(await count(p),1);
});
test("form unavailable: no silent loss of existing form songs",async t=>{
  const p=await open(t,{form:false});
  assert.equal(await count(p),activeCount);
  assert.match(await text(p,"#status"),/Neue Lieder aus mitgelieferter Sicherung/);
});
test("both endpoints unavailable: bundled complete library with warning",async t=>{
  const p=await open(t,{main:false,form:false});
  assert.equal(await count(p),activeCount);
  assert.match(await text(p,"#status"),/möglicherweise nicht aktuell/);
});
test("new replies remain after later outage and reload via browser cache",async t=>{
  const conf={form:formCSV+"\r\n"+csv([["","Neue Testaufnahme","Test"]])};
  const p=await open(t,conf);
  assert.equal(await count(p),activeCount+1);
  conf.form=false; conf.main=false;
  await p.locator("#refresh").click(); await ready(p);
  assert.equal(await count(p),activeCount+1);
  assert.match(await text(p,"#status"),/lokal gespeichert/);
  await p.reload(); await ready(p);
  assert.equal(await count(p),activeCount+1);
  await search(p,"Neue Testaufnahme");
  assert.equal(await count(p),1);
});
test("empty valid form is different from an outage and duplicate replies are not doubled",async t=>{
  const p=await open(t,{form:emptyForm});
  assert.equal(await count(p),activeMainCount);
  const title=mainSongs[0].t, artist=mainSongs[0].a;
  await p.route("https://docs.google.com/spreadsheets/**",r=>{
    if(new URL(r.request().url()).searchParams.get("gid")==="0") return r.fallback();
    return r.fulfill({status:200, contentType:"text/csv",headers:{"access-control-allow-origin":"*"},body:csv([["Zeitstempel","Titel","Interpret"],["",title,artist],["",title,artist]])});
  });
  await p.locator("#refresh").click();await ready(p);
  assert.equal(await count(p),activeMainCount);
});
test("invalid main CSV or zero titled rows uses backup instead of blank library",async t=>{
  const p=await open(t,{main:'"Titel","Interpret"\r\n"broken'});
  assert.equal(await count(p),activeCount);
  assert.match(await text(p,"#status"),/Sicherung/);
});
test("complete failure provides recoverable error rather than empty search",async t=>{
  const conf={main:false,form:false,noBackup:true};
  const p=await open(t,conf);
  assert.match(await text(p,"#status"),/Lieder konnten nicht geladen/);
  assert.ok(await p.locator("#refresh").isEnabled());
  conf.main=mainCSV;conf.form=formCSV;
  await p.locator("#refresh").click();await ready(p);
  assert.equal(await count(p),activeCount);
});
test("mobile widths 320, 390, 430: no horizontal overflow and 44px song actions",async t=>{
  const p=await open(t,{}, {width:320,height:720});
  for(const width of [320,390,430]) {
    await p.setViewportSize({width,height:800});
    const size=await p.evaluate(()=>({body:document.documentElement.scrollWidth,w:innerWidth,button:document.querySelector(".card .btn").getBoundingClientRect().height,over:[...document.querySelectorAll("body *")].map(e=>({tag:e.tagName,cls:String(e.className).slice(0,100),id:e.id,right:Math.round(e.getBoundingClientRect().right),left:Math.round(e.getBoundingClientRect().left)})).filter(v=>v.right>innerWidth+1||v.left< -1).slice(0,12)}));
    assert.ok(size.body<=size.w,JSON.stringify(size));
    assert.ok(size.button>=44,JSON.stringify(size));
  }
  await p.emulateMedia({colorScheme:"dark",reducedMotion:"reduce"});
  assert.equal(await count(p),activeCount);
});
test("CSV quoted commas, double quotes and unsafe link sanitization",async t=>{
  const p=await open(t,{main:csv([["Titel","Interpret","Akkordlink","Notiz"],['Song, "Title"','Ärtist','javascript:alert(1)','line1\nline2']]),form:emptyForm});
  assert.equal(await count(p),1);
  assert.equal(await text(p,".songTitle"),'Song, "Title"');
  assert.equal(await p.locator('a[href^="javascript:"]').count(),0);
  assert.match(await text(p,".songNote"),/line1\s+line2/);
});

test("reviewed repertoire remains intact and curated keyboard links are primary",async t=>{
  const p=await open(t,{},{width:390,height:844});
  await search(p,"Mami");
  assert.equal(await count(p),60);
  await search(p,"High Lighthouse Family");
  assert.equal(await count(p),1);
  assert.equal(await p.locator(".card .links a").first().innerText(),"Keyboard-Akkorde öffnen");
  assert.match(await p.locator(".card .links a").first().getAttribute("href"),/e-chords\.com\/keyboards\/lighthouse-family\/high$/);
  await search(p,"Every Time You See Me Smile");
  assert.equal(await p.locator(".card .links a").first().innerText(),"Akkorde suchen");
  await search(p,"Gloria Gaynor 1978");
  assert.equal(await p.locator(".songTitle").innerText(),"I Will Survive (1978)");
  await search(p,"Earth Wind Fire");
  assert.ok((await p.locator(".card .links a").first().getAttribute("href")).includes("Earth%2C%20Wind%20%26%20Fire"));
});

test("category dropdown, combined search and archived titles in mobile family view",async t=>{
  const p=await open(t,{},{width:390,height:844});
  await p.locator("#category").selectOption("mami");
  assert.equal(await count(p),60);
  await search(p,"Lighthouse Family");
  assert.equal(await count(p),2);
  await p.locator("#dice").click();
  assert.equal(await text(p,"#pArt"),"Lighthouse Family");
  await p.locator("#reset").click();
  assert.equal(await p.locator("#category").inputValue(),"");
  assert.equal(await count(p),activeCount);
  await search(p,"Nina Chuba");assert.equal(await count(p),0);
  await search(p,"Leona Lewis");assert.equal(await count(p),4);
});

test("desktop category navigation and compact accessible link disclosure",async t=>{
  const p=await open(t,{},{width:1440,height:900});
  const button=p.locator('#categoryList button[data-category="mami"]');
  assert.ok(await button.isVisible());
  assert.ok(!(await p.locator("#category").isVisible()));
  await button.click();
  assert.equal(await button.getAttribute("aria-pressed"),"true");
  assert.equal(await count(p),60);
  await search(p,"High Lighthouse Family");
  const card=p.locator(".card");
  assert.equal(await card.locator("a:visible").count(),1);
  assert.ok(await card.getByRole("link",{name:"Keyboard-Akkorde öffnen"}).isVisible());
  await card.getByText("Weitere Links",{exact:true}).click();
  assert.ok(await card.getByRole("link",{name:"Spotify",exact:true}).isVisible());
  assert.ok(await card.getByRole("link",{name:"Text",exact:true}).isVisible());
  await card.getByText("Weitere Links",{exact:true}).click();
  assert.equal(await card.locator("a:visible").count(),1);
  await p.locator("#reset").click();
  assert.equal(await p.locator('#categoryList button[data-category=""]').getAttribute("aria-pressed"),"true");
});
test("large-print mode persists and remains readable with opened links at small widths",async t=>{
  const p=await open(t,{},{width:320,height:800});
  await search(p,"Everything I Do I Do It for You");
  assert.ok(await count(p)>0);
  const original=await p.locator(".songTitle").first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize));
  await p.locator("#viewMode").click();
  assert.equal(await p.locator("#viewMode").getAttribute("aria-pressed"),"true");
  assert.ok(await p.locator(".songTitle").first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))>original);
  await p.locator(".card").first().getByText("Weitere Links",{exact:true}).click();
  for(const width of [320,390,430,768,1024]){
    await p.setViewportSize({width,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), "overflow at "+width);
    assert.ok(await p.locator(".card .btn").first().evaluate(e=>e.getBoundingClientRect().height)>=54);
  }
  await p.reload();await ready(p);
  assert.equal(await p.locator("#main").getAttribute("data-mode"),"piano");
  await p.locator("#viewMode").click();
  assert.equal(await p.locator("#main").getAttribute("data-mode"),"normal");
});
test("capture desktop and mobile visual review states",async t=>{
  const out=path.join(root,"test-results","design");
  fs.mkdirSync(out,{recursive:true});
  const p=await open(t,{},{width:1440,height:900});
  await p.locator('#categoryList button[data-category="mami"]').click();
  await p.screenshot({path:path.join(out,"desktop.png")});
  await p.setViewportSize({width:390,height:844});
  assert.ok(await p.locator(".card .btn").first().evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight), "first chord action must be visible without scrolling at 390×844");
  await p.screenshot({path:path.join(out,"mobile.png")});
  await search(p,"High Lighthouse Family");
  await p.locator("#viewMode").click();
  await p.locator(".card").first().getByText("Weitere Links",{exact:true}).click();
  await p.screenshot({path:path.join(out,"mobile-piano.png"),fullPage:true});
  await p.emulateMedia({colorScheme:"dark"});
  await p.screenshot({path:path.join(out,"mobile-piano-dark.png"),fullPage:true});
});

test("favorite and ordered evening list persist, filter and remove without affecting repertoire",async t=>{
  const p=await open(t,{},{width:390,height:844});
  await search(p,"High Lighthouse Family");
  await p.locator(".card .fav-toggle").click();
  assert.equal(await p.locator(".card .fav-toggle").getAttribute("aria-pressed"),"true");
  await p.locator(".card summary").click();
  await p.locator(".card").getByRole("button",{name:"+ Abendliste",exact:true}).click();
  assert.ok(await p.locator(".card").getByRole("button",{name:"✓ In Abendliste",exact:true}).isVisible());
  await search(p,"Bubbly Colbie Caillat");
  await p.locator(".card summary").click();
  await p.locator(".card").getByRole("button",{name:"+ Abendliste",exact:true}).click();
  await p.locator("#reset").click();
  await p.locator("#category").selectOption("setlist");
  assert.deepEqual(await p.locator(".songTitle").allInnerTexts(),["High","Bubbly"]);
  await p.locator(".card").nth(1).getByRole("button",{name:"Lied nach oben verschieben"}).click();
  assert.deepEqual(await p.locator(".songTitle").allInnerTexts(),["Bubbly","High"]);
  await p.reload();await ready(p);
  await p.locator("#category").selectOption("setlist");
  assert.deepEqual(await p.locator(".songTitle").allInnerTexts(),["Bubbly","High"]);
  await p.locator(".card").first().getByRole("button",{name:"Entfernen",exact:true}).click();
  assert.deepEqual(await p.locator(".songTitle").allInnerTexts(),["High"]);
  await p.locator("#category").selectOption("favorites");
  assert.equal(await count(p),1);
  await p.locator("#dice").click();
  assert.equal(await text(p,"#pSong"),"High");
  await p.locator("#reset").click();assert.equal(await count(p),activeCount);
});
test("personal details are editable, safely escaped, prioritized and persistent",async t=>{
  const p=await open(t,{},{width:390,height:844});
  await search(p,"High Lighthouse Family");
  await p.locator(".card summary").click();
  await p.locator(".card").getByRole("button",{name:"Meine Angaben"}).click();
  assert.ok(await p.locator("#personalDialog").isVisible());
  await p.locator("#personalNote").fill("<img> Üben");
  await p.locator("#personalKey").fill("G-Dur");
  await p.locator("#personalUrl").fill("https://example.com/own");
  await p.locator("#personalForm button[type=submit]").click();
  assert.ok(!(await p.locator("#personalDialog").isVisible()));
  assert.equal(await p.locator(".card .personal-note").innerText(),"<img> Üben");
  assert.equal(await p.locator(".card .links a").first().innerText(),"Meine Akkorde öffnen");
  assert.equal(await p.locator(".card .links a").first().getAttribute("href"),"https://example.com/own");
  assert.ok(await p.locator(".card .links").getByRole("link",{name:"Keyboard-Akkorde öffnen"}).count());
  await p.reload();await ready(p);await search(p,"Üben");
  assert.equal(await count(p),1);assert.equal(await text(p,".personal-note"),"<img> Üben");
  // No injected image, no script URL.
  assert.equal(await p.locator(".card img").count(),0);
});
test("personal backup download and safe import merge, invalid import leaves existing data",async t=>{
  const p=await open(t,{},{width:390,height:844});
  await search(p,"High Lighthouse Family");
  await p.locator(".card .fav-toggle").click();
  await p.locator("#personalBackup").click();
  const pending=p.waitForEvent("download");
  await p.locator("#exportPersonal").click();
  const dl=await pending;assert.equal(dl.suggestedFilename(),"Silvias-Songbook-Sicherung.json");
  const exported=JSON.parse(fs.readFileSync(await dl.path(),"utf8"));
  assert.equal(exported.favorites[0].t,"High");
  const incoming={version:1,favorites:[{t:"Bubbly",a:"Colbie Caillat"}],setlist:[{t:"High",a:"Lighthouse Family"}],details:[]};
  await p.locator("#importPersonal").setInputFiles({name:"backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(incoming))});
  await p.waitForFunction(()=>document.querySelector("#backupFeedback").textContent.includes("Sicherung hinzugefügt"));
  await p.locator("#importPersonal").setInputFiles({name:"invalid.json",mimeType:"application/json",buffer:Buffer.from('{"version":2}')});
  await p.waitForFunction(()=>document.querySelector("#backupFeedback").textContent.includes("konnte nicht"));
  await p.locator("#closeBackup").click();
  await p.locator("#reset").click();await p.locator("#category").selectOption("favorites");
  assert.equal(await count(p),2);
  await p.locator("#category").selectOption("setlist");assert.equal(await count(p),1);
});
test("capture personal tools for mobile visual review",async t=>{
  const out=path.join(root,"test-results","design");fs.mkdirSync(out,{recursive:true});
  const p=await open(t,{},{width:390,height:844});
  await search(p,"High Lighthouse Family");await p.locator(".card .fav-toggle").click();
  await p.locator(".card summary").click();
  await p.locator(".card").getByRole("button",{name:"+ Abendliste",exact:true}).click();
  await p.locator(".card").getByRole("button",{name:"Meine Angaben"}).click();
  await p.locator("#personalNote").fill("Beim nächsten Musikabend ausprobieren.");
  await p.locator("#personalKey").fill("G-Dur");
  await p.screenshot({path:path.join(out,"personal-dialog.png")});
  await p.locator("#personalForm button[type=submit]").click();
  await search(p,"Bubbly Colbie Caillat");await p.locator(".card summary").click();
  await p.locator(".card").getByRole("button",{name:"+ Abendliste",exact:true}).click();
  await p.locator("#reset").click();await p.locator("#category").selectOption("setlist");
  await p.screenshot({path:path.join(out,"personal-setlist.png"),fullPage:true});
});

// Real browser offline checks: prior tests intentionally block service workers
// so the source and failure mocks remain independent from the offline shell.
async function openOffline(t) {
  const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:"allow"});
  t.after(async()=>{updatedWorker=false;missingAsset=false;await context.close();});
  const p=await context.newPage();
  const errors=[];p.on("pageerror",e=>errors.push(e.message));
  t.after(()=>assert.deepEqual(errors,[]));
  await context.route("https://**/*",r=>r.abort());
  await p.goto(url);await ready(p);
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
  await p.waitForFunction(()=>document.querySelector("#offlineInfo").textContent.includes("Offline-Start gespeichert"));
  return {context,p};
}
test("offline cold reload at repository subpath uses complete packaged catalog and preserves favorites",async t=>{
  const {context,p}=await openOffline(t);
  assert.equal(await count(p),activeCount);
  await search(p,"High Lighthouse Family");
  await p.locator(".card .fav-toggle").click();
  await p.locator("#viewMode").click();
  const entries=await p.evaluate(async()=>{
    const keys=await caches.keys();const cache=await caches.open(keys.find(k=>k.startsWith("silvias-songbook-shell:")));
    return (await cache.keys()).map(r=>new URL(r.url).pathname).sort();
  });
  assert.equal(entries.length,9);
  assert.ok(entries.every(x=>x.startsWith("/silvias-songbook/")));
  assert.ok(entries.includes("/silvias-songbook/songs.json"));
  await context.setOffline(true);
  await p.close();
  const reopened=await context.newPage();
  await reopened.goto(url);await ready(reopened);
  assert.equal(await count(reopened),activeCount);
  assert.match(await text(reopened,"#status"),/(Offline|Keine Live-Verbindung).*mitgelieferter Sicherung/);
  assert.equal(await reopened.locator("#viewMode").getAttribute("aria-pressed"),"true");
  await reopened.locator("#category").selectOption("favorites");
  assert.equal(await count(reopened),1);
  assert.equal(await text(reopened,".songTitle"),"High");
  await reopened.locator("#dice").click();assert.equal(await text(reopened,"#pSong"),"High");
  await reopened.locator("#refresh").click();await ready(reopened);
  assert.equal(await count(reopened),1);
});
test("new offline release waits for explicit activation and preserves personal state",async t=>{
  const {p}=await openOffline(t);
  await search(p,"High Lighthouse Family");await p.locator(".card .fav-toggle").click();
  updatedWorker=true;
  await p.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update();});
  await p.waitForFunction(()=>!document.querySelector("#appUpdate").hidden,null,{timeout:20000});
  assert.equal(await text(p,"#sub"),"Unser Familienrepertoire");
  await p.locator("#applyUpdate").click();
  await p.waitForFunction(()=>document.querySelector("#sub").textContent==="Aktualisiertes Familienrepertoire",null,{timeout:20000});
  await ready(p);
  await p.locator("#category").selectOption("favorites");
  assert.equal(await count(p),1);
  assert.equal(await text(p,".songTitle"),"High");
  const keys=await p.evaluate(()=>caches.keys());
  assert.equal(keys.filter(k=>k.startsWith("silvias-songbook-shell:")).length,1);
  assert.ok(keys.some(k=>k.endsWith("test-release-update")));
});
test("incomplete update cannot replace the working offline release",async t=>{
  const {context,p}=await openOffline(t);
  updatedWorker=true;missingAsset=true;
  await p.evaluate(async()=>{
    const reg=await navigator.serviceWorker.ready;
    await reg.update();
    const worker=reg.installing;
    if(worker && worker.state!=="redundant")await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error("update did not fail")),15000);
      worker.addEventListener("statechange",()=>{if(worker.state==="redundant"){clearTimeout(timeout);resolve();}});
    });
  });
  assert.ok(await p.locator("#appUpdate").isHidden());
  await context.setOffline(true);
  await p.reload();await ready(p);
  assert.equal(await text(p,"#sub"),"Unser Familienrepertoire");
  assert.equal(await count(p),activeCount);
});

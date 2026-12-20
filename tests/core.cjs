// Dependency-free regression tests for actual app.js in a controlled minimal DOM.
// The separate regression.cjs suite checks browser layout and interactions in Chromium.
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const source=fs.readFileSync(path.join(root,"app.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const backup=JSON.parse(fs.readFileSync(path.join(root,"songs.json"),"utf8"));
const base=backup.filter(s=>!/^f\d+$/.test(s.id));
const form=backup.filter(s=>/^f\d+$/.test(s.id));
const policy=require("../data.js");
const activeCount=policy.visibleSongs(policy.mergeSongs(backup,[])).length;
const activeMainCount=policy.visibleSongs(policy.mergeSongs(base,[])).length;
const activeBeyonce=policy.visibleSongs(policy.mergeSongs(backup,[])).filter(s=>s._artist.includes("beyonce")).length;
const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
const csv=rows=>rows.map(row=>row.map(quote).join(",")).join("\r\n");
const mainCSV=csv([["Titel","Interpret","Akkordlink","Genre","Weihnachten","Duette","Party","Notiz"],...base.map(s=>[s.t,s.a,s.m?.url,s.c,...["Weihnachten","Duette","Party"].map(c=>s.m?.cats?.includes(c)?"x":""),s.m?.note])]);
const formCSV=csv([["Zeitstempel","Titel","Interpret"],...form.map(s=>["",s.t,s.a])]);
const emptyForm=csv([["Zeitstempel","Titel","Interpret"]]);
const countHtml=(value,pattern)=>(value.match(pattern)||[]).length;
const escapeFix=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
class El {
  constructor(id) {this.id=id;this.value="";this.textContent="";this.innerHTML="";this.className="";this.hidden=false;this.disabled=false;this.events={};this.attrs={};this.dataset={};}
  setAttribute(k,v){this.attrs[k]=v;}
  getAttribute(k){return this.attrs[k]??null;}
  addEventListener(type,fn){this.events[type]=fn;}
  click(){if(!this.disabled)this.events.click?.({target:this});}
  input(value){this.value=value;this.events.input?.({target:this});}
  change(value){this.value=value;this.events.change?.({target:this});}
  focus(){this.focused=true;}
  scrollIntoView(){this.scrolled=true;}
  querySelectorAll(){return [...this.innerHTML.matchAll(/<article class="([^"]+)" tabindex="-1" data-id="([^"]+)"><div class="song-info"><h2 class="songTitle">([^<]+)<\/h2>/g)].map(m=>{
    const e=new El("card");e.dataset.id=escapeFix(m[2]);e.className=m[1];e.textContent=escapeFix(m[3]);return e;
  });}
}
async function open(config={}, cache=new Map()){
  const ids=["status","refresh","pick","list","count","pages","prev","more","pageLabel","artists","pSong","pArt","pActs","q","art","category","categoryList","viewMode","main","reset","dice","sub","personalStatus","setlistHint","personalDialog","personalForm","closePersonal","personalSong","personalKey","personalNote","personalUrl","personalError","personalBackup","backupDialog","closeBackup","exportPersonal","importPersonal","backupFeedback","offlineInfo","appUpdate","applyUpdate"];
  const els=new Map(ids.map(id=>[id,new El(id)]));
  const $=id=>els.get(id);
  const math=Object.create(Math);
  math.random=()=>0.999;
  const localStorage={getItem:k=>cache.get(k)||null,setItem:(k,v)=>{if(config.failPersonal&&k==="silvias-songbook:personal:v1")throw Error("Storage unavailable");cache.set(k,v);}};
  const fetch=async (url,opts)=>{
    const key=url==="songs.json"?"backup":new URL(url).searchParams.get("gid")==="0"?"main":"form";
    const raw=config[key]===undefined?(key==="backup"?backup:key==="main"?mainCSV:formCSV):config[key];
    if(raw===false)throw new Error("simulated offline");
    if(raw==="TIMEOUT")return new Promise((_,reject)=>opts.signal.addEventListener("abort",()=>reject(new Error("aborted"))));
    return {ok:true,text:async()=>raw,json:async()=>raw};
  };
  const ctx=vm.createContext({
    document:{querySelector:selector=>els.get(selector.slice(1))},window:{matchMedia:()=>({matches:true})},
    navigator:{onLine:true},isSecureContext:false,localStorage,fetch,URL,Intl,Math:math,Date,AbortController,setTimeout:(fn,ms)=>setTimeout(fn,ms>=3000?20:ms),clearTimeout,encodeURIComponent,console
  });
  vm.runInContext(fs.readFileSync(path.join(root,"repertoire.js"),"utf8"),ctx);
  vm.runInContext(fs.readFileSync(path.join(root,"data.js"),"utf8"),ctx);
  vm.runInContext(fs.readFileSync(path.join(root,"personal.js"),"utf8"),ctx);
  vm.runInContext(source,ctx);
  const ready=async()=>{for(let i=0;i<200;i++){if(! $("refresh").disabled)return;await new Promise(r=>setTimeout(r,5));}throw new Error("not ready");};
  const pick=()=>$("dice").click();
  const query=v=>{$("q").input(v);pick();};
  const show=()=>$("pActs").events.click({target:{closest:()=>true}});
  const refresh=async()=>{$("refresh").click();await ready();};
  const amount=()=>Number($("count").textContent.replace(/[^\d]/g,""));
  const cards=()=>countHtml($("list").innerHTML,/<article /g);
  await ready();
  return {$,math,pick,query,show,refresh,amount,cards,cache,config};
}
test("source count, backup count, add link and status",async()=>{
  const p=await open();
  assert.equal(p.amount(),activeCount);assert.equal(p.cards(),60);
  assert.match(p.$("status").textContent,/^Daten abgerufen:/);
  assert.match(html,/id="addSong" href="https:\/\/docs\.google\.com\/forms\/d\/e\/[^"]+\/viewform"/);
  p.query("Diane Cam");assert.match(p.$("list").innerHTML,/>Diane<\/h2>/);
});
test("typing and immediate pick match active filter; no immediate repeat",async()=>{
  const p=await open();p.query("beyonce");
  assert.equal(p.amount(),activeBeyonce);assert.equal(p.$("pArt").textContent,"Beyoncé");const prev=p.$("pSong").textContent;
  p.pick();assert.notEqual(p.$("pSong").textContent,prev);assert.equal(p.$("pArt").textContent,"Beyoncé");
  p.show();assert.equal(p.$("q").value,"beyonce");assert.match(p.$("list").innerHTML,/class="card open"/);assert.equal(p.cards(),activeBeyonce);
});
test("single, none, reset and combined query/artist",async()=>{
  const p=await open();p.query("Franziska");p.pick();assert.equal(p.amount(),1);assert.equal(p.$("pSong").textContent,"Franziska");
  p.query("keinliedzzzz");assert.equal(p.amount(),0);assert.equal(p.$("pSong").textContent,"Kein Lied gefunden.");assert.equal(p.$("pActs").innerHTML,"");
  p.$("reset").click();assert.equal(p.amount(),activeCount);
  p.$("art").input("Beyonce");p.query("Halo");assert.equal(p.amount(),1);assert.equal(p.$("pSong").textContent,"Halo");
});
test("pagination and jump to selected last-page song preserve max 60 cards",async()=>{
  const p=await open();p.$("more").click();assert.equal(p.cards(),60);assert.match(p.$("pageLabel").textContent,/61–120/);
  p.$("prev").click();assert.match(p.$("pageLabel").textContent,/1–60/);
  p.math.random=()=>0.999999;p.pick();p.show();assert.ok(p.cards()<=60);assert.ok(p.$("more").disabled);
  assert.match(p.$("list").innerHTML,/class="card open"/);
});
test("main outage combines bundled main with new live reply",async()=>{
  const p=await open({main:false,form:formCSV+"\r\n"+csv([["","Testaufnahme","Testinterpret"]])});
  assert.equal(p.amount(),activeCount+1);assert.match(p.$("status").textContent,/mitgelieferter Sicherung.*nicht aktuell/);
});
test("form outage retains bundled form song",async()=>{
  const p=await open({form:false});assert.equal(p.amount(),activeCount);assert.match(p.$("status").textContent,/Neue Lieder aus mitgelieferter Sicherung/);
});
test("both outages recover from bundled snapshot",async()=>{
  const p=await open({main:false,form:false});assert.equal(p.amount(),activeCount);assert.match(p.$("status").textContent,/nicht aktuell/);
});
test("later failure and reload retain newer cache",async()=>{
  const config={form:formCSV+"\r\n"+csv([["","New Test","Test"]])};const p=await open(config);
  assert.equal(p.amount(),activeCount+1);config.form=false;config.main=false;await p.refresh();
  assert.equal(p.amount(),activeCount+1);assert.match(p.$("status").textContent,/lokal gespeichert/);
  const q=await open(config,p.cache);assert.equal(q.amount(),activeCount+1);q.query("New Test");assert.equal(q.amount(),1);
});
test("empty valid form is not a failure; repeated replies deduplicate",async()=>{
  const config={form:emptyForm},p=await open(config);
  assert.equal(p.amount(),activeMainCount);assert.match(p.$("status").textContent,/Daten abgerufen/);
  config.form=csv([["Zeitstempel","Titel","Interpret"],["",base[0].t,base[0].a],["",base[0].t,base[0].a]]);
  await p.refresh();assert.equal(p.amount(),activeMainCount);
});
test("truncated CSV, malformed headers, empty main use backup",async()=>{
  for(const main of ['"Titel","Interpret"\r\n"broken','"Title","Artist"\r\n"Song","Artist"','"Titel","Interpret"']){
    const p=await open({main});assert.equal(p.amount(),activeCount);assert.match(p.$("status").textContent,/Sicherung/);
  }
});
test("complete failure clearly shown; retry recovers",async()=>{
  const conf={main:false,form:false,backup:false};const p=await open(conf);
  assert.match(p.$("status").textContent,/Lieder konnten nicht geladen/);
  assert.equal(p.$("refresh").disabled,false);
  conf.main=mainCSV;conf.form=formCSV;await p.refresh();assert.equal(p.amount(),activeCount);
});
test("quoted CSV, multiline notes and safe HTML and link output",async()=>{
  const p=await open({main:csv([["Titel","Interpret","Akkordlink","Notiz"],['Song, "Title"','Ärtist','javascript:alert(1)','line1\nline2 <img>']]),form:emptyForm});
  assert.equal(p.amount(),1);assert.match(p.$("list").innerHTML,/Song, &quot;Title&quot;/);assert.doesNotMatch(p.$("list").innerHTML,/href="javascript:/);
  assert.match(p.$("list").innerHTML,/&lt;img&gt;/);assert.match(p.$("list").innerHTML,/line1\nline2/);
});
test("stable normalized identity across reordered CSV and fallback",async()=>{
  const config={main:csv([["Titel","Interpret"],["Halo","Beyoncé"],["Diane","Cam"]]),form:emptyForm};const p=await open(config);
  const first=p.$("list").innerHTML.match(/data-id="([^"]+)"><div class="song-info"><h2 class="songTitle">Halo/)[1];
  config.main=csv([["Titel","Interpret"],["Diane","Cam"],["Halo","Beyoncé"]]);await p.refresh();
  const second=p.$("list").innerHTML.match(/data-id="([^"]+)"><div class="song-info"><h2 class="songTitle">Halo/)[1];assert.equal(first,second);
});

test("timeout triggers fallback without indefinite loading",async()=>{
  const p=await open({main:"TIMEOUT",form:"TIMEOUT"});
  assert.equal(p.amount(),activeCount);assert.match(p.$("status").textContent,/Sicherung/);
});
test("previous bundled form remains available if bundled file later fails",async()=>{
  const config={form:false},p=await open(config);assert.equal(p.amount(),activeCount);
  config.backup=false;await p.refresh();assert.equal(p.amount(),activeCount);
});
test("snapshot generator verifies both sources and preserves all current repertoire keys",()=>{
  const {buildSnapshot,compareSnapshot}=require("../scripts/refresh-snapshot.cjs");
  const result=buildSnapshot(mainCSV,formCSV);
  assert.equal(result.length,backup.length);
  assert.equal(compareSnapshot(backup,result).removed.length,0);
  assert.equal(result.filter(s=>s.source==="form").length,form.length);
  assert.throws(()=>buildSnapshot(mainCSV,"malformed"));
  const smaller=buildSnapshot(csv([["Titel","Interpret"],["Halo","Beyoncé"]]),emptyForm);
  assert.ok(compareSnapshot(backup,smaller).removed.length>0);
});

test("reviewed corrections are reversible, idempotent and never merge repertoire versions",()=>{
  const d=require("../data.js"), manifest=require("../repertoire.js");
  const corrected=backup.map(d.cleanSong);
  assert.equal(new Set(corrected.map(d.songKey)).size,backup.length);
  for(const r of manifest.corrections){
    const original=backup.find(s=>s.t===r.t && s.a===r.a);
    assert.ok(original,r.t);
    const s=d.cleanSong(original);
    assert.equal(s.t,r.title);
    assert.equal(s.m.originalTitle,r.t);
    assert.deepEqual(d.cleanSong(s),s);
  }
  const survive=corrected.filter(s=>s.a==="Gloria Gaynor" && s.t.startsWith("I Will Survive"));
  assert.equal(survive.length,2);
  assert.ok(survive.some(s=>s.t==="I Will Survive (1978)" && s.m.originalArtist==="I Will Survive"));
  assert.equal(corrected.find(s=>s.t==="Franziska").a,"");
  assert.equal(d.canonicalArtist("TOTO"),"Toto");
  assert.equal(d.canonicalArtist("Earth Wind & Fire"),"Earth, Wind & Fire");
  assert.equal(d.canonicalArtist("SAM SMITH"),"Sam Smith");
  assert.equal(d.canonicalArtist("LaBelle"),"Labelle");
  assert.equal(d.canonicalArtist("constructor"),"constructor");
});
test("exact title/artist curated links cover 59 of 60 Mami titles and respect submitted links",()=>{
  const d=require("../data.js"), manifest=require("../repertoire.js");
  const mami=d.mergeSongs(backup,[]).filter(s=>/Playlist:.*Mami/.test(s.m.note||""));
  assert.equal(mami.length,60);
  assert.equal(manifest.chordLinks.length,59);
  assert.equal(mami.filter(s=>s.m.linkSource==="curated").length,59);
  assert.deepEqual(mami.filter(s=>!s.m.url).map(s=>s.t),["Every Time You See Me Smile"]);
  assert.equal(mami.filter(s=>s.m.linkKeyboard).length,manifest.chordLinks.filter(s=>s.keyboard).length);
  const example=backup.find(s=>s.t==="Dixie Flyer" && s.a==="Randy Newman");
  const supplied={...example,m:{...example.m,url:"https://example.com/chords"}};
  assert.equal(d.cleanSong(supplied).m.url,"https://example.com/chords");
  assert.equal(d.mergeSongs([example],[supplied])[0].m.url,"https://example.com/chords");
  assert.ok(!d.mergeSongs([example],[supplied])[0].m.linkSource);
  assert.deepEqual(d.cleanSong(d.cleanSong(example)),d.cleanSong(example));
  assert.equal(d.cleanSong({t:"Dixie Flyer",a:"Different Artist"}).m.url,undefined);
});
test("search includes categories, originals and playlist; chord query keeps full title and artist",async()=>{
  const p=await open();
  p.query("Mami");assert.equal(p.amount(),60);
  p.query("No Women No Cry");assert.equal(p.amount(),1);assert.match(p.$("list").innerHTML,/No Woman, No Cry/);
  p.query("Gloria Gaynor 1978");assert.equal(p.amount(),1);assert.match(p.$("list").innerHTML,/I Will Survive \(1978\)/);
  p.query("Earth Wind Fire");assert.ok(p.amount()>=4);
  assert.match(p.$("list").innerHTML,/Earth%2C%20Wind%20%26%20Fire/);
  p.query("Weihnachten");assert.ok(p.amount()>0);
  p.query("Every Time You See Me Smile");assert.equal(p.amount(),1);assert.doesNotMatch(p.$("list").innerHTML,/Akkorde öffnen/);
  p.query("High Lighthouse Family");assert.equal(p.amount(),1);assert.match(p.$("list").innerHTML,/Keyboard-Akkorde öffnen/);
});

test("personal repertoire is omitted from family view but retained in original snapshot",()=>{
  const manifest=require("../repertoire.js");
  const full=policy.mergeSongs(backup,[]), active=policy.visibleSongs(full);
  assert.equal(full.length,1934);
  assert.equal(active.length,1603);
  assert.equal(manifest.curation.archived.length,331);
  assert.equal(full.filter(s=>policy.isArchived(s)).length,331);
  assert.equal(active.filter(s=>["AYLIVA","Nina Chuba","Schmyt","Hava","Lune","CÉLINE","Paula Hartmann","Dasha"].includes(s.a)).length,0);
  for(const a of ["Leona Lewis","Kelly Clarkson"]) assert.ok(active.some(s=>s.a===a));
  for(const cat of ["mami","papa","musical"]){
    assert.equal(active.filter(s=>policy.categoriesFor(s).includes(cat)).length,full.filter(s=>policy.categoriesFor(s).includes(cat)).length);
  }
  const archived=full.find(s=>s.a==="AYLIVA");
  assert.equal(policy.isArchived({...archived,m:{note:"Playlist: Mami"}}),false);
});
test("visible categories have counts, combine with search and constrain surprise selection",async()=>{
  const p=await open();
  assert.match(p.$("category").innerHTML,/Mamis Playlist \(60\)/);
  p.$("category").change("mami");assert.equal(p.amount(),60);
  p.query("Lighthouse Family");assert.equal(p.amount(),2);
  assert.equal(p.$("pArt").textContent,"Lighthouse Family");
  p.$("reset").click();assert.equal(p.$("category").value,"");assert.equal(p.amount(),activeCount);
  p.query("AYLIVA");assert.equal(p.amount(),0);
  p.query("Leona Lewis");assert.equal(p.amount(),4);
  p.$("reset").click();p.$("category").change("christmas");assert.ok(p.amount()>0);
  p.pick();assert.ok(p.$("pSong").textContent!=="Kein Lied gefunden.");
});

test("desktop category shortcut, compact song actions and persistent reading mode",async()=>{
  const p=await open();
  assert.match(p.$("categoryList").innerHTML,/data-category="mami"/);
  p.$("categoryList").events.click({target:{closest:()=>({dataset:{category:"mami"}})}});
  assert.equal(p.amount(),60);
  p.query("High Lighthouse Family");
  assert.match(p.$("list").innerHTML,/<details class="more-links"><summary>Weitere Links<\/summary>/);
  assert.match(p.$("list").innerHTML,/Keyboard-Akkorde öffnen/);
  p.$("viewMode").click();
  assert.equal(p.$("main").getAttribute("data-mode"),"piano");
  const reload=await open({},p.cache);
  assert.equal(reload.$("viewMode").getAttribute("aria-pressed"),"true");
  assert.equal(reload.$("main").getAttribute("data-mode"),"piano");
  reload.$("viewMode").click();
  assert.equal(reload.$("main").getAttribute("data-mode"),"normal");
});

const P=require("../personal.js");
const getSong=(title,artist)=>policy.mergeSongs(backup,[]).find(s=>s.t===title&&s.a===artist);
function cardAction(p,s,act){
  const btn={dataset:{act},closest:()=>({dataset:{id:s.id}})};
  p.$("list").events.click({target:{closest:()=>btn}});
}
test("personal data validates and merges by canonical identity without replacing existing notes",()=>{
  const a=getSong("High","Lighthouse Family"), b=getSong("Bubbly","Colbie Caillat");
  let first=P.toggle(P.empty(),"favorites",a);
  first=P.toggle(P.toggle(first,"setlist",a),"setlist",b);
  first=P.saveDetail(first,a,{note:"Meine Notiz",key:"C",url:"https://example.com/own"});
  let other=P.toggle(P.empty(),"favorites",b);
  other=P.toggle(P.toggle(other,"setlist",b),"setlist",a);
  other=P.saveDetail(other,a,{note:"Andere Notiz",key:"G",url:"https://example.com/other"});
  const combined=P.merge(first,P.parse(JSON.stringify(other)));
  assert.deepEqual(combined.setlist.map(x=>x.id),[a.id,b.id]);
  assert.equal(combined.favorites.length,2);
  assert.equal(P.getDetail(combined,a.id).note,"Meine Notiz");
  assert.equal(P.parse(JSON.stringify(combined)).details[0].url,"https://example.com/own");
  assert.throws(()=>P.saveDetail(first,a,{url:"javascript:alert(1)"}));
  assert.throws(()=>P.parse('{"version":1,"favorites":[],"setlist":[],"details":[{"t":"X","a":"Y","url":"javascript:alert(1)"}]}'));
  assert.throws(()=>P.parse('{"version":2}'));
  assert.equal(P.saveDetail(first,a,{note:"",key:"",url:""}).details.length,0);
});
test("favorites persist after reload and filter surprise selection",async()=>{
  const a=getSong("High","Lighthouse Family");
  const p=await open();p.query("High Lighthouse Family");cardAction(p,a,"favorite");
  assert.match(p.$("list").innerHTML,/class="fav-toggle" data-act="favorite" aria-pressed="true"/);
  p.$("reset").click();p.$("category").change("favorites");
  assert.equal(p.amount(),1);p.pick();assert.equal(p.$("pSong").textContent,"High");
  const q=await open({},p.cache);q.$("category").change("favorites");assert.equal(q.amount(),1);
  cardAction(q,a,"favorite");assert.equal(q.amount(),0);assert.match(q.$("list").innerHTML,/Noch keine Favoriten/);
  q.$("reset").click();assert.equal(q.amount(),activeCount);
});
test("evening list keeps insertion order, supports moving and removal, and persists",async()=>{
  const a=getSong("High","Lighthouse Family"), b=getSong("Bubbly","Colbie Caillat");
  const p=await open();
  p.query("High Lighthouse Family");cardAction(p,a,"setlist");
  p.query("Bubbly Colbie Caillat");cardAction(p,b,"setlist");
  p.$("reset").click();p.$("category").change("setlist");
  assert.equal(p.amount(),2);
  assert.ok(p.$("list").innerHTML.indexOf(">High</h2>")<p.$("list").innerHTML.indexOf(">Bubbly</h2>"));
  cardAction(p,b,"up");
  assert.ok(p.$("list").innerHTML.indexOf(">Bubbly</h2>")<p.$("list").innerHTML.indexOf(">High</h2>"));
  const q=await open({},p.cache);q.$("category").change("setlist");
  assert.ok(q.$("list").innerHTML.indexOf(">Bubbly</h2>")<q.$("list").innerHTML.indexOf(">High</h2>"));
  cardAction(q,b,"setlist");assert.equal(q.amount(),1);
});
test("own notes, key and safe link override are local, searchable and HTML escaped",async()=>{
  const a=getSong("High","Lighthouse Family"),p=await open();
  p.query("High Lighthouse Family");cardAction(p,a,"edit");
  p.$("personalNote").value="<img> Eigene Übung";
  p.$("personalKey").value="G-Dur";p.$("personalUrl").value="https://example.com/own";
  p.$("personalForm").events.submit({preventDefault(){}});
  p.query("Eigene Übung");assert.equal(p.amount(),1);
  assert.match(p.$("list").innerHTML,/&lt;img&gt; Eigene Übung/);
  assert.match(p.$("list").innerHTML,/Meine Tonart G-Dur/);
  assert.match(p.$("list").innerHTML,/href="https:\/\/example.com\/own">Meine Akkorde öffnen/);
  const q=await open({},p.cache);q.query("Eigene Übung");assert.equal(q.amount(),1);
  cardAction(q,a,"edit");q.$("personalUrl").value="javascript:alert(1)";
  q.$("personalForm").events.submit({preventDefault(){}});
  assert.equal(q.$("personalError").hidden,false);assert.match(q.$("list").innerHTML,/example.com\/own/);
});
test("local personal storage failure warns without pretending save or losing in-session favorite",async()=>{
  const p=await open({failPersonal:true}), a=getSong("High","Lighthouse Family");
  p.query("High Lighthouse Family");cardAction(p,a,"favorite");
  assert.match(p.$("personalStatus").textContent,/nur in dieser Sitzung/);
  assert.equal(p.cache.has(P.STORAGE_KEY),false);
  p.$("reset").click();p.$("category").change("favorites");assert.equal(p.amount(),1);
});

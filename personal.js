// Device-local, versioned personal data. Never writes back to the song sources.
(function(root,factory){
  const data=typeof module==="object"&&module.exports?require("./data.js"):root.SongbookData;
  const api=factory(data);
  if(typeof module==="object"&&module.exports)module.exports=api;
  else root.SongbookPersonal=api;
})(globalThis,function(data){
  "use strict";
  const {cleanSong,safeURL}=data;
  const STORAGE_KEY="silvias-songbook:personal:v1";
  const MAX_ENTRIES=5000, MAX_TEXT=2000, MAX_URL=2048;
  const empty=()=>({version:1,favorites:[],setlist:[],details:[]});
  function reference(s){
    if(!s||typeof s.t!=="string"||typeof s.a!=="string"||!s.t.trim()||s.t.length>1000||s.a.length>1000)throw new Error("Ungültiger Liedtitel oder Interpret");
    const c=cleanSong({t:s.t,a:s.a});
    return {id:c.id,t:c.t,a:c.a};
  }
  function checkedText(value,max,name){
    if(typeof value!=="string"||value.length>max)throw new Error(name+" ist ungültig oder zu lang");
    return value.trim();
  }
  function detail(s,input){
    const r=reference(s), note=checkedText(input.note??"",MAX_TEXT,"Notiz"), key=checkedText(input.key??"",80,"Tonart");
    const raw=checkedText(input.url??"",MAX_URL,"Akkordlink");
    const url=raw?safeURL(raw):"";
    if(raw&&!url)throw new Error("Bitte eine vollständige http- oder https-Adresse eingeben.");
    return {...r,note,key,url};
  }
  function unique(list,transform){
    if(!Array.isArray(list)||list.length>MAX_ENTRIES)throw new Error("Ungültige oder zu grosse Sammlung");
    const map=new Map();
    for(const item of list){
      const row=transform(item);
      if(!map.has(row.id))map.set(row.id,row);
    }
    return [...map.values()];
  }
  function validate(value){
    if(!value||value.version!==1)throw new Error("Das ist keine Songbook-Sicherung der Version 1.");
    return {version:1,
      favorites:unique(value.favorites,reference),
      setlist:unique(value.setlist,reference),
      details:unique(value.details,x=>detail(x,x)).filter(x=>x.note||x.key||x.url)};
  }
  function parse(text){
    if(typeof text!=="string"||text.length>1_500_000)throw new Error("Die Sicherungsdatei ist zu gross.");
    return validate(JSON.parse(text));
  }
  function has(state,kind,id){return state[kind].some(x=>x.id===id);}
  function toggle(state,kind,s){
    if(kind!=="favorites"&&kind!=="setlist")throw new Error("Unbekannte Sammlung");
    const r=reference(s), list=state[kind];
    if(has(state,kind,r.id))return {...state,[kind]:list.filter(x=>x.id!==r.id)};
    if(list.length>=MAX_ENTRIES)throw new Error("Die Sammlung ist voll.");
    return {...state,[kind]:[...list,r]};
  }
  function move(state,id,delta){
    const list=[...state.setlist], from=list.findIndex(x=>x.id===id), to=from+delta;
    if(from<0||Math.abs(delta)!==1||to<0||to>=list.length)return state;
    [list[from],list[to]]=[list[to],list[from]];
    return {...state,setlist:list};
  }
  function getDetail(state,id){return state.details.find(x=>x.id===id)||null;}
  function saveDetail(state,s,input){
    const row=detail(s,input), list=state.details.filter(x=>x.id!==row.id);
    if(row.note||row.key||row.url){
      if(list.length>=MAX_ENTRIES)throw new Error("Die Sammlung ist voll.");
      list.push(row);
    }
    return {...state,details:list};
  }
  function merge(current,incoming){
    // Existing personal notes are never silently replaced by an import.
    const combine=(a,b)=>unique([...a,...b],x=>x);
    return validate({version:1,favorites:combine(current.favorites,incoming.favorites),
      setlist:combine(current.setlist,incoming.setlist),details:combine(current.details,incoming.details)});
  }
  return {STORAGE_KEY,empty,parse,validate,reference,has,toggle,move,getDetail,saveDetail,merge};
});

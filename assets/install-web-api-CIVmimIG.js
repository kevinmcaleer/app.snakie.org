const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-anthropic-BXd_79Qv.js","assets/context-C7jWN8k-.js","assets/models-DaL-9BlG.js","assets/images-DXynRRxF.js","assets/openaiCompatible-CIil6jpL.js","assets/gemini-Bnw8lzDg.js"])))=>i.map(i=>d[i]);
import{P as vn,W as Vn,a as Ce}from"./sim-pins-CkuLRxlV.js";import{s as P}from"./device-scratch-Dp7y6mNu.js";import{S as Dn,b as Rn,V as de,d as Zn}from"./sim-memory--x7TNXq2.js";import{D as Pn,i as Nn,s as Ln,c as Tn}from"./simulation-B4s_9mAQ.js";import{V as Mn,S as _n,K as Wn,ab as fe,ac as Xn,ad as Hn,ae as Ae,af as we,ag as En,ah as E,ai as zn,aj as Se,ak as Un,A as Yn,a7 as ee,al as ne,a5 as Kn,a6 as Fn,am as Jn,an as qe,ao as On,ap as Qn,aq as jn,ar as qn,as as $e,at as xe,G as en,au as $n,a2 as et}from"./robot-yaml-C7ZAM1PW.js";import{h as Ge,L as nt,c as tt,e as it}from"./unsaved-work-9kLzHEVt.js";import{r as Be}from"./krf-CXClFj-M.js";import{k as nn,C as at,l as st,n as rt,q as ot,r as lt,t as pt,u as dt,v as ct,M as tn,w as gt,x as z}from"./install-file-progress-CbJ7m3-i.js";import{K as mt,r as J,a as ut,p as an,b as ke,c as sn,e as ht}from"./kevsrobots-account-CPK6737R.js";import{K as ve}from"./web-kevsrobots-channel-BgfNNIsW.js";import{m as yt,p as bt,l as It,n as Ct,e as ft}from"./index-NNeNr89m.js";import{u as At}from"./browser-Bb5ZE2NF.js";import{_ as te}from"./monaco-fTbnvGy7.js";import{m as wt}from"./models-DaL-9BlG.js";import{installWebInstrumentWindow as St,instrumentKeyFromHash as xt,installWebInstrumentsMain as Gt}from"./web-instruments-CmKWe-1t.js";import{installWebConsoleWindow as Bt,installWebConsoleMain as kt}from"./web-console-BKi2xik9.js";import"./dialect-B0S6lKdg.js";import"./languages-BFzLDOdv.js";import"./env-C5AMQ8CH.js";import"./robot-DIDkZMcB.js";const Ve=e=>JSON.stringify(e).replace(/[\u2028\u2029]/g,t=>`\\u${t.charCodeAt(0).toString(16)}`);function vt(e){const t=Mn(e);if(!t.length)return e;const n=e.split(/\r?\n/);for(const i of t){let a=i.defLine-2;for(;a>=0&&/^\s*@/.test(n[a]);)/^\s*@micropython\.asm_thumb\b/.test(n[a])&&(n[a]=""),a--;const s=n[i.defLine-1],o=/^\s*/.exec(s)[0],p=`
`.repeat(Math.max(0,i.defLine-2))+["@micropython.asm_thumb",s.trim(),...n.slice(i.bodyStart-1,i.bodyEnd).map(l=>l.replace(new RegExp(`^${o}`),""))].join(`
`);n[i.defLine-1]=`${o}def ${i.name}(*a): return _snk_thumb_call(${Ve(i.name)}, ${Ve(p)}, a)`;for(let l=i.bodyStart;l<=i.bodyEnd;l++)n[l-1]=""}return n.join(`
`)}class Vt{gen=0;active=!1;get running(){return this.active}async run(t,n,i={}){const a=++this.gen;if(this.active&&(this.active=!1,await t.interrupt()),a===this.gen&&(await t.runCaptured(vn).catch(()=>{}),a===this.gen)){this.active=!0,i.onStart?.(n);try{await t.runStream(vt(n))}finally{a===this.gen&&(this.active=!1,i.onEnd?.())}}}stop(){this.gen++,this.active=!1}}const Dt=120,T=new TextEncoder,B=e=>`'${e.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r")}'`,De=e=>{const t=e.lastIndexOf("/"),n=t>0?e.slice(0,t):"";return!n||n==="/"?"":P(["import os",'_snk_cur=""',`for _snk_seg in ${B(n)}.strip("/").split("/"):`,'    _snk_cur+="/"+_snk_seg',"    try:","        os.mkdir(_snk_cur)","    except OSError:","        pass"],"_snk_cur","_snk_seg")},Rt=new Set(["dev","proc","tmp","home"]);function Zt(){const e=new Set,t=new Set,n=new Set;let i="disconnected",a=null,s=0,o=null,p=Dn,l=null,r=_n;const h=b=>e.forEach(x=>x(b)),d=new Pn,m=new Vt,c=new TextDecoder;let u=new Ce;const C=b=>{const{text:x,events:k}=u.push(c.decode(b,{stream:!0}));d.note(x);for(const D of k)n.forEach(R=>R(D));x&&h(T.encode(x))},A=()=>{if(i!=="connected")return;const b=d.filter(Tn(s++));b.length>0&&h(T.encode(b.join(`\r
`)+`\r
`))},g=()=>{o||(o=setInterval(A,Dt))},y=()=>{o&&(clearInterval(o),o=null)},I=()=>{const b={state:i,path:de,baudRate:115200};return i==="connected"&&(b.runtime=Xn(r)),b},f=b=>{i=b;const x=I();t.forEach(k=>k(x))},w=async b=>{if(!a)throw new Error("Not connected");return a.runCaptured(b)};let V=null;const H=async()=>{f("connecting");const b=new Vn;a=b,u=new Ce;try{await b.init(C,p),l=p}catch(x){l=null,h(T.encode(`\r
Simulated device — Python REPL unavailable (${String(x)}).\r
>>> `))}a===b&&(f("connected"),r!=="micropython"&&a&&h(T.encode(fe(r))),g())};return{listPorts:async()=>[{path:de,friendlyName:Rn}],connect:async()=>{if(i!=="connected")return V||(V=H().finally(()=>{V=null}),V)},setSimDialect:async b=>{const x=Wn(b);return x===r||(r=x,i==="connected"&&(f("connected"),a&&h(T.encode(fe(x))))),x},getSimDialect:async()=>r,setSimMemory:async b=>(p=Zn(b),{configured:p,booted:l}),getSimMemory:async()=>({configured:p,booted:l}),disconnect:async()=>{y(),d.end(),l=null,a?.dispose(),a=null,i!=="disconnected"&&f("disconnected")},getStatus:async()=>I(),exec:async b=>Nn(b)?{stdout:Ln(),stderr:""}:{stdout:await w(b),stderr:""},eval:async b=>w(b),sendData:async b=>{a&&await a.feed(b)},runProgram:async b=>{a&&await m.run(a,b,{onStart:x=>d.begin(x),onEnd:()=>d.end()})},sendControl:async()=>{},interrupt:async()=>{m.stop(),d.end(),a&&await a.interrupt()},softReset:async()=>{a&&await a.feed("")},listDir:async(b="/")=>{const x=P(["import os, json","def _snk_ls(p):","    out=[]","    try: it=os.ilistdir(p)","    except AttributeError: it=[(n,0,0) for n in os.listdir(p)]","    for e in it:","        name=e[0]; typ=e[1] if len(e)>1 else 0",'        full=(p.rstrip("/")+"/"+name) if p else name',"        isdir=(typ & 0x4000)!=0","        try: size=0 if isdir else os.stat(full)[6]","        except OSError: size=0","        out.append([name,isdir,size])","    return out",`print(json.dumps(_snk_ls(${B(b)})))`],"_snk_ls"),k=(await w(x)).trim(),D=k?JSON.parse(k):[],R=b===""||b==="/";return D.filter(([q,$])=>!(R&&$&&Rt.has(q))).map(([q,$,kn])=>({name:q,isDir:$,size:kn}))},df:async()=>null,readFile:async b=>w(P(["import sys",`with open(${B(b)}) as _snk_f:`,"    sys.stdout.write(_snk_f.read())"],"_snk_f")),readFileLine:async(b,x)=>(await w(P(["_snk_l = ''","try:",`    with open(${B(b)}) as _snk_f:`,"        for _snk_x in _snk_f:",`            if _snk_x.startswith(${B(x)}):`,"                _snk_l = _snk_x","                break","except OSError:","    pass","print(_snk_l)"],"_snk_l","_snk_f","_snk_x"))).trim(),writeFileBytes:async(b,x)=>{const k=Array.from(x).map(R=>R.toString(16).padStart(2,"0")).join(""),D=P([De(b),`_snk_d=bytes.fromhex(${B(k)})`,`with open(${B(b)},'wb') as _snk_f:`,"    _snk_f.write(_snk_d)"].filter(Boolean),"_snk_d","_snk_f");await w(D)},writeFile:async(b,x)=>{const k=Array.from(T.encode(x)).map(R=>R.toString(16).padStart(2,"0")).join(""),D=P([De(b),`_snk_d=bytes.fromhex(${B(k)})`,`with open(${B(b)},'wb') as _snk_f:`,"    _snk_f.write(_snk_d)"].filter(Boolean),"_snk_d","_snk_f");await w(D)},remove:async b=>{await w(P(["import os",`_snk_s = [${B(b)}]`,"while _snk_s:","    _snk_p = _snk_s[-1]","    if (os.stat(_snk_p)[0] & 0x4000) != 0:","        _snk_c = os.listdir(_snk_p)","        if _snk_c:","            _snk_s.extend([_snk_p + '/' + _snk_x for _snk_x in _snk_c])","        else:","            os.rmdir(_snk_p); _snk_s.pop()","    else:","        os.remove(_snk_p); _snk_s.pop()"],"_snk_s","_snk_p","_snk_c"))},mkdir:async b=>{await w(`import os
os.mkdir(${B(b)})`)},rename:async(b,x)=>{await w(`import os
os.rename(${B(b)}, ${B(x)})`)},stat:async b=>{const x=P(["import os, json",`_snk_st=os.stat(${B(b)})`,"_snk_isdir=(_snk_st[0] & 0x4000)!=0","print(json.dumps([_snk_isdir, _snk_st[6], _snk_st[8] if len(_snk_st)>8 else None]))"],"_snk_st","_snk_isdir"),[k,D,R]=JSON.parse((await w(x)).trim());return{isDir:k,size:D,mtime:R??void 0}},onData:b=>(e.add(b),()=>e.delete(b)),onStatus:b=>(t.add(b),()=>t.delete(b)),onPin:b=>(n.add(b),()=>n.delete(b))}}const S=(e,t,...n)=>e[t](...n);function Pt(){const e=Zt(),t=Hn();let n=e;const i=a=>a===we||a.startsWith(En);return{listPorts:async()=>{const a=await S(e,"listPorts"),s=Ae()?await S(t,"listPorts"):[],o=Ae()?[{path:we,friendlyName:"＋ Connect a USB board…"}]:[];return[...s,...o,...a]},connect:async a=>{const s=i(a)?t:e;n!==s&&await S(n,"disconnect").catch(()=>{}),n=s,await S(s,"connect",a)},disconnect:async()=>{await S(n,"disconnect")},setSimMemory:async a=>S(e,"setSimMemory",a),getSimMemory:async()=>S(e,"getSimMemory"),setSimDialect:async a=>S(e,"setSimDialect",a),getSimDialect:async()=>S(e,"getSimDialect"),getStatus:async()=>S(n,"getStatus"),exec:async a=>S(n,"exec",a),eval:async a=>S(n,"eval",a),sendData:async a=>S(n,"sendData",a),runProgram:async a=>S(n,"runProgram",a),sendControl:async(a,s)=>S(n,"sendControl",a,s),interrupt:async()=>S(n,"interrupt"),softReset:async()=>S(n,"softReset"),listDir:async(a="/")=>S(n,"listDir",a),df:async()=>S(n,"df"),readFile:async a=>S(n,"readFile",a),readFileLine:async(a,s)=>S(n,"readFileLine",a,s),readFileBytes:async a=>S(n,"readFileBytes",a),writeFile:async(a,s)=>S(n,"writeFile",a,s),writeFileBytes:async(a,s)=>S(n,"writeFileBytes",a,s),remove:async a=>S(n,"remove",a),mkdir:async a=>S(n,"mkdir",a),rename:async(a,s)=>S(n,"rename",a,s),stat:async a=>S(n,"stat",a),onData:a=>{const s=S(e,"onData",a),o=S(t,"onData",a);return()=>{s(),o()}},onStatus:a=>{const s=S(e,"onStatus",a),o=S(t,"onStatus",a);return()=>{s(),o()}},onPin:a=>S(e,"onPin",a)}}function ie(e,t){let n=t.startsWith("/")?t.slice(1):t;if(e){if(n===e)return[];n.startsWith(e+"/")&&(n=n.slice(e.length+1))}const i=[];for(const a of n.split("/"))!a||a==="."||(a===".."?i.pop():i.push(a));return i}function ae(e,t){return e.endsWith("/")?e+t:`${e}/${t}`}const Nt="snakie-web",v="kv",ue="lastFolderHandle";function X(){return new Promise((e,t)=>{const n=indexedDB.open(Nt,1);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(v)||n.result.createObjectStore(v)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Lt(e){try{const t=await X();await new Promise((n,i)=>{const a=t.transaction(v,"readwrite");a.objectStore(v).put(e,ue),a.oncomplete=()=>n(),a.onerror=()=>i(a.error)}),t.close()}catch{}}async function Tt(){try{const e=await X(),t=await new Promise((n,i)=>{const s=e.transaction(v,"readonly").objectStore(v).get(ue);s.onsuccess=()=>n(s.result??null),s.onerror=()=>i(s.error)});return e.close(),t??null}catch{return null}}async function Mt(){try{const e=await X();await new Promise((t,n)=>{const i=e.transaction(v,"readwrite");i.objectStore(v).delete(ue),i.oncomplete=()=>t(),i.onerror=()=>n(i.error)}),e.close()}catch{}}const rn="recentFolderHandles",_t=12;async function on(e){return new Promise((t,n)=>{const a=e.transaction(v,"readonly").objectStore(v).get(rn);a.onsuccess=()=>t(Array.isArray(a.result)?a.result:[]),a.onerror=()=>n(a.error)})}async function Wt(e,t){try{const n=await X(),i=(await on(n)).filter(([s])=>s!==e),a=[[e,t],...i].slice(0,_t);await new Promise((s,o)=>{const p=n.transaction(v,"readwrite");p.objectStore(v).put(a,rn),p.oncomplete=()=>s(),p.onerror=()=>o(p.error)}),n.close()}catch{}}async function Xt(e){try{const t=await X(),n=await on(t);return t.close(),n.find(([i])=>i===e)?.[1]??null}catch{return null}}const ln="snakie.browserFolders",Re="GitHub",Ht=12,Ze=e=>Array.isArray(e)&&e.length>0&&e.every(t=>typeof t=="string"&&t.length>0);function j(){try{const e=JSON.parse(window.localStorage.getItem(ln)??"{}");return{last:Ze(e.last)?e.last:null,recent:Array.isArray(e.recent)?e.recent.filter(Ze):[]}}catch{return{last:null,recent:[]}}}function pn(e){try{window.localStorage.setItem(ln,JSON.stringify(e))}catch{}}const O=e=>e[e.length-1];function Et(e){const t=j().recent.filter(n=>O(n)!==O(e));pn({last:e,recent:[e,...t].slice(0,Ht)})}function zt(e){const{recent:t}=j();pn({last:null,recent:e?t.filter(n=>O(n)!==e):t})}function Pe(){return j().last}function Ut(e){return j().recent.find(t=>O(t)===e)??null}async function Ne(e){if(!e)return null;try{const n=await(await navigator.storage.getDirectory()).getDirectoryHandle(Re);for await(const[i,a]of n.entries()){if(a.kind!=="directory")continue;if(await a.getDirectoryHandle(e).catch(()=>null))return[Re,i,e]}}catch{}return null}const U="Projects";function F(){if("showDirectoryPicker"in window)return!1;const e=globalThis.FileSystemFileHandle;return typeof navigator<"u"&&typeof navigator.storage?.getDirectory=="function"&&!!e&&"createWritable"in e.prototype}function Yt(){try{return dn(window.localStorage.getItem(nt)??"")}catch{return""}}function dn(e){return String(e??"").split("/").filter(Boolean)[0]??""}function Kt(){const e=window,t=async()=>{const g=await navigator.storage.getDirectory();return navigator.storage.persist?.().catch(()=>{}),g.getDirectoryHandle(U,{create:!0})};let n=null,i="";const a=new Map;let s=0;const o=g=>{const y=`loose://${++s}/${g.name}`;return a.set(y,g),y};let p=null;const l=(g,y)=>(n=g,i=g.name,p=null,Et(y),i),r=async g=>{let y=await navigator.storage.getDirectory();for(const I of g)y=await y.getDirectoryHandle(I);return y},h=g=>(n=g,i=g.name,p=null,zt(g.name),Lt(g),Wt(g.name,g),i),d=(async()=>{if(F()){try{if(!Ge()){const g=Pe()??await Ne(Yt()),y=g&&await r(g).catch(()=>null);if(y&&g){l(y,g);return}}n=await t(),i=n.name}catch{}return}if(!Ge())try{const g=Pe(),y=g&&await r(g).catch(()=>null);if(y&&g){l(y,g);return}const I=await Tt();if(!I)return;(await I.queryPermission?.({mode:"readwrite"})??"granted")==="granted"?(n=I,i=I.name):p=I}catch{}})(),m=async(g,y=!1)=>{if(await d,!n)throw new Error("No folder is open");let I=n;for(const f of ie(i,g))I=await I.getDirectoryHandle(f,{create:y});return I},c=async(g,y=!1)=>{if(a.has(g))return a.get(g);if(g.startsWith("loose://"))throw new Error("That file is no longer available — open it again.");if(await d,!n)throw new Error("No folder is open");const I=ie(i,g),f=I.pop();if(f===void 0)throw new Error(`Not a file path: ${g}`);let w=n;for(const V of I)w=await w.getDirectoryHandle(V,{create:y});return w.getFileHandle(f,{create:y})},u=async g=>{const I=await(await g.getFile()).arrayBuffer();return new Uint8Array(I)},C=async g=>{if(a.delete(g)||!n)return;const y=ie(i,g),I=y.pop();if(I===void 0)return;let f=n;for(const w of y)f=await f.getDirectoryHandle(w);await f.removeEntry(I,{recursive:!0})},A=async(g,y)=>{let I=!0;try{await c(g)}catch{I=!1}if(I){const w=await u(await c(g)),H=await(await c(y,!0)).createWritable();await H.write(w),await H.close();return}const f=await m(g);await m(y,!0);for await(const[w]of f.entries())await A(ae(g,w),ae(y,w))};return{adoptOpfsDir:async g=>{await d;let y=await navigator.storage.getDirectory();navigator.storage.persist?.().catch(()=>{});for(const I of g)y=await y.getDirectoryHandle(I,{create:!0});return l(y,g)},openFolderDialog:async()=>{if(!e.showDirectoryPicker){if(!F())return null;try{return await d,l(await t(),[U])}catch{return null}}try{return h(await e.showDirectoryPicker({mode:"readwrite"}))}catch{return null}},openRecent:async g=>{await d;const y=dn(g);try{if(n&&n.name===y)return await m(g),g;const I=F(),f=Ut(y)??(I&&y===U?[U]:I?await Ne(y):null);if(f)return l(await r(f),f),await m(g),g;if(I)return null;const w=await Xt(y);return!w||(await w.queryPermission?.({mode:"readwrite"})==="granted"?"granted":await w.requestPermission?.({mode:"readwrite"})??"granted")!=="granted"?null:(h(w),await m(g),g)}catch{return null}},reopenFolderName:async()=>(await d,p?.name??null),reopenFolder:async()=>{if(await d,!p)return null;try{const g=await p.requestPermission?.({mode:"readwrite"})??"granted";return g!=="granted"?(g==="denied"&&(p=null,Mt()),null):h(p)}catch{return null}},openFileDialog:async()=>{if(!e.showOpenFilePicker)return null;try{const[g]=await e.showOpenFilePicker();return o(g)}catch{return null}},saveFileDialog:async g=>{if(!e.showSaveFilePicker)return null;try{const y=await e.showSaveFilePicker({suggestedName:g});return o(y)}catch{return null}},readDir:async g=>{const y=await m(g),I=[];for await(const[f,w]of y.entries())I.push({name:f,path:ae(g,f),isDir:w.kind==="directory"});return I.sort((f,w)=>f.isDir===w.isDir?f.name.localeCompare(w.name):f.isDir?-1:1)},readFile:async g=>(await c(g)).getFile().then(y=>y.text()),readFileBytes:async g=>u(await c(g)),writeFile:async(g,y)=>{const f=await(await c(g,!0)).createWritable();await f.write(y),await f.close()},writeFileBytes:async(g,y)=>{const f=await(await c(g,!0)).createWritable();await f.write(y),await f.close()},mkdir:async g=>{await m(g,!0)},rename:async(g,y)=>{if(g!==y){let I=!1;try{const f=await c(y),w=await c(g);I=!await f.isSameEntry?.(w)}catch{try{await m(y),I=!0}catch{I=!1}}if(I)throw new Error(`"${y.split("/").pop()}" already exists.`)}await A(g,y),await C(g)},remove:async g=>C(g),stat:async g=>{try{const y=await(await c(g)).getFile();return{isDir:!1,size:y.size,mtimeMs:y.lastModified}}catch{return await m(g),{isDir:!0,size:0,mtimeMs:0}}}}}const Ft="v1.30.0",Jt={micropython:Ft};class Ot{worker=null;nextId=1;pending=new Map;spawn(){const t=new Worker(new URL("/assets/mpy.worker-Cc4KhMWA.js",import.meta.url),{type:"module"});return t.onmessage=n=>{const i=n.data,a=this.pending.get(i.id);a&&(this.pending.delete(i.id),"error"in i?a.reject(new Error(i.error)):a.resolve(i))},t.onerror=n=>{const i=new Error(n.message||"the MicroPython compiler failed to load");for(const a of this.pending.values())a.reject(i);this.pending.clear(),this.worker===t&&(this.worker=null),t.terminate()},t}compile(t,n,i=[]){this.worker??=this.spawn();const a=this.nextId++,s={id:a,name:t,source:n,args:i};return new Promise((o,p)=>{this.pending.set(a,{resolve:o,reject:p}),this.worker?.postMessage(s)})}}function Qt(e){const t=new Ot;return{available:async()=>({available:!0,micropython:Jt.micropython}),compile:async n=>{if(!Un(n))return{ok:!1,error:"Only .py files can be compiled."};let i;try{i=await e.readFile(n)}catch(o){return{ok:!1,error:`Couldn’t read ${E(n)}: ${o.message}`}}let a;try{a=await t.compile(E(n),i)}catch(o){return{ok:!1,error:`Couldn’t run the compiler — ${o.message}.`}}if(a.status!==0||!a.mpy)return{ok:!1,error:Se(a)};const s=Yn(n);try{await e.writeFileBytes(s,a.mpy)}catch(o){return{ok:!1,error:`Couldn’t write ${E(s)}: ${o.message}`}}return{ok:!0,path:s,bytes:a.mpy.length}},compileText:async(n,i,a)=>{let s;try{s=await t.compile(E(n),i,zn(a))}catch(o){return{ok:!1,error:`Couldn’t run the compiler: ${o.message}.`}}return s.status!==0||!s.mpy?{ok:!1,error:Se(s)}:{ok:!0,mpy:s.mpy}}}}function jt(e){let t=1/0,n=1/0,i=1/0,a=-1/0,s=-1/0,o=-1/0;const p=(d,m,c)=>{d<t&&(t=d),d>a&&(a=d),m<n&&(n=m),m>s&&(s=m),c<i&&(i=c),c>o&&(o=c)},l=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.length>=84?l.getUint32(80,!0):0;if(r>0&&e.length===84+r*50)for(let d=0;d<r;d++){const m=84+d*50+12;for(let c=0;c<3;c++){const u=m+c*12;p(l.getFloat32(u,!0),l.getFloat32(u+4,!0),l.getFloat32(u+8,!0))}}else{const d=new TextDecoder().decode(e);if(!/^\s*solid\b/i.test(d))return;const m=/\bvertex\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g;let c,u=!1;for(;c=m.exec(d);)u=!0,p(Number(c[1]),Number(c[2]),Number(c[3]));if(!u)return}const h=Math.max(a-t,s-n,o-i);return Number.isFinite(h)?h:void 0}const N="snakie.web.robot-yml",Le=()=>({parts:[],connections:[]}),Z=e=>typeof e=="string"&&e.trim().length>0,L=e=>`${e.replace(/[/\\]+$/,"")}/robot.yml`,Te=e=>{const t=e.lastIndexOf("/");return t>0?e.slice(0,t):""};function qt(e,t){const n=new Map,i=(p,l)=>{const h=(n.get(p)??Promise.resolve()).catch(()=>{}).then(()=>e.writeFile(p,l));return n.set(p,h),h},a=new Set,s=new Set,o=async(p,l,r)=>{const h=`${Te(p)?Te(p)+"/":""}meshes`;await e.mkdir(h);const d=l.lastIndexOf("."),m=d>0?l.slice(0,d):l,c=d>0?l.slice(d):"";let u=l;for(let C=1;C<1e3;C++)try{await e.stat(`${h}/${u}`),u=`${m}-${C}${c}`}catch{break}return await e.writeFileBytes(`${h}/${u}`,r),{rel:`meshes/${u}`,name:u}};return{load:async p=>{let l;try{l=Z(p)?await e.readFile(L(p)):window.localStorage.getItem(N)??""}catch{return Le()}try{return ee(l)}catch{try{Z(p)?await e.writeFile(`${L(p)}.bak`,l):window.localStorage.setItem(`${N}.bak`,l)}catch{}return Le()}},save:async(p,l)=>{try{const r=ne(l);if(Z(p)?await i(L(p),r):window.localStorage.setItem(N,r),Z(p)){const h=Be(l)?.urdf;if(h)try{const d=p.replace(/[/\\]+$/,""),m=await e.readFile(`${d}/${h}`),c=Kn(Fn(m,Be(l)?.servoJointMap));await e.writeFile(`${d}/skeleton.json`,c)}catch{}}return{ok:!0}}catch(r){return{ok:!1,error:r instanceof Error?r.message:String(r)}}},patchModel:async(p,l)=>{try{let r;try{r=Z(p)?await e.readFile(L(p)):window.localStorage.getItem(N)??""}catch{return{ok:!0}}let h;try{h=ee(r)}catch{return{ok:!0}}let d=!1;const m={...h.robot??{}};if(l.ensureUrdf&&!m.urdf&&(m.urdf=l.ensureUrdf,m.version=m.version??1,d=!0),l.boardLink&&m.boardLink!==l.boardLink&&(m.boardLink=l.boardLink,m.version=m.version??1,d=!0),l.boardPart&&m.boardPart!==l.boardPart&&(m.boardPart=l.boardPart,m.version=m.version??1,d=!0),l.linkMass?.link&&(m.linkMass={...m.linkMass??{},[l.linkMass.link]:{source:l.linkMass.source}},m.version=m.version??1,d=!0),l.clearOrphans?.length&&m.orphanedLinks?.length){const u=m.orphanedLinks.filter(C=>!l.clearOrphans.includes(C));u.length!==m.orphanedLinks.length&&(u.length?m.orphanedLinks=u:delete m.orphanedLinks,d=!0)}let c=h.parts;if(l.addParts?.length){const u=new Set(["board",...c.map(A=>A.id)]),C=l.addParts.filter(A=>A&&A.id&&A.lib&&A.part&&!u.has(A.id));C.length&&(c=[...c,...C],d=!0)}if(d){const u=ne({...h,parts:c,robot:Object.keys(m).length?m:void 0});Z(p)?await i(L(p),u):window.localStorage.setItem(N,u);for(const C of a)C()}return{ok:!0}}catch(r){return{ok:!1,error:r instanceof Error?r.message:String(r)}}},patchPartLinks:async(p,l)=>{try{const r=(Array.isArray(l)?l:[]).filter(u=>u&&typeof u.partId=="string"&&typeof u.link=="string"&&u.link);if(r.length===0)return{ok:!0};let h;try{h=Z(p)?await e.readFile(L(p)):window.localStorage.getItem(N)??""}catch{return{ok:!0}}let d;try{d=ee(h)}catch{return{ok:!0}}let m=!1;const c=d.parts.map(u=>{const C=r.find(A=>A.partId===u.id);return!C||u.urdfLink===C.link?u:(m=!0,{...u,urdfLink:C.link})});if(m){const u=ne({...d,parts:c});Z(p)?await i(L(p),u):window.localStorage.setItem(N,u);for(const C of a)C()}return{ok:!0}}catch(r){return{ok:!1,error:r instanceof Error?r.message:String(r)}}},importMesh:async(p,l)=>{if(!p)return{error:"No robot file to import into"};if(l)return{error:"Copying external meshes isn't available in the browser"};const r=window.showOpenFilePicker;if(!r)return{error:"Mesh import needs a browser with file pickers (Chromium)"};let h;try{const[d]=await r({types:[{description:"Mesh",accept:{"application/octet-stream":[".stl",".3mf",".dae"]}}]});h=d}catch{return{cancelled:!0}}try{const d=await h.getFile(),m=new Uint8Array(await d.arrayBuffer());return await o(p,h.name,m)}catch(d){return{error:d instanceof Error?d.message:String(d)}}},importPartMesh:async(p,l,r,h)=>{if(!p||!h)return{error:"No robot file or mesh to import."};const d=`${r}/${h.trim()}`,m=t&&l===t.libraryId?t.urls[d]:void 0;if(!m)return{error:`The web app doesn't carry ${l?`${l}'s `:""}model "${h}".`,reason:"unavailable"};let c;try{const C=await(t?.fetch??(A=>fetch(A)))(m);if(!C.ok)throw new Error(`HTTP ${C.status}`);c=new Uint8Array(await C.arrayBuffer())}catch(u){return{error:u instanceof Error?u.message:String(u),reason:"download-failed"}}try{const u=h.trim().split(/[/\\]/).pop()||"model.stl",{rel:C,name:A}=await o(p,u,c),g=/\.stl$/i.test(A)?jt(c):void 0;return{rel:C,name:A,maxDim:g}}catch(u){return{error:u instanceof Error?u.message:String(u)}}},onChanged:p=>(a.add(p),()=>a.delete(p)),notifyChanged:()=>{for(const p of a)p()},notifyUrdfChanged:()=>{for(const p of s)p()},onUrdfChanged:p=>(s.add(p),()=>s.delete(p))}}const $t="/version.json",ei="/sw.js",ni="/",Me=30*60*1e3,ti=30*1e3;function ii(e,t){return!t&&e>=0&&e<ti}const ai=15*1e3;function si(e){return e.registered?e.newWorkerPending?"wait":e.tookOver?"reload":"bypass":"reload"}function _e(e){return!!(e.installing||e.waiting||e.active?.state==="activating")}function We(e,t){return!!t&&!0&&t!==e}async function Y(e=fetch,t=$t){try{const n=await e(t,{cache:"no-store"});if(!n.ok)return;const i=await n.json();return typeof i.version=="string"?i.version:void 0}catch{return}}function ri(e){const t=new Set;let n=null,i=!1,a=!1,s=!1;const o=c=>{for(const u of t)u(c)},p=(c,u)=>new Promise(C=>{const A=c.installing??c.waiting??(c.active?.state==="activating"?c.active:null),g=()=>{window.clearTimeout(I),A?.removeEventListener("statechange",y),C()},y=()=>{A&&(A.state==="activated"||A.state==="redundant")&&g()},I=window.setTimeout(g,u);A?.addEventListener("statechange",y)}),l=async()=>{if(i)return;i=!0,tt();const c=n,u=()=>si({registered:!!c,tookOver:s,newWorkerPending:!!c&&_e(c)});if(c&&u()==="wait"&&await p(c,ai),c&&u()!=="reload")try{await c.unregister()}catch{}window.location.reload()},r=c=>{if(!i){if(ii(performance.now(),it())){l();return}a||(a=!0,o({state:"downloaded",version:c}))}},h=c=>{c&&c.addEventListener("statechange",()=>{c.state==="redundant"&&navigator.serviceWorker.controller&&!s&&Y().then(u=>{We(e,u)&&r(u)})})},d=async()=>{try{await n?.update()}catch{}if(n&&_e(n))return;const c=await Y();We(e,c)&&r(c)};return(()=>{if(!("serviceWorker"in navigator)||!window.isSecureContext){window.setInterval(()=>void d(),Me);return}const c=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{s=!0,c&&Y().then(r)}),navigator.serviceWorker.register(ei,{scope:ni}).then(u=>{n=u,u.waiting&&navigator.serviceWorker.controller&&Y().then(r),h(u.installing),u.addEventListener("updatefound",()=>h(u.installing))}).catch(()=>{}),window.setInterval(()=>void d(),Me),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&d()})})(),{check:async()=>{await d()},download:async()=>{},quitAndInstall:async()=>{i=!1,await l()},onStatus:c=>(t.add(c),()=>t.delete(c))}}const oi={"9v-battery":new URL("parts/9v-battery-image-DUS0c-1J.png",import.meta.url).href,"adafruit-feather-esp32-v2":new URL("parts/adafruit-feather-esp32-v2-image-iiGFVMKf.png",import.meta.url).href,"adafruit-feather-esp32s3":new URL("parts/adafruit-feather-esp32s3-image-QJQGAXaH.png",import.meta.url).href,"adafruit-feather-nrf52840":new URL("parts/adafruit-feather-nrf52840-image-Ce3UCtIG.png",import.meta.url).href,"adafruit-feather-rp2040":new URL("parts/adafruit-feather-rp2040-image-Cjx2_KLg.png",import.meta.url).href,"adafruit-itsybitsy-rp2040":new URL("parts/adafruit-itsybitsy-rp2040-image-B5P0G6zc.png",import.meta.url).href,"adafruit-qt-py-rp2040":new URL("parts/adafruit-qt-py-rp2040-image-Bb-CYC5E.png",import.meta.url).href,"arduino-nano-esp32":new URL("parts/arduino-nano-esp32-image-D13aSzIp.jpg",import.meta.url).href,"battery-18650":new URL("parts/battery-18650-image-szlIMO3d.png",import.meta.url).href,"battery-aa-4":new URL("parts/battery-aa-4-image-D0temdXg.png",import.meta.url).href,"battery-holder-18650-2s":new URL("parts/battery-holder-18650-2s-image-CUX1dFy2.png",import.meta.url).href,"battery-lipo-1s":new URL("parts/battery-lipo-1s-image-CTnXw8ap.png",import.meta.url).href,"battery-lipo-2s":new URL("parts/battery-lipo-2s-image-DeVfpON7.png",import.meta.url).href,"bms-2s":new URL("parts/bms-2s-image-CYHCoh__.png",import.meta.url).href,bno055:new URL("parts/bno055-image-BPv0imBd.png",import.meta.url).href,"breadboard-400":new URL("parts/breadboard-400-image-CQA3lCIA.png",import.meta.url).href,"cytron-maker-pi-rp2040":new URL("parts/cytron-maker-pi-rp2040-image-ClM6iUcE.png",import.meta.url).href,"esp32-12f":new URL("parts/esp32-12f-image-B0Yv6nHc.jpg",import.meta.url).href,"esp32-devkit":new URL("parts/esp32-devkit-image-Bs4UwRyJ.jpg",import.meta.url).href,"grove-red-led":new URL("parts/grove-red-led-image-CXDHc4yk.png",import.meta.url).href,"hc-sr04":new URL("parts/hc-sr04-image-DWASJdvE.png",import.meta.url).href,"mighty-fx":new URL("parts/mighty-fx-image-B8tZ3ygN.png",import.meta.url).href,"modulino-buttons":new URL("parts/modulino-buttons-image-Rw6Fw2I6.png",import.meta.url).href,"modulino-buzzer":new URL("parts/modulino-buzzer-image-DAxivf21.jpg",import.meta.url).href,"modulino-distance":new URL("parts/modulino-distance-image-BwiIsgK3.jpg",import.meta.url).href,"modulino-joystick":new URL("parts/modulino-joystick-image-DM-TKtT1.png",import.meta.url).href,"modulino-knob":new URL("parts/modulino-knob-image-Bq3LkEvd.jpg",import.meta.url).href,"modulino-latch-relay":new URL("parts/modulino-latch-relay-image-B4l2aB8p.jpg",import.meta.url).href,"modulino-led-matrix":new URL("parts/modulino-led-matrix-image-sM1lWDJ4.jpg",import.meta.url).href,"modulino-light":new URL("parts/modulino-light-image-HJVQkzPa.png",import.meta.url).href,"modulino-motors":new URL("parts/modulino-motors-image-CnJfbJzB.jpg",import.meta.url).href,"modulino-movement":new URL("parts/modulino-movement-image-Cuz30mgG.jpg",import.meta.url).href,"modulino-pixels":new URL("parts/modulino-pixels-image-DICIx66E.jpg",import.meta.url).href,"modulino-thermo":new URL("parts/modulino-thermo-image-C1bVxFXi.jpg",import.meta.url).href,"modulino-vibro":new URL("parts/modulino-vibro-image-B4-U6m3s.jpg",import.meta.url).href,mx1508:new URL("parts/mx1508-image-h4qQ0X6x.jpg",import.meta.url).href,"n20-motor":new URL("parts/n20-motor-image-DNQImOFn.png",import.meta.url).href,pca9685:new URL("parts/pca9685-image-BoimMfZ4.png",import.meta.url).href,pico:new URL("parts/pico-image-Bn41SWtI.png",import.meta.url).href,"pico-w":new URL("parts/pico-w-image-C9tJDx8M.png",import.meta.url).href,pico2w:new URL("parts/pico2w-image-BME_Rx_b.png",import.meta.url).href,"pimoroni-pico-lipo-2":new URL("parts/pimoroni-pico-lipo-2-image-oMI02vf-.png",import.meta.url).href,"pimoroni-pico-lipo-2-xl-w":new URL("parts/pimoroni-pico-lipo-2-xl-w-image-Qd9wjaI9.png",import.meta.url).href,"power-switch":new URL("parts/power-switch-image-D4OMt6FK.png",import.meta.url).href,"raspberry-pi-zero-2w":new URL("parts/raspberry-pi-zero-2w-image-BSX_opaM.png",import.meta.url).href,"rcwl-1601":new URL("parts/rcwl-1601-image-BLvavdEm.png",import.meta.url).href,"robot-car-chassis-2wd":new URL("parts/robot-car-chassis-2wd-image-BlN8cYOs.png",import.meta.url).href,"seeed-xiao-expansion-base":new URL("parts/seeed-xiao-expansion-base-image-B8CeHSnT.png",import.meta.url).href,"seeed-xiao-rp2040":new URL("parts/seeed-xiao-rp2040-image-CAW0bg7K.png",import.meta.url).href,"seeed-xiao-rp2350":new URL("parts/seeed-xiao-rp2350-image-DKi4TJeu.png",import.meta.url).href,servo2040:new URL("parts/servo2040-image-yh-e9vAf.png",import.meta.url).href,sg90:new URL("parts/sg90-image-Bi_IlpbG.png",import.meta.url).href,"sts3215-bus-servo":new URL("parts/sts3215-bus-servo-image-DiV0epQP.png",import.meta.url).href,"tiny-fx":new URL("parts/tiny-fx-image-BYwXOcX-.png",import.meta.url).href,tiny2350:new URL("parts/tiny2350-image-C4CBOJj9.png",import.meta.url).href,"usb-c-charger-2s":new URL("parts/usb-c-charger-2s-image-DAEakgMj.png",import.meta.url).href,"waveshare-bus-servo-adapter":new URL("parts/waveshare-bus-servo-adapter-image-DvYrjyTR.png",import.meta.url).href},li={"9v-battery/battery-9v.stl":new URL("parts/9v-battery-battery-9v-ALmjkwF5.stl",import.meta.url).href,"battery-aa-4/model.stl":new URL("parts/battery-aa-4-model-C7-DjZUF.stl",import.meta.url).href,"breadboard-400/model.stl":new URL("parts/breadboard-400-model-IbeqnBuA.stl",import.meta.url).href,"cytron-maker-pi-rp2040/maker-pi-rp2040-pcba.stl":new URL("parts/cytron-maker-pi-rp2040-maker-pi-rp2040-pcba-DCoQl0Nj.stl",import.meta.url).href,"dupont-1/model.stl":new URL("parts/dupont-1-model-CZcKRQzP.stl",import.meta.url).href,"dupont-3/model.stl":new URL("parts/dupont-3-model-Dq0BSC6X.stl",import.meta.url).href,"hc-sr04/model.stl":new URL("parts/hc-sr04-model-SHXr9RHz.stl",import.meta.url).href,"jst-ph-2/model.stl":new URL("parts/jst-ph-2-model-BgPtrlmB.stl",import.meta.url).href,"jst-sh-4/model.stl":new URL("parts/jst-sh-4-model-D9yXdVGB.stl",import.meta.url).href,"jst-xh-2/model.stl":new URL("parts/jst-xh-2-model-qZPobtwz.stl",import.meta.url).href,"jst-xh-3/model.stl":new URL("parts/jst-xh-3-model-DWjlSB2L.stl",import.meta.url).href,"jst-xh-4/model.stl":new URL("parts/jst-xh-4-model-C7-eIRmx.stl",import.meta.url).href,"modulino-buttons/modulino.stl":new URL("parts/modulino-motors-modulino-CrNo6CoI.stl",import.meta.url).href,"modulino-buzzer/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-distance/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-joystick/modulino.stl":new URL("parts/modulino-joystick-modulino-B5ulzykW.stl",import.meta.url).href,"modulino-knob/modulino.stl":new URL("parts/modulino-knob-modulino-B40M5Dlj.stl",import.meta.url).href,"modulino-latch-relay/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-led-matrix/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-light/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-motors/modulino.stl":new URL("parts/modulino-motors-modulino-CrNo6CoI.stl",import.meta.url).href,"modulino-movement/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-pixels/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-thermo/modulino.stl":new URL("parts/modulino-light-modulino-Teg3H_Uj.stl",import.meta.url).href,"modulino-vibro/modulino.stl":new URL("parts/modulino-vibro-modulino-BwYg7fcY.stl",import.meta.url).href,"molex-5264-3/model.stl":new URL("parts/molex-5264-3-model-Ok7ZTvhM.stl",import.meta.url).href,"mx1508/model.stl":new URL("parts/mx1508-model-DKvrkcDB.stl",import.meta.url).href,"n20-motor/model.stl":new URL("parts/n20-motor-model-JC6QGm_Y.stl",import.meta.url).href,"pico2w/model.stl":new URL("parts/pico2w-model-DAdg-CLM.stl",import.meta.url).href,"raspberry-pi-zero-2w/model.stl":new URL("parts/raspberry-pi-zero-2w-model-83X-Z4Wf.stl",import.meta.url).href,"robot-car-chassis-2wd/model.stl":new URL("parts/robot-car-chassis-2wd-model-D-7UmrnN.stl",import.meta.url).href,"sg90/model.stl":new URL("parts/sg90-model-CVDqH-oF.stl",import.meta.url).href,"sts3215-bus-servo/model.stl":new URL("parts/sts3215-bus-servo-model-fL86nwmn.stl",import.meta.url).href,"tt-motor/model.stl":new URL("parts/tt-motor-model-CW18XT9W.stl",import.meta.url).href,"waveshare-bus-servo-adapter/model.stl":new URL("parts/waveshare-bus-servo-adapter-model-C_EQq0-Q.stl",import.meta.url).href},pi={"adafruit-qt-py-rp2040":new URL("parts/adafruit-qt-py-rp2040-rear-DX5Kp7LG.png",import.meta.url).href,"arduino-nano-esp32":new URL("parts/arduino-nano-esp32-rear-DWNsUWUK.webp",import.meta.url).href,"grove-red-led":new URL("parts/grove-red-led-rear-Btdfi-m_.png",import.meta.url).href,"modulino-buttons":new URL("parts/modulino-buttons-rear-ByEwcS0-.png",import.meta.url).href,"modulino-buzzer":new URL("parts/modulino-buzzer-rear-B4fELJig.jpg",import.meta.url).href,"modulino-distance":new URL("parts/modulino-distance-rear-DbYyznVZ.jpg",import.meta.url).href,"modulino-joystick":new URL("parts/modulino-joystick-rear-Dru-_eWA.jpg",import.meta.url).href,"modulino-knob":new URL("parts/modulino-knob-rear-DafeecEA.jpg",import.meta.url).href,"modulino-latch-relay":new URL("parts/modulino-latch-relay-rear-BxwdQKxW.jpg",import.meta.url).href,"modulino-led-matrix":new URL("parts/modulino-led-matrix-rear-DuyT_V6a.jpg",import.meta.url).href,"modulino-light":new URL("parts/modulino-light-rear-ubzWvWmY.png",import.meta.url).href,"modulino-motors":new URL("parts/modulino-motors-rear-BUnZKd2h.jpg",import.meta.url).href,"modulino-movement":new URL("parts/modulino-movement-rear-BVfdbz93.jpg",import.meta.url).href,"modulino-pixels":new URL("parts/modulino-pixels-rear-BpOiCfOv.jpg",import.meta.url).href,"modulino-thermo":new URL("parts/modulino-thermo-rear-h12rrL1q.jpg",import.meta.url).href,"modulino-vibro":new URL("parts/modulino-vibro-rear-BDxF50DE.jpg",import.meta.url).href,"raspberry-pi-zero-2w":new URL("parts/raspberry-pi-zero-2w-rear-vdRKp3C8.png",import.meta.url).href},cn=[{id:"9v-battery",name:"9V Battery",description:"A 9 V PP3 block, photographed and modelled in 3-D — high internal resistance, so regulator supplies only, never motors.",manufacturer:"Duracell",family:"Power",tags:["battery","pp3","power"],package:"THT",pinSpacing:2.54,voltage:"9V",mass_g:45,version:"0.1.2",electrical:{model:"source",supplyV:9,resistanceOhms:1.7,maxCurrentA:.5,capacityMah:550,terminals:{positive:"VCC",negative:"GND"}},pcbColor:"#0f5a2e",aspect:.5,dimensions:{width:26.5,height:48.5},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",x:.7855113565696861,y:.0455760955810547},{name:"GND",type:"gnd",x:.26668137070870696,y:.0455760955810547}]}],image:"image.png",mesh:"battery-9v.stl",meshRotation:[0,0,90],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# 9V Battery

The rectangular block with the snap terminals — properly a **PP3** or **6LR61**.
This is the photographed, 3-D-modelled version, so it looks like the battery in
your drawer when you drop it into the Board View. Electrically it is the same
cell as the schematic-style **9V Battery (PP3)** part, and the same warnings
apply.

## What it is good for

Anything that puts a **regulator in front of it** and draws modest current: 9 V
into a 5 V or 3.3 V regulator, running a microcontroller and a couple of
sensors. It is compact, it is in every corner shop, and 9 V gives a linear
regulator comfortable headroom.

## What it is bad for — motors

A PP3 is a stack of six very small cells, which gives it a **high internal
resistance** — around 1.7 Ω when fresh, climbing as it ages — and only about
**550 mAh**. Pull half an amp and the terminal voltage sags by nearly a volt
before it reaches your circuit. Pull more and it collapses, browning out the
microcontroller part-way through an instruction.

That sag is the reason a robot on a PP3 resets every time its motors start. It
is not a wiring fault and it is not the code. If you are driving motors or
servos, use **AA cells or a LiPo** — both are in this library, and both hold
their voltage under load in a way this cannot.

Snakie models that internal resistance rather than rounding it away, so the
Electronics workspace shows the sag instead of pretending 9 V arrives intact.

## Terminals

| Pin | What |
|---|---|
| VCC | +9 V — the **smaller** stud on the battery, the socket on the clip |
| GND | 0 V — the **larger** stud, the stud on the clip |

The two snaps are deliberately different sizes, so a standard clip can only go
on one way round. That is the one genuinely good piece of design in the format.

**Do not short the terminals.** They sit a few millimetres apart on the same
face, and a PP3 will happily push enough current through a dropped screwdriver
or a pocketful of keys to get hot. Snap the cap on, or tape the terminals, when
it is out of the project.

## Rough numbers

| | |
|---|---|
| Nominal | 9 V (alkaline; a fresh one reads ~9.5 V) |
| Flat at | ~6 V — below that a 5 V regulator drops out |
| Capacity | ~550 mAh alkaline, less under heavy load |
| Internal resistance | ~1.7 Ω fresh, rising with age |
| Size | 26.5 × 17.5 × 48.5 mm |
| Mass | ~45 g |

Rechargeable NiMH PP3s exist, but they are **8.4 V** nominal and typically only
150–300 mAh — worse on both counts unless you are cycling them daily.
`},{id:"adafruit-feather-esp32-v2",name:"Adafruit ESP32 Feather V2",description:"ESP32 Feather V2 (ESP32-PICO-MINI-02, 8MB Flash + 2MB PSRAM) with USB-C, LiPo charging, STEMMA QT + NeoPixel.",manufacturer:"Adafruit",family:"Microcontroller",tags:["esp32","feather","adafruit","wifi","bluetooth","lipo","stemma-qt"],package:"THT",pinSpacing:2.54,voltage:"3.3V",partNumber:"5400",version:"0.1.0",mcu:"ESP32",pcbColor:"#181818",aspect:.4508,dimensions:{width:22.9,height:50.8},headers:[{edge:"left",pins:[{name:"RST",type:"other",number:1,shape:"header",rotation:180,x:.0584,y:.127},{name:"3V",type:"pwr",number:2,shape:"header",rotation:180,x:.0584,y:.177},{name:"NC",type:"other",number:3,shape:"header",rotation:180,x:.0584,y:.227},{name:"GND",type:"gnd",number:4,shape:"header",rotation:180,x:.0584,y:.277},{name:"A0",type:"io",number:5,gpio:26,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0584,y:.327},{name:"A1",type:"io",number:6,gpio:25,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0584,y:.377},{name:"A2",type:"io",number:7,gpio:34,capabilities:["digital","adc"],shape:"header",rotation:180,x:.0584,y:.427},{name:"A3",type:"io",number:8,gpio:39,capabilities:["digital","adc"],shape:"header",rotation:180,x:.0584,y:.477},{name:"A4",type:"io",number:9,gpio:36,capabilities:["digital","adc"],shape:"header",rotation:180,x:.0584,y:.527},{name:"A5",type:"io",number:10,gpio:4,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0584,y:.577},{name:"SCK",type:"io",number:11,gpio:5,capabilities:["digital","pwm","spi"],signals:{spi:"SCK"},shape:"header",rotation:180,x:.0584,y:.627},{name:"MO",type:"io",number:12,gpio:19,capabilities:["digital","pwm","spi"],signals:{spi:"TX"},shape:"header",rotation:180,x:.0584,y:.677},{name:"MI",type:"io",number:13,gpio:21,capabilities:["digital","pwm","spi"],signals:{spi:"RX"},shape:"header",rotation:180,x:.0584,y:.727},{name:"RX",type:"io",number:14,gpio:7,capabilities:["digital","pwm","uart"],signals:{uart:"RX"},shape:"header",rotation:180,x:.0584,y:.777},{name:"TX",type:"io",number:15,gpio:8,capabilities:["digital","pwm","uart"],signals:{uart:"TX"},shape:"header",rotation:180,x:.0584,y:.827},{name:"D37",type:"io",number:16,gpio:37,capabilities:["digital","adc"],shape:"header",rotation:180,x:.0584,y:.877}]},{edge:"right",pins:[{name:"BAT",type:"pwr",number:17,shape:"header",rotation:0,x:.9416,y:.327},{name:"EN",type:"other",number:18,shape:"header",rotation:0,x:.9416,y:.377},{name:"USB",type:"pwr",number:19,shape:"header",rotation:0,x:.9416,y:.427},{name:"D13",type:"io",number:20,gpio:13,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.477},{name:"D12",type:"io",number:21,gpio:12,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.527},{name:"D27",type:"io",number:22,gpio:27,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.577},{name:"D33",type:"io",number:23,gpio:33,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.627},{name:"D15",type:"io",number:24,gpio:15,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.677},{name:"D32",type:"io",number:25,gpio:32,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.727},{name:"D14",type:"io",number:26,gpio:14,capabilities:["digital","pwm","adc"],shape:"header",rotation:0,x:.9416,y:.777},{name:"SCL",type:"io",number:27,gpio:20,capabilities:["digital","pwm","i2c"],signals:{i2c:"SCL"},buses:{i2c:0},shape:"header",rotation:0,x:.9416,y:.827},{name:"SDA",type:"io",number:28,gpio:22,capabilities:["digital","pwm","i2c"],signals:{i2c:"SDA"},buses:{i2c:0},shape:"header",rotation:0,x:.9416,y:.877}]}],buttons:[{label:"RESET",x:.275,y:.222},{label:"SW38",x:.27,y:.517}],onboardLeds:[{kind:"neopixel",gpio:0,power:2,x:.27,y:.602,sizeMm:5},{kind:"single",label:"#13",gpio:13,color:"#e0393e",x:.76,y:.039,sizeMm:1.6}],connectors:[{kind:"qwiic",label:"STEMMA QT",x:.6775,y:.5928,pins:[{name:"GND-QT",type:"gnd"},{name:"3V3-QT",type:"pwr"},{name:"SDA-QT",type:"io",gpio:22,capabilities:["digital","i2c"],signals:{i2c:"SDA"},buses:{i2c:0}},{name:"SCL-QT",type:"io",gpio:20,capabilities:["digital","i2c"],signals:{i2c:"SCL"},buses:{i2c:0}}]},{kind:"jst",variant:"ph",label:"LIPO",x:.8182,y:.2158,pins:[{name:"BAT+",type:"pwr"},{name:"BAT-",type:"gnd"}]}],rails:[{name:"GND",pins:["GND","GND-QT","BAT-"]},{name:"3V3",pins:["3V","3V3-QT"]},{name:"SDA",pins:["SDA","SDA-QT"]},{name:"SCL",pins:["SCL","SCL-QT"]},{name:"BAT",pins:["BAT","BAT+"]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",maxCurrentA:.5,outputV:3.3,dropoutV:.25,inputRail:"USB",outputRail:"3V",terminals:{positive:"USB",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Adafruit ESP32 Feather V2

Adafruit's ESP32 Feather V2 (product 5400): a 3.3 V Wi-Fi + Bluetooth Classic/LE
board built on the **ESP32-PICO-MINI-02** (dual-core 240 MHz, 8MB flash, 2MB
PSRAM), with USB-C, LiPo charging, a STEMMA QT socket and an onboard NeoPixel.
Standard Feather footprint — 50.8 × 22.9 mm, 28 pads.

## Wiring

Portrait, USB-C at the top.

**Left edge — 16 pads:**

| Pin | What it is |
|-----|------------|
| **RST** | reset (pull low) |
| **3V** | 3.3 V out — power for sensors |
| **NC** | not connected |
| **GND** | ground |
| **A0–A5** | analogue in — GPIO **26, 25, 34, 39, 36, 4** |
| **SCK / MO / MI** | SPI — GPIO **5 / 19 / 21** |
| **RX / TX** | UART1 — GPIO **7 / 8** |
| **37** | GPIO 37 — analogue/digital **input only** |

**Right edge — 12 pads:**

| Pin | What it is |
|-----|------------|
| **BAT** | LiPo battery voltage (same net as the JST-PH \`+\`) |
| **EN** | pull low to switch off the 3.3 V regulator |
| **USB** | 5 V from the USB-C port |
| **13, 12, 27, 33, 15, 32, 14** | digital / PWM / analogue GPIO of the same number |
| **SCL / SDA** | I2C — GPIO **20 / 22**, the same bus as the STEMMA QT socket |

**Onboard:** NeoPixel on **GPIO 0**, red \`#13\` LED on **GPIO 13**, user button
\`SW38\` on **GPIO 38**, battery monitor on **GPIO 35** (A13) through a 2 × 200 kΩ
divider — so battery volts = \`read * 2\`.

## Quick start

\`\`\`python
from machine import Pin, I2C, ADC
import neopixel, time

Pin(2, Pin.OUT).value(1)          # power the NeoPixel + STEMMA QT 3.3V rail
np = neopixel.NeoPixel(Pin(0), 1)
led = Pin(13, Pin.OUT)            # the red #13 LED
btn = Pin(38, Pin.IN)             # SW38 — input only, no internal pull-up

i2c = I2C(0, scl=Pin(20), sda=Pin(22))   # the STEMMA QT socket
print(i2c.scan())

vbat = ADC(Pin(35)); vbat.atten(ADC.ATTN_11DB)

while True:
    np[0] = (0, 30, 0) if btn.value() else (30, 0, 0); np.write()
    led.toggle()
    time.sleep(0.5)
\`\`\`

## Gotchas

⚠️ **GPIO 2 gates the STEMMA QT power.** The same load switch feeds the NeoPixel
and the QT socket's 3.3 V pin. It is pulled high at boot, but drive it high
explicitly before talking to a QT device — and drive it low for the lowest
deep-sleep current.

⚠️ **GPIO 34, 36, 37, 39 are input-only** — no output, no PWM, and no internal
pull-up or pull-down. That covers **A2, A3, A4** and the **37** pad.

⚠️ **ADC2 pins stop working while Wi-Fi is on.** ADC2 covers **A0 (26), A1 (25),
A5 (4)** and **13, 12, 27, 15, 14**. If you need an analogue read with Wi-Fi
active, use an ADC1 pin: **A2 (34), A3 (39), A4 (36), 32, 33** or the **37** pad.

⚠️ **GPIO 12 is a boot strapping pin** — holding it high at reset changes the
flash voltage and can stop the board booting. Avoid pulling \`D12\` up.

⚠️ **Check LiPo polarity before you plug a battery in.** JST-PH leads are not
wired consistently between suppliers — match the **+** silk by the connector,
not the wire colours.

## Flashing MicroPython

No button-holding needed — the CP2102N USB-serial chip drives the reset and
bootloader lines, so the board enters the bootloader on its own. Use Snakie's
**Flash firmware** button with a generic **ESP32** MicroPython build. If
auto-reset ever fails, hold **RESET** as the flasher starts and let go when it
begins writing.

## Links

- [Product page](https://www.adafruit.com/product/5400)
- [Adafruit Learn guide](https://learn.adafruit.com/adafruit-esp32-feather-v2)
- [Arduino BSP pin definitions](https://github.com/espressif/arduino-esp32/blob/master/variants/adafruit_feather_esp32_v2/pins_arduino.h)
`},{id:"adafruit-feather-esp32s3",name:"Adafruit Feather ESP32-S3",description:"ESP32-S3 Feather (8MB Flash) with USB-C, LiPo charging, STEMMA QT + NeoPixel.",manufacturer:"Adafruit",family:"Microcontroller",tags:["esp32s3","feather","adafruit","wifi","lipo","stemma-qt"],package:"THT",pinSpacing:2.54,voltage:"3.3V",partNumber:"5323",version:"0.1.2",mcu:"ESP32-S3",pcbColor:"#181818",aspect:.4453,dimensions:{width:22.9,height:50.8},headers:[{edge:"left",pins:[{name:"RST",type:"other",number:1,shape:"header",rotation:180,x:.0724222672680733,y:.14918609529383042},{name:"3V",type:"pwr",number:2,shape:"header",rotation:180,x:.0724222672680733,y:.19725973630418966},{name:"3V",type:"pwr",number:3,shape:"header",rotation:180,x:.0724222672680733,y:.2453333773145489},{name:"GND",type:"gnd",number:4,shape:"header",rotation:180,x:.0724222672680733,y:.2934070183249081},{name:"A0",type:"io",number:5,gpio:18,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0724222672680733,y:.3414806593352674},{name:"A1",type:"io",number:6,gpio:17,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0724222672680733,y:.3895543003456266},{name:"A2",type:"io",number:7,gpio:16,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0724222672680733,y:.4376279413559858},{name:"A3",type:"io",number:8,gpio:15,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0724222672680733,y:.4857015823663451},{name:"A4",type:"io",number:9,gpio:14,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0724222672680733,y:.5337752233767044},{name:"A5",type:"io",number:10,gpio:8,capabilities:["digital","pwm","adc"],shape:"header",rotation:180,x:.0724222672680733,y:.5818488643870635},{name:"SCK",type:"io",number:11,gpio:36,capabilities:["digital","pwm","spi"],signals:{spi:"SCK"},shape:"header",rotation:180,x:.0724222672680733,y:.6299225053974228},{name:"MO",type:"io",number:12,gpio:35,capabilities:["digital","pwm","spi"],signals:{spi:"TX"},shape:"header",rotation:180,x:.0724222672680733,y:.677996146407782},{name:"MI",type:"io",number:13,gpio:37,capabilities:["digital","pwm","spi"],signals:{spi:"RX"},shape:"header",rotation:180,x:.0724222672680733,y:.7260697874181412},{name:"RX",type:"io",number:14,gpio:38,capabilities:["digital","pwm","uart"],signals:{uart:"RX"},shape:"header",rotation:180,x:.0724222672680733,y:.7741434284285005},{name:"TX",type:"io",number:15,gpio:39,capabilities:["digital","pwm","uart"],signals:{uart:"TX"},shape:"header",rotation:180,x:.0724222672680733,y:.8222170694388597},{name:"DB",type:"other",number:16,shape:"header",rotation:180,x:.0724222672680733,y:.8702907104492189},{name:"VCC",type:"pwr",x:.9272587116122889,y:.2556317360073913},{name:"GND",type:"gnd",x:.9272587116122889,y:.21783221188713522}]},{edge:"right",pins:[{name:"BAT",type:"pwr",number:17,shape:"header",rotation:0,x:.9272587116122889,y:.34470372278550093},{name:"EN",type:"other",number:18,shape:"header",rotation:0,x:.9272587116122889,y:.39248435802765713},{name:"USB",type:"pwr",number:19,shape:"header",rotation:0,x:.9272587116122889,y:.4402649932698133},{name:"D13",type:"io",number:20,gpio:13,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.9272587116122889,y:.4880456285119695},{name:"D12",type:"io",number:21,gpio:12,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.9272587116122889,y:.5358262637541257},{name:"D11",type:"io",number:22,gpio:11,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.9272587116122889,y:.5836068989962819},{name:"D10",type:"io",number:23,gpio:10,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.9272587116122889,y:.6313875342384381},{name:"D9",type:"io",number:24,gpio:9,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.9272587116122889,y:.6791681694805942},{name:"D6",type:"io",number:25,gpio:6,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.928910950381193,y:.7269488047227504},{name:"D5",type:"io",number:26,gpio:5,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.928910950381193,y:.7747294399649066},{name:"SCL",type:"io",number:27,gpio:4,capabilities:["digital","pwm","i2c"],signals:{i2c:"SCL"},buses:{i2c:0},shape:"header",rotation:0,x:.928910950381193,y:.8225100752070629},{name:"SDA",type:"io",number:28,gpio:3,capabilities:["digital","pwm","i2c"],signals:{i2c:"SDA"},buses:{i2c:0},shape:"header",rotation:0,x:.928910950381193,y:.870290710449219},{name:"GND",type:"gnd",group:"conn-1",rotation:270,x:.42085250748664466,y:.45666728300206805},{name:"3V3",type:"pwr",group:"conn-1",rotation:270,x:.4732542542115355,y:.45666728300206805},{name:"SDA",type:"io",group:"conn-1",capabilities:["i2c"],signals:{i2c:"SDA"},x:.5256560009364263,y:.45666728300206805},{name:"SCL",type:"io",group:"conn-1",capabilities:["i2c"],signals:{i2c:"SCL"},rotation:270,x:.5780577476613171,y:.45666728300206805}]}],groups:[{id:"conn-1",name:"QWIIC",housing:{kind:"qwiic",x:.4994551275739809,y:.4566752265481388}}],onboardLeds:[{kind:"neopixel",x:.37106823815257123,y:.5829687155793135,gpio:33,power:21}],ledLabel:"13",image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",maxCurrentA:.6,outputV:3.3,dropoutV:.25,inputRail:"USB",outputRail:"3V",terminals:{positive:"USB",negative:"GND"}},helpText:`# Adafruit Feather ESP32-S3

Adafruit's ESP32-S3 Feather (product 5323): a 3.3 V Wi-Fi + Bluetooth board with
USB-C, LiPo charging, a STEMMA QT connector, and an onboard NeoPixel.

## Wiring

Key pins (portrait, USB-C at the top):

| Pin | What it is |
|-----|------------|
| **3V** | 3.3 V out — power for sensors |
| **GND** | ground |
| **BAT** | LiPo battery voltage |
| **USB** | 5 V from the USB-C port |
| **EN** | pull low to switch off the 3.3 V regulator |
| **A0–A5** | analogue-capable GPIO (GP18, 17, 16, 15, 14, 8) |
| **D5–D13** | digital/PWM GPIO (GP5, 6, 9, 10, 11, 12, 13) |
| **SDA / SCL** | I2C bus 0 (GP3 / GP4) — same bus as the STEMMA QT socket |
| **SCK / MO / MI** | SPI (GP36 / GP35 / GP37) |
| **TX / RX** | UART (GP39 / GP38) |

The little red LED is on **GP13** (shared with pin D13). The NeoPixel is on
**GP33**, with its power switched by **GP21** — drive GP21 high first.

## Quick start

Blink the red LED and light the NeoPixel:

\`\`\`python
from machine import Pin
import neopixel, time

led = Pin(13, Pin.OUT)                 # onboard red LED

Pin(21, Pin.OUT).value(1)              # enable NeoPixel power
np = neopixel.NeoPixel(Pin(33), 1)

while True:
    led.toggle()
    np[0] = (0, 16, 0) if led.value() else (16, 0, 0)
    np.write()
    time.sleep(0.5)
\`\`\`

⚠️ Everything is **3.3 V only** — don't feed 5 V signals into any GPIO.

⚠️ The NeoPixel stays dark unless **GP21** (its power enable) is driven high.

⚠️ The ESP32-S3 has a flexible GPIO matrix, so SDA/SCL, SPI and TX/RX are the
board's *designated* pins — pass them explicitly, e.g.
\`I2C(0, sda=Pin(3), scl=Pin(4))\`.

To flash MicroPython, use Snakie's **Flash firmware** button with the
ESP32_GENERIC_S3 build (hold **BOOT** while tapping **RESET** if the board
isn't detected).
`},{id:"adafruit-feather-nrf52840",name:"Adafruit Feather nRF52840 Express",description:"nRF52840 Feather — BLE + USB, LiPo charging, NeoPixel. Portrait, USB at top.",manufacturer:"Adafruit",family:"Microcontroller",mcu:"nRF52840",partNumber:"4062",tags:["nrf52840","feather","adafruit","bluetooth","lipo"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.0",pcbColor:"#1f5bb5",aspect:.4199,dimensions:{width:22.8,height:51.6},ledLabel:"47",onboardLeds:[{kind:"neopixel",gpio:16,power:46,x:.5,y:.4}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},headers:[{edge:"left",pins:[{name:"RST",type:"other",number:1,shape:"header",rotation:180,x:.14,y:.125},{name:"3V",type:"pwr",number:2,shape:"header",rotation:180,x:.14,y:.1785},{name:"AREF",type:"other",number:3,shape:"header",rotation:180,x:.14,y:.2321},{name:"GND",type:"gnd",number:4,shape:"header",rotation:180,x:.14,y:.2856},{name:"A0",type:"io",number:5,gpio:4,capabilities:["digital","pwm","adc"],buses:{adc:2},shape:"header",rotation:180,x:.14,y:.3391},{name:"A1",type:"io",number:6,gpio:5,capabilities:["digital","pwm","adc"],buses:{adc:3},shape:"header",rotation:180,x:.14,y:.3927},{name:"A2",type:"io",number:7,gpio:30,capabilities:["digital","pwm","adc"],buses:{adc:6},shape:"header",rotation:180,x:.14,y:.4462},{name:"A3",type:"io",number:8,gpio:28,capabilities:["digital","pwm","adc"],buses:{adc:4},shape:"header",rotation:180,x:.14,y:.4997},{name:"A4",type:"io",number:9,gpio:2,capabilities:["digital","pwm","adc"],buses:{adc:0},shape:"header",rotation:180,x:.14,y:.5533},{name:"A5",type:"io",number:10,gpio:3,capabilities:["digital","pwm","adc"],buses:{adc:1},shape:"header",rotation:180,x:.14,y:.6068},{name:"SCK",type:"io",number:11,gpio:14,capabilities:["digital","pwm","spi"],signals:{spi:"SCK"},shape:"header",rotation:180,x:.14,y:.6603},{name:"MO",type:"io",number:12,gpio:13,capabilities:["digital","pwm","spi"],signals:{spi:"TX"},shape:"header",rotation:180,x:.14,y:.7139},{name:"MI",type:"io",number:13,gpio:15,capabilities:["digital","pwm","spi"],signals:{spi:"RX"},shape:"header",rotation:180,x:.14,y:.7674},{name:"RX",type:"io",number:14,gpio:24,capabilities:["digital","pwm","uart"],signals:{uart:"RX"},shape:"header",rotation:180,x:.14,y:.8209},{name:"TX",type:"io",number:15,gpio:25,capabilities:["digital","pwm","uart"],signals:{uart:"TX"},shape:"header",rotation:180,x:.14,y:.8745},{name:"D2",type:"io",number:16,gpio:10,capabilities:["digital","pwm"],shape:"header",rotation:180,x:.14,y:.928}]},{edge:"right",pins:[{name:"VBAT",type:"pwr",number:17,shape:"header",rotation:0,x:.895,y:.128},{name:"EN",type:"other",number:18,shape:"header",rotation:0,x:.895,y:.2007},{name:"VBUS",type:"pwr",number:19,shape:"header",rotation:0,x:.895,y:.2735},{name:"D13",type:"io",number:20,gpio:41,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.3462},{name:"D12",type:"io",number:21,gpio:8,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.4189},{name:"D11",type:"io",number:22,gpio:6,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.4916},{name:"D10",type:"io",number:23,gpio:27,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.5644},{name:"D9",type:"io",number:24,gpio:26,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.6371},{name:"D6",type:"io",number:25,gpio:7,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.7098},{name:"D5",type:"io",number:26,gpio:40,capabilities:["digital","pwm"],shape:"header",rotation:0,x:.895,y:.7825},{name:"SCL",type:"io",number:27,gpio:11,capabilities:["digital","pwm","i2c"],signals:{i2c:"SCL"},buses:{i2c:0},shape:"header",rotation:0,x:.895,y:.8553},{name:"SDA",type:"io",number:28,gpio:12,capabilities:["digital","pwm","i2c"],signals:{i2c:"SDA"},buses:{i2c:0},shape:"header",rotation:0,x:.895,y:.928}]}],helpText:`# Adafruit Feather nRF52840 Express

A 3.3 V Feather board built on the Nordic **nRF52840** — Bluetooth Low Energy,
native USB, LiPo charging, and an onboard NeoPixel. Great for wireless sensors
and battery-powered projects.

## Wiring

Key pins (portrait, USB at the top):

| Pin | What it is |
|-----|------------|
| **3V** | 3.3 V out from the regulator |
| **GND** | ground |
| **VBAT** | LiPo battery voltage (JST connector) |
| **VBUS** | 5 V from USB — for powering **5 V loads**, not logic |
| **EN** | pull to GND to switch the 3.3 V regulator off |
| **A0–A5** | analogue inputs (ADC), also digital/PWM |
| **SCL / SDA** | I2C (GPIO 11 / 12) |
| **SCK / MO / MI** | SPI (GPIO 14 / 13 / 15) |
| **TX / RX** | UART (GPIO 25 / 24) |
| **D2, D5–D13** | general digital/PWM pins |

Pin names map to nRF ports: \`P0.n\` → GPIO \`n\`, \`P1.n\` → GPIO \`32 + n\`
(so **D13** = P1.09 = GPIO 41).

## Quick start

Blink the red user LED (P1.15 = GPIO 47):

\`\`\`python
from machine import Pin
import time

led = Pin(47, Pin.OUT)     # red user LED
while True:
    led.toggle()
    time.sleep(0.5)
\`\`\`

The onboard **NeoPixel** is on GPIO 16 — drive GPIO 46 **high** first to power it.

⚠️ This is a **3.3 V** board — its GPIO pins are *not* 5 V tolerant. Use VBUS
only as a 5 V supply rail, never into a GPIO.

⚠️ MicroPython isn't pre-installed: double-tap **RESET** for the UF2 bootloader
and copy a MicroPython UF2 for the Feather nRF52840 onto the drive that appears.
`},{id:"adafruit-feather-rp2040",name:"Adafruit Feather RP2040",description:"RP2040 Feather with USB-C, LiPo charging, STEMMA QT (I2C) + NeoPixel.",manufacturer:"Adafruit",family:"Microcontroller",mcu:"RP2040",partNumber:"4884",tags:["rp2040","feather","adafruit","lipo","stemma-qt"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.2",pcbColor:"#181818",aspect:.4863,dimensions:{width:22.9,height:50.8},ledLabel:"13",onboardLeds:[{kind:"neopixel",gpio:16,x:.7,y:.62}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},headers:[{edge:"left",pins:[{name:"RST",type:"other",number:1,shape:"header",rotation:180,x:.155,y:.216},{name:"3.3V",type:"pwr",number:2,shape:"header",rotation:180,x:.155,y:.2605},{name:"GND",type:"gnd",number:3,shape:"header",rotation:180,x:.155,y:.305},{name:"A0",type:"io",number:4,gpio:26,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1,adc:0},shape:"header",rotation:180,x:.155,y:.3495},{name:"A1",type:"io",number:5,gpio:27,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1,adc:1},shape:"header",rotation:180,x:.155,y:.394},{name:"A2",type:"io",number:6,gpio:28,capabilities:["digital","pwm","i2c","spi","adc","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0},shape:"header",rotation:180,x:.155,y:.4385},{name:"A3",type:"io",number:7,gpio:29,capabilities:["digital","pwm","i2c","spi","adc","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,adc:3,uart:0},shape:"header",rotation:180,x:.155,y:.483},{name:"D24",type:"io",number:8,gpio:24,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:180,x:.155,y:.5275},{name:"D25",type:"io",number:9,gpio:25,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:180,x:.155,y:.572},{name:"SCK",type:"io",number:10,gpio:18,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"header",rotation:180,x:.155,y:.6165},{name:"MO",type:"io",number:11,gpio:19,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"header",rotation:180,x:.155,y:.661},{name:"MI",type:"io",number:12,gpio:20,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"header",rotation:180,x:.155,y:.7055},{name:"RX",type:"io",number:13,gpio:1,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"header",rotation:180,x:.155,y:.75},{name:"TX",type:"io",number:14,gpio:0,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"header",rotation:180,x:.155,y:.7945},{name:"D4",type:"io",number:15,gpio:6,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"header",rotation:180,x:.155,y:.839}]},{edge:"right",pins:[{name:"BAT",type:"pwr",number:16,shape:"header",rotation:0,x:.848,y:.3495},{name:"EN",type:"other",number:17,shape:"header",rotation:0,x:.848,y:.394},{name:"USB",type:"pwr",number:18,shape:"header",rotation:0,x:.848,y:.4385},{name:"D13",type:"io",number:19,gpio:13,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:0},shape:"header",rotation:0,x:.848,y:.483},{name:"D12",type:"io",number:20,gpio:12,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:0},shape:"header",rotation:0,x:.848,y:.5275},{name:"D11",type:"io",number:21,gpio:11,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1},shape:"header",rotation:0,x:.848,y:.572},{name:"D10",type:"io",number:22,gpio:10,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1},shape:"header",rotation:0,x:.848,y:.6165},{name:"D9",type:"io",number:23,gpio:9,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:0,x:.848,y:.661},{name:"D6",type:"io",number:24,gpio:8,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:0,x:.848,y:.7055},{name:"D5",type:"io",number:25,gpio:7,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.848,y:.75},{name:"SCL",type:"io",number:26,gpio:3,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.848,y:.7945},{name:"SDA",type:"io",number:27,gpio:2,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.848,y:.839}]}],helpText:`# Adafruit Feather RP2040

Adafruit's Feather-format RP2040 board with USB-C, a LiPo charger, a STEMMA QT
(I2C) connector and an onboard NeoPixel. Runs MicroPython at **3.3 V** logic.

## Wiring

Key power pins:

| Pin | What it is |
|-----|------------|
| **USB** | 5 V from the USB-C port |
| **BAT** | LiPo battery voltage (chargeable via USB) |
| **3.3V** | 3.3 V out from the regulator |
| **EN** | pull to GND to disable the 3.3 V regulator |
| **GND / RST** | ground / reset |

Notable GPIO groups (Feather label → RP2040 GPIO):

- **Analog**: A0–A3 → GP26–GP29 (the four ADC channels)
- **I2C (STEMMA QT)**: SDA → GP2, SCL → GP3 — bus **I2C1**
- **SPI**: SCK → GP18, MO → GP19, MI → GP20 — bus **SPI0**
- **UART**: TX → GP0, RX → GP1 — bus **UART0**
- **Digital**: D4–D13, D24, D25 — general-purpose, all PWM-capable
- **Onboard**: red LED on **GP13**, NeoPixel on **GP16**

## Quick start

\`\`\`python
from machine import Pin
from neopixel import NeoPixel
import time

led = Pin(13, Pin.OUT)          # onboard red LED (D13)
px = NeoPixel(Pin(16), 1)       # onboard NeoPixel

while True:
    led.toggle()
    px[0] = (16, 0, 16) if led.value() else (0, 16, 0)
    px.write()
    time.sleep(0.5)
\`\`\`

⚠️ It's a **3.3 V** board — don't feed 5 V signals into any GPIO.

⚠️ The STEMMA QT connector is **I2C1** (SDA = GP2, SCL = GP3), so use
\`I2C(1, ...)\`, not \`I2C(0, ...)\`.

To install MicroPython, hold **BOOTSEL** while plugging in USB (it mounts as a
drive), then use Snakie's **Flash firmware** button and pick the RP2040 build.
`},{id:"adafruit-itsybitsy-rp2040",name:"Adafruit ItsyBitsy RP2040",description:"Small RP2040 board (ItsyBitsy form factor) with micro-USB + NeoPixel.",manufacturer:"Adafruit",family:"Microcontroller",mcu:"RP2040",partNumber:"4888",tags:["rp2040","itsybitsy","adafruit"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.1",pcbColor:"#181818",aspect:.5,dimensions:{width:17.8,height:35.6},ledLabel:"13",onboardLeds:[{kind:"neopixel",gpio:17,power:16,x:.5,y:.5}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},headers:[{edge:"left",pins:[{name:"RST",type:"other",number:1,shape:"header",rotation:180,x:.048,y:.048},{name:"3.3V",type:"pwr",number:2,shape:"header",rotation:180,x:.048,y:.1164},{name:"VHi",type:"pwr",number:3,shape:"header",rotation:180,x:.048,y:.1847},{name:"A0",type:"io",number:4,gpio:26,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1,adc:0},shape:"header",rotation:180,x:.048,y:.2531},{name:"A1",type:"io",number:5,gpio:27,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1,adc:1},shape:"header",rotation:180,x:.048,y:.3215},{name:"A2",type:"io",number:6,gpio:28,capabilities:["digital","pwm","i2c","spi","adc","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0},shape:"header",rotation:180,x:.048,y:.3898},{name:"A3",type:"io",number:7,gpio:29,capabilities:["digital","pwm","i2c","spi","adc","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,adc:3,uart:0},shape:"header",rotation:180,x:.048,y:.4582},{name:"D24",type:"io",number:8,gpio:24,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:180,x:.048,y:.5265},{name:"D25",type:"io",number:9,gpio:25,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:180,x:.048,y:.5949},{name:"SCK",type:"io",number:10,gpio:18,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"header",rotation:180,x:.048,y:.6633},{name:"MO",type:"io",number:11,gpio:19,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"header",rotation:180,x:.048,y:.7316},{name:"MI",type:"io",number:12,gpio:20,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"header",rotation:180,x:.048,y:.8}]},{edge:"right",pins:[{name:"BAT",type:"pwr",number:13,shape:"header",rotation:0,x:.952,y:.048},{name:"G",type:"gnd",number:14,shape:"header",rotation:0,x:.952,y:.1175},{name:"USB",type:"pwr",number:15,shape:"header",rotation:0,x:.952,y:.1871},{name:"D13",type:"io",number:16,gpio:11,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1},shape:"header",rotation:0,x:.952,y:.2566},{name:"D12",type:"io",number:17,gpio:10,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1},shape:"header",rotation:0,x:.952,y:.3262},{name:"D11",type:"io",number:18,gpio:9,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:0,x:.952,y:.3957},{name:"D10",type:"io",number:19,gpio:8,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"header",rotation:0,x:.952,y:.4652},{name:"D9",type:"io",number:20,gpio:7,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.952,y:.5348},{name:"D7",type:"io",number:21,gpio:6,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.952,y:.6043},{name:"D5",type:"io",number:22,gpio:14,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1},shape:"header",rotation:0,x:.952,y:.6738},{name:"SCL",type:"io",number:23,gpio:3,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.952,y:.7434},{name:"SDA",type:"io",number:24,gpio:2,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"header",rotation:0,x:.952,y:.8129},{name:"TX",type:"io",number:25,gpio:0,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"header",rotation:0,x:.952,y:.8825},{name:"RX",type:"io",number:26,gpio:1,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"header",rotation:0,x:.952,y:.952}]},{edge:"bottom",pins:[{name:"D2",type:"io",number:27,gpio:12,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:0},shape:"header",rotation:90,x:.318,y:.952},{name:"D3",type:"io",number:28,gpio:5,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"header",rotation:90,x:.5,y:.952},{name:"D4",type:"io",number:29,gpio:4,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"header",rotation:90,x:.682,y:.952}]}],helpText:`# Adafruit ItsyBitsy RP2040

A tiny **RP2040** board in Adafruit's ItsyBitsy form factor — micro-USB, an
onboard red LED on **D13** (GP11) and a **NeoPixel** on GP17 (its power switched
by GP16). Runs at **3.3 V** logic.

## Wiring

Key power pins (micro-USB at the top):

| Pin | What it is |
|-----|------------|
| **BAT** | Battery input (feeds the regulator) |
| **USB** | 5 V from the USB port |
| **VHi** | The higher of BAT/USB — good for powering 5 V-ish loads |
| **3.3V** | Regulated 3.3 V out |
| **G** | Ground |
| **RST** | Reset |

Notable GPIO groups:

- **A0–A3** (GP26–GP29) — the four **ADC** channels (ADC0–3), also digital/PWM.
- **SDA / SCL** (GP2 / GP3) — the labelled **I2C** pair (bus 1).
- **SCK / MO / MI** (GP18 / GP19 / GP20) — the labelled **SPI** pins (bus 0).
- **TX / RX** (GP0 / GP1) — **UART 0**.
- **D2–D5, D7, D9–D13, D24, D25** — general digital/PWM pins.

Note: the **D-numbers on the silkscreen are not the GP numbers** — e.g. D13 is
GP11, D5 is GP14. MicroPython wants the GP number.

## Quick start

\`\`\`python
from machine import Pin
import time

led = Pin(11, Pin.OUT)      # onboard red LED (silkscreen D13)
while True:
    led.toggle()
    time.sleep(0.5)
\`\`\`

⚠️ It's a **3.3 V** board — don't feed 5 V into any GPIO. ⚠️ The NeoPixel needs
GP16 driven **high** to power it before you write to GP17.

To install MicroPython: hold **BOOTSEL** while plugging in USB (it mounts as a
drive), then use Snakie's **Flash firmware** button.
`},{id:"adafruit-qt-py-rp2040",name:"Adafruit QT Py RP2040",manufacturer:"Adafruit",family:"Microcontroller",package:"THT",pinSpacing:2.54,voltage:"3.3V",mcu:"RP2040",version:"0.1.14",pcbColor:"#0f5a2e",aspect:.5,dimensions:{width:17.8,height:21.8},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",number:14,castellated:!0,shape:"castellated",x:.9286866974058485,y:.1858137242934283},{name:"GND",type:"gnd",number:13,castellated:!0,shape:"castellated",x:.9286866974058485,y:.3005318286372166},{name:"A0",type:"io",number:1,gpio:29,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:0,adc:3},castellated:!0,shape:"castellated",x:.08095220138438868,y:.1858137242934283},{name:"A1",type:"io",number:2,gpio:28,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0,adc:2},castellated:!0,shape:"castellated",x:.08095220138438868,y:.3005318286372166},{name:"3V",type:"pwr",number:12,castellated:!0,shape:"castellated",x:.9286866974058485,y:.4152499329810049},{name:"MO",type:"io",number:11,gpio:3,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},castellated:!0,shape:"castellated",x:.9286866974058485,y:.5299680373247933},{name:"MI",type:"io",number:10,gpio:4,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",x:.9286866974058485,y:.6446861416685815},{name:"SCK",type:"io",number:9,gpio:6,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},castellated:!0,shape:"castellated",x:.9286866974058485,y:.7594042460123698},{name:"RX",type:"io",number:8,gpio:5,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",x:.9286866974058485,y:.8741223503561582},{name:"A2",type:"io",number:3,gpio:27,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1,adc:1},castellated:!0,shape:"castellated",x:.08095220138438868,y:.4152499329810049},{name:"A3",type:"io",number:4,gpio:26,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1,adc:0},castellated:!0,shape:"castellated",x:.08095220138438868,y:.5299680373247933},{name:"SDA",type:"io",number:5,gpio:24,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:1},castellated:!0,shape:"castellated",x:.08095220138438868,y:.6446861416685815},{name:"SCL",type:"io",number:6,gpio:25,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:1},castellated:!0,shape:"castellated",x:.08095220138438868,y:.7594042460123698},{name:"TX",type:"io",number:7,gpio:20,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",x:.08095220138438868,y:.8741223503561582}]}],buttons:[{label:"BOOT",x:.2895309475976272,y:.5767437654383042},{label:"RESET",x:.7040218128877528,y:.8683166055118337}],onboardLeds:[{kind:"neopixel",x:.7503596344296695,y:.7081935658174402,z:1000002,gpio:12,power:11}],connectors:[{z:0,kind:"qwiic",x:.39455975761337936,y:.9150921092313878,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],footprint:"xiao",image:"image.png",imageLayer:{x:-.0002854276002832237,y:-.0006923226749195807,w:1,h:1},rear:{image:"rear.png"},electrical:{model:"regulator",maxCurrentA:.3,inputRail:"VCC",outputRail:"3V",outputV:3.3,dropoutV:.3},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"arduino-nano-esp32",name:"Arduino Nano ESP32",description:"Arduino Nano ESP32 Microcontroller",manufacturer:"Arduino",family:"Microcontroller",package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.18",pcbColor:"#047283",aspect:.5,dimensions:{width:18,height:45},headers:[{edge:"left",pins:[{name:"D13",type:"io",number:1,gpio:48,capabilities:["digital","pwm","spi"],signals:{spi:"SCK"},buses:{spi:0},castellated:!0,shape:"castellated",x:.0701372685504218,y:.10718457839068245},{name:"GND",type:"gnd",number:14,castellated:!0,shape:"castellated",x:.0701372685504218,y:.8458928041609562},{name:"A3",type:"io",number:7,gpio:4,capabilities:["digital","pwm","adc"],buses:{adc:3},castellated:!0,shape:"castellated",x:.0701372685504218,y:.4482770051160719},{name:"A2",type:"io",number:6,gpio:3,capabilities:["digital","pwm","adc"],buses:{adc:2},castellated:!0,shape:"castellated",x:.0701372685504218,y:.3913031267638647},{name:"3v3",type:"pwr",number:2,castellated:!0,shape:"castellated",x:.0701372685504218,y:.1640082880653189},{name:"B0",type:"io",number:3,gpio:46,capabilities:["digital"],buses:{adc:1},castellated:!0,shape:"castellated",x:.0701372685504218,y:.22083199773995535},{name:"A0",type:"io",number:4,gpio:1,capabilities:["digital","pwm","adc"],buses:{adc:0},castellated:!0,shape:"castellated",x:.0701372685504218,y:.2776557074145918},{name:"A1",type:"io",number:5,gpio:2,capabilities:["digital","pwm","adc"],buses:{adc:1},castellated:!0,shape:"castellated",x:.0701372685504218,y:.33447941708922824},{name:"A4",type:"io",number:8,gpio:11,capabilities:["digital","pwm","adc"],buses:{adc:0},castellated:!0,shape:"castellated",x:.0701372685504218,y:.5051257429036368},{name:"A5",type:"io",number:9,gpio:12,capabilities:["digital","pwm","adc"],buses:{adc:1},castellated:!0,shape:"castellated",x:.0701372685504218,y:.5619744806912017},{name:"A6",type:"io",number:10,gpio:13,capabilities:["digital","pwm","adc"],buses:{adc:2},castellated:!0,shape:"castellated",x:.0701372685504218,y:.6185979654624104},{name:"A7",type:"io",number:11,gpio:14,capabilities:["digital","pwm","adc"],buses:{adc:3},castellated:!0,shape:"castellated",x:.0701372685504218,y:.6756719562663315},{name:"vBUS",type:"pwr",number:12,castellated:!0,shape:"castellated",x:.0701372685504218,y:.7325206940538964},{name:"B1",type:"io",number:13,gpio:0,capabilities:["digital"],castellated:!0,shape:"castellated",x:.0701372685504218,y:.7890690944863198},{name:"VIN",type:"pwr",number:15,castellated:!0,shape:"castellated",x:.0701372685504218,y:.9030669074165911},{name:"D12",type:"io",number:30,gpio:47,capabilities:["digital","pwm","spi"],signals:{spi:"RX"},buses:{spi:0},castellated:!0,shape:"castellated",x:.9219723869772518,y:.10718457839068245},{name:"D11",type:"io",number:29,gpio:38,capabilities:["digital","pwm","spi"],signals:{spi:"TX"},buses:{spi:0},castellated:!0,shape:"castellated",x:.9219723869772518,y:.1640082880653189},{name:"D10",type:"io",number:28,gpio:21,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.22088205396581226},{name:"D9",type:"io",number:27,gpio:18,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.27773079175337717},{name:"D8",type:"io",number:26,gpio:17,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.33447941708922824},{name:"d7",type:"io",number:25,gpio:10,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.3913031267638647},{name:"D6",type:"io",number:24,gpio:9,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.4482770051160719},{name:"D5",type:"io",number:23,gpio:8,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.5051257429036368},{name:"D4",type:"io",number:22,gpio:7,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.5619744806912017},{name:"D3",type:"io",number:21,gpio:6,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.6188232184787665},{name:"D2",type:"io",number:20,gpio:5,capabilities:["digital","pwm"],castellated:!0,shape:"castellated",x:.9219723869772518,y:.6756719562663315},{name:"GND",type:"gnd",number:19,castellated:!0,shape:"castellated",x:.9219723869772518,y:.7325206940538964},{name:"RST",type:"other",number:18,castellated:!0,shape:"castellated",x:.9219723869772518,y:.7893694318414612},{name:"RX0",type:"io",number:17,gpio:44,capabilities:["digital","pwm","uart"],signals:{uart:"RX"},buses:{uart:0},castellated:!0,shape:"castellated",x:.9219723869772518,y:.8462181696290262},{name:"TX1",type:"io",number:16,gpio:43,capabilities:["digital","pwm","uart"],signals:{uart:"TX"},buses:{uart:0},castellated:!0,shape:"castellated",x:.9219723869772518,y:.9030669074165911}]}],mountingHoles:[{x:.919478460290707,y:.05747644099648589,diameter:1},{x:.06754393256205325,y:.963866637575957,diameter:1},{x:.9224658648725736,y:.9621239849032014,diameter:1},{x:.07206051574456813,y:.054602873114143045,diameter:1}],onboardLeds:[{kind:"single",x:.17098079557005874,y:.052397240963022146,z:0,label:"LED_Builtin",gpio:48,color:"#e99d1c",labelOffset:{x:-.071,y:-.227}},{kind:"power",x:.8404210006718591,y:.05078656208307335,z:1,label:"Power",labelOffset:{x:.32,y:-.226}},{kind:"rgb",x:.7258217165432974,y:.26460729847716885,z:2,rgb:{r:46,g:0,b:45},labelOffset:{x:-.226,y:-.51}}],image:"image.jpg",imageLayer:{x:.014914905323701766,y:.0013840588261876396,w:.9867877960205077,h:.9846070495099651},rear:{image:"rear.webp"},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"battery-18650",name:"18650 Li-ion Cell",description:"Single 18650 lithium-ion cell, 3.6 V nominal (4.2 V full). Shown as the Molicel INR18650-P30B (3000 mAh, 30 A) from the Open Duck Mini BOM. Two in series make a 2S 7.4 V pack.",manufacturer:"Molicel",family:"Power",tags:["battery","18650","li-ion","power","source"],package:"THT",voltage:"3.6V",partNumber:"INR18650-P30B",properties:{capacity:"3000 mAh","max discharge":"30 A","charge voltage":"4.2 V",size:"Ø18.4 × 65 mm"},version:"0.1.0",pcbColor:"#d9d4c3",aspect:3.42,dimensions:{width:65,height:19},shape:{kind:"rect",cornerRadius:.5},headers:[{edge:"left",pins:[{name:"+",type:"pwr",shape:"round",rotation:180,x:.03,y:.5}]},{edge:"right",pins:[{name:"-",type:"gnd",shape:"round",rotation:0,x:.975,y:.5}]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:46,electrical:{model:"source",supplyV:3.6,resistanceOhms:.015,maxCurrentA:30,capacityMah:3e3,terminals:{positive:"+",negative:"-"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"battery-9v",name:"9V Battery (PP3)",description:"A single 9 V PP3 cell — the classic snap-terminal block, for a regulator or a motor supply.",manufacturer:"Generic",family:"Power",tags:["battery","power","9v","pp3","6lr61"],package:"THT",voltage:"9V",version:"0.1.0",pcbColor:"#26292e",aspect:.546,dimensions:{width:26.5,height:48.5},shape:{kind:"rect",cornerRadiusMm:3},mass_g:45,headers:[{edge:"top",pins:[{name:"V+",type:"pwr",number:1,shape:"header",x:.36,y:.08},{name:"GND",type:"gnd",number:2,shape:"header",x:.64,y:.08}]}],electrical:{model:"source",resistanceOhms:1.7,supplyV:9,maxCurrentA:.5,capacityMah:550,terminals:{positive:"V+",negative:"GND"}},helpText:`# 9V Battery (PP3)

The rectangular block with the snap terminals — properly a **PP3** or **6LR61**.
Nine volts from one cell-sized package, which makes it the obvious choice for a
small project and, more often than not, the wrong one.

## What it is good for

Anything that needs a **regulator in front of it** and draws modest current: a
9 V input into a 5 V or 3.3 V regulator, powering a microcontroller and a couple
of sensors. It is compact, it is everywhere, and 9 V gives a linear regulator
comfortable headroom.

## What it is bad for — motors

A PP3 is a stack of six tiny cells, so it has a **high internal resistance**
(roughly 1.7 Ω fresh, and it climbs as the battery ages) and only about
**550 mAh**. Draw half an amp and the terminal voltage sags by nearly a volt
before it reaches your circuit; draw more and it collapses, browning out the
microcontroller mid-instruction.

That sag is why a robot on a PP3 resets every time its motors start. If you are
driving motors or servos, use **AA cells or a LiPo** — both are modelled in this
library, and both hold their voltage under load in a way this cannot.

Snakie models the internal resistance rather than rounding it away, so the
Electronics workspace shows the sag rather than pretending 9 V arrives intact.

## Terminals

| Pin | What |
|---|---|
| V+ | +9 V — the **smaller** stud on the battery, the socket on the clip |
| GND | 0 V — the **larger** stud, the stud on the clip |

The asymmetric snaps mean a standard clip can only go on one way round, which is
the one genuinely good piece of design in the format.

**Do not short the terminals.** They sit a few millimetres apart on the same
face, and a PP3 will happily push enough current through a dropped screwdriver or
a pocketful of keys to get hot. Snap the cap on, or tape the terminals, when it
is out of the project.

## Rough numbers

| | |
|---|---|
| Nominal | 9 V (alkaline; a fresh one reads ~9.5 V) |
| Flat at | ~6 V — below that a 5 V regulator drops out |
| Capacity | ~550 mAh alkaline, less under heavy load |
| Internal resistance | ~1.7 Ω fresh, rising with age |
| Size | 26.5 × 17.5 × 48.5 mm |
| Mass | ~45 g |

Rechargeable NiMH PP3s exist, but they are **8.4 V** nominal and typically only
150–300 mAh — worse on both counts unless you are cycling them daily.
`},{id:"battery-aa-4",name:"4×AA Battery Pack",description:"Four AA cells in series (~6 V) — a common untethered supply for motors and servos.",mesh:"model.stl",meshUnits:"mm",manufacturer:"Generic",family:"Power",tags:["battery","aa","power","source"],package:"THT",voltage:"6V",version:"0.2.0",pcbColor:"#26292e",dimensions:{width:31.5,height:59.5},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"right",pins:[{name:"V+",type:"pwr",shape:"header",x:.7069297960069444,y:.05103449204388788},{name:"GND",type:"gnd",shape:"header",x:.31829996744791655,y:.05103449204388788}]}],labels:[{text:"4×AA",x:.5132899136013456,y:.4789243361529182,fontSize:20,color:"#e9edf1"},{text:"6V",x:.5132899136013456,y:.5655746818991267,fontSize:20,color:"#c0c4c8"}],image:"image.png",electrical:{model:"source",resistanceOhms:.3,supplyV:6,maxCurrentA:2,capacityMah:2400,terminals:{positive:"V+",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# 4×AA Battery Pack

Four AA cells wired in series — a simple, untethered **~6 V** supply for motors,
servos and anything that needs more punch (or more current) than a USB port or a
board's 3V3 pin can give.

## Power at a glance

| | |
|---|---|
| **Voltage** | ~6 V (4 × 1.5 V alkaline; ~4.8 V with 1.2 V NiMH rechargeables) |
| **Current** | ~1–2 A in short bursts — plenty for a couple of servos |
| **Capacity** | ~2000–2500 mAh (alkaline) |
| **Terminals** | **V+** (red, positive) and **GND** (black, negative) |

## Wiring

Power flows **out of V+**, through your circuit, and **back into GND** — the pack
only delivers current when that loop is complete.

- **V+** → the device's power pin (a servo/motor \`+\`, or a board's **VSYS**).
- **GND** → the device's ground, **shared with everything** (including the board's
  GND) so they have a common reference.

⚠️ **6 V is not 5 V, and it's not 3.3 V.** It's fine for most hobby servos and
motors, but **don't feed it into a logic pin** — put a regulator (or the board's
on-board one) between the pack and anything running at 3.3 V. And never wire
**V+ straight to GND**: that's a dead short.

## On a Raspberry Pi Pico

Wire **V+ → VSYS** and **GND → GND**. VSYS feeds the Pico's on-board regulator,
which makes the 3V3 rail for the chip. VSYS takes 1.8–5.5 V, so a *fresh* 6 V pack
sits a touch high — okay in practice, but a part-used pack is safest. Don't use
**VBUS** (that's the 5 V USB line).

## How long will it last?

Roughly: **capacity ÷ current draw**. Two idle servos (~0.1 A total) off a 2400 mAh
pack is about a day of on-time — but a *stalled* servo can pull 10× that, so size
for the worst case, not the idle one.

## 3-D model

The model shown in the Robot View is generated by \`scripts/robot-kit-meshes.mjs\`:
the two-over-two holder this part pictures (31.5 × 59.5 × 30.5 mm outside, four
Ø14.5 × 50.5 mm cells) with the stubs of its red and black leads leaving the top
end, at true size in millimetres, standing on its floor. Adafruit's CAD library
has a 4×AA holder too, but it is the flat four-in-a-row style with a switch
(product 830, 70 × 64 mm), which is not the pack drawn here. Every dimension is a
named constant in the script if you want to correct one.
`},{id:"battery-coin-cr2032",name:"CR2032 Coin Cell",description:"3 V lithium coin cell — tiny, low-current; good for RTC/keep-alive, not for motors.",manufacturer:"Generic",family:"Power",tags:["battery","coin","cr2032","power","source"],package:"THT",voltage:"3V",version:"0.1.0",pcbColor:"#2a2d33",dimensions:{width:24,height:24},shape:{kind:"rect",cornerRadius:3},headers:[{edge:"right",pins:[{name:"V+",type:"pwr",shape:"header",x:.92,y:.35},{name:"GND",type:"gnd",shape:"header",x:.92,y:.65}]}],electrical:{model:"source",supplyV:3,resistanceOhms:10,maxCurrentA:.02,capacityMah:220,terminals:{positive:"V+",negative:"GND"}},shapes:[{kind:"circle",x:.42,y:.5,r:.34,fill:"#c9ccd1",stroke:"#8a8f96",strokeWidth:1.5}],labels:[{text:"CR2032",x:.42,y:.5,fontSize:8,color:"#20242a"}]},{id:"battery-holder-18650-2s",name:"2× 18650 Battery Holder (2S)",description:"Holder for two 18650 cells wired in series, giving 7.4 V nominal (8.4 V full) on red (+) and black (-) leads.",manufacturer:"Generic",family:"Power",tags:["battery","holder","18650","2s","power"],package:"THT",voltage:"7.4V (2S)",properties:{cells:"2× 18650 (not included)",wiring:"series",leads:"red +, black -"},version:"0.1.0",pcbColor:"#111111",aspect:.476,dimensions:{width:40,height:84},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"top",pins:[{name:"V+",type:"pwr",group:"leads",shape:"header",rotation:270,x:.45,y:.02},{name:"V-",type:"gnd",group:"leads",shape:"header",rotation:270,x:.56,y:.02}]}],mountingHoles:[{x:.26,y:.53,diameter:1.5},{x:.74,y:.53,diameter:1.5}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:22,groups:[{id:"leads",name:"Battery leads"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"battery-lipo-1s",name:"LiPo 1S (3.7 V)",description:"Single-cell lithium-polymer battery (~3.7 V nominal) with a JST connector — light, rechargeable.",manufacturer:"Generic",family:"Power",tags:["battery","lipo","power","source"],package:"THT",voltage:"3.7V",version:"0.1.1",pcbColor:"#3a2740",dimensions:{width:46.7,height:61.5},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"right",pins:[{name:"V+",type:"pwr",shape:"header",x:.5599802456822258,y:.0020063557344324745},{name:"GND",type:"gnd",shape:"header",x:.471945368042069,y:.0020063557344324745}]}],labels:[{text:"LiPo 1S",x:.5220558622211033,y:.20426345376407395,fontSize:20,color:"#ffffff"},{text:"3.7V",x:.5220558622211033,y:.27949616376091446,fontSize:20,color:"#ffffff"}],image:"image.png",imageLayer:{x:.01154561451996916,y:-.00036452798282390897,w:1,h:1},electrical:{model:"source",resistanceOhms:.09,supplyV:3.7,maxCurrentA:5,capacityMah:1200,terminals:{positive:"V+",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"battery-lipo-2s",name:"LiPo 2S (7.4 V)",description:"Two-cell lithium-polymer battery (~7.4 V nominal) — more headroom for motors and servos.",manufacturer:"Generic",family:"Power",tags:["battery","lipo","power","source"],package:"THT",voltage:"7.4V",version:"0.1.1",pcbColor:"#3a2740",dimensions:{width:34,height:104.5},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"right",pins:[{name:"V+",type:"pwr",shape:"header",x:.9423380200343149,y:.0030997826071346712},{name:"GND",type:"gnd",shape:"header",x:.7601560505533712,y:.0030997826071346712}]}],labels:[{text:"LiPo 2S",x:.5037064250695251,y:.08393176808076747,fontSize:20,color:"#ffffff"},{text:"7.4V",x:.5037064250695251,y:.9425604248046875,fontSize:20,color:"#ffffff"}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},electrical:{model:"source",resistanceOhms:.12,supplyV:7.4,maxCurrentA:8,capacityMah:1500,terminals:{positive:"V+",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"bench-psu",name:"Bench Power Supply",description:"An adjustable bench supply — set the output voltage and a current limit. Wire V+ / GND to your circuit.",manufacturer:"Snakie",family:"Power",tags:["power","psu","supply","bench","source"],package:"THT",voltage:"0–30V",version:"0.1.0",pcbColor:"#20242a",dimensions:{width:70,height:40},shape:{kind:"rect",cornerRadius:3},headers:[{edge:"bottom",pins:[{name:"V+",type:"pwr",shape:"header",x:.36,y:.9},{name:"GND",type:"gnd",shape:"header",x:.64,y:.9}]}],electrical:{model:"source",supplyV:5,supplyRange:[0,30],maxCurrentA:3,resistanceOhms:.05,terminals:{positive:"V+",negative:"GND"}},shapes:[{kind:"rect",x:.14,y:.16,w:.72,h:.4,fill:"#0a0d10",stroke:"#3ad07a",strokeWidth:1.4}],labels:[{text:"BENCH PSU",x:.5,y:.72,fontSize:9,color:"#e9edf1"},{text:"0–30V",x:.5,y:.36,fontSize:11,color:"#3ad07a"}]},{id:"bme280",name:"BME280 Breakout",description:"Bosch BME280 temperature / pressure / humidity sensor on an I²C breakout.",manufacturer:"Pimoroni",family:"Sensor",tags:["sensor","i2c","environmental","temperature","pressure","humidity"],package:"THT",pinSpacing:2.54,voltage:"2-6V",partNumber:"BME280",properties:{interface:"I²C (0x76 default, 0x77 via ADDR)",measures:"temperature, pressure, humidity",connectors:'0.1" header + Qw/ST (Qwiic / STEMMA QT)'},version:"0.2.0",pcbColor:"#1b1b1b",aspect:1,dimensions:{width:19,height:19},shape:{kind:"rect",cornerRadius:2},headers:[{edge:"bottom",pins:[{number:1,name:"2-6V",label:"2-6V",type:"pwr",shape:"header",x:.1,y:.88},{number:2,name:"SDA",label:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.3,y:.88},{number:3,name:"SCL",label:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.5,y:.88},{number:4,name:"INT",label:"INT",type:"io",shape:"header",x:.7,y:.88},{number:5,name:"GND",label:"GND",type:"gnd",shape:"header",x:.9,y:.88}]}],shapes:[{kind:"rect",x:.05,y:.06,w:.9,h:.82,fill:"#1b1b1b",stroke:"#3a3a3a",strokeWidth:1,cornerRadius:3,z:0},{kind:"rect",x:.34,y:0,w:.32,h:.07,fill:"#e8e4d8",stroke:"#b8b4a8",strokeWidth:1,cornerRadius:1,z:1},{kind:"rect",x:.4,y:.36,w:.2,h:.2,fill:"#b8bcc2",stroke:"#7a7d82",strokeWidth:1,cornerRadius:1,z:2}],labels:[{text:"BME280",x:.5,y:.22,fontSize:9,color:"#e6e6e6",z:3}],i2cAddresses:[118,119],library:{module:"bme280"},drivers:[{source:"bme280.py",target:"lib/bme280.py",label:"BME280 driver"}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0},helpText:`---
kevsrobots: https://www.kevsrobots.com/learn/parts/bme280/
example: bme280_read.py
---
# BME280 Breakout

The **BME280** is a Bosch environmental sensor that measures **temperature**,
**barometric pressure** and **relative humidity** in one tiny chip. This Pimoroni
breakout talks **I²C** at address **0x76** (or **0x77** if you cut/bridge the
**ADDR** trace) and runs happily on 2–6 V, so it wires straight to a Pico, ESP32
or any I²C-capable board — over the 0.1" header or the Qw/ST (Qwiic / STEMMA QT)
socket.

## Wiring

| Pin | Connect to |
|-----|------------|
| **2-6V** | 3V3 (2–6 V power in) |
| **SDA** | a GPIO SDA (Pico I2C0: **GP0**) |
| **SCL** | a GPIO SCL (Pico I2C0: **GP1**) |
| **INT** | leave unconnected |
| **GND** | GND |

## Quick start

\`\`\`python
from machine import I2C, Pin
from bme280 import BME280
import time

i2c = I2C(0, sda=Pin(0), scl=Pin(1))   # Pico I2C0: SDA=GP0, SCL=GP1
bme = BME280(i2c)                       # Pimoroni default address 0x76

while True:
    temp, pressure, humidity = bme.read()
    print("Temperature: {:.1f} C".format(temp))
    print("Pressure:    {:.1f} hPa".format(pressure))
    print("Humidity:    {:.1f} %RH".format(humidity))
    print("-" * 24)
    time.sleep(1)
\`\`\`

If \`BME280(i2c)\` raises \`OSError: BME280 not found…\`, the sensor isn't answering
at 0x76 — try \`BME280(i2c, addr=0x77)\`, or run an I²C scan (\`i2c.scan()\`) to see
what address it's on.

## API cheatsheet

\`\`\`text
BME280(i2c, addr=0x76)      one sensor on an I2C bus (0x76 default, 0x77 alt)
read()                      -> (temperature °C, pressure hPa, humidity %RH)
.temperature                property, °C
.pressure                   property, hPa
.pressure_pa                property, Pa
.humidity                   property, %RH
\`\`\`

## Notes

- **Pressure units**: \`read()\` and \`.pressure\` return **hPa** (1 hPa = 100 Pa =
  1 mbar); use \`.pressure_pa\` for raw pascals. Sea-level pressure is ~1013 hPa.
- The compensation maths follows the **Bosch BME280 datasheet**
  (BST-BME280-DS002) — the driver reads each sensor's own factory calibration,
  so readings are per-unit accurate out of the box.
- Self-heating: leave a second or two between reads (or lower the sample rate)
  if you want the most accurate ambient temperature.
`,blocksYaml:`# Blocks this part contributes to the Blocks workspace (#1017, epic #1007).
#
# Drop a file like this beside a part's \`parts.yml\` and its blocks appear in the
# Blocks toolbox, in a drawer of their own, whenever the part is on the
# breadboard. Nothing in Snakie has to change — see \`docs/writing-plugins.md\`.
#
# WHY ONE BLOCK CONSTRUCTS AND THREE READ. The sensor is opened once, above the
# program; a reading inside a loop must not re-open the I²C bus three thousand
# times a second. \`setup\` is what hoists it, and the three reading blocks take
# the sensor as an argument — pre-filled, so dragging one out already works.
#
# The pin and bus fields are FILLED IN FROM THE REAL CIRCUIT. The defaults below
# are only what a part that isn't wired up yet falls back to.
version: 1
blocks:
  - id: sensor
    message: BME280 on I²C %1 with SDA %2 and SCL %3
    shape: value
    output: Object
    args:
      - name: BUS
        kind: number-field
        default: 0
      - name: SDA
        kind: pin
        capability: i2c
        default: 0
      - name: SCL
        kind: pin
        capability: i2c
        default: 1
    setup:
      # Keyed on the wiring, not on the part: two BME280s on two buses are two
      # sensors, and one sensor read by four blocks is one object.
      key: "bme280:{BUS}:{SDA}:{SCL}"
      name: bme
      expr: "BME280(I2C({BUS}, sda=Pin({SDA}), scl=Pin({SCL})))"
    code: "{SETUP}"
    imports:
      - module: bme280
        name: BME280
      - module: machine
        name: I2C
      - module: machine
        name: Pin
    tooltip: The BME280 itself. Plug it into one of the reading blocks.
  - id: temperature
    message: temperature °C from %1
    shape: value
    output: Number
    args:
      - name: SENSOR
        kind: any
        shadow: sensor
    code: "{SENSOR}.temperature()"
    tooltip: How warm it is, in degrees Celsius.
  - id: pressure
    message: pressure hPa from %1
    shape: value
    output: Number
    args:
      - name: SENSOR
        kind: any
        shadow: sensor
    code: "{SENSOR}.pressure()"
    tooltip: Air pressure in hectopascals — it falls before rain.
  - id: humidity
    message: humidity %% from %1
    shape: value
    output: Number
    args:
      - name: SENSOR
        kind: any
        shadow: sensor
    code: "{SENSOR}.humidity()"
    tooltip: Relative humidity, as a percentage.
`},{id:"bms-2s",name:"2S Li-ion BMS (8 A)",description:"Protection board for a 2-cell (7.4 V) lithium pack: over-charge, over-discharge, over-current and short-circuit cut-off. Cells go on B-/BM/B+, the load and charger on P+/P-.",manufacturer:"JZK",family:"Power",tags:["battery","bms","protection","2s","power"],package:"SMD",voltage:"7.4V / 8.4V",properties:{"working current":"8 A","peak current":"10 A",size:"41 × 16 × 3.5 mm"},version:"0.1.0",pcbColor:"#1a5fb4",aspect:2.547,dimensions:{width:41,height:16.1},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"B+",type:"pwr",number:1,shape:"square",rotation:180,x:.049,y:.186},{name:"B-",type:"gnd",number:2,shape:"square",rotation:180,x:.049,y:.784}]},{edge:"right",pins:[{name:"BM",type:"other",number:3,shape:"square",rotation:0,x:.952,y:.186},{name:"P+",type:"pwr",number:4,shape:"round",rotation:0,x:.923,y:.535},{name:"P-",type:"gnd",number:5,shape:"round",rotation:0,x:.923,y:.796}]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:3,layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"bno055",name:"BNO055 9-DOF Absolute Orientation",description:"Bosch BNO055 IMU breakout: accelerometer, gyro and magnetometer with on-chip sensor fusion, so it reports orientation (Euler angles / quaternions) directly. I²C. The Open Duck Mini's balance sensor.",manufacturer:"Adafruit",family:"Sensor",tags:["sensor","imu","i2c","orientation","accelerometer","gyroscope","magnetometer"],package:"THT",pinSpacing:2.54,voltage:"3.3-5V",partNumber:"2472",properties:{chip:"Bosch BNO055",interface:"I²C 0x28 (ADR high: 0x29)",output:"Euler, quaternion, linear accel, gravity",note:"Uses I²C clock stretching"},version:"0.1.1",pcbColor:"#1a5fb4",aspect:.76,dimensions:{width:20.3,height:26.7},shape:{kind:"rect",cornerRadiusMm:2},headers:[{edge:"left",pins:[{name:"Vin",type:"pwr",number:1,shape:"header",rotation:180,x:.073,y:.264},{name:"3vo",type:"pwr",number:2,shape:"header",rotation:180,x:.073,y:.357},{name:"GND",type:"gnd",number:3,shape:"header",rotation:180,x:.073,y:.449},{name:"SDA",type:"io",number:4,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",rotation:180,x:.073,y:.545},{name:"SCL",type:"io",number:5,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",rotation:180,x:.073,y:.637},{name:"RST",type:"io",number:6,capabilities:["digital"],shape:"header",rotation:180,x:.073,y:.725}]},{edge:"right",pins:[{name:"PS0",type:"other",number:7,shape:"header",rotation:0,x:.924,y:.363},{name:"PS1",type:"other",number:8,shape:"header",rotation:0,x:.924,y:.454},{name:"INT",type:"io",number:9,capabilities:["digital"],shape:"header",rotation:0,x:.924,y:.545},{name:"ADR",type:"io",number:10,capabilities:["digital"],shape:"header",rotation:0,x:.924,y:.637}]}],mountingHoles:[{x:.14,y:.088,diameter:1.25},{x:.86,y:.088,diameter:1.25},{x:.14,y:.912,diameter:1.25},{x:.86,y:.912,diameter:1.25}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:3,library:{module:"bno055",docs:"https://github.com/micropython-IMU/micropython-bno055"},electrical:{model:"consumer",operatingV:[3.3,5],currentDrawA:.0123,terminals:{positive:"Vin",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},drivers:[{source:"module:bno055",target:"lib/bno055.py",label:"BNO055 IMU driver"}],helpText:`# BNO055 9-DOF Absolute Orientation (Bosch BNO055)

An accelerometer, gyroscope and magnetometer with Bosch's sensor fusion running
on the chip, so it hands you orientation (Euler angles or a quaternion) directly.
I²C, 3.3–5 V. This is the balance sensor in the Open Duck Mini.

## Wiring

| BNO055 pin | Board pin |
|-----------|-----------|
| Vin | 3V3 (or 5 V, the board has its own regulator) |
| GND | GND |
| SDA | SDA (I²C) |
| SCL | SCL (I²C) |
| ADR | leave open for address 0x28, tie to 3V3 for 0x29 |
| RST, INT, PS0, PS1 | leave unconnected |

3vo is the board's own 3.3 V output (up to about 50 mA). Don't feed power into it.

## MicroPython

\`\`\`python
from machine import I2C, Pin
from bno055 import BNO055

i2c = I2C(0, sda=Pin(4), scl=Pin(5), freq=100_000)  # Pico pins: GP4/GP5; check your board
imu = BNO055(i2c)
print(imu.euler())        # (heading, roll, pitch) in degrees
print(imu.quaternion())
\`\`\`

Add the \`bno055\` library to the board first; it brings \`bno055_base\` with it.
The BNO055 stretches the I²C clock. Keep the bus at 100 kHz, and on a Raspberry
Pi set \`dtparam=i2c_arm_baudrate=10000\` or use the CircuitPython driver, which
handles it.

## Links

- [Datasheet (Bosch)](https://www.bosch-sensortec.com/products/smart-sensor-systems/bno055/)
- [Adafruit product page and guide](https://www.adafruit.com/product/2472)
- [CircuitPython driver](https://github.com/adafruit/Adafruit_CircuitPython_BNO055)
- [MicroPython driver](https://github.com/micropython-IMU/micropython-bno055)
`},{id:"breadboard-400",name:"Breadboard (400 point)",description:"Half-size solderless breadboard — 30 rows of 5-way tie points (a–e, f–j) plus two power rails, wired internally like the real thing.",manufacturer:"Generic",family:"Prototyping",tags:["breadboard","prototyping","solderless","half-size"],package:"THT",pinSpacing:2.54,partNumber:"BB-400",properties:{points:400,rows:30,rails:"2 (+ and − each side)",wire:"20–29 AWG solid core"},version:"0.1.0",pcbColor:"#f3efe4",aspect:.6707,dimensions:{width:55,height:82},shape:{kind:"rect",cornerRadiusMm:1},image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},mesh:"model.stl",meshUnits:"mm",headers:[{edge:"top",pins:[{name:"L+1",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.0509},{name:"L+2",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.0818},{name:"L+3",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.1128},{name:"L+4",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.1438},{name:"L+5",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.1748},{name:"L+6",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.2367},{name:"L+7",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.2677},{name:"L+8",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.2987},{name:"L+9",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.3296},{name:"L+10",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.3606},{name:"L+11",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.4226},{name:"L+12",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.4535},{name:"L+13",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.4845},{name:"L+14",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.5155},{name:"L+15",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.5465},{name:"L+16",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.6084},{name:"L+17",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.6394},{name:"L+18",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.6704},{name:"L+19",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.7013},{name:"L+20",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.7323},{name:"L+21",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.7943},{name:"L+22",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.8252},{name:"L+23",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.8562},{name:"L+24",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.8872},{name:"L+25",type:"other",shape:"square",labelHidden:!0,x:.0659,y:.9182},{name:"L-1",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.0509},{name:"L-2",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.0818},{name:"L-3",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.1128},{name:"L-4",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.1438},{name:"L-5",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.1748},{name:"L-6",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.2367},{name:"L-7",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.2677},{name:"L-8",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.2987},{name:"L-9",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.3296},{name:"L-10",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.3606},{name:"L-11",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.4226},{name:"L-12",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.4535},{name:"L-13",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.4845},{name:"L-14",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.5155},{name:"L-15",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.5465},{name:"L-16",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.6084},{name:"L-17",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.6394},{name:"L-18",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.6704},{name:"L-19",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.7013},{name:"L-20",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.7323},{name:"L-21",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.7943},{name:"L-22",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.8252},{name:"L-23",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.8562},{name:"L-24",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.8872},{name:"L-25",type:"other",shape:"square",labelHidden:!0,x:.1121,y:.9182},{name:"R+1",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.0509},{name:"R+2",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.0818},{name:"R+3",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.1128},{name:"R+4",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.1438},{name:"R+5",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.1748},{name:"R+6",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.2367},{name:"R+7",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.2677},{name:"R+8",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.2987},{name:"R+9",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.3296},{name:"R+10",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.3606},{name:"R+11",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.4226},{name:"R+12",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.4535},{name:"R+13",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.4845},{name:"R+14",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.5155},{name:"R+15",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.5465},{name:"R+16",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.6084},{name:"R+17",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.6394},{name:"R+18",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.6704},{name:"R+19",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.7013},{name:"R+20",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.7323},{name:"R+21",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.7943},{name:"R+22",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.8252},{name:"R+23",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.8562},{name:"R+24",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.8872},{name:"R+25",type:"other",shape:"square",labelHidden:!0,x:.8879,y:.9182},{name:"R-1",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.0509},{name:"R-2",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.0818},{name:"R-3",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.1128},{name:"R-4",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.1438},{name:"R-5",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.1748},{name:"R-6",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.2367},{name:"R-7",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.2677},{name:"R-8",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.2987},{name:"R-9",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.3296},{name:"R-10",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.3606},{name:"R-11",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.4226},{name:"R-12",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.4535},{name:"R-13",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.4845},{name:"R-14",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.5155},{name:"R-15",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.5465},{name:"R-16",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.6084},{name:"R-17",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.6394},{name:"R-18",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.6704},{name:"R-19",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.7013},{name:"R-20",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.7323},{name:"R-21",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.7943},{name:"R-22",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.8252},{name:"R-23",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.8562},{name:"R-24",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.8872},{name:"R-25",type:"other",shape:"square",labelHidden:!0,x:.9341,y:.9182},{name:"a1",type:"other",shape:"square",labelHidden:!0,x:.246,y:.0509},{name:"b1",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.0509},{name:"c1",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.0509},{name:"d1",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.0509},{name:"e1",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.0509},{name:"f1",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.0509},{name:"g1",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.0509},{name:"h1",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.0509},{name:"i1",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.0509},{name:"j1",type:"other",shape:"square",labelHidden:!0,x:.754,y:.0509},{name:"a2",type:"other",shape:"square",labelHidden:!0,x:.246,y:.0818},{name:"b2",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.0818},{name:"c2",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.0818},{name:"d2",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.0818},{name:"e2",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.0818},{name:"f2",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.0818},{name:"g2",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.0818},{name:"h2",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.0818},{name:"i2",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.0818},{name:"j2",type:"other",shape:"square",labelHidden:!0,x:.754,y:.0818},{name:"a3",type:"other",shape:"square",labelHidden:!0,x:.246,y:.1128},{name:"b3",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.1128},{name:"c3",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.1128},{name:"d3",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.1128},{name:"e3",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.1128},{name:"f3",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.1128},{name:"g3",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.1128},{name:"h3",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.1128},{name:"i3",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.1128},{name:"j3",type:"other",shape:"square",labelHidden:!0,x:.754,y:.1128},{name:"a4",type:"other",shape:"square",labelHidden:!0,x:.246,y:.1438},{name:"b4",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.1438},{name:"c4",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.1438},{name:"d4",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.1438},{name:"e4",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.1438},{name:"f4",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.1438},{name:"g4",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.1438},{name:"h4",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.1438},{name:"i4",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.1438},{name:"j4",type:"other",shape:"square",labelHidden:!0,x:.754,y:.1438},{name:"a5",type:"other",shape:"square",labelHidden:!0,x:.246,y:.1748},{name:"b5",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.1748},{name:"c5",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.1748},{name:"d5",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.1748},{name:"e5",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.1748},{name:"f5",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.1748},{name:"g5",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.1748},{name:"h5",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.1748},{name:"i5",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.1748},{name:"j5",type:"other",shape:"square",labelHidden:!0,x:.754,y:.1748},{name:"a6",type:"other",shape:"square",labelHidden:!0,x:.246,y:.2057},{name:"b6",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.2057},{name:"c6",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.2057},{name:"d6",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.2057},{name:"e6",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.2057},{name:"f6",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.2057},{name:"g6",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.2057},{name:"h6",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.2057},{name:"i6",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.2057},{name:"j6",type:"other",shape:"square",labelHidden:!0,x:.754,y:.2057},{name:"a7",type:"other",shape:"square",labelHidden:!0,x:.246,y:.2367},{name:"b7",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.2367},{name:"c7",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.2367},{name:"d7",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.2367},{name:"e7",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.2367},{name:"f7",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.2367},{name:"g7",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.2367},{name:"h7",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.2367},{name:"i7",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.2367},{name:"j7",type:"other",shape:"square",labelHidden:!0,x:.754,y:.2367},{name:"a8",type:"other",shape:"square",labelHidden:!0,x:.246,y:.2677},{name:"b8",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.2677},{name:"c8",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.2677},{name:"d8",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.2677},{name:"e8",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.2677},{name:"f8",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.2677},{name:"g8",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.2677},{name:"h8",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.2677},{name:"i8",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.2677},{name:"j8",type:"other",shape:"square",labelHidden:!0,x:.754,y:.2677},{name:"a9",type:"other",shape:"square",labelHidden:!0,x:.246,y:.2987},{name:"b9",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.2987},{name:"c9",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.2987},{name:"d9",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.2987},{name:"e9",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.2987},{name:"f9",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.2987},{name:"g9",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.2987},{name:"h9",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.2987},{name:"i9",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.2987},{name:"j9",type:"other",shape:"square",labelHidden:!0,x:.754,y:.2987},{name:"a10",type:"other",shape:"square",labelHidden:!0,x:.246,y:.3296},{name:"b10",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.3296},{name:"c10",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.3296},{name:"d10",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.3296},{name:"e10",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.3296},{name:"f10",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.3296},{name:"g10",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.3296},{name:"h10",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.3296},{name:"i10",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.3296},{name:"j10",type:"other",shape:"square",labelHidden:!0,x:.754,y:.3296},{name:"a11",type:"other",shape:"square",labelHidden:!0,x:.246,y:.3606},{name:"b11",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.3606},{name:"c11",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.3606},{name:"d11",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.3606},{name:"e11",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.3606},{name:"f11",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.3606},{name:"g11",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.3606},{name:"h11",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.3606},{name:"i11",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.3606},{name:"j11",type:"other",shape:"square",labelHidden:!0,x:.754,y:.3606},{name:"a12",type:"other",shape:"square",labelHidden:!0,x:.246,y:.3916},{name:"b12",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.3916},{name:"c12",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.3916},{name:"d12",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.3916},{name:"e12",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.3916},{name:"f12",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.3916},{name:"g12",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.3916},{name:"h12",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.3916},{name:"i12",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.3916},{name:"j12",type:"other",shape:"square",labelHidden:!0,x:.754,y:.3916},{name:"a13",type:"other",shape:"square",labelHidden:!0,x:.246,y:.4226},{name:"b13",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.4226},{name:"c13",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.4226},{name:"d13",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.4226},{name:"e13",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.4226},{name:"f13",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.4226},{name:"g13",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.4226},{name:"h13",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.4226},{name:"i13",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.4226},{name:"j13",type:"other",shape:"square",labelHidden:!0,x:.754,y:.4226},{name:"a14",type:"other",shape:"square",labelHidden:!0,x:.246,y:.4535},{name:"b14",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.4535},{name:"c14",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.4535},{name:"d14",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.4535},{name:"e14",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.4535},{name:"f14",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.4535},{name:"g14",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.4535},{name:"h14",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.4535},{name:"i14",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.4535},{name:"j14",type:"other",shape:"square",labelHidden:!0,x:.754,y:.4535},{name:"a15",type:"other",shape:"square",labelHidden:!0,x:.246,y:.4845},{name:"b15",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.4845},{name:"c15",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.4845},{name:"d15",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.4845},{name:"e15",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.4845},{name:"f15",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.4845},{name:"g15",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.4845},{name:"h15",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.4845},{name:"i15",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.4845},{name:"j15",type:"other",shape:"square",labelHidden:!0,x:.754,y:.4845},{name:"a16",type:"other",shape:"square",labelHidden:!0,x:.246,y:.5155},{name:"b16",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.5155},{name:"c16",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.5155},{name:"d16",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.5155},{name:"e16",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.5155},{name:"f16",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.5155},{name:"g16",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.5155},{name:"h16",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.5155},{name:"i16",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.5155},{name:"j16",type:"other",shape:"square",labelHidden:!0,x:.754,y:.5155},{name:"a17",type:"other",shape:"square",labelHidden:!0,x:.246,y:.5465},{name:"b17",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.5465},{name:"c17",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.5465},{name:"d17",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.5465},{name:"e17",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.5465},{name:"f17",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.5465},{name:"g17",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.5465},{name:"h17",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.5465},{name:"i17",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.5465},{name:"j17",type:"other",shape:"square",labelHidden:!0,x:.754,y:.5465},{name:"a18",type:"other",shape:"square",labelHidden:!0,x:.246,y:.5774},{name:"b18",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.5774},{name:"c18",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.5774},{name:"d18",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.5774},{name:"e18",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.5774},{name:"f18",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.5774},{name:"g18",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.5774},{name:"h18",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.5774},{name:"i18",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.5774},{name:"j18",type:"other",shape:"square",labelHidden:!0,x:.754,y:.5774},{name:"a19",type:"other",shape:"square",labelHidden:!0,x:.246,y:.6084},{name:"b19",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.6084},{name:"c19",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.6084},{name:"d19",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.6084},{name:"e19",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.6084},{name:"f19",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.6084},{name:"g19",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.6084},{name:"h19",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.6084},{name:"i19",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.6084},{name:"j19",type:"other",shape:"square",labelHidden:!0,x:.754,y:.6084},{name:"a20",type:"other",shape:"square",labelHidden:!0,x:.246,y:.6394},{name:"b20",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.6394},{name:"c20",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.6394},{name:"d20",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.6394},{name:"e20",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.6394},{name:"f20",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.6394},{name:"g20",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.6394},{name:"h20",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.6394},{name:"i20",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.6394},{name:"j20",type:"other",shape:"square",labelHidden:!0,x:.754,y:.6394},{name:"a21",type:"other",shape:"square",labelHidden:!0,x:.246,y:.6704},{name:"b21",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.6704},{name:"c21",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.6704},{name:"d21",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.6704},{name:"e21",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.6704},{name:"f21",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.6704},{name:"g21",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.6704},{name:"h21",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.6704},{name:"i21",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.6704},{name:"j21",type:"other",shape:"square",labelHidden:!0,x:.754,y:.6704},{name:"a22",type:"other",shape:"square",labelHidden:!0,x:.246,y:.7013},{name:"b22",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.7013},{name:"c22",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.7013},{name:"d22",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.7013},{name:"e22",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.7013},{name:"f22",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.7013},{name:"g22",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.7013},{name:"h22",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.7013},{name:"i22",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.7013},{name:"j22",type:"other",shape:"square",labelHidden:!0,x:.754,y:.7013},{name:"a23",type:"other",shape:"square",labelHidden:!0,x:.246,y:.7323},{name:"b23",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.7323},{name:"c23",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.7323},{name:"d23",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.7323},{name:"e23",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.7323},{name:"f23",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.7323},{name:"g23",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.7323},{name:"h23",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.7323},{name:"i23",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.7323},{name:"j23",type:"other",shape:"square",labelHidden:!0,x:.754,y:.7323},{name:"a24",type:"other",shape:"square",labelHidden:!0,x:.246,y:.7633},{name:"b24",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.7633},{name:"c24",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.7633},{name:"d24",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.7633},{name:"e24",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.7633},{name:"f24",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.7633},{name:"g24",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.7633},{name:"h24",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.7633},{name:"i24",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.7633},{name:"j24",type:"other",shape:"square",labelHidden:!0,x:.754,y:.7633},{name:"a25",type:"other",shape:"square",labelHidden:!0,x:.246,y:.7943},{name:"b25",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.7943},{name:"c25",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.7943},{name:"d25",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.7943},{name:"e25",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.7943},{name:"f25",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.7943},{name:"g25",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.7943},{name:"h25",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.7943},{name:"i25",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.7943},{name:"j25",type:"other",shape:"square",labelHidden:!0,x:.754,y:.7943},{name:"a26",type:"other",shape:"square",labelHidden:!0,x:.246,y:.8252},{name:"b26",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.8252},{name:"c26",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.8252},{name:"d26",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.8252},{name:"e26",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.8252},{name:"f26",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.8252},{name:"g26",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.8252},{name:"h26",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.8252},{name:"i26",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.8252},{name:"j26",type:"other",shape:"square",labelHidden:!0,x:.754,y:.8252},{name:"a27",type:"other",shape:"square",labelHidden:!0,x:.246,y:.8562},{name:"b27",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.8562},{name:"c27",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.8562},{name:"d27",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.8562},{name:"e27",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.8562},{name:"f27",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.8562},{name:"g27",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.8562},{name:"h27",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.8562},{name:"i27",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.8562},{name:"j27",type:"other",shape:"square",labelHidden:!0,x:.754,y:.8562},{name:"a28",type:"other",shape:"square",labelHidden:!0,x:.246,y:.8872},{name:"b28",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.8872},{name:"c28",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.8872},{name:"d28",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.8872},{name:"e28",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.8872},{name:"f28",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.8872},{name:"g28",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.8872},{name:"h28",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.8872},{name:"i28",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.8872},{name:"j28",type:"other",shape:"square",labelHidden:!0,x:.754,y:.8872},{name:"a29",type:"other",shape:"square",labelHidden:!0,x:.246,y:.9182},{name:"b29",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.9182},{name:"c29",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.9182},{name:"d29",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.9182},{name:"e29",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.9182},{name:"f29",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.9182},{name:"g29",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.9182},{name:"h29",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.9182},{name:"i29",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.9182},{name:"j29",type:"other",shape:"square",labelHidden:!0,x:.754,y:.9182},{name:"a30",type:"other",shape:"square",labelHidden:!0,x:.246,y:.9491},{name:"b30",type:"other",shape:"square",labelHidden:!0,x:.2922,y:.9491},{name:"c30",type:"other",shape:"square",labelHidden:!0,x:.3384,y:.9491},{name:"d30",type:"other",shape:"square",labelHidden:!0,x:.3845,y:.9491},{name:"e30",type:"other",shape:"square",labelHidden:!0,x:.4307,y:.9491},{name:"f30",type:"other",shape:"square",labelHidden:!0,x:.5693,y:.9491},{name:"g30",type:"other",shape:"square",labelHidden:!0,x:.6155,y:.9491},{name:"h30",type:"other",shape:"square",labelHidden:!0,x:.6616,y:.9491},{name:"i30",type:"other",shape:"square",labelHidden:!0,x:.7078,y:.9491},{name:"j30",type:"other",shape:"square",labelHidden:!0,x:.754,y:.9491}]}],rails:[{name:"L+",pins:["L+1","L+2","L+3","L+4","L+5","L+6","L+7","L+8","L+9","L+10","L+11","L+12","L+13","L+14","L+15","L+16","L+17","L+18","L+19","L+20","L+21","L+22","L+23","L+24","L+25"]},{name:"L-",pins:["L-1","L-2","L-3","L-4","L-5","L-6","L-7","L-8","L-9","L-10","L-11","L-12","L-13","L-14","L-15","L-16","L-17","L-18","L-19","L-20","L-21","L-22","L-23","L-24","L-25"]},{name:"R+",pins:["R+1","R+2","R+3","R+4","R+5","R+6","R+7","R+8","R+9","R+10","R+11","R+12","R+13","R+14","R+15","R+16","R+17","R+18","R+19","R+20","R+21","R+22","R+23","R+24","R+25"]},{name:"R-",pins:["R-1","R-2","R-3","R-4","R-5","R-6","R-7","R-8","R-9","R-10","R-11","R-12","R-13","R-14","R-15","R-16","R-17","R-18","R-19","R-20","R-21","R-22","R-23","R-24","R-25"]},{name:"a-e1",pins:["a1","b1","c1","d1","e1"]},{name:"f-j1",pins:["f1","g1","h1","i1","j1"]},{name:"a-e2",pins:["a2","b2","c2","d2","e2"]},{name:"f-j2",pins:["f2","g2","h2","i2","j2"]},{name:"a-e3",pins:["a3","b3","c3","d3","e3"]},{name:"f-j3",pins:["f3","g3","h3","i3","j3"]},{name:"a-e4",pins:["a4","b4","c4","d4","e4"]},{name:"f-j4",pins:["f4","g4","h4","i4","j4"]},{name:"a-e5",pins:["a5","b5","c5","d5","e5"]},{name:"f-j5",pins:["f5","g5","h5","i5","j5"]},{name:"a-e6",pins:["a6","b6","c6","d6","e6"]},{name:"f-j6",pins:["f6","g6","h6","i6","j6"]},{name:"a-e7",pins:["a7","b7","c7","d7","e7"]},{name:"f-j7",pins:["f7","g7","h7","i7","j7"]},{name:"a-e8",pins:["a8","b8","c8","d8","e8"]},{name:"f-j8",pins:["f8","g8","h8","i8","j8"]},{name:"a-e9",pins:["a9","b9","c9","d9","e9"]},{name:"f-j9",pins:["f9","g9","h9","i9","j9"]},{name:"a-e10",pins:["a10","b10","c10","d10","e10"]},{name:"f-j10",pins:["f10","g10","h10","i10","j10"]},{name:"a-e11",pins:["a11","b11","c11","d11","e11"]},{name:"f-j11",pins:["f11","g11","h11","i11","j11"]},{name:"a-e12",pins:["a12","b12","c12","d12","e12"]},{name:"f-j12",pins:["f12","g12","h12","i12","j12"]},{name:"a-e13",pins:["a13","b13","c13","d13","e13"]},{name:"f-j13",pins:["f13","g13","h13","i13","j13"]},{name:"a-e14",pins:["a14","b14","c14","d14","e14"]},{name:"f-j14",pins:["f14","g14","h14","i14","j14"]},{name:"a-e15",pins:["a15","b15","c15","d15","e15"]},{name:"f-j15",pins:["f15","g15","h15","i15","j15"]},{name:"a-e16",pins:["a16","b16","c16","d16","e16"]},{name:"f-j16",pins:["f16","g16","h16","i16","j16"]},{name:"a-e17",pins:["a17","b17","c17","d17","e17"]},{name:"f-j17",pins:["f17","g17","h17","i17","j17"]},{name:"a-e18",pins:["a18","b18","c18","d18","e18"]},{name:"f-j18",pins:["f18","g18","h18","i18","j18"]},{name:"a-e19",pins:["a19","b19","c19","d19","e19"]},{name:"f-j19",pins:["f19","g19","h19","i19","j19"]},{name:"a-e20",pins:["a20","b20","c20","d20","e20"]},{name:"f-j20",pins:["f20","g20","h20","i20","j20"]},{name:"a-e21",pins:["a21","b21","c21","d21","e21"]},{name:"f-j21",pins:["f21","g21","h21","i21","j21"]},{name:"a-e22",pins:["a22","b22","c22","d22","e22"]},{name:"f-j22",pins:["f22","g22","h22","i22","j22"]},{name:"a-e23",pins:["a23","b23","c23","d23","e23"]},{name:"f-j23",pins:["f23","g23","h23","i23","j23"]},{name:"a-e24",pins:["a24","b24","c24","d24","e24"]},{name:"f-j24",pins:["f24","g24","h24","i24","j24"]},{name:"a-e25",pins:["a25","b25","c25","d25","e25"]},{name:"f-j25",pins:["f25","g25","h25","i25","j25"]},{name:"a-e26",pins:["a26","b26","c26","d26","e26"]},{name:"f-j26",pins:["f26","g26","h26","i26","j26"]},{name:"a-e27",pins:["a27","b27","c27","d27","e27"]},{name:"f-j27",pins:["f27","g27","h27","i27","j27"]},{name:"a-e28",pins:["a28","b28","c28","d28","e28"]},{name:"f-j28",pins:["f28","g28","h28","i28","j28"]},{name:"a-e29",pins:["a29","b29","c29","d29","e29"]},{name:"f-j29",pins:["f29","g29","h29","i29","j29"]},{name:"a-e30",pins:["a30","b30","c30","d30","e30"]},{name:"f-j30",pins:["f30","g30","h30","i30","j30"]}],helpText:`---
kevsrobots: https://www.kevsrobots.com/learn/
---
# Breadboard (400 point)

A half-size solderless breadboard: push component legs and jumper wires into
the holes and the metal clips underneath join them — no soldering. In Snakie the
tie points are **wired internally exactly like the real thing**, so a wire
dragged to \`a5\` reaches anything else in \`b5\`–\`e5\`.

## How the holes connect

| Region | What's joined |
|--------|---------------|
| **Terminal strips** (columns \`a\`–\`e\`) | The 5 holes of one **row** are one net (\`a1 b1 c1 d1 e1\`). |
| **Terminal strips** (columns \`f\`–\`j\`) | Likewise, \`f1\`–\`j1\` — but **not** joined to \`a\`–\`e\`; the centre channel splits the row. |
| **Power rails** (\`+\` / \`−\` down each side) | Every hole in a rail column is one net for the **whole length** of the board. |

Rows never connect to the row above or below, and the left and right rails are
**not** joined to each other — bridge them with a jumper if you need power on
both sides.

## Wiring

| Breadboard | Board pin |
|-----------|-----------|
| \`+\` rail | **3V3** (or **VBUS/5 V** for 5 V parts) |
| \`−\` rail | **GND** |
| a row (\`a\`–\`e\` / \`f\`–\`j\`) | one signal or one component leg |

The channel is a **DIP-width** gap (7.62 mm): a chip straddles it with one row
of legs in \`e\` and the other in \`f\`, so every leg gets its own 4 spare holes.

## Tips

- **One net per row.** Two component legs in the same 5-hole group are shorted
  together. Put a resistor across rows, not along one.
- **Keep the rails consistent** — red \`+\`, blue \`−\` — and don't feed 5 V into a
  rail that 3.3 V parts are hanging off.
- Solid-core **22 AWG** jumper wire fits best; stranded wire frays the clips.
- Some full-size boards **split** their rails in the middle; this half-size
  board's rails run the full 30 rows.

## Specs

- 400 tie points: 300 terminal (30 rows × 10) + 100 rail (4 × 25)
- 2.54 mm (0.1") pitch · 82 × 55 × 8.5 mm · self-adhesive back
- Accepts 20–29 AWG wire and component leads
`},{id:"buck-5v",name:"HENGE 8A UBEC (5 V)",description:"Switching UBEC on flying leads, the 5 V regulator in the Open Duck Mini BOM. 7-25.5 V in (2-6S LiPo), 5 V or 6 V out by jumper, 8 A continuous (12 A peak). Powers the Raspberry Pi from the 2S battery. Red leads are +, black are -.",manufacturer:"HENGE",family:"Power",tags:["regulator","buck","ubec","5v","power","dc-dc"],package:"Module",voltage:"IN 7-25.5V, OUT 5V/6V",partNumber:"UBEC 8A",properties:{input:"7-25.5 V (2-6S LiPo)",output:"5 V or 6 V, set by the jumper (7.4 V position also printed)",current:"8 A continuous, 12 A peak (<15 s)","EN header":"enable/disable input on the output side",size:"39 × 21 × 6 mm (body)",buy:"Amazon.fr B07DD9L6P6"},version:"0.1.1",pcbColor:"#1f2a44",aspect:2.429,dimensions:{width:51,height:21},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"IN+",type:"pwr",number:1,shape:"header",rotation:180,x:.02,y:.29},{name:"IN-",type:"gnd",number:2,shape:"header",rotation:180,x:.02,y:.45}]},{edge:"right",pins:[{name:"OUT+",type:"pwr",number:3,shape:"header",rotation:0,x:.98,y:.29},{name:"OUT-",type:"gnd",number:4,shape:"header",rotation:0,x:.98,y:.45}]}],shapes:[{kind:"rect",x:0,y:.24,z:0,fill:"#d42a2a",stroke:"#7a1010",strokeWidth:1,w:.14,h:.1,cornerRadius:.4},{kind:"rect",x:.86,y:.24,z:1,fill:"#d42a2a",stroke:"#7a1010",strokeWidth:1,w:.14,h:.1,cornerRadius:.4},{kind:"rect",x:0,y:.4,z:2,fill:"#222222",stroke:"#000000",strokeWidth:1,w:.14,h:.1,cornerRadius:.4},{kind:"rect",x:.86,y:.4,z:3,fill:"#222222",stroke:"#000000",strokeWidth:1,w:.14,h:.1,cornerRadius:.4},{kind:"rect",x:.118,y:.04,z:4,fill:"#1f2a44",stroke:"#0d1424",strokeWidth:1,w:.764,h:.92,cornerRadius:.06},{kind:"rect",x:.3,y:.16,z:5,fill:"#2b3a5e",stroke:"#3d4f7a",strokeWidth:1,w:.4,h:.62,cornerRadius:.05},{kind:"rect",x:.155,y:.72,z:6,fill:"#111111",stroke:"#555555",strokeWidth:1,w:.03,h:.12},{kind:"rect",x:.2,y:.72,z:7,fill:"#111111",stroke:"#555555",strokeWidth:1,w:.03,h:.12},{kind:"rect",x:.245,y:.72,z:8,fill:"#111111",stroke:"#555555",strokeWidth:1,w:.03,h:.12},{kind:"rect",x:.15,y:.7,z:9,fill:"#2a6fdb",stroke:"#16418a",strokeWidth:1,w:.08,h:.16,cornerRadius:.15},{kind:"rect",x:.72,y:.1,z:10,fill:"#111111",stroke:"#555555",strokeWidth:1,w:.03,h:.12},{kind:"rect",x:.765,y:.1,z:11,fill:"#111111",stroke:"#555555",strokeWidth:1,w:.03,h:.12},{kind:"rect",x:.8099999999999999,y:.1,z:12,fill:"#111111",stroke:"#555555",strokeWidth:1,w:.03,h:.12}],labels:[{text:"HENGE UBEC",x:.5,y:.3,z:13,fontSize:8,color:"#e6e6e6"},{text:"8A  MAX 12A",x:.5,y:.47,z:14,fontSize:6,color:"#f0c040"},{text:"IN 7-25.5V 2-6S",x:.5,y:.63,z:15,fontSize:5,color:"#e6e6e6"},{text:"INPUT",x:.2,y:.14,z:16,fontSize:4.5,color:"#e6e6e6"},{text:"+",x:.14,y:.29,z:17,fontSize:6,color:"#e6e6e6"},{text:"-",x:.14,y:.45,z:18,fontSize:6,color:"#e6e6e6"},{text:"5.0 6.0 7.4V",x:.2,y:.92,z:19,fontSize:4,color:"#e6e6e6"},{text:"OUTPUT",x:.8,y:.92,z:20,fontSize:4.5,color:"#e6e6e6"},{text:"EN",x:.8,y:.29,z:21,fontSize:4.5,color:"#e6e6e6"},{text:"+",x:.86,y:.29,z:22,fontSize:6,color:"#e6e6e6"},{text:"-",x:.86,y:.45,z:23,fontSize:6,color:"#e6e6e6"}],mass_g:14,electrical:{model:"regulator",inputRail:"IN+",outputRail:"OUT+",outputV:5,maxCurrentA:8,operatingV:[7,25.5]},layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0}},{id:"cytron-maker-pi-rp2040",name:"Cytron Maker Pi RP2040",description:"RP2040 robot controller: 2 DC motor channels, 4 servo ports, 7 Grove ports, 2 NeoPixels, a piezo buzzer and two programmable buttons. Runs from USB, a single-cell LiPo, or 3.6-6 V on VIN.",manufacturer:"Cytron Technologies",family:"Microcontroller",tags:["rp2040","robotics","grove","motor-driver"],package:"SMD",pinSpacing:2,voltage:"3.6-6V",partNumber:"MAKER-PI-RP2040",properties:{"Motor channels":"2 (DRV8833, 1 A continuous / 1.5 A peak each)","Motor pins":"M1A=GP8, M1B=GP9, M2A=GP10, M2B=GP11","Servo pins":"GP12, GP13, GP14, GP15",NeoPixel:"2 x WS2812B on GP18",Buttons:"GP20, GP21",Buzzer:"piezo on GP22 (mute switch on board)","Battery monitor":"GP29 (ADC3, 1:2 divider)",USB:"micro-B"},version:"0.1.3",mcu:"RP2040",pcbColor:"#6b2d8f",aspect:1.375,dimensions:{width:88,height:64},mountingHoles:[{x:.9677004446972151,y:.04090039012052364,diameter:1.5},{x:.965833078884317,y:.9562591459807291,diameter:1.5},{x:.03248719537695493,y:.9562591459807291,diameter:1.5},{x:.03248719537695493,y:.04090039012052364,diameter:1.5}],buttons:[{label:"GP20",gpio:20,x:.845,y:.588},{label:"GP21",gpio:21,x:.845,y:.674},{label:"RST",x:.463,y:.639},{label:"BOOT",x:.16,y:.706}],onboardLeds:[{kind:"neopixel",x:.049,y:.79,gpio:18,sizeMm:5},{kind:"neopixel",x:.91,y:.79,gpio:18,sizeMm:5}],connectors:[{kind:"grove",label:"GROVE 1",x:.051751408894856764,y:.6363310775756836,rotation:270,pins:[{name:"GP1",type:"io",gpio:1,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0}},{name:"GP0",type:"io",gpio:0,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"grove",label:"GROVE 2",x:.181,y:.917,pins:[{name:"GP3",type:"io",gpio:3,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0}},{name:"GP2",type:"io",gpio:2,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"grove",label:"GROVE 3",x:.341,y:.917,pins:[{name:"GP5",type:"io",gpio:5,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1}},{name:"GP4",type:"io",gpio:4,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"grove",label:"GROVE 4",x:.501,y:.917,pins:[{name:"GP17",type:"io",gpio:17,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0}},{name:"GP16",type:"io",gpio:16,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"grove",label:"GROVE 5",x:.661,y:.917,pins:[{name:"GP26",type:"io",gpio:26,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1,adc:0}},{name:"GP6",type:"io",gpio:6,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"grove",label:"GROVE 6",x:.821,y:.917,pins:[{name:"GP27",type:"io",gpio:27,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1,adc:1}},{name:"GP26",type:"io",gpio:26,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1,adc:0}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"grove",label:"GROVE 7",x:.951,y:.636,rotation:90,pins:[{name:"GP28",type:"io",gpio:28,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0}},{name:"GP7",type:"io",gpio:7,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0}},{name:"3V3",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"dupont",label:"SERVO GP12",x:.807,y:.116,pins:[{name:"GP12",type:"io",gpio:12,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:0}},{name:"V+",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"dupont",label:"SERVO GP13",x:.834,y:.116,pins:[{name:"GP13",type:"io",gpio:13,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:0}},{name:"V+",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"dupont",label:"SERVO GP14",x:.863,y:.116,pins:[{name:"GP14",type:"io",gpio:14,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1}},{name:"V+",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"dupont",label:"SERVO GP15",x:.891,y:.116,pins:[{name:"GP15",type:"io",gpio:15,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1}},{name:"V+",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"terminal",label:"MOTOR 2",x:.4257382303873698,y:.08167292531331381,pins:[{name:"GP11",type:"io",gpio:11,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1}},{name:"GP10",type:"io",gpio:10,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1}}]},{kind:"terminal",label:"MOTOR 1",x:.5893774922688803,y:.06053389485677084,pins:[{name:"GP9",type:"io",gpio:9,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:1}},{name:"GP8",type:"io",gpio:8,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:1}}]},{kind:"terminal",label:"VIN",x:.2469975280761719,y:.073,pins:[{name:"VIN",type:"pwr"},{name:"GND",type:"gnd"}]},{kind:"jst",label:"LIPO",x:.1296356144243589,y:.05348153565316492,pins:[{name:"BAT+",type:"pwr"},{name:"BAT-",type:"gnd"}]}],image:"image.png",imageLayer:{x:-.0023601342114774153,y:-.0035911474482573924,w:1,h:1},mesh:"maker-pi-rp2040-pcba.stl",meshUnits:"mm",meshOffset:[-43.89,-31.972,0],electrical:{model:"regulator",maxCurrentA:.3,inputRail:"VIN",outputRail:"3V3",outputV:3.3,dropoutV:.3},layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},headers:[],helpText:`# Cytron Maker Pi RP2040

An RP2040 board built for robots: two DC motor channels, four servo ports and
seven Grove ports, with the wiring already done. Power it from USB, a single-cell
LiPo, or 3.6–6 V into VIN — whichever you use also feeds the motors and servos.

## Motors

Two channels, each a pair of PWM pins on an on-board DRV8833. Drive one pin to go
forward and the other to go back; never both at once.

\`\`\`python
from machine import Pin, PWM

m1a, m1b = PWM(Pin(8)), PWM(Pin(9))      # MOTOR 1
m1a.freq(20_000); m1b.freq(20_000)        # 20 kHz, above hearing

m1a.duty_u16(40000); m1b.duty_u16(0)      # forward at ~60%
\`\`\`

\`M1A=GP8 · M1B=GP9 · M2A=GP10 · M2B=GP11\`. Each channel does 1 A continuously
(1.5 A for a few seconds). The four buttons beside the terminals run a motor at
full speed without any code — handy for checking your wiring.

## Servos

Four ports on \`GP12\`–\`GP15\`. The V+ rail is your power-source voltage, so check
your servo is happy with it before plugging in.

\`\`\`python
from machine import Pin, PWM
s = PWM(Pin(12)); s.freq(50)
s.duty_u16(4915)                          # ~1.5 ms, centre
\`\`\`

## Grove ports

| Port | Pin 1 | Pin 2 | Handy for |
|------|-------|-------|-----------|
| 1 | GP1 | GP0 | UART0 |
| 2 | GP3 | GP2 | I²C1 |
| 3 | GP5 | GP4 | UART1 |
| 4 | GP17 | GP16 | UART0 |
| 5 | GP26 | GP6 | analog (ADC0) |
| 6 | GP27 | GP26 | analog (ADC0/1) |
| 7 | GP28 | GP7 | analog (ADC2) |

Every port is a plain GPIO pair, so any of them will drive a digital module.
**Grove 5 and Grove 6 share GP26** — using an analog module on both at once will
not work.

All seven share one 3V3 supply with a **300 mA** total budget.

## On board

\`\`\`python
from machine import Pin, PWM
import neopixel

px = neopixel.NeoPixel(Pin(18), 2)        # the two RGB LEDs
px[0] = (0, 40, 0); px.write()

buzzer = PWM(Pin(22)); buzzer.freq(440); buzzer.duty_u16(20000)

btn = Pin(20, Pin.IN, Pin.PULL_UP)        # buttons pull LOW when pressed
\`\`\`

\`GP18\` NeoPixels ×2 · \`GP20\`/\`GP21\` buttons · \`GP22\` buzzer (there's a mute
switch next to it) · \`GP29\` reads battery voltage through a 1:2 divider.

The row of blue "DIGITAL IO STATUS" LEDs mirrors the Grove GPIOs — they light
when a pin goes high, which makes a wiring mistake visible without a meter.

## Links

- [Product page](https://www.cytron.io/p-maker-pi-rp2040-simplifying-robotics-with-raspberry-pi-rp2040)
- [Datasheet (Rev 1.2)](https://docs.google.com/document/d/1_MPn_0LGnjKLBGO9GHOnLZaqZ_zCw5cxwGwEQeUIH-U)
- [Examples on GitHub](https://github.com/CytronTechnologies/MAKER-PI-RP2040)
`},{id:"dupont-1",name:"Dupont 1-way plug",description:'Female housing on the end of a jumper wire, 2.54 mm (0.1") pitch, for header pins.',manufacturer:"Generic",family:"Connector",tags:["connector","plug","dupont"],package:"Crimp housing",pinSpacing:2.54,partNumber:"1P 2.54 mm",properties:{pitch:"2.54 mm",ways:1},version:"0.1.0",pcbColor:"#1d1d1d",aspect:1,dimensions:{width:2.54,height:2.54},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"1",label:"1",type:"io",shape:"header",x:.5,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"dupont-3",name:"Dupont 3-way plug",description:'Female housing on the end of a jumper wire, 2.54 mm (0.1") pitch, for header pins.',manufacturer:"Generic",family:"Connector",tags:["connector","plug","dupont"],package:"Crimp housing",pinSpacing:2.54,partNumber:"3P 2.54 mm",properties:{pitch:"2.54 mm",ways:3},version:"0.1.0",pcbColor:"#1d1d1d",aspect:3,dimensions:{width:7.62,height:2.54},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"1",label:"1",type:"io",shape:"header",x:.1667,y:.55},{number:2,name:"2",label:"2",type:"io",shape:"header",x:.5,y:.55},{number:3,name:"3",label:"3",type:"io",shape:"header",x:.8333,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"esp32-12f",name:"ESP32-12F",description:"esp32",manufacturer:"Espressif",family:"Microcontroller",tags:["esp32"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.1",pcbColor:"#151b1f",aspect:.5,dimensions:{width:28,height:52},shape:{kind:"rect",cornerRadius:.06},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",x:.9399349510437309,y:.14752879684943548},{name:"GND",type:"gnd",x:.9399349510437309,y:.19752879684943547},{name:"d0",type:"io",gpio:0,capabilities:["digital","pwm"],x:.06587713737053925,y:.8475287968494356},{name:"D1",type:"io",gpio:1,capabilities:["digital"],x:.06587713737053925,y:.7975287968494356},{name:"D2",type:"io",gpio:4,capabilities:["digital"],x:.06587713737053925,y:.7475287968494355},{name:"D3",type:"io",gpio:5,capabilities:["digital"],x:.06587713737053925,y:.6975287968494357},{name:"D4",type:"io",gpio:6,capabilities:["digital"],x:.06587713737053925,y:.6475287968494357},{name:"3v3",type:"pwr",x:.06587713737053925,y:.5975287968494356},{name:"GND",type:"gnd",x:.06587713737053925,y:.5475287968494356},{name:"3v3",type:"pwr",x:.9399349510437309,y:.3475287968494355},{name:"GND",type:"gnd",x:.9399349510437309,y:.3975287968494355},{name:"D5",type:"io",gpio:11,capabilities:["digital"],x:.06587713737053925,y:.4975287968494356},{name:"D6",type:"io",gpio:12,capabilities:["digital"],x:.06587713737053925,y:.44752879684943553},{name:"D7",type:"io",gpio:13,capabilities:["digital"],x:.06587713737053925,y:.39752879684943554},{name:"D8",type:"io",gpio:14,capabilities:["digital"],x:.06587713737053925,y:.3475287968494355},{name:"RX",type:"io",gpio:15,capabilities:["digital","uart"],x:.06587713737053925,y:.2975287968494355},{name:"TX",type:"io",gpio:16,capabilities:["digital","uart"],x:.06587713737053925,y:.24752879684943552},{name:"GND",type:"gnd",x:.06587713737053925,y:.1975287968494355},{name:"3v3",type:"pwr",x:.06587713737053925,y:.14752879684943548},{name:"RST",type:"other",x:.9399349510437309,y:.2475287968494355},{name:"EN",type:"other",x:.9399349510437309,y:.2975287968494355},{name:"CLK",type:"io",gpio:21,capabilities:["digital"],x:.9399349510437309,y:.44752879684943553},{name:"SD0",type:"io",gpio:22,capabilities:["digital"],x:.9399349510437309,y:.5475287968494356},{name:"CMD",type:"io",gpio:23,capabilities:["digital"],x:.9399349510437309,y:.4975287968494355},{name:"SD1",type:"io",gpio:24,capabilities:["digital"],x:.9399349510437309,y:.5975287968494356},{name:"SD2",type:"io",gpio:25,capabilities:["digital"],x:.9399349510437309,y:.6475287968494355},{name:"SD3",type:"io",gpio:26,capabilities:["digital"],x:.9399349510437309,y:.6975287968494356},{name:"RSV",type:"other",x:.9399349510437309,y:.7475287968494355},{name:"RSV",type:"other",x:.9399349510437309,y:.7975287968494356},{name:"A0",type:"io",gpio:29,capabilities:["digital"],x:.9399349510437309,y:.8475287968494356}]}],mountingHoles:[{x:.08477151694418007,y:.06443741742302389,diameter:1.4},{x:.9084908493426669,y:.06443741742302389,diameter:1.4},{x:.9084908493426669,y:.9426236320944393,diameter:1.4},{x:.08477151694418007,y:.9426236320944393,diameter:1.4}],shapes:[{kind:"rect",x:.277788114147026,y:.5437869442210477,fill:"#1c2227",stroke:"#8a8f96",strokeWidth:0,w:.45,h:.3},{kind:"rect",x:.3626108377921481,y:.1707257977653952,fill:"#1c2227",stroke:"#8a8f96",strokeWidth:0,w:.18,h:.09},{kind:"rect",x:.3474006332269236,y:0,fill:"#e8ede3",stroke:"#8a8f96",strokeWidth:0,w:.29,h:.11,z:2}],image:"image.jpg",layerVisibility:{pcb:!0,image:!1,holes:!0,pins:!0,components:!0},helpText:`# ESP32-12F

An Espressif **ESP32** module with Wi-Fi and Bluetooth built in — a 3.3 V
microcontroller you can run MicroPython on. Breadboard-friendly (2.54 mm pins),
with castellated edges and four mounting holes.

## Wiring

Key power pins (it's a **3.3 V** board):

| Pin | Purpose |
|-----|---------|
| **VCC / 3v3** | 3.3 V power in — top-right VCC, plus 3v3 pins on both edges |
| **GND** | Ground — several, on both edges |
| **EN** | Chip enable — must be **high** for the chip to run |
| **RST** | Reset |

Notable GPIO groups (from the part's pinout):

- **D0–D8** — general digital I/O (GPIO 0, 1, 4, 5, 6, 11–14); **d0** also does PWM.
- **RX / TX** (GPIO 15 / 16) — UART, also used for the REPL/serial link.
- **CLK / CMD / SD0–SD3** (GPIO 21–26) — the SD/flash bus group; avoid these for
  general I/O.
- **A0** (GPIO 29) — analogue-capable pin.
- **RSV** pins are reserved — leave them unconnected.

## Quick start

\`\`\`python
from machine import Pin
import time

led = Pin(0, Pin.OUT)      # d0
while True:
    led.value(not led.value())
    time.sleep(0.5)
\`\`\`

⚠️ **3.3 V only** — the GPIO pins are not 5 V tolerant; use a level shifter for
5 V sensors.

⚠️ **GPIO 0 is a boot-strap pin** — if it's held **low** at reset the chip enters
flashing mode, so don't tie d0 to GND.

⚠️ Bare modules have **no USB-serial chip** — you'll need a USB-UART adapter on
RX/TX (with EN pulled high) to flash MicroPython and talk to the REPL.
`},{id:"esp32-devkit",name:"ESP32 DevKit",description:"ESP32-WROOM-32 development board with 2.4GHz Wi-Fi + Bluetooth.",manufacturer:"Espressif",family:"Microcontroller",tags:["esp32","wifi","bluetooth"],package:"THT",pinSpacing:2.54,voltage:"2.3–3.6V",version:"1.0.9",mcu:"ESP32",pcbColor:"#1b2733",aspect:.42,dimensions:{width:28.5,height:52.4},headers:[{edge:"left",pins:[{name:"3V3",type:"pwr",number:1,shape:"round",rotation:180,x:.05528547911377707,y:.19869956567789382},{name:"GND",type:"gnd",number:2,shape:"round",x:.05528547911377707,y:.24806882896759133},{name:"D15",type:"io",number:3,gpio:15,capabilities:["digital","adc"],buses:{adc:3},shape:"round",x:.05528547911377707,y:.29743809225728884},{name:"D2",type:"io",number:4,gpio:2,capabilities:["digital","adc"],buses:{adc:2},shape:"round",x:.05528547911377707,y:.34680735554698633},{name:"D4",type:"io",number:5,gpio:4,capabilities:["digital","adc"],buses:{adc:1},shape:"round",x:.05528547911377707,y:.39617661883668387},{name:"RX2",type:"io",number:6,gpio:16,capabilities:["digital","pwm","uart"],signals:{uart:"RX"},buses:{uart:2,adc:0},shape:"round",x:.05528547911377707,y:.44554588212638135},{name:"TX2",type:"io",number:7,gpio:17,capabilities:["digital","pwm","uart"],signals:{uart:"TX"},buses:{uart:2},shape:"round",x:.05528547911377707,y:.49491514541607884},{name:"D5",type:"io",number:8,gpio:5,capabilities:["digital","pwm","spi"],signals:{spi:"CSn"},buses:{spi:0},shape:"round",x:.05528547911377707,y:.5442844087057763},{name:"D18",type:"io",number:9,gpio:18,capabilities:["digital","pwm","spi"],signals:{spi:"SCK"},buses:{spi:0},shape:"round",x:.05528547911377707,y:.5936536719954739},{name:"D19",type:"io",number:10,gpio:19,capabilities:["digital","pwm","spi"],signals:{spi:"RX"},buses:{spi:0},shape:"round",x:.05528547911377707,y:.6430229352851713},{name:"IO27",type:"io",number:11,gpio:27,capabilities:["digital","pwm","adc"],shape:"round",x:.05528547911377707,y:.6923921985748689},{name:"IO14",type:"io",number:12,gpio:14,capabilities:["digital","pwm","spi"],shape:"round",x:.05528547911377707,y:.7417614618645664},{name:"IO12",type:"io",number:13,gpio:12,capabilities:["digital","pwm","spi"],shape:"round",x:.05528547911377707,y:.7911307251542639},{name:"GND",type:"gnd",number:14,shape:"round",x:.05528547911377707,y:.8404999884439613},{name:"IO13",type:"io",number:15,gpio:13,capabilities:["digital","pwm","spi"],signals:{spi:"TX"},buses:{spi:0},shape:"round",rotation:180,x:.05528547911377707,y:.8898692517336589}]},{edge:"right",pins:[{name:"VIN",type:"pwr",number:30,shape:"round",rotation:0,x:.94,y:.19869956567789382},{name:"GND",type:"gnd",number:29,shape:"round",x:.94,y:.24806882896759133},{name:"D13",type:"io",number:28,gpio:13,capabilities:["digital","pwm","adc"],buses:{adc:4},shape:"round",x:.94,y:.29743809225728884},{name:"D12",type:"io",number:27,gpio:12,capabilities:["digital","pwm","adc"],buses:{adc:5},shape:"round",x:.94,y:.34680735554698633},{name:"D14",type:"io",number:26,gpio:1,capabilities:["digital","adc"],buses:{adc:6},shape:"round",x:.94,y:.39617661883668387},{name:"D27",type:"io",number:25,gpio:27,capabilities:["digital","adc"],buses:{adc:7},shape:"round",x:.94,y:.44554588212638135},{name:"D26",type:"io",number:24,gpio:26,capabilities:["digital","pwm","adc"],buses:{adc:9},shape:"round",x:.94,y:.49491514541607884},{name:"D25",type:"io",number:23,gpio:25,capabilities:["digital","pwm","adc"],buses:{adc:8},shape:"round",x:.94,y:.5442844087057763},{name:"D33",type:"io",number:22,gpio:33,capabilities:["digital","pwm","adc"],buses:{adc:5},shape:"round",x:.94,y:.5936536719954739},{name:"D32",type:"io",number:21,gpio:32,capabilities:["digital","pwm","adc"],buses:{adc:4},shape:"round",x:.94,y:.6430229352851713},{name:"D35",type:"io",number:20,gpio:135,capabilities:["digital","pwm","adc"],buses:{adc:7},shape:"round",x:.94,y:.6923921985748689},{name:"D34",type:"io",number:19,gpio:34,capabilities:["digital","pwm","adc"],buses:{adc:6},shape:"round",x:.94,y:.7417614618645664},{name:"VN",type:"io",number:18,gpio:39,capabilities:["digital","pwm","adc"],buses:{adc:3},shape:"round",x:.94,y:.7911307251542639},{name:"VP",type:"io",number:17,gpio:36,capabilities:["digital","pwm","adc"],buses:{adc:0},shape:"round",x:.94,y:.8404999884439613},{name:"EN",type:"other",number:16,shape:"round",rotation:0,x:.94,y:.8898692517336589}]}],mountingHoles:[{x:.09386489784188348,y:.05629657995792545,diameter:1.5},{x:.919667522418931,y:.05629657995792545,diameter:1.5}],ledLabel:"2",image:"image.jpg",imageLayer:{x:-.0020095022065775847,y:-.00030357641056547036,w:1,h:1},electrical:{model:"regulator",maxCurrentA:.3,terminals:{positive:"VIN",negative:"GND"},inputRail:"VIN",outputRail:"3V3",outputV:3.3,dropoutV:.03},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},onboardLeds:[{kind:"single",label:"LED",gpio:2,color:"#3b82f6",x:.651,y:.427,sizeMm:1.6}],helpText:`# ESP32 DevKit

An ESP32-WROOM-32 development board from Espressif with 2.4 GHz **Wi-Fi** and
**Bluetooth** built in. A great step up from a Pico when your project needs to
get online.

## Wiring

Key power pins:

| Pin | What it is |
|-----|------------|
| **VIN** | 5 V in (e.g. from USB) — the on-board regulator drops it to 3.3 V |
| **3V3** | 3.3 V out for sensors (the ESP32 runs at 2.3–3.6 V) |
| **GND** | ground (one on each side) |
| **EN** | enable / reset — pull low to reset the chip |

Handy GPIO groups:

- **ADC inputs**: IO32–IO36, IO39 (IO34/35/36/39 are **input-only** — no output, no pull-ups).
- **I2C** (common default): **IO21 = SDA**, **IO22 = SCL**.
- **SPI (VSPI)**: IO18 (SCK), IO19 (MISO), IO23 (MOSI), IO5 (CS).
- **UART0**: TX0 (GPIO 1) / RX0 (GPIO 3) — used by the USB REPL, leave free.
- **IO2** drives the on-board LED; PWM works on most IO pins.

## Quick start

\`\`\`python
from machine import Pin
import time

led = Pin(2, Pin.OUT)     # on-board LED on GPIO 2
while True:
    led.value(not led.value())   # toggle
    time.sleep(0.5)
\`\`\`

## Gotchas

- ⚠️ **3.3 V logic only** — 5 V on a GPIO will damage the chip. Power 5 V
  gear from VIN, but level-shift any signals coming back.
- ⚠️ **IO0 is the boot pin** — hold it low at reset to enter flashing mode;
  avoid parts that pull it low at power-up.
- ⚠️ **IO12 is a strapping pin** — if it's high at boot the board may fail to
  start; don't tie it high.
- Flash MicroPython with Snakie's **Flash firmware** button (pick the ESP32
  generic build); some boards need **IO0/BOOT** held while flashing starts.
`},{id:"grove-6axis-lsm6ds3",name:"Grove 6-Axis Accel & Gyro",description:"LSM6DS3 3-axis accelerometer + 3-axis gyroscope on a Grove I²C module.",manufacturer:"Seeed Studio",family:"Sensor",tags:["grove","seeed","imu","accelerometer","gyroscope","i2c","lsm6ds3"],package:"THT",pinSpacing:2,voltage:"3.3-5V",partNumber:"LSM6DS3",properties:{interface:"I²C (0x6A default, 0x6B with SA0 high)",measures:"acceleration (±2/4/8/16 g), angular rate (±125…2000 dps)",whoami:"register 0x0F reads 0x69"},version:"0.1.2",pcbColor:"#1b4d3e",aspect:1,dimensions:{width:20,height:20},shape:{kind:"rect",cornerRadius:2},headers:[],connectors:[{kind:"grove",variant:"i2c",label:"I2C",x:.5,y:.88,pins:[{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],shapes:[{kind:"rect",x:.04,y:.04,w:.92,h:.92,fill:"#1b4d3e",stroke:"#0f3227",strokeWidth:1,cornerRadius:3,z:0},{kind:"rect",x:.38,y:.32,w:.24,h:.24,fill:"#1c2227",stroke:"#454b52",strokeWidth:1,cornerRadius:1,z:1}],labels:[{text:"LSM6DS3",x:.5,y:.19,fontSize:6,color:"#cfe8dc",z:2}],mountingHoles:[{x:.12,y:.5,diameter:2},{x:.88,y:.5,diameter:2}],i2cAddresses:[106,107],library:{module:"lsm6ds3"},drivers:[{source:"module:lsm6ds3",target:"lib/lsm6ds3.py",label:"LSM6DS3 IMU driver"}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0},helpText:`# Grove 6-Axis Accelerometer & Gyroscope

An **LSM6DS3** — 3-axis accelerometer plus 3-axis gyroscope — on a Grove I²C
module. Plug it into any Grove **I²C** port.

## Address

The silk says \`0x6A\`, which is the address with \`SA0\` low. Most units ship with
\`SA0\` pulled **high**, so they answer on **\`0x6B\`**. Check both.

\`WHO_AM_I\` (register \`0x0F\`) returns **\`0x69\`** on a healthy LSM6DS3. If the
device ACKs its address but \`WHO_AM_I\` reads \`0xFF\`, that's a marginal Grove
cable, not a dead sensor — reseat it.

> **Which pins?** The Grove I²C port is \`D4\`/\`D5\` on every XIAO, but the GPIO
> numbers behind those silk names are board-specific — a XIAO **RP2040/RP2350**
> is \`sda=Pin(6), scl=Pin(7)\`, a XIAO **ESP32-S3** is \`sda=Pin(5), scl=Pin(6)\`.
> Get it wrong and nothing answers: there is no error, just an empty \`scan()\`.

\`\`\`python
from machine import Pin, I2C
i2c = I2C(1, sda=Pin(5), scl=Pin(6), freq=400_000)   # XIAO ESP32-S3

addr = next((a for a in (0x6B, 0x6A) if a in i2c.scan()), None)
print("IMU at", hex(addr), "who_am_i", hex(i2c.readfrom_mem(addr, 0x0F, 1)[0]))
\`\`\`

## Reading it

The sensor powers up asleep — you must set an output data rate before either
sensor returns anything but zeros.

\`\`\`python
i2c.writeto_mem(addr, 0x10, b"\\x40")   # CTRL1_XL: accel 104 Hz, +/-2 g
i2c.writeto_mem(addr, 0x11, b"\\x40")   # CTRL2_G:  gyro  104 Hz, 245 dps

def s16(lo, hi):
    v = lo | (hi << 8)
    return v - 65536 if v & 0x8000 else v

d = i2c.readfrom_mem(addr, 0x28, 6)    # OUTX_L_XL .. OUTZ_H_XL
ax, ay, az = (s16(d[i], d[i + 1]) * 0.000061 for i in (0, 2, 4))   # g
g = i2c.readfrom_mem(addr, 0x22, 6)    # OUTX_L_G .. OUTZ_H_G
gx, gy, gz = (s16(g[i], g[i + 1]) * 0.00875 for i in (0, 2, 4))    # dps
\`\`\`

Scale factors are for the ranges set above: **0.061 mg/LSB** at ±2 g and
**8.75 mdps/LSB** at 245 dps. Change the range and the factor changes with it.

## Gyro drift

The gyro has a constant bias — leave the board still and it will still report a
few tenths of a degree per second. Average a few hundred samples at startup while
the robot is stationary and subtract that offset, or any heading you integrate
will wander.

## Mounted on its side?

The tilt maths assumes the module lies **flat, component face up**. A chassis
rarely allows that, and a module on its edge reports gravity on Y instead of Z —
which shows up as a permanent ~90° roll, and sends rotations to the wrong axis of
the IMU panel. Nothing is broken; the sensor is simply rotated.

Tell the driver how it is mounted and every reading arrives in the board's frame:

\`\`\`python
imu = LSM6DS3(i2c, addr=0x6B, axes=('x', 'z', '-y'))   # module on its edge
\`\`\`

### Working the map out

Hold the board still, as mounted, and ask:

\`\`\`python
print(lsm6ds3.axes_for_resting(imu.accel()))     # -> ('x', 'z', '-y')
\`\`\`

Gravity fixes which way is **up**, and that is all it can fix — rotating about
vertical leaves the reading identical, which is the same reason yaw is
unobservable. So a single reading gets roll and pitch upright but has to guess the
remaining quarter-turn: guess wrong and tilting the nose up still reads as roll.

A wrong guess there is what **"roll and pitch are swapped"** looks like: tilt the
nose up and it reads as roll. Four right-handed maps fit any resting reading —
they differ only by that quarter-turn — so don't try the other three by hand.

A second pose settles it. Take one reading level, then one with the robot's
**forward** direction pointing at the floor:

\`\`\`python
from lsm6ds3 import LSM6DS3, axes_from_two

imu = LSM6DS3(i2c, addr=0x6A)          # no axes= — calibration needs the raw frame

input("hold the robot LEVEL, then press Enter")
level = imu.raw_accel()
input("now point its NOSE at the floor, then press Enter")
nose = imu.raw_accel()

print("axes =", axes_from_two(level, nose))
\`\`\`

Use \`raw_accel()\`, not \`accel()\`. A reading that has already been through an
\`axes\` map yields a map relative to that one — it looks like it worked, and is
wrong by exactly the correction already in force.

A mirrored (left-handed) map is refused rather than used: it puts gravity exactly
where you want it, so it looks right on a stationary board, and then turns every
rotation backwards.

## Yaw always reads 0

This is a **6-axis** part — accelerometer + gyroscope, no magnetometer. Roll and
pitch come from where gravity sits, but rotating about the gravity vector doesn't
change gravity, so yaw cannot be measured at all. It is not a calibration problem.
For a real heading you need a 9-axis part (\`icm20948\`, \`bno055\`) or gyro
integration, which drifts.
`},{id:"grove-button",name:"Grove Button",description:"Momentary push-button on a Grove digital module — reads HIGH while pressed.",manufacturer:"Seeed Studio",family:"Input",tags:["grove","seeed","button","switch","digital"],package:"THT",pinSpacing:2,voltage:"3.3-5V",partNumber:"111020000",properties:{interface:"digital (HIGH while pressed)",type:"momentary, normally open"},version:"0.1.0",pcbColor:"#1b4d3e",aspect:1,dimensions:{width:20,height:20},shape:{kind:"rect",cornerRadius:2},headers:[],connectors:[{kind:"grove",variant:"digital",label:"SIG",x:.5,y:.88,pins:[{name:"SIG",type:"io",capabilities:["digital"]},{name:"NC",type:"other"},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],buttons:[{x:.5,y:.42,label:"BTN"}],shapes:[{kind:"rect",x:.04,y:.04,w:.92,h:.92,fill:"#1b4d3e",stroke:"#0f3227",strokeWidth:1,cornerRadius:3,z:0}],mountingHoles:[{x:.12,y:.5,diameter:2},{x:.88,y:.5,diameter:2}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0}},{id:"grove-buzzer",name:"Grove Buzzer",description:"Piezo buzzer on a Grove digital module — drive it with PWM for tones.",manufacturer:"Seeed Studio",family:"Output",tags:["grove","seeed","buzzer","piezo","sound","pwm"],package:"THT",pinSpacing:2,voltage:"3.3-5V",partNumber:"107020000",properties:{interface:"digital / PWM (drive the pin to sound it)",type:"magnetic buzzer"},version:"0.1.1",pcbColor:"#1b4d3e",aspect:1,dimensions:{width:20,height:20},shape:{kind:"rect",cornerRadius:2},headers:[],connectors:[{kind:"grove",variant:"digital",label:"SIG",x:.5,y:.88,pins:[{name:"SIG",type:"io",capabilities:["digital","pwm"]},{name:"NC",type:"other"},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],shapes:[{kind:"rect",x:.04,y:.04,w:.92,h:.92,fill:"#1b4d3e",stroke:"#0f3227",strokeWidth:1,cornerRadius:3,z:0},{kind:"circle",x:.24,y:.18,w:.52,h:.52,fill:"#1a1d21",stroke:"#0b0d10",strokeWidth:1,z:1},{kind:"circle",x:.46,y:.4,w:.08,h:.08,fill:"#4a4f56",stroke:"none",strokeWidth:0,z:2}],mountingHoles:[{x:.12,y:.5,diameter:2},{x:.88,y:.5,diameter:2}],library:{module:"buzzer"},drivers:[{source:"module:buzzer",target:"lib/buzzer.py",label:"Buzzer driver (tones and tunes)"}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0}},{id:"grove-i2c-motor-tb6612",name:"Grove I²C Motor Driver (TB6612FNG)",description:"Dual DC / single stepper motor driver on a Grove I²C module, command-driven via an onboard MCU.",manufacturer:"Seeed Studio",family:"Motor",tags:["grove","seeed","motor","driver","i2c","tb6612"],package:"THT",pinSpacing:2,voltage:"4.5-13.5V",partNumber:"TB6612FNG",properties:{interface:"I²C (0x14 default, settable 0x01–0x7F)",channels:"2 DC motors, or 1 stepper",current:"1.2 A continuous per channel"},version:"0.1.2",pcbColor:"#1b4d3e",aspect:1.333,dimensions:{width:40,height:30},shape:{kind:"rect",cornerRadius:2},headers:[{edge:"top",pins:[{number:1,name:"VM",label:"VM",type:"pwr",shape:"header",x:.12,y:.12},{number:2,name:"GND",label:"GND",type:"gnd",shape:"header",x:.3,y:.12},{number:3,name:"A1",label:"A1",type:"other",shape:"header",x:.55,y:.12},{number:4,name:"A2",label:"A2",type:"other",shape:"header",x:.73,y:.12},{number:5,name:"B1",label:"B1",type:"other",shape:"header",x:.55,y:.88},{number:6,name:"B2",label:"B2",type:"other",shape:"header",x:.73,y:.88}]}],connectors:[{kind:"grove",variant:"i2c",label:"I2C",x:.18,y:.62,pins:[{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],shapes:[{kind:"rect",x:.03,y:.04,w:.94,h:.92,fill:"#1b4d3e",stroke:"#0f3227",strokeWidth:1,cornerRadius:3,z:0},{kind:"rect",x:.42,y:.38,w:.26,h:.2,fill:"#1c2227",stroke:"#454b52",strokeWidth:1,cornerRadius:1,z:1},{kind:"rect",x:.74,y:.4,w:.17,h:.17,fill:"#1c2227",stroke:"#454b52",strokeWidth:1,cornerRadius:1,z:1},{kind:"rect",x:.06,y:.04,w:.3,h:.16,fill:"#2f6fb3",stroke:"#1d4874",strokeWidth:1,cornerRadius:1,z:1},{kind:"rect",x:.5,y:.04,w:.3,h:.16,fill:"#2f6fb3",stroke:"#1d4874",strokeWidth:1,cornerRadius:1,z:1},{kind:"rect",x:.5,y:.8,w:.3,h:.16,fill:"#2f6fb3",stroke:"#1d4874",strokeWidth:1,cornerRadius:1,z:1}],labels:[{text:"TB6612FNG",x:.55,y:.66,fontSize:6,color:"#cfe8dc",z:2}],i2cAddresses:[20],library:{module:"tb6612"},drivers:[{source:"module:tb6612",target:"lib/tb6612.py",label:"TB6612 motor driver"}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0},helpText:`# Grove I²C Motor Driver (TB6612FNG)

Drives **two DC motors** or **one stepper** from a Grove I²C port. A TB6612FNG
H-bridge does the switching; an onboard MCU takes the I²C commands.

## Address

**\`0x14\` as shipped**, but the address is settable anywhere in \`0x01–0x7F\` and is
stored on the module — so a second-hand or reconfigured unit can turn up anywhere
on the bus. If a scan shows an address you can't account for, this is often it.

## It is command-driven, not register-mapped

This is the part that catches people out. You **write command bytes**; you don't
read or write registers. Probing it with a register read returns \`0xFF\` and looks
like a dead device even when it's working perfectly.

| Command | Bytes |
|---|---|
| Wake (not-standby) | \`[0x05, 0x00]\` |
| Standby | \`[0x04, 0x00]\` |
| Run clockwise | \`[0x02, channel, speed]\` |
| Run counter-clockwise | \`[0x03, channel, speed]\` |
| Stop (coast) | \`[0x01, channel]\` |
| Brake | \`[0x00, channel]\` |

\`channel\` is \`0\` for motor A, \`1\` for motor B. \`speed\` is \`0–255\`.

> **Which pins?** The Grove I²C port is \`D4\`/\`D5\` on every XIAO, but the GPIO
> numbers behind those silk names are board-specific — a XIAO **RP2040/RP2350**
> is \`sda=Pin(6), scl=Pin(7)\`, a XIAO **ESP32-S3** is \`sda=Pin(5), scl=Pin(6)\`.
> Get it wrong and nothing answers: there is no error, just an empty \`scan()\`.

\`\`\`python
from machine import Pin, I2C
import time

i2c = I2C(1, sda=Pin(5), scl=Pin(6), freq=100_000)   # XIAO ESP32-S3
MOTOR = 0x14                       # or wherever yours scanned

def motor(ch, speed):              # speed -255..255
    cmd = 0x02 if speed >= 0 else 0x03
    i2c.writeto(MOTOR, bytes([cmd, ch, min(255, abs(speed))]))

i2c.writeto(MOTOR, bytes([0x05, 0x00]))   # wake it first, or nothing moves
motor(0, 200)
time.sleep(1)
i2c.writeto(MOTOR, bytes([0x01, 0]))      # stop
\`\`\`

**Wake it before driving.** The module boots in standby and silently ignores run
commands until it gets \`[0x05, 0x00]\`.

## Power

Motor supply goes to the \`VM\` / \`GND\` screw terminals — **4.5 V to 13.5 V**, and
it must be a supply that can deliver the stall current of both motors. Don't try
to run motors off the Grove port's \`VCC\`: that's logic power, and browning it out
resets the microcontroller mid-drive.

Continuous current is **1.2 A per channel**. Small geared motors (N20 and
similar) are comfortably inside that; anything larger needs a different driver.
`},{id:"grove-led-bar",name:"Grove LED Bar",description:"10-segment LED bargraph driven by an MY9221 over a 2-wire clock/data interface.",manufacturer:"Seeed Studio",family:"Output",tags:["grove","seeed","led","bargraph","my9221","digital"],package:"THT",pinSpacing:2,voltage:"3.3-5V",partNumber:"MY9221",properties:{interface:"2-wire (clock + data), NOT I²C",segments:"10 (green x8, then orange, then red on v2)"},version:"0.1.2",pcbColor:"#1b4d3e",aspect:3.05,dimensions:{width:61,height:20},shape:{kind:"rect",cornerRadius:2},headers:[],connectors:[{kind:"grove",variant:"digital",label:"DCKI/DI",x:.1,y:.5,rotation:90,pins:[{name:"DCKI",type:"io",capabilities:["digital"]},{name:"DI",type:"io",capabilities:["digital"]},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],shapes:[{kind:"rect",x:.01,y:.04,w:.98,h:.92,fill:"#1b4d3e",stroke:"#0f3227",strokeWidth:1,cornerRadius:3,z:0},{kind:"rect",x:.21,y:.66,w:.12,h:.22,fill:"#1c2227",stroke:"#454b52",strokeWidth:1,cornerRadius:1,z:1}],labels:[{text:"LED BAR",x:.6,y:.86,fontSize:5,color:"#cfe8dc",z:3}],onboardLeds:[{kind:"single",label:"1",x:.24,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"2",x:.31,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"3",x:.38,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"4",x:.45,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"5",x:.52,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"6",x:.59,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"7",x:.66,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"8",x:.73,y:.36,color:"#3ec46d",sizeMm:2.5},{kind:"single",label:"9",x:.8,y:.36,color:"#e8a33d",sizeMm:2.5},{kind:"single",label:"10",x:.87,y:.36,color:"#e0483d",sizeMm:2.5}],library:{module:"my9221"},drivers:[{source:"module:my9221",target:"lib/my9221.py",label:"MY9221 LED bar driver"}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0},helpText:`# Grove LED Bar

Ten LED segments — eight green, then orange, then red — driven by an **MY9221**
LED driver over a 2-wire clock/data interface on a Grove **digital** port.

## Not I²C

Despite having two signal lines, this is **not** an I²C device and will never
appear in an \`i2c.scan()\`. It's a shift-register-style protocol: you clock 16 bits
of command followed by 12 bits per channel, latching at the end.

**Contact 1 is the clock (\`DCKI\`), contact 2 is the data (\`DI\`).** Swapping them
is the usual reason a freshly wired bar lights nothing at all — there's no
acknowledgement to tell you it's backwards.

## Driving it

\`\`\`python
from machine import Pin

class LedBar:
    def __init__(self, clk, data):
        self.clk = Pin(clk, Pin.OUT)
        self.dat = Pin(data, Pin.OUT)
        self._state = 0

    def _send16(self, bits):
        for i in range(15, -1, -1):
            self.dat.value((bits >> i) & 1)
            self.clk.value(not self.clk.value())   # MY9221 clocks on each edge

    def _latch(self):
        self.dat.low()
        for _ in range(4):
            self.dat.high()
            self.dat.low()

    def level(self, n):
        """Light the first n of 10 segments."""
        self._send16(0x0000)                       # command: 8-bit grayscale
        for i in range(12):
            self._send16(0xFF if i < n else 0x00)
        self._latch()

bar = LedBar(clk=26, data=27)
bar.level(7)
\`\`\`

Twelve channels are clocked out even though only ten are populated — the MY9221
drives 12 and the last two go nowhere.

## Using it as a gauge

The colour run is deliberate: eight green, one orange, one red. It reads
naturally as a **level with a warning zone at the top**, so it suits distance,
battery state or a control-loop error far better than it suits a progress bar.
`},{id:"grove-red-led",name:"Grove Red LED",description:"5 mm red LED in a swappable holder on a Grove digital module, with an on-board trimmer for brightness.",manufacturer:"Seeed Studio",family:"Output",tags:["grove","seeed","led","indicator","digital","pwm"],package:"THT",pinSpacing:2,voltage:"3.3-5V",partNumber:"104030005",properties:{interface:"digital (HIGH lights it) — or PWM for brightness",led:"5 mm red, plugged into a holder rather than soldered",brightness:"on-board trimmer (R2) sets the series resistance"},version:"0.1.3",pcbColor:"#1e4a72",aspect:1,dimensions:{width:24,height:20},shape:{kind:"rect",cornerRadiusMm:1.5},mountingHoles:[{x:.07938733418782551,y:.501978515625,diameter:1},{x:.9184126790364583,y:.501978515625,diameter:1}],labels:[{text:"+",x:.05,y:.94,z:3,fontSize:7,color:"#cfe0f0"}],onboardLeds:[{kind:"single",x:.23857162475585936,y:.7822380371093751,z:3000001,color:"#d53f3f",sizeMm:5}],connectors:[{kind:"grove",variant:"digital",label:"J1",x:.505,y:.163,pins:[{name:"SIG",type:"io",capabilities:["digital","pwm"]},{name:"NC",type:"other"},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],ledLabel:"LED",image:"image.png",imageLayer:{x:-.00028734842936198324,y:-.0007436523437499565,w:1,h:1},rear:{image:"rear.png"},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},headers:[],helpText:`# Grove Red LED

A 5 mm red LED on a Grove **digital** port. Drive the \`SIG\` contact high to light
it — there's nothing to talk to and no driver to install, so it's the quickest
way to get something visible out of a fresh board.

## The trimmer is the first thing to check

\`R2\` is an on-board potentiometer in series with the LED, and it ships part-way
round. If the LED looks dim, or stays dark on a 3.3 V board while it works fine
on 5 V, **turn R2 before you doubt the code** — it's setting the current, and at
one end of its travel there isn't enough left to light anything.

That trimmer is also what lets the module take a wide range of supply voltages
without you soldering a different resistor each time.

## The LED is in a holder, not soldered

It plugs into a two-pin holder, so you can pull the red one out and drop in any
5 mm LED you like — the module is sold as red, green, blue, white and purple and
they are otherwise the same board. The **long leg is the anode** and goes in the
hole nearest the \`+\` on the silk. In backwards, it simply never lights.

## Wiring

| Grove contact | Colour | Board pin |
|---------------|--------|-----------|
| SIG | yellow | any GPIO |
| NC | white | — (not connected) |
| VCC | red | 3V3 or 5V |
| GND | black | GND |

## MicroPython

On and off — \`machine.Pin\` is built in, so there's nothing to install:

\`\`\`python
from machine import Pin
from time import sleep

led = Pin(16, Pin.OUT)

while True:
    led.toggle()
    sleep(0.5)
\`\`\`

Because \`SIG\` is just a GPIO, PWM gives you brightness in software as well as at
the trimmer:

\`\`\`python
from machine import Pin, PWM
from time import sleep_ms

led = PWM(Pin(16))
led.freq(1000)

while True:                       # breathe
    for duty in list(range(0, 65535, 1024)) + list(range(65535, 0, -1024)):
        led.duty_u16(duty)
        sleep_ms(8)
\`\`\`

The trimmer sets the *ceiling*; the duty cycle scales what's underneath it. Wind
R2 up to full first if a fade looks like it stops short of bright.

## Links

- [Product page](https://www.seeedstudio.com/Grove-Red-LED.html) (SKU 104030005)
- [Seeed wiki](https://wiki.seeedstudio.com/Grove-Red_LED/)
`},{id:"grove-ultrasonic-ranger",name:"Grove Ultrasonic Ranger",description:"Ultrasonic distance sensor on a Grove digital module — trigger and echo share ONE pin.",manufacturer:"Seeed Studio",family:"Sensor",tags:["grove","seeed","ultrasonic","distance","range","digital"],package:"THT",pinSpacing:2,voltage:"3.2-5.2V",partNumber:"101020010",properties:{interface:"single-wire digital (trigger and echo on the same pin)",range:"2 cm – 350 cm",angle:"15°"},version:"0.1.3",pcbColor:"#1b4d3e",aspect:2.15,dimensions:{width:43,height:20},shape:{kind:"rect",cornerRadius:.5},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",group:"grp-h1y6izd",x:.07642377217610677,y:.22590529123942055},{name:"GND",type:"gnd",group:"grp-h1y6izd",x:.07642377217610677,y:.3696359464857313},{name:"P2",type:"io",group:"grp-h1y6izd",gpio:2,capabilities:["digital"],x:.07642377217610677,y:.5133666017320421},{name:"P3",type:"io",group:"grp-h1y6izd",gpio:3,capabilities:["digital"],x:.07642377217610677,y:.6570972569783529}]}],shapes:[{kind:"rect",x:.02,y:.04,z:0,fill:"#1b4d3e",stroke:"#0f3227",strokeWidth:1,w:.96,h:.92,cornerRadius:3},{kind:"circle",x:.36,y:.13,z:1,fill:"#8f9399",stroke:"#5c6066",strokeWidth:1,r:.1},{kind:"circle",x:.68,y:.13,z:1,fill:"#8f9399",stroke:"#5c6066",strokeWidth:1,r:.1}],labels:[{text:"ULTRASONIC",x:.3,y:.88,z:2,fontSize:5,color:"#cfe8dc"}],groups:[{id:"grp-h1y6izd",name:"grove",housing:{kind:"grove",x:.07642377217610677,y:.4415012741088867,rotation:90}}],library:{module:"grove_ultrasonic"},drivers:[{source:"module:grove-ultrasonic",target:"lib/grove_ultrasonic.py",label:"Grove ultrasonic driver"}],layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0},helpText:`# Grove Ultrasonic Ranger

Ultrasonic time-of-flight distance sensor, 2 cm to 350 cm, on a Grove **digital**
port.

## One wire does both jobs

This is the important difference from an HC-SR04: the Grove Ultrasonic Ranger has
a **single \`SIG\` line that is both trigger and echo**. You pulse the pin as an
output, then immediately flip it to an input and time the reply. HC-SR04 code
with separate \`TRIG\` and \`ECHO\` pins will not work here, and the two parts are
not interchangeable.

\`\`\`python
from machine import Pin, time_pulse_us
import time

SIG = 26            # whichever GPIO the Grove digital port lands on

def distance_cm():
    p = Pin(SIG, Pin.OUT)
    p.low();  time.sleep_us(2)
    p.high(); time.sleep_us(10)
    p.low()
    p = Pin(SIG, Pin.IN)                 # same pin, now listening
    us = time_pulse_us(p, 1, 30000)      # 30 ms ~= 5 m of flight time
    return -1 if us < 0 else (us / 29.1) / 2
\`\`\`

\`time_pulse_us\` returns a negative value on timeout — treat that as "nothing in
range" rather than letting it become a bogus distance.

## Making the readings usable

- **Don't poll faster than ~20 Hz.** Echoes from the previous ping are still
  bouncing around; you'll read the last one.
- **Take a median of 3.** Single ultrasonic readings drop out regularly against
  soft or angled surfaces. A median kills the outliers without the lag of an
  average.
- **Soft things are invisible.** Curtains, cushions and cats absorb the ping. A
  clean "no reading" is not the same as "nothing there".
- The beam is a **15° cone**, not a ray — it sees the nearest thing anywhere in
  that cone, which is usually the floor if you mount it pointing slightly down.
`},{id:"hc-sr04",name:"HC SR04",description:"Ultrasonic Range finder",manufacturer:"Generic",family:"Sensor",tags:["ultrasonic"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.3.1",pcbColor:"#0f5a2e",aspect:.5,dimensions:{width:45.5,height:25.5},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",number:1,shape:"round",x:.4149715423583984,y:.7503878574745328},{name:"GND",type:"gnd",number:4,shape:"round",x:.581638209025065,y:.7503878574745328},{name:"Echo",type:"io",number:3,shape:"round",x:.5260826534695094,y:.7503878574745328},{name:"Trigger",type:"io",number:2,shape:"round",x:.4736985524495443,y:.7503878574745328}]}],mountingHoles:[{x:.02587921142578125,y:.044937560636233706,diameter:1},{x:.02587921142578125,y:.7474125302383324,diameter:1},{x:.9749016316731771,y:.044937560636233706,diameter:1},{x:.9749016316731771,y:.7474125302383324,diameter:1}],shapes:[{kind:"circle",x:.20885139465332034,y:.4025821591046901,fill:"#1c2227",stroke:"#cbd6e5",strokeWidth:6,r:.17,z:1},{kind:"circle",x:.7976315307617187,y:.3995573894027012,fill:"#1c2227",stroke:"#cbd6e5",strokeWidth:6,r:.17,z:2},{kind:"rect",x:0,y:0,fill:"#0a3b70",stroke:"#8a8f96",strokeWidth:0,w:1,h:.79,z:0}],labels:[{text:"HC-SR04",x:.5054370625813797,y:.2813324473262613,fontSize:13,z:3}],image:"image.png",imageLayer:{x:-.18143107732137054,y:-.6675152900795533,w:1.3283409690856933,h:2.3701770232705512},library:{module:"hcsr04"},drivers:[{source:"module:hcsr04",target:"lib/hcsr04.py",label:"HC-SR04 ultrasonic driver"}],mesh:"model.stl",meshUnits:"mm",meshOffset:[0,2.5,3.5],mass_g:8.5,electrical:{model:"consumer",maxCurrentA:.02,currentDrawA:.015,stallCurrentA:.015,terminals:{positive:"VCC",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!1},sockets3d:{size:[45,26,16.5],sockets:[{id:"pin-vcc",point:[-3,-13,-7.75],normal:[0,-1,0],connector:"pin",name:"VCC",port:"header-1",pin:"VCC"},{id:"pin-trigger",point:[-1,-13,-7.75],normal:[0,-1,0],connector:"pin",name:"Trigger",port:"header-1",pin:"Trigger"},{id:"pin-echo",point:[1,-13,-7.75],normal:[0,-1,0],connector:"pin",name:"Echo",port:"header-1",pin:"Echo"},{id:"pin-gnd",point:[3,-13,-7.75],normal:[0,-1,0],connector:"pin",name:"GND",port:"header-1",pin:"GND"}]},helpText:`# HC-SR04 Ultrasonic Range Finder

An ultrasonic distance sensor: it pings a short burst of sound from one
transducer and times the echo back into the other. Good for roughly 2 cm–4 m —
obstacle avoidance, parking sensors, level gauges.

## Wiring

| Pin | Connect to |
|---------|------------|
| VCC | 3V3 (see ⚠️ below) |
| Trigger | any GPIO (e.g. **GP1**) |
| Echo | any GPIO (e.g. **GP0**) |
| GND | GND |

⚠️ Classic HC-SR04 boards are **5 V** parts. If yours is a 3.3 V variant (like
this one) wire VCC to **3V3** and you're done. If it needs 5 V, power it from
**VBUS/5 V** and put a **voltage divider** (e.g. 1 kΩ / 2 kΩ) on **Echo** — a
5 V echo pulse straight into a Pico GPIO can damage the pin.

## Quick start

\`\`\`python
import machine
import time
from machine import Pin

trig = Pin(1, Pin.OUT)          # Trigger on GP1
echo = Pin(0, Pin.IN)           # Echo on GP0

def distance_cm():
    trig.low(); time.sleep_us(2)
    trig.high(); time.sleep_us(10)   # 10 µs ping
    trig.low()
    us = machine.time_pulse_us(echo, 1, 30000)  # wait for the echo
    return us * 0.0343 / 2           # speed of sound, there and back

while True:
    print(round(distance_cm(), 1), "cm")
    time.sleep(0.2)
\`\`\`

## Tips

- **-1 or -2 readings** → \`time_pulse_us\` timed out: nothing in range (>4 m),
  or Trigger/Echo swapped.
- Soft or angled surfaces scatter the ping — readings get flaky; average a few
  samples for a steadier number.
- Leave ~60 ms between pings so a late echo doesn't bleed into the next reading.

## 3-D model

The model shown in the Robot View is the **HC-SR04** from the
[FreeCAD-library](https://github.com/FreeCAD/FreeCAD-library) (Electronics
Parts → Ultrasonic Sensors; CC-BY 3.0, credited to its contributors in that
repository's history). It is real-size in millimetres: the 45 × 20 mm board with
its two Ø16 mm transducers standing 11 mm proud of it and the right-angle header
pins hanging 3.5 mm below. The part carries the \`meshOffset\` that centres it and
rests those pins on the ground plane; the file itself is untouched. The STEP and
FreeCAD originals live in the same repository if you want to edit it.
`},{id:"icm20948",name:"ICM20948 Breakout",description:"9-DoF IMU — 3-axis accel + gyro + magnetometer, I²C.",manufacturer:"Pimoroni",family:"Sensor",tags:["sensor","i2c","imu","accelerometer","gyroscope","magnetometer"],package:"THT",pinSpacing:2.54,voltage:"3-5V",partNumber:"ICM-20948",properties:{accelerometer:"±2/4/8/16 g",gyroscope:"±250/500/1000/2000 dps",magnetometer:"±4900 µT (AK09916)",interface:"I²C 0x68 / 0x69"},version:"0.1.0",pcbColor:"#1b1b1b",aspect:1,dimensions:{width:19,height:19},shape:{kind:"rect",cornerRadius:2},headers:[{edge:"bottom",pins:[{number:1,name:"3-5V",label:"3-5V",type:"pwr",shape:"header",x:.1,y:.9},{number:2,name:"SDA",label:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.3,y:.9},{number:3,name:"SCL",label:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.5,y:.9},{number:4,name:"INT",label:"INT",type:"io",shape:"header",x:.7,y:.9},{number:5,name:"GND",label:"GND",type:"gnd",shape:"header",x:.9,y:.9}]}],shapes:[{kind:"rect",x:0,y:.36,w:.06,h:.28,fill:"#e6e6e6",stroke:"#9a9a9a",strokeWidth:1,cornerRadius:1,z:0},{kind:"rect",x:.94,y:.36,w:.06,h:.28,fill:"#e6e6e6",stroke:"#9a9a9a",strokeWidth:1,cornerRadius:1,z:1},{kind:"rect",x:.39,y:.4,w:.22,h:.22,fill:"#3a3a3a",stroke:"#111111",strokeWidth:1,cornerRadius:1,z:2},{kind:"circle",x:.42,y:.43,r:.02,fill:"#c9c9c9",z:3}],labels:[{text:"ICM20948",x:.5,y:.22,fontSize:9,color:"#ffffff",z:4}],i2cAddresses:[104,105],library:{module:"icm20948"},drivers:[{source:"icm20948.py",target:"lib/icm20948.py",label:"ICM20948 driver"}],layerVisibility:{pcb:!0,image:!1,holes:!0,pins:!0,components:!0},helpText:`---
kevsrobots: https://www.kevsrobots.com/learn/parts/icm20948/
example: icm20948_read.py
---
# ICM20948 9-DoF Motion Sensor

A Pimoroni breakout for the TDK InvenSense **ICM-20948** — a 3-axis
accelerometer, 3-axis gyroscope and 3-axis magnetometer (via an on-board
AK09916) in one tiny I²C package. Nine degrees of freedom for motion sensing,
tilt, orientation and compass heading. Runs at **3.3 V or 5 V**, so it's happy
on a Pico, an ESP32, or a Raspberry Pi.

## Wiring

| Pin | Connect to |
|------|-----------|
| **3-5V** | 3V3 (or 5V) |
| **GND** | GND |
| **SDA** | your I²C **SDA** GPIO |
| **SCL** | your I²C **SCL** GPIO |
| **INT** | *optional* — a GPIO, for the data-ready interrupt |

Default I²C address is **0x68** (**0x69** if you cut the address trace) — the
driver **auto-detects** either, so you don't have to pass one. The magnetometer
lives on the ICM-20948's internal aux bus at 0x0C — the driver reaches it for
you, so there's nothing extra to wire.

## Quick start

\`\`\`python
from machine import I2C, Pin
from icm20948 import ICM20948
import time

i2c = I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000)
imu = ICM20948(i2c)               # addr=0x69 if the address trace is cut

while True:
    ax, ay, az = imu.read_accel()  # g
    gx, gy, gz = imu.read_gyro()   # degrees / second
    mx, my, mz = imu.read_mag()    # microtesla (µT)
    print("accel g   ", ax, ay, az)
    print("gyro dps  ", gx, gy, gz)
    print("mag  uT   ", mx, my, mz)
    print("-")
    time.sleep(0.5)
\`\`\`

## Live 3-D attitude (IMU instrument)

Hand the IMU to \`inst.watch()\` and the **IMU** instrument lights up with a live
3-D attitude view — roll/pitch from the accelerometer, heading from the mag. No
trig on your side:

\`\`\`python
import instruments as inst
inst.start()
inst.watch(imu=imu)          # → the IMU instrument appears in the dock
while True:
    inst.update()            # streams orientation each loop
    time.sleep(0.05)
\`\`\`

## API cheatsheet

\`\`\`text
ICM20948(i2c, addr=0x68)            # 0x69 if the address trace is cut
read_accel()      -> (x, y, z)      # acceleration in g
read_gyro()       -> (x, y, z)      # angular rate in degrees/second
read_mag()        -> (x, y, z)      # magnetic field in microtesla (µT)
read_accel_gyro() -> (ax..az, gx..gz)   # both in one I²C burst
set_accel_full_scale(g=16)          # 2 / 4 / 8 / 16 g
set_gyro_full_scale(dps=250)        # 250 / 500 / 1000 / 2000 dps
who_am_i()        -> 0xEA           # health check
mag_supported                       # True if the AK09916 was found
\`\`\`

## Notes

- The ICM-20948 pages its registers into four **user banks**; the driver
  switches banks automatically, so you just call the read methods.
- \`read_mag()\` reads the **continuously-streamed** AK09916 data (the driver sets
  it to 100 Hz and streams it into the ICM's registers via the aux-I²C master).
  If the magnetometer wasn't detected at start-up, \`mag_supported\` is \`False\`
  and \`read_mag()\` raises — accel + gyro keep working (6-DoF).
- A flat, still board reads roughly **1 g on the Z axis** and ~**0 dps** on the
  gyro — a quick sanity check that everything is wired up.
- **\`OSError: [Errno 5] EIO\`** — the driver tells the two cases apart:
  - *"not found at 0x68/0x69"* → nothing on the bus; check SDA/SCL/3V3/GND and
    \`print(i2c.scan())\` (the ICM shows as **104**/0x68 or **105**/0x69). Pass
    \`Pin(...)\` objects to \`I2C(...)\`, e.g. \`I2C(0, sda=Pin(20), scl=Pin(21))\`.
  - *"ACKs its address but every I2C transfer fails"* → the chip is seen (it
    ACKs, so \`i2c.scan()\` lists it) but the **bus can't clock data**: add
    **strong pull-ups** on SDA & SCL to 3V3, ensure a **solid common ground**,
    shorten wires, and re-seat SDA/SCL. On **RP2350** boards (e.g. the **Tiny
    2350**) use **~2.2 kΩ** pull-ups — erratum **RP2350-E9** adds a leaky ~8.2 kΩ
    internal pull-down that a 4.7 kΩ can't pull above a valid logic HIGH, so the
    bus ACKs but every read/write EIOs. A phantom **0x08** in \`i2c.scan()\`, or
    the *other* sensor failing too, confirms a bus (not chip) fault.
`},{id:"jst-ph-2",name:"JST PH 2-way plug",description:"Crimp housing (PHR) on the end of a lead, 2 mm pitch: small LiPo cells and sensors.",manufacturer:"JST",family:"Connector",tags:["connector","plug","jst-ph"],package:"Crimp housing",pinSpacing:2,partNumber:"PHR-2",properties:{pitch:"2.0 mm",ways:2},version:"0.1.0",pcbColor:"#f1ecd9",aspect:1.3111,dimensions:{width:5.9,height:4.5},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"1",label:"1",type:"io",shape:"header",x:.3305,y:.55},{number:2,name:"2",label:"2",type:"io",shape:"header",x:.6695,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"jst-sh-4",name:"JST SH 4-way plug",description:"Crimp housing (SHR) on the end of a lead, 1 mm pitch: the Qwiic / STEMMA QT I²C cable.",manufacturer:"JST",family:"Connector",tags:["connector","plug","jst-sh"],package:"Crimp housing",pinSpacing:1,partNumber:"SHR-4V-S",properties:{pitch:"1.0 mm",ways:4},version:"0.1.0",pcbColor:"#1d1d1d",aspect:2.069,dimensions:{width:6,height:2.9},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"GND",label:"GND",type:"gnd",shape:"header",x:.25,y:.55},{number:2,name:"3V3",label:"3V3",type:"pwr",shape:"header",x:.4167,y:.55},{number:3,name:"SDA",label:"SDA",type:"io",shape:"header",x:.5833,y:.55},{number:4,name:"SCL",label:"SCL",type:"io",shape:"header",x:.75,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"jst-xh-2",name:"JST XH 2-way plug",description:"Crimp housing (XHP) on the end of a lead, 2.5 mm pitch: LiPo balance leads and many hobby boards.",manufacturer:"JST",family:"Connector",tags:["connector","plug","jst-xh"],package:"Crimp housing",pinSpacing:2.5,partNumber:"XHP-2",properties:{pitch:"2.5 mm",ways:2},version:"0.1.0",pcbColor:"#f1ecd9",aspect:1.287,dimensions:{width:7.4,height:5.75},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"1",label:"1",type:"io",shape:"header",x:.3311,y:.55},{number:2,name:"2",label:"2",type:"io",shape:"header",x:.6689,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"jst-xh-3",name:"JST XH 3-way plug",description:"Crimp housing (XHP) on the end of a lead, 2.5 mm pitch: LiPo balance leads and many hobby boards.",manufacturer:"JST",family:"Connector",tags:["connector","plug","jst-xh"],package:"Crimp housing",pinSpacing:2.5,partNumber:"XHP-3",properties:{pitch:"2.5 mm",ways:3},version:"0.1.0",pcbColor:"#f1ecd9",aspect:1.7217,dimensions:{width:9.9,height:5.75},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"1",label:"1",type:"io",shape:"header",x:.2475,y:.55},{number:2,name:"2",label:"2",type:"io",shape:"header",x:.5,y:.55},{number:3,name:"3",label:"3",type:"io",shape:"header",x:.7525,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"jst-xh-4",name:"JST XH 4-way plug",description:"Crimp housing (XHP) on the end of a lead, 2.5 mm pitch: LiPo balance leads and many hobby boards.",manufacturer:"JST",family:"Connector",tags:["connector","plug","jst-xh"],package:"Crimp housing",pinSpacing:2.5,partNumber:"XHP-4",properties:{pitch:"2.5 mm",ways:4},version:"0.1.0",pcbColor:"#f1ecd9",aspect:2.1565,dimensions:{width:12.4,height:5.75},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"1",label:"1",type:"io",shape:"header",x:.1976,y:.55},{number:2,name:"2",label:"2",type:"io",shape:"header",x:.3992,y:.55},{number:3,name:"3",label:"3",type:"io",shape:"header",x:.6008,y:.55},{number:4,name:"4",label:"4",type:"io",shape:"header",x:.8024,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"mighty-fx",name:"Pimoroni Mighty FX",description:"RP2350B light, sound, screen and motion controller: seven RGB LED outputs, two SP/CE ports, two strip or servo ports, a 3.2W speaker amp and Wi-Fi",manufacturer:"Pimoroni",family:"Microcontroller",tags:["rp2350","led","neopixel","servo","display","audio","wifi","pimoroni"],package:"SMD",voltage:"3.0–5.5V",partNumber:"PIM800",version:"0.1.1",mcu:"RP2350",pcbColor:"#15171a",aspect:1.7692,dimensions:{width:55.2,height:31.2},shape:{kind:"rect",cornerRadius:.01},headers:[],shapes:[{kind:"rect",label:"USB-C",labelColor:"transparent",fill:"transparent",stroke:"transparent",x:0,y:.622,w:.128,h:.29}],buttons:[{label:"RESET",x:.3534,y:.4985,labelHidden:!0},{label:"BOOT",gpio:18,x:.6475,y:.4985,labelHidden:!0}],onboardLeds:[{kind:"rgb",label:"1",rgb:{r:3,g:0,b:1},x:.061,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"rgb",label:"2",rgb:{r:4,g:5,b:2},x:.2068,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"rgb",label:"3",rgb:{r:9,g:6,b:7},x:.3525,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"rgb",label:"4",rgb:{r:10,g:11,b:8},x:.4983,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"rgb",label:"5",rgb:{r:15,g:12,b:13},x:.6441,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"rgb",label:"6",rgb:{r:38,g:39,b:14},x:.7898,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"rgb",label:"7",rgb:{r:42,g:40,b:41},x:.9356,y:.148,sizeMm:1.4,labelHidden:!0},{kind:"single",label:"L/R power",gpio:43,color:"#ffffff",x:.839,y:.4955,sizeMm:1.4,labelHidden:!0}],connectors:[{kind:"jst",variant:"sur",label:"1",x:.061,y:.0514,pins:[{name:"1B",type:"io",gpio:1,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"1G",type:"io",gpio:0,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"1R",type:"io",gpio:3,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"2",x:.2068,y:.0514,pins:[{name:"2B",type:"io",gpio:2,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"2G",type:"io",gpio:5,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"2R",type:"io",gpio:4,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"3",x:.3525,y:.0514,pins:[{name:"3B",type:"io",gpio:7,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"3G",type:"io",gpio:6,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"3R",type:"io",gpio:9,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"4",x:.4983,y:.0514,pins:[{name:"4B",type:"io",gpio:8,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"4G",type:"io",gpio:11,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"4R",type:"io",gpio:10,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"5",x:.6441,y:.0514,pins:[{name:"5B",type:"io",gpio:13,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5G",type:"io",gpio:12,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5R",type:"io",gpio:15,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"6",x:.7898,y:.0514,pins:[{name:"6B",type:"io",gpio:14,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"6G",type:"io",gpio:39,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"6R",type:"io",gpio:38,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"7",x:.9356,y:.0514,pins:[{name:"7B",type:"io",gpio:41,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"7G",type:"io",gpio:40,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"7R",type:"io",gpio:42,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",label:"+",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sh",label:"L",x:.9644,y:.3656,rotation:90,pins:[{name:"GND",type:"gnd"},{name:"5V-L",label:"5V",type:"pwr"},{name:"SIG-L",label:"SIG",type:"io",gpio:44,capabilities:["digital","pwm"],signals:{pwm:"A"}}],labelHidden:!0},{kind:"jst",variant:"sh",label:"R",x:.9644,y:.6284,rotation:90,pins:[{name:"GND",type:"gnd"},{name:"5V-R",label:"5V",type:"pwr"},{name:"SIG-R",label:"SIG",type:"io",gpio:45,capabilities:["digital","pwm"],signals:{pwm:"B"}}],labelHidden:!0},{kind:"jst",variant:"ph",label:"5V IN",x:.0492,y:.4366,rotation:90,pins:[{name:"5V",type:"pwr"},{name:"GND",type:"gnd"}],labelHidden:!0},{kind:"qwiic",label:"QW/ST",x:.2229,y:.9335,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",gpio:16,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0}},{name:"SCL",type:"io",gpio:17,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0}}],labelHidden:!0},{kind:"jst",variant:"sh",label:"SP/CE A",x:.3958,y:.9366,pins:[{name:"GND",type:"gnd"},{name:"BL-A",label:"BL",type:"io",gpio:36,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"DC-A",label:"DC",type:"io",gpio:32,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0}},{name:"MOSI-A",label:"MOSI",type:"io",gpio:35,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0}},{name:"SCK-A",label:"SCK",type:"io",gpio:34,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0}},{name:"CS-A",label:"CS",type:"io",gpio:33,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0}},{name:"3V3",type:"pwr"},{name:"VSYS",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sh",label:"SP/CE B",x:.6085,y:.9366,pins:[{name:"GND",type:"gnd"},{name:"BL-B",label:"BL",type:"io",gpio:37,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"DC-B",label:"DC",type:"io",gpio:24,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:1}},{name:"MOSI-B",label:"MOSI",type:"io",gpio:27,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1}},{name:"SCK-B",label:"SCK",type:"io",gpio:26,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1}},{name:"CS-B",label:"CS",type:"io",gpio:25,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:1}},{name:"3V3",type:"pwr"},{name:"VSYS",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sh",label:"SENSOR",x:.7763,y:.9366,pins:[{name:"GND",type:"gnd"},{name:"SENSOR",label:"S",type:"io",gpio:46,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1,adc:6}},{name:"3V3",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"gh",label:"AUDIO",x:.9178,y:.9335,pins:[{name:"SPK+",type:"other"},{name:"SPK-",type:"other"}],labelHidden:!0}],rails:[{name:"5V",pins:["5V","5V","5V","5V","5V","5V","5V","5V","VSYS","VSYS"]},{name:"GND",pins:["GND","GND","GND","GND","GND","GND","GND"]},{name:"Strip/servo 5V",pins:["5V-L","5V-R"]},{name:"3V3",pins:["3V3","3V3","3V3","3V3"]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",inputRail:"5V",outputRail:"3V3",outputV:3.3},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Pimoroni Mighty FX

An RP2350B board (PIM800) for lights, sound, screens and movement in models:
seven RGB LED outputs, two SP/CE ports, two LED strip or servo ports, a 3.2 W
speaker amp, a sensor port, Wi-Fi and Bluetooth. 55.2 × 31.2 mm, 16 MB flash,
8 MB PSRAM, **3.3 V** logic, no soldering.

## Connectors

| Socket | Pins, left to right or top to bottom |
|---|---|
| **1 to 7** | B, G, R, + (see the table below) |
| **5V** | 5V in, GND. JST-PH, up to 5.5 V and 2.5 A |
| **L** | GND, 5V, signal (**GP44**) |
| **R** | GND, 5V, signal (**GP45**) |
| **QW/ST** | GND, 3V3, SDA (GP16), SCL (GP17), on I2C0 |
| **SP/CE A** | GND, BL (GP36), DC (GP32), MOSI (GP35), SCK (GP34), CS (GP33), 3V3, supply. SPI0 |
| **SP/CE B** | GND, BL (GP37), DC (GP24), MOSI (GP27), SCK (GP26), CS (GP25), 3V3, supply. SPI1 |
| **- S +** | GND, signal (GP46, also ADC6), 3V3 |
| **AUDIO** | Speaker + and − (PicoBlade-style plug) |

| Output | R | G | B |
|---|---|---|---|
| 1 | GP3 | GP0 | GP1 |
| 2 | GP4 | GP5 | GP2 |
| 3 | GP9 | GP6 | GP7 |
| 4 | GP10 | GP11 | GP8 |
| 5 | GP15 | GP12 | GP13 |
| 6 | GP38 | GP39 | GP14 |
| 7 | GP42 | GP40 | GP41 |

The RGB outputs switch the **negative** side of each LED. Set a pin high to light
it. The **5V on L and R is off** until you set **GP43** high; the white LED
between them shows when it is on. **BOOT** is also a user button on **GP18**
(low when pressed).

Inside the board: speaker amp I2S data GP20, bit clock GP21, word clock GP22,
amp enable GP23, PSRAM chip select GP19, and supply voltage sensing on GP47.

## MicroPython

\`\`\`python
from machine import Pin
from neopixel import NeoPixel

Pin(43, Pin.OUT, value=1)         # switch on the 5V for L and R
strip = NeoPixel(Pin(44), 10)     # ten LEDs on L
strip.fill((0, 40, 0))
strip.write()
\`\`\`

With Pimoroni's firmware you also get their effects:

\`\`\`python
from mighty_fx import MightyFX

mighty = MightyFX(strip_l=10)
mighty.one.set_rgb(255, 0, 0)
mighty.enable_rail()
mighty.strip_l.set_rgb(0, 0, 255, 0)
mighty.strip_l.update()
\`\`\`

⚠️ Some pins share a PWM channel, so two of them can't fade separately: SP/CE A
with output 7, SP/CE B with outputs 3 and 4, and the two backlights with L and R.

⚠️ Use Pimoroni's own firmware. A Pico 2 build doesn't know about this board's
extra pins, PSRAM or radio.

## Links

- [Product page](https://shop.pimoroni.com/products/mighty-fx)
- [Library reference](https://github.com/pimoroni/picofx/blob/main/docs/mighty_fx_reference.md)
- [Firmware and examples](https://github.com/pimoroni/picofx/releases/latest)
`},{id:"modulino-buttons",name:"Modulino Buttons",description:"Three buttons and three LEDs on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Input",tags:["modulino","arduino","i2c","qwiic","button","led"],package:"SMD",voltage:"3.3V",partNumber:"ABX00110",properties:{interface:"I²C (0x7C, re-addressable — onboard MCU)",inputs:"3 momentary buttons (A, B, C)",outputs:"3 LEDs, one above each button",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.11",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"right",pins:[{name:"GND",type:"gnd",number:1,shape:"header",rotation:90,x:.591716338318,y:.949529736075},{name:"3v3",type:"pwr",number:2,shape:"header",rotation:90,x:.529604117459,y:.949529736075},{name:"SDA",type:"io",number:3,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",rotation:90,x:.467491896601,y:.949646140865},{name:"SCL",type:"io",number:4,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",rotation:90,x:.405379675742,y:.949529736075},{name:"A",type:"io",number:14,capabilities:["digital"],shape:"header",rotation:270,x:.779822918204,y:.047594084474},{name:"GND",type:"gnd",number:13,shape:"header",rotation:270,x:.717951330983,y:.047594084474},{name:"3v3",type:"gnd",number:12,shape:"header",rotation:270,x:.655575668381,y:.047594084474},{name:"PF2",type:"io",number:11,shape:"header",rotation:270,x:.59320000578,y:.047594084474},{name:"SWCLK",type:"io",number:10,shape:"header",rotation:270,x:.529604117459,y:.047594084474},{name:"SWDIO",type:"io",number:9,capabilities:["digital"],shape:"header",rotation:270,x:.467491896601,y:.047594084474},{name:"TX1",type:"io",number:8,capabilities:["uart"],signals:{uart:"TX"},buses:{uart:1},shape:"header",rotation:270,x:.405379675742,y:.047594084474},{name:"RX1",type:"io",number:7,capabilities:["uart"],signals:{uart:"RX"},buses:{uart:1},shape:"header",rotation:270,x:.34345652081896355,y:.047594084474},{name:"B",type:"io",number:6,shape:"header",rotation:270,x:.281157234271,y:.047594084474},{name:"C",type:"io",number:5,capabilities:["digital"],shape:"header",rotation:270,x:.21894603017,y:.047594084474}]}],mountingHoles:[{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5},{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5}],buttons:[{label:"A",x:.748840637207,y:.501500634997},{label:"B",x:.501258544922,y:.501500634997},{label:"C",x:.24859568278,y:.501500634997}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.94512,y:.5,rotation:90,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.058593378906,y:.505438238038,rotation:270,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.png",rear:{image:"rear.png"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[62],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-buttons/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Buttons

Three momentary buttons — **A**, **B**, **C** — each with an LED above it, on
Arduino's I²C **Modulino** board. Plug it into any QWIIC/STEMMA-QT port, or chain
it off another Modulino.

## Address

**\`0x7C\`.** There is an MCU on this board rather than a bare sensor chip, so the
address is **re-addressable** — two Buttons modules can share one chain once
you've moved one of them.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel. That's the
whole point of the format: one lead from the board to the first module, then
module to module.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

Either socket can be the input — they're the same four nets.

## Code

\`\`\`python
from modulino import ModulinoButtons

buttons = ModulinoButtons()
buttons.set_led_status(True, True, True)   # all three LEDs on

while True:
    if buttons.update():                   # True when something changed
        print(buttons.is_pressed(0), buttons.is_pressed(1), buttons.is_pressed(2))
\`\`\`

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoButtons

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

buttons = ModulinoButtons(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

Every module in the range, so a scan of a chain tells you what's on it:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x04\` | Latch Relay | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x3C\` | Buzzer | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x48\` | Motors | yes |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x58\` | Joystick | yes |
| \`0x6A\` / \`0x6B\` | Movement | **no** — LSM6DSOX |
| \`0x6C\` | Pixels | yes |
| \`0x70\` | Vibro | yes |
| \`0x72\` | LED Matrix | yes |
| \`0x74\` / \`0x76\` | Knob | yes |
| \`0x7C\` | **Buttons** | yes |

The **no** rows have no onboard MCU: the sensor chip answers directly, so its
address is fixed in silicon and two of that module can't share a chain.

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-buttons/)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-buzzer",name:"Modulino Buzzer",description:"Piezo buzzer driven over I²C — tones by frequency and duration.",manufacturer:"Arduino",family:"Output",tags:["modulino","arduino","i2c","qwiic","audio","buzzer","piezo","sound"],package:"SMD",voltage:"3.3V",partNumber:"ABX00108",properties:{interface:"I²C (0x3C, re-addressable — onboard MCU)",buzzer:"Murata PKLCS1212E4001-R1 piezo",mcu:"STM32C011",outputs:"tones by frequency + duration; a NOTES table for melodies",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.10",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"PA0",type:"io",number:1,shape:"header",x:.28147101581331124,y:.0480588517855896},{name:"RX1",type:"io",number:2,capabilities:["uart"],signals:{uart:"RX"},buses:{uart:1},shape:"header",x:.34256332397460937,y:.0480588517855896},{name:"TX1",type:"io",number:3,capabilities:["uart"],signals:{uart:"TX"},buses:{uart:1},shape:"header",x:.4070342000325521,y:.04797094728167},{name:"P3",type:"io",number:4,shape:"header",x:.4671391805013021,y:.04797094728167},{name:"SWCLK",type:"io",number:5,shape:"header",x:.5299398295084635,y:.04797094728167},{name:"PF2",type:"io",number:6,capabilities:["digital"],shape:"header",x:.5908061726888021,y:.0480588517855896},{name:"3v3",type:"pwr",number:7,shape:"header",x:.657755126953125,y:.04797094728167},{name:"GND",type:"gnd",number:8,shape:"header",x:.7187506951084213,y:.0480588517855896},{name:"SCL",type:"io",number:12,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4070342000325521,y:.9520164714376006},{name:"SDA",type:"io",number:11,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.4671391805013021,y:.9565505018745687},{name:"3v3",type:"pwr",number:10,shape:"header",x:.5299398295084635,y:.9565505018745687},{name:"GND",type:"gnd",number:9,shape:"header",x:.5908061726888021,y:.9590246559568258}]}],mountingHoles:[{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05540050272623698,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.9453607836914063,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",imageLayer:{x:.00024083455403645093,y:-.000401860908002899,w:1,h:1},rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.2,i2cAddresses:[30],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-buttons/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Buzzer

A Murata piezo buzzer driven over I²C, with an **STM32C011** doing the timing for
you: ask for a frequency and a duration, and the board plays it.

## Address

**\`0x3C\`**, software-configurable — there's an MCU on this one, so two Buzzers
can share a chain. Worth knowing it collides with the default address of the very
common **SSD1306 / SH1106 OLED**; if a scan shows \`0x3C\` and you have a display
on the bus too, one of them has to move.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoBuzzer

buzzer = ModulinoBuzzer()

buzzer.tone(440, 500, blocking=True)   # A4 for half a second
buzzer.no_tone()
\`\`\`

\`blocking=True\` waits for the note to finish; without it the call returns
immediately and your code carries on while the note sounds — which is what you
want inside a robot's control loop, where stopping for half a second means
driving blind for half a second.

### The NOTES table

The driver ships note names, so you can write music instead of frequencies:

\`\`\`python
from modulino import ModulinoBuzzer

buzzer = ModulinoBuzzer()

melody = [
    (ModulinoBuzzer.NOTES["C4"], 200),
    (ModulinoBuzzer.NOTES["E4"], 200),
    (ModulinoBuzzer.NOTES["G4"], 200),
    (ModulinoBuzzer.NOTES["C5"], 400),
]

for note, ms in melody:
    buzzer.tone(note, ms, blocking=True)
buzzer.no_tone()
\`\`\`

A rest is just a gap — \`time.sleep_ms(ms)\` with no tone.

## The Buzzer instrument

Snakie's **Buzzer** panel doesn't drive this board yet. The panel plays through a
\`machine.PWM\` on a GPIO pin (it sets \`freq()\` and \`duty_u16()\` directly); this
Modulino takes its notes over I²C instead, so there's no PWM pin for the panel to
target. A small adapter bridges the two — tracked separately.

Everything above works today from your own code.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoBuzzer

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

buzzer = ModulinoBuzzer(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x04\` | Latch Relay | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x3C\` | **Buzzer** | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x48\` | Motors | yes |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x58\` | Joystick | yes |
| \`0x6A\` / \`0x6B\` | Movement | **no** — LSM6DSOX |
| \`0x6C\` | Pixels | yes |
| \`0x70\` | Vibro | yes |
| \`0x72\` | LED Matrix | yes |
| \`0x74\` / \`0x76\` | Knob | yes |
| \`0x7C\` | Buttons | yes |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-buzzer/) (ABX00108)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-distance",name:"Modulino Distance",description:"VL53L4CD time-of-flight distance sensor on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Sensor",tags:["modulino","arduino","i2c","qwiic","distance","tof","vl53l4cd","sensor"],package:"SMD",voltage:"3.3V",partNumber:"ABX00102",properties:{interface:"I²C (0x29, FIXED — no onboard MCU)",sensor:"VL53L4CDV0DH/1 time-of-flight",measures:"distance to the nearest obstacle, in millimetres",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.11",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"GND",type:"gnd",number:1,shape:"header",x:.4061952209472656,y:.04990509305968019},{name:"3v3",type:"pwr",number:2,shape:"header",x:.46689834594726565,y:.05107317863327973},{name:"SDA",type:"io",number:3,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.5301728820800782,y:.05107317863327973},{name:"SCL",type:"io",number:4,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.592655029296875,y:.04990509305968019},{name:"SCL",type:"io",number:8,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4061952209472656,y:.9511122638369459},{name:"SDA",type:"io",number:7,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.46689834594726565,y:.9511122638369459},{name:"3v3",type:"pwr",number:6,shape:"header",x:.5301728820800782,y:.9511122638369459},{name:"GND",type:"gnd",number:5,shape:"header",x:.592655029296875,y:.9511122638369459}]}],mountingHoles:[{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05488,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94512,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.1,i2cAddresses:[41],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-buttons/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Distance

A **VL53L4CD** time-of-flight sensor on Arduino's I²C Modulino board. It bounces
invisible laser light off whatever is in front of it and times the return, which
makes it far tidier than an ultrasonic ranger — no cone of echo, no 40 kHz chirp,
and it works in silence.

## Address — this one is fixed

**\`0x29\`, and it cannot be changed.** There's no MCU on this board: the VL53L4CD
answers for itself, so the address is set in silicon. Two Distance modules
**cannot share a chain**.

That's the difference between the Modulinos with an onboard MCU (Buttons, Buzzer,
Knob, Pixels…) and the four bare-sensor ones (Distance, Thermo, Light, Movement).
If you need two, they go on separate buses — or behind a mux.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug the board
into either, and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoDistance

distance = ModulinoDistance()

while True:
    print(distance.distance)     # centimetres, or None when out of range
\`\`\`

\`.distance\` returns \`None\` rather than a number when nothing is in range — check
for it before comparing, or a stray \`None\` will crash the comparison:

\`\`\`python
d = distance.distance
if d is not None and d < 10:
    print("something's close")
\`\`\`

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoDistance

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

distance = ModulinoDistance(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino, and it brings the \`vl53l4cd\` driver with it:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x04\` | Latch Relay | yes |
| \`0x29\` | **Distance** | **no** — VL53L4CD |
| \`0x3C\` | Buzzer | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x48\` | Motors | yes |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x58\` | Joystick | yes |
| \`0x6A\` / \`0x6B\` | Movement | **no** — LSM6DSOX |
| \`0x6C\` | Pixels | yes |
| \`0x70\` | Vibro | yes |
| \`0x72\` | LED Matrix | yes |
| \`0x74\` / \`0x76\` | Knob | yes |
| \`0x7C\` | Buttons | yes |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-distance/) (ABX00102)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-joystick",name:"Modulino Joystick",description:"Two-axis analogue thumbstick with a push-to-click button, on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Input",tags:["modulino","arduino","i2c","qwiic","joystick","thumbstick","input"],package:"SMD",voltage:"3.3V",partNumber:"ABX00135",properties:{interface:"I²C (0x2C, re-addressable — onboard MCU)",control:"FJN10K-S1B10KD0N thumbstick, 60° of travel on each axis",button:"integrated centre-click push button",mcu:"STM32C011F4",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.8",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"P0",type:"io",side:"rear",number:8,capabilities:["digital"],shape:"header",x:.15259986877441403,y:.05133038949275363},{name:"P1",type:"io",side:"rear",number:7,capabilities:["digital"],shape:"header",x:.21434663560655381,y:.05133038949275363},{name:"P2",type:"io",side:"rear",number:6,capabilities:["digital"],shape:"header",x:.27633418613009986,y:.05133038949275363},{name:"P3",type:"io",side:"rear",number:5,capabilities:["digital"],shape:"header",x:.33832173665364584,y:.05133038949275363},{name:"P4",type:"io",side:"rear",number:4,capabilities:["digital"],shape:"header",x:.6557549529003398,y:.045929534067749515},{name:"P5",type:"io",side:"rear",number:3,capabilities:["digital"],shape:"header",x:.718714831161745,y:.045929534067749515},{name:"P6",type:"io",side:"rear",number:2,capabilities:["digital"],shape:"header",x:.7783808454908584,y:.045929534067749515},{name:"P7",type:"io",side:"rear",number:1,capabilities:["digital"],shape:"header",x:.8396937917861177,y:.045929534067749515},{name:"GND",type:"gnd",side:"rear",number:9,shape:"header",x:.4040035502115885,y:.9538787233656727},{name:"3v3",type:"pwr",side:"rear",number:10,shape:"header",x:.46686184946695974,y:.9538787233656727},{name:"SDA",type:"io",side:"rear",number:11,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.5291062774658203,y:.9538787233656727},{name:"SCL",type:"io",side:"rear",number:12,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.5906076151529948,y:.9538787233656727}]}],mountingHoles:[{x:.10976,y:.18365108840864838,diameter:1.5},{x:.8952662196858724,y:.18365108840864838,diameter:1.5},{x:.8952662196858724,y:.8171493916935115,diameter:1.5},{x:.10976,y:.8171493916935115,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05183,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94817,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.png",imageLayer:{x:-.0009118471484550472,y:-.07105605641459822,w:1,h:1.1243073548045464},rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[44],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-joystick/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Joystick

A two-axis analogue thumbstick with a push-to-click button, read over I²C. An
**STM32C011F4** samples both axes and the button for you, so you get numbers
rather than an ADC to babysit.

## Address — \`0x2C\`

There's an MCU on this one, so the address is **software-configurable** — which
is how you run two Joysticks on one chain.

Mind the shift if you go reading Arduino's own material: the library declares the
module's *pinstrap* as \`0x58\`, and the firmware answers on **half** that. \`0x2C\`
is what a bus scan reports, and it's what this part declares.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

Nothing updates until you call \`.update()\` — it does the I²C read and returns
\`True\` when something actually moved, so it doubles as your change test:

\`\`\`python
from modulino import ModulinoJoystick

joystick = ModulinoJoystick()

while True:
    if joystick.update():
        print(joystick.x, joystick.y, joystick.button_pressed)
\`\`\`

| Member | What |
|---|---|
| \`.update()\` | reads the board; \`True\` if the position or button changed |
| \`.x\` / \`.y\` | position, centred on **0** (roughly −128…+127) |
| \`.button_pressed\` | \`True\` while the stick is clicked in |
| \`.deadzone_threshold\` | counts around centre that snap to 0 — default \`10\` |
| \`.long_press_duration\` | milliseconds that count as a long press — default \`1000\` |

The axes are **not** properties that fetch: \`.x\` and \`.y\` hand back what the last
\`.update()\` read. Call it in your loop or the stick appears stuck.

### Buttons by callback

If you'd rather not poll for the click, hand it a function. The callbacks still
fire from inside \`.update()\`, so it must keep being called:

\`\`\`python
from modulino import ModulinoJoystick

joystick = ModulinoJoystick()
joystick.on_button_press = lambda: print("pressed")
joystick.on_button_release = lambda: print("released")
joystick.on_button_long_press = lambda: print("held")

while True:
    joystick.update()
\`\`\`

### The deadzone

A thumbstick never quite returns to centre, so anything within
\`.deadzone_threshold\` counts of the middle is forced to exactly 0. Widen it if a
worn stick creeps; narrow it for finer control:

\`\`\`python
from modulino import ModulinoJoystick

joystick = ModulinoJoystick()

joystick.deadzone_threshold = 20
\`\`\`

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoJoystick

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

joystick = ModulinoJoystick(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | **Joystick** | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | solder jumper only |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-joystick/) (ABX00135)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-knob",name:"Modulino Knob",description:"Rotary encoder with a push switch — endless rotation counted in steps — on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Input",tags:["modulino","arduino","i2c","qwiic","encoder","rotary-encoder","knob","input"],package:"SMD",voltage:"3.3V",partNumber:"ABX00107",properties:{interface:"I²C (0x3A or 0x3B, re-addressable — onboard MCU)",control:"PEC11J-9215F-S0015 quadrature encoder, continuous 360° rotation",button:"integrated push switch",mcu:"STM32C011F4",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.8",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"SCL",type:"io",number:14,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4086267598470052,y:.9508609671447305},{name:"SDA",type:"io",number:13,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.4702624772095547,y:.9508609671447305},{name:"3v3",type:"pwr",number:12,shape:"header",x:.5322508600635422,y:.9508609671447305},{name:"GND",type:"gnd",number:11,shape:"header",x:.5944435889719646,y:.9508609671447305},{name:"SWDIO",type:"io",number:5,capabilities:["digital"],shape:"header",x:.4702624772095547,y:.044845890883471254},{name:"SWCLK",type:"io",number:6,capabilities:["digital"],shape:"header",x:.5322508600635422,y:.044845890883471254},{name:"PF2",type:"io",number:7,capabilities:["digital"],shape:"header",x:.5942392429175297,y:.044845890883471254},{name:"3v3",type:"pwr",number:8,shape:"header",x:.6562276257715172,y:.044845890883471254},{name:"GND",type:"gnd",number:9,shape:"header",x:.7182160086255047,y:.044845890883471254},{name:"PA2",type:"io",number:10,capabilities:["digital"],shape:"header",x:.7802043914794922,y:.044845890883471254},{name:"TX1",type:"io",number:4,capabilities:["uart"],signals:{uart:"TX"},buses:{uart:1},shape:"header",x:.4082740943555672,y:.044845890883471254},{name:"RX1",type:"io",number:3,capabilities:["uart"],signals:{uart:"RX"},buses:{uart:1},shape:"header",x:.3462857115015797,y:.044845890883471254},{name:"PA0",type:"io",number:2,capabilities:["digital"],shape:"header",x:.2842973286475922,y:.044845890883471254},{name:"PA1",type:"io",number:1,shape:"header",x:.22230894579360475,y:.044845890883471254}]}],mountingHoles:[{x:.11280527282714845,y:.18454,diameter:1.5},{x:.895779042154948,y:.18454,diameter:1.5},{x:.895779042154948,y:.81546,diameter:1.5},{x:.11280527282714845,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05183,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94817,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",imageLayer:{x:-.0004893493652343706,y:.00038927962727342,w:1,h:1},rear:{image:"rear.jpg",imageLayer:{x:7046763102214193e-20,y:-.0002431507240961278,w:1,h:1}},mesh:"modulino.stl",meshUnits:"mm",mass_g:8.5,i2cAddresses:[58,59],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-knob/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Knob

A **PEC11J** rotary encoder with a push switch, counted for you by an onboard
**STM32C011F4**. It turns forever in either direction — there are no end stops,
just a running count of steps — and the shaft clicks in as a button.

## Address — \`0x3A\` or \`0x3B\`

There's an MCU on this one, so the address is **software-configurable**. It also
ships with **two** defaults rather than one, which is the neat bit: buy two Knobs
and they'll sit at \`0x3A\` and \`0x3B\` and coexist on one chain with nothing to
configure. The library tries both in turn, so you don't normally say which.

Mind the shift if you go reading Arduino's own material: the library declares the
*pinstraps* as \`0x74\` / \`0x76\`, and the firmware answers on **half** those.
\`0x3A\` / \`0x3B\` is what a bus scan reports.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

Nothing updates until you call \`.update()\` — it does the I²C read and returns
\`True\` when the count or the button changed:

\`\`\`python
from modulino import ModulinoKnob

knob = ModulinoKnob()
knob.value = 0

while True:
    if knob.update():
        print(knob.value, knob.pressed)
\`\`\`

| Member | What |
|---|---|
| \`.update()\` | reads the board; \`True\` if the value or button changed |
| \`.value\` | step count — **read *and* write**, so you can seed or zero it |
| \`.pressed\` | \`True\` while the shaft is pressed in |
| \`.range\` | \`(min, max)\` to clamp the count; unset means free-running |
| \`.reset()\` | back to 0 |

### Clamp it to something useful

Left alone the count runs from −32768 to 32767, which is rarely what you want.
Give it a range and the driver clamps for you — so a knob can *be* a volume
control rather than feed one:

\`\`\`python
from modulino import ModulinoKnob

knob = ModulinoKnob()
knob.range = (0, 100)
knob.value = 50
\`\`\`

### By callback

The rotation callbacks are handed **both** the number of steps moved and the new
value, so a fast spin moves further than a slow one. They fire from inside
\`.update()\`, so it must keep being called:

\`\`\`python
from modulino import ModulinoKnob

knob = ModulinoKnob()

knob.on_rotate_clockwise = lambda steps, value: print("cw", steps, value)
knob.on_rotate_counter_clockwise = lambda steps, value: print("ccw", steps, value)
knob.on_press = lambda: print("pressed")
knob.on_release = lambda: print("released")

while True:
    knob.update()
\`\`\`

Note \`on_press\` / \`on_release\` take **no** arguments, unlike the rotation pair.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoKnob

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

knob = ModulinoKnob(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | **Knob** | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | solder jumper only |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-knob/) (ABX00107)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-latch-relay",name:"Modulino Latch Relay",description:"Bistable latching relay that holds its state with no coil current — DC loads only, 30 V max — on an I²C Modulino.",manufacturer:"Arduino",family:"Output",tags:["modulino","arduino","i2c","qwiic","relay","latching","bistable","output"],package:"SMD",voltage:"3.3V",partNumber:"ABX00138",properties:{interface:"I²C (0x02, re-addressable — onboard MCU)",relay:"HFE60/3-1HT-L2 bistable latching, dual SET/RESET coil",switching:"DC loads only, 30 V DC maximum — NOT safe for AC",coil:"3 V nominal, ~100 mA for 50 ms while it flips, 0 mA once latched",mcu:"STM32C011F4",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.6",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"PA4",type:"io",number:10,shape:"header",x:.2162824633836008,y:.9521546188338447},{name:"SWDIO",type:"io",number:9,capabilities:["digital"],shape:"header",x:.27856951423214604,y:.9521546188338447},{name:"SWCLK",type:"io",number:8,capabilities:["digital"],shape:"header",x:.3408565650806913,y:.9521546188338447},{name:"SCL",type:"io",number:7,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4031436159292365,y:.9521546188338447},{name:"SDA",type:"io",number:6,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.4654306667777817,y:.9521546188338447},{name:"3v3",type:"pwr",number:5,shape:"header",x:.527717717626327,y:.9521546188338447},{name:"GND",type:"gnd",number:4,shape:"header",x:.5900047684748722,y:.9521546188338447},{name:"PF2",type:"io",number:3,capabilities:["digital"],shape:"header",x:.6522918193234174,y:.9521546188338447},{name:"PA1",type:"io",number:2,capabilities:["digital"],shape:"header",x:.7145788701719626,y:.9521546188338447},{name:"PA0",type:"io",number:1,capabilities:["digital"],shape:"header",x:.7768659210205079,y:.9521546188338447}]}],mountingHoles:[{x:.10338205505371094,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10338205505371094,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05183,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94817,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:1,kind:"terminal",x:.4906000773111979,y:.17848931802936158,pins:[{name:"T1",type:"pwr"},{name:"T2",type:"pwr"}]}],image:"image.jpg",rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[2],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-latch/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Latch Relay

A **bistable latching relay** — an HFE60/3-1HT-L2 with two coils. A pulse on the
SET coil closes it, a pulse on the RESET coil opens it, and in between it draws
**no coil current at all**. Cut the power and it stays exactly where you left it,
which is the whole point of the thing: a normal relay drops out when the board
reboots, this one doesn't.

## Safety — DC only, 30 V maximum

**This board is NOT safe for switching AC loads.** Arduino's datasheet says so in
capitals, and it means mains too. It is a **DC-only** relay.

| | |
|---|---|
| Maximum switching voltage | **30 V DC** |
| AC loads | **not rated — do not** |
| Coil | 3 V nominal; ~100 mA for 50 ms while it flips, 0 mA once latched |

Because the state survives a power cut, a load left switched **on** stays on
while your board is off, reflashing, or crashed. Design for that: it's the
feature, but it's also the failure mode.

## Address — \`0x02\`

There's an MCU on this one, so the address is **software-configurable** — which
is how you run two Latch Relays on one chain.

\`0x02\` sits inside the range I²C reserves (\`0x00\`–\`0x07\`), so it's worth saying
plainly that this is not a typo. Arduino's own address-changer utility documents
the rule as *"default address is half pinstrap"* and names pinstrap \`0x04\` as the
Latch Relay, giving \`0x02\`; a scan of a real one on the Arduino forum reported
exactly that. Snakie's I²C-detect will still flag \`0x02\` as a reserved address —
that warning is correct in general, and this board is the exception.

Arduino's **datasheet** for this module instead prints \`0x2A\` / \`0x15\` in its
address table. That contradicts the library, the store page and the observed
scan, and the same datasheet table is demonstrably wrong for several other
Modulinos, so it hasn't been followed here.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other. The switched load goes to the
relay's own screw terminals, not to these.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoLatchRelay
from time import sleep_ms

relay = ModulinoLatchRelay()

relay.on()
sleep_ms(150)      # let the contacts settle before reading back
print(relay.is_on)
relay.off()
\`\`\`

| Member | What |
|---|---|
| \`.on()\` | pulse the SET coil — contacts close |
| \`.off()\` | pulse the RESET coil — contacts open |
| \`.is_on\` | \`True\`, \`False\`, or **\`None\`** |

### That \`None\`

\`.is_on\` returns \`None\` when the board can't tell you — it has been powered up
but not commanded, so the relay is sitting in whatever position it was left in
and the firmware has no record of which. It is a real answer, not an error:

\`\`\`python
state = relay.is_on
if state is None:
    print("unknown — latched from before the power cut")
\`\`\`

Give it ~150 ms after \`.on()\` / \`.off()\` before reading back; the contacts are
mechanical and the read beats them otherwise.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoLatchRelay

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

relay = ModulinoLatchRelay(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | **Latch Relay** | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | solder jumper only |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-latch/) (ABX00138)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-led-matrix",name:"Modulino LED Matrix",description:"8x12 charlieplexed LED matrix, 96 blue LEDs, I2C",manufacturer:"Arduino",partNumber:"ABX00152",family:"Output",tags:["led","modulino","arduino","matrix"],package:"SMD",pinSpacing:2.54,voltage:"3.3V",version:"0.1.10",pcbColor:"#0f5a2e",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"3v3",type:"pwr",number:2,shape:"header",x:.5301658715142143,y:.9491622862197885},{name:"GND",type:"gnd",number:1,shape:"header",x:.5921974436442057,y:.9491622862197885},{name:"SCL",type:"io",number:4,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.40610272725423174,y:.9491622862197885},{name:"SDA",type:"io",number:3,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.4681342993842231,y:.9491622862197885},{name:"GND",type:"gnd",number:5,shape:"header",x:.34334019978841146,y:.04643559307450278},{name:"SWDIO",type:"io",number:6,shape:"header",x:.40610272725423174,y:.04643559307450278},{name:"SWCLK",type:"io",number:7,shape:"header",x:.4681342993842231,y:.04332621757364836},{name:"PF2",type:"io",number:8,shape:"header",x:.5301658715142143,y:.04332621757364836},{name:"3v3",type:"pwr",number:9,shape:"header",x:.5921974436442057,y:.04332621757364836},{name:"P9",type:"gnd",number:10,shape:"header",x:.6549763958135321,y:.04643559307450278}]}],mountingHoles:[{x:.10483909606933593,y:.17556969513647555,diameter:1.5},{x:.8898472086588541,y:.17556969513647555,diameter:1.5},{x:.8898472086588541,y:.8181304758932203,diameter:1.5},{x:.10483909606933593,y:.8181304758932203,diameter:1.5}],connectors:[{z:0,kind:"qwiic",x:.05423502604166669,y:.4995403516474725,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:1,kind:"qwiic",x:.9409485371907552,y:.4991887777487167,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],i2cAddresses:[57],display:{width:12,height:8,colour:"gray4"},mass_g:4.4,mesh:"modulino.stl",meshUnits:"mm",drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-ledmatrix/"},image:"image.jpg",rear:{image:"rear.jpg"},layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino LED Matrix

**96 blue LEDs in an 8 × 12 grid**, charlieplexed and driven by an onboard
STM32C011, so the whole thing hangs off two I²C wires. You draw into a
framebuffer with the same calls you'd use on an OLED — pixels, lines, shapes,
scrolling text — then push the frame to the board.

## The one thing that catches everyone: \`show()\`

Every drawing call writes to a buffer **in the Pico's memory**, not to the
board. Nothing lights up until you push it:

\`\`\`python
from modulino import ModulinoLEDMatrix

matrix = ModulinoLEDMatrix()

matrix.set_pixel(3, 4)
matrix.show()          # <- without this, nothing happens
\`\`\`

If your matrix stays dark and the code looks right, this is almost always why.
The calls chain, so \`matrix.clear().show()\` is the usual way to blank it.

## Address — \`0x39\`, and it *can* move

This module has its own MCU, so the address is software-settable if you need two
on one chain.

**Careful reading the docs:** the MicroPython library lists this module as
\`0x72\`, but that's the **8-bit** form — the firmware answers on \`0x72 >> 1\` =
**\`0x39\`**, which is what an I²C scan reports and what Arduino's store quotes.
Every Modulino *with* an MCU works this way. The four bare-sensor ones
(Distance, Thermo, Light, Movement) have no MCU and use their sensor's real
7-bit address unshifted.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoLEDMatrix

matrix = ModulinoLEDMatrix()
matrix.clear().show()

# On a non-Arduino board, or if construction reports it can't find the module on
# the bus, hand it both the bus and the address — see below.

matrix.set_pixel(0, 0)          # x 0-11, y 0-7
matrix.text(0, 0, "Hi")
matrix.show()
\`\`\`

Drawing calls mirror MicroPython's \`FrameBuffer\`:

| Call | Does |
|---|---|
| \`set_pixel(x, y)\` / \`clear_pixel(x, y)\` | one LED |
| \`line(x1, y1, x2, y2)\` | a line |
| \`rect(x, y, w, h)\` / \`ellipse(x, y, w, h)\` | shapes |
| \`text(x, y, "…")\` | 8×8 font — about 1½ characters fit |
| \`scroll(dx, dy)\` | shift the buffer |
| \`fill(colour)\` / \`clear()\` | all on / all off |
| \`show()\` | **push the buffer to the board** |

### Scrolling a message

The panel is only 12 columns wide, so anything longer than a character or two
has to scroll.

### Why \`scroll()\` doesn't do this

There is a \`scroll(dx, dy)\`, and it is the obvious thing to reach for. It won't
work, for three reasons that stack up:

- **The text isn't there to scroll.** \`text()\` draws into the 12 × 8 buffer with
  an 8 × 8 font, so only the first character and a half ever become pixels. The
  rest of the string is clipped as it is drawn — it is not held off-screen
  waiting to slide in. Scrolling cannot reveal what was never rendered.
- **It doesn't wrap.** Content pushed past an edge is gone, not brought round the
  other side. So even the character and a half you have simply leaves.
- **The vacated area isn't cleared.** MicroPython's own \`framebuf\` docs warn that
  scroll "may leave a footprint of the previous colours" — the space behind the
  shift is undefined rather than blank, which is why a naive scroll loop smears.

\`scroll()\` is a **buffer** operation, for animating something already drawn in
full: nudging a sprite, a bouncing dot, shifting a 12 × 8 image. The name invites
the misreading, because "scroll" on a display usually means scrolling a document.

None of this is specific to the Modulino — it is how \`framebuf\` behaves
everywhere, including on an SSD1306. A 128-wide OLED just hides it for longer;
twelve columns make it bite immediately.

So a marquee redraws each frame, at a moving negative offset. Every frame draws
the **whole** string from a shifted origin, so the panel's clipping window lands
on a different slice of it — and letters genuinely arrive from the right because
they are re-rendered, not shuffled along:

\`\`\`python
from time import sleep_ms

message = "HELLO"
WIDTH = 12                       # the panel is 12 columns wide

# Start at -WIDTH so the first frame draws the text just off the RIGHT edge, and
# run until it has fully left on the left. Starting at 0 would open with the
# message already sitting on the panel, which is not what a marquee should do.
for step in range(-WIDTH, len(message) * 8):
    matrix.clear()
    matrix.text(-step, 0, message)
    matrix.show()
    sleep_ms(80)
\`\`\`

### Grayscale

Ask for it at construction and each pixel takes a brightness of 0–15 instead of
on/off. The frame buffer grows from 12 bytes to 48, so it's a little slower to
push:

\`\`\`python
matrix = ModulinoLEDMatrix(use_grayscale=True)
matrix.set_pixel(5, 3, 8)    # half brightness
matrix.show()
\`\`\`

### Animations

\`Animation\` takes \`(frame_bytes, duration_ms)\` pairs; \`FPSAnimation\` takes plain
frames at a fixed rate:

\`\`\`python
from modulino import ModulinoLEDMatrix, Animation

frames = [
    (b'\\x00\\x00\\x00\\x00\\x10\\x00\\x00\\x00\\x00\\x00\\x00\\x00', 66),
    (b'\\x00\\x00\\x00\\x20\\x10\\x00\\x00\\x00\\x00\\x00\\x00\\x00', 40),
]
Animation(matrix, frames).play(loop=True)
\`\`\`

A monochrome frame is 12 bytes; a grayscale one is 48.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoLEDMatrix

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

# Naming the address skips the library's auto-discovery, which does not find
# every board. Snakie has this number on the part's details page.
matrix = ModulinoLEDMatrix(i2c_bus=i2c, address=0x39)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | **LED Matrix** | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | **no** — LSM6DSOX |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-ledmatrix/) (ABX00152)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-light",name:"Modulino Light",description:"LTR-381RGB-01 ambient light, colour and IR sensor on an I²C Modulino.",manufacturer:"Arduino",family:"Sensor",tags:["modulino","arduino","i2c","qwiic","light","colour","ambient","ltr-381rgb","sensor"],package:"SMD",voltage:"3.3V",partNumber:"ABX00111",properties:{interface:"I²C (0x53, FIXED — no onboard MCU)",sensor:"LTR-381RGB-01 ambient light + colour",measures:"lux, red/green/blue, colour temperature (K), infrared",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.12",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"right",pins:[{name:"GND",type:"gnd",number:1,shape:"header",rotation:90,x:.593804779053,y:.95009490694},{name:"3v3",type:"pwr",number:2,shape:"header",rotation:90,x:.533101654053,y:.948926821367},{name:"SDA",type:"io",number:3,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",rotation:90,x:.46982711792,y:.948926821367},{name:"SCL",type:"io",number:4,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",rotation:90,x:.407344970703,y:.95009490694},{name:"GND",type:"gnd",number:8,shape:"header",rotation:270,x:.593804779053,y:.048887736163},{name:"GND",type:"gnd",number:7,shape:"header",rotation:270,x:.533101654053,y:.048887736163},{name:"3v3",type:"pwr",number:6,shape:"header",rotation:270,x:.46982711792,y:.048887736163},{name:"GND",type:"gnd",number:5,shape:"header",rotation:270,x:.407344970703,y:.048887736163}]}],mountingHoles:[{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5},{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.94512,y:.5,rotation:90,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.05488,y:.5,rotation:270,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.png",rear:{image:"rear.png"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[83],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-buttons/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Light

An **LTR-381RGB-01** on Arduino's I²C Modulino board: ambient light in lux, red,
green and blue channels, a colour temperature in kelvin, and infrared — so it
can tell you how bright a room is *and* what colour the light in it is.

## Address — this one is fixed

**\`0x53\`, and it cannot be changed.** There's no MCU on this board: the
LTR-381RGB-01 answers for itself, so the address is set in silicon. Two Light
modules **cannot share a chain**.

That's the split across the range: the modules with an onboard MCU (Buttons,
Buzzer, Knob, Pixels, Motors…) can be re-addressed; the four bare-sensor ones
(Light, Distance, Thermo, Movement) can't.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoLight

light = ModulinoLight()

print(light.lux)                      # ambient brightness
print(light.r, light.g, light.b)      # colour channels
print(light.colour_temperature)       # kelvin
print(light.ir)                       # infrared
\`\`\`

Reach the chip directly for gain and integration time when the defaults don't
suit — a dim room or a fast-moving robot both want tuning:

\`\`\`python
from modulino import ModulinoLight

light = ModulinoLight()

light.sensor          # the underlying LTR-381RGB-01 driver
\`\`\`

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoLight

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

light = ModulinoLight(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino, and this one needs a second: the Modulino
package's \`deps\` pull in \`github:arduino/micropython-ltr-381rgb-01\`, and \`mip\`
installs it for you.

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this when you place a Modulino on the board — once, however many
Modulinos your design has. **If the extra dependency doesn't arrive, this module
won't import**: check the board has a network connection when installing, since
mip fetches the deps at install time.

## Modulino addresses

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x04\` | Latch Relay | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x3C\` | Buzzer | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x48\` | Motors | yes |
| \`0x53\` | **Light** | **no** — LTR-381RGB-01 |
| \`0x58\` | Joystick | yes |
| \`0x6A\` / \`0x6B\` | Movement | **no** — LSM6DSOX |
| \`0x6C\` | Pixels | yes |
| \`0x70\` | Vibro | yes |
| \`0x72\` | LED Matrix | yes |
| \`0x74\` / \`0x76\` | Knob | yes |
| \`0x7C\` | Buttons | yes |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-light/) (ABX00111)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-motors",name:"Modulino Motors",description:"Dual H-bridge motor driver on an I²C Modulino — two DC motors, or one stepper.",manufacturer:"Arduino",family:"Motor",tags:["modulino","arduino","i2c","qwiic","motor","h-bridge","stepper","max22211"],package:"SMD",voltage:"3.3V",partNumber:"ABX00114",properties:{interface:"I²C (0x48, re-addressable — onboard MCU)",driver:"MAX22211 dual H-bridge",outputs:"2 brushed DC motors, 1 bipolar stepper, or solenoids/valves",current:"up to 3.8 A per channel",supply:"separate 5–24 V motor supply; logic stays 3.3 V",sensing:"per-channel current measurement"},version:"0.1.9",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadius:.22,cornerRadiusMm:4.6},headers:[{edge:"bottom",pins:[{name:"VIN",type:"pwr",number:4,shape:"header",x:.530688985189,y:.950169996388},{name:"GND",type:"gnd",number:3,shape:"header",x:.60033976237,y:.950169996388},{name:"A1",type:"other",number:9,shape:"header",x:.215284474691,y:.136603040404},{name:"A2",type:"other",number:10,shape:"header",x:.283895568848,y:.136603040404},{name:"B1",type:"other",number:11,shape:"header",x:.343759765625,y:.136603040404},{name:"B2",type:"other",number:12,shape:"header",x:.405014444987,y:.136615703916},{name:"P6",type:"io",number:2,capabilities:["digital"],shape:"header",x:.657203572591,y:.950169996388},{name:"SDA",type:"io",number:5,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.470720469157,y:.950169996388},{name:"SCL",type:"io",number:6,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.405014444987,y:.950169996388},{name:"SWCLK",type:"io",number:7,shape:"header",x:.343759765625,y:.950169996388},{name:"SWDIO",type:"io",number:8,shape:"header",x:.283895568848,y:.950169996388},{name:"VM",type:"pwr",number:1,shape:"header",x:.717562934028,y:.950169996388},{name:"VCC",type:"pwr",number:16,shape:"header",x:.790713348389,y:.136615703916},{name:"VM",type:"io",number:15,capabilities:["digital"],shape:"header",x:.727255486382,y:.136226259827},{name:"GND",type:"gnd",number:14,shape:"header",x:.663797624376,y:.136226259827},{name:"GND",type:"gnd",number:13,shape:"header",x:.60033976237,y:.136603040404}]}],mountingHoles:[{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5},{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.94512,y:.499259020126,rotation:90,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.05488,y:.5,rotation:270,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[36],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-motors/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Motors

A **MAX22211 dual H-bridge** on Arduino's I²C Modulino board: two brushed DC
motors, one bipolar stepper, or a couple of solenoids — up to **3.8 A per
channel**, with current sensing on both.

## Address

**\`0x48\`.** There's an MCU on this board rather than a bare driver chip, so the
address is **re-addressable** and two Motors modules can share a chain.

Worth knowing: \`0x48\` is also the default for the very common **ADS1115/ADS1015
ADC** and **TMP102**. If a scan shows \`0x48\` and you have one of those on the
bus too, one of them has to move.

## Power — this one needs its own supply

Logic runs at 3.3 V over QWIIC, but the motors do **not**: give \`VIN\` a separate
**5–24 V** supply sized for your motors. The two positive rails stay isolated;
the grounds are common, which is why \`GND\` on the screw terminal is the same net
as QWIIC ground in the Board View.

> Don't try to run motors off the QWIIC 3V3 — it can't source it, and a stalled
> motor pulling 3.8 A through a QWIIC cable is a fire, not a brownout.

| Terminal | What |
|---|---|
| VIN / GND | motor supply, 5–24 V |
| A1 / A2 | motor A |
| B1 / B2 | motor B |

For a **stepper**, one coil goes to A1/A2 and the other to B1/B2.

## Code

\`\`\`python
from modulino import ModulinoMotors

motors = ModulinoMotors()

motors.speed_a = 60          # 0–100 %
motors.speed_b = 60
motors.invert_b = True       # opposite side of a rover drives backwards

print(motors.sensed_current)  # (mA, mA) — a stalled motor shows up here

motors.stop()                 # brake
motors.release()              # coast
\`\`\`

As a stepper:

\`\`\`python
from modulino import ModulinoMotors

motors = ModulinoMotors()

motors.stepper_mode_enabled = True
motors.steps_per_revolution = 200
motors.move_stepper_rpm(400, rpm=60)   # two turns at 60 rpm
\`\`\`

## The Motor instrument

Snakie's **Motor** panel doesn't drive this board yet. The panel speaks signed
powers (\`-1.0\`…\`1.0\`) to a driver exposing \`drive(a, b)\` / \`stop_all()\` /
\`brake()\` / \`standby()\`, which is the bundled \`tb6612\` module's shape;
\`ModulinoMotors\` instead exposes unsigned \`speed_a\`/\`speed_b\` (0–100) plus
\`invert_a\`/\`invert_b\`. A small adapter bridges the two — tracked separately.

Everything above works today from your own code.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoMotors

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

motors = ModulinoMotors(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x04\` | Latch Relay | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x3C\` | Buzzer | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x48\` | **Motors** | yes |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x58\` | Joystick | yes |
| \`0x6A\` / \`0x6B\` | Movement | **no** — LSM6DSOX |
| \`0x6C\` | Pixels | yes |
| \`0x70\` | Vibro | yes |
| \`0x72\` | LED Matrix | yes |
| \`0x74\` / \`0x76\` | Knob | yes |
| \`0x7C\` | Buttons | yes |

The **no** rows have no onboard MCU: the sensor chip answers directly, so its
address is fixed in silicon and two of that module can't share a chain.

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-motors/) (ABX00114)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-movement",name:"Modulino Movement",description:"LSM6DSOX 6-axis IMU — accelerometer + gyroscope — on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Sensor",tags:["modulino","arduino","i2c","qwiic","imu","accelerometer","gyroscope","lsm6dsox","sensor"],package:"SMD",voltage:"3.3V",partNumber:"ABX00101",properties:{interface:"I²C (0x6A or 0x6B, set by a solder jumper — no onboard MCU)",sensor:"LSM6DSOXTR 6-axis IMU",measures:"linear acceleration (g) and angular velocity (dps), each on X/Y/Z",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.2",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"GND",type:"gnd",number:1,shape:"header",x:.7196906951060892,y:.04990509305968019},{name:"3v3",type:"pwr",number:2,shape:"header",x:.7807201038788757,y:.04990509305968019},{name:"SDx",type:"io",number:3,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.40644876191924023,y:.0495031499210843},{name:"SCx",type:"io",number:4,signals:{i2c:"SCL"},shape:"header",x:.46689834594726565,y:.04990509305968019},{name:"SCL",type:"io",number:8,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4061952209472656,y:.9511122638369459},{name:"SDA",type:"io",number:7,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.46689834594726565,y:.9511122638369459},{name:"3v3",type:"pwr",number:6,shape:"header",x:.5301728820800782,y:.9511122638369459},{name:"GND",type:"gnd",number:5,shape:"header",x:.592655029296875,y:.9511122638369459},{name:"INT",type:"io",side:"rear",gpio:8,capabilities:["digital"],shape:"header",x:.344926011064748,y:.04743085674683003},{name:"INT2",type:"io",side:"rear",gpio:9,capabilities:["digital"],shape:"header",x:.40644876191924023,y:.04743085674683003},{name:"SDO",type:"io",side:"rear",gpio:10,capabilities:["digital"],shape:"header",x:.46689834594726565,y:.04990509305968019},{name:"CS",type:"io",side:"rear",gpio:11,capabilities:["digital"],shape:"header",x:.6568434050670267,y:.0495031499210843},{name:"SD0/SA0",type:"io",side:"rear",gpio:12,capabilities:["digital"],shape:"header",x:.7196906951060892,y:.05167601111058056},{name:"OCSAUX",type:"io",side:"rear",gpio:13,capabilities:["digital"],shape:"header",x:.7807201038788757,y:.05167601111058056}]}],mountingHoles:[{x:.10309460489908853,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10309460489908853,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05488,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94512,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",rear:{image:"rear.jpg",imageLayer:{x:-.000248616536458357,y:.0003893618578665048,w:1,h:1}},mesh:"modulino.stl",meshUnits:"mm",mass_g:3.9,i2cAddresses:[106,107],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-buttons/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Movement

An **LSM6DSOX** six-axis IMU on Arduino's I²C Modulino board: a three-axis
accelerometer and a three-axis gyroscope in one chip. It tells you which way is
down, how fast the board is turning, and — with a bit of arithmetic — pitch and
roll.

## Address — \`0x6A\` or \`0x6B\`

There's no MCU on this board; the LSM6DSOX answers for itself, so the address is
set in silicon rather than in software. A **solder jumper** on the board picks
between the two, which is how you get two Movement modules on one chain — but it
means moving one is a soldering iron job, not a line of code.

The library tries both addresses in turn, so you don't normally have to say which
you have.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoMovement

movement = ModulinoMovement()

while True:
    print(movement.acceleration)      # g, as .x / .y / .z
    print(movement.angular_velocity)  # degrees per second
\`\`\`

Both properties return a named tuple, so you can pull one axis out or unpack all
three:

\`\`\`python
a = movement.acceleration
print(a.z)

x, y, z = movement.angular_velocity
\`\`\`

| Property | Returns |
|---|---|
| \`.acceleration\` | linear acceleration in **g**, X/Y/Z |
| \`.angular_velocity\` | rotation rate in **degrees per second**, X/Y/Z |
| \`.acceleration_magnitude\` | length of the acceleration vector — ≈ 1.0 at rest |
| \`.angular_velocity_magnitude\` | length of the rotation vector — ≈ 0 at rest |

### Is it level?

At rest the only acceleration is gravity, so \`.acceleration_magnitude\` reads
about **1.0 g**. That makes it an easy sanity check that the board is talking
sense before you trust anything else it says:

\`\`\`python
from time import sleep

while True:
    a = movement.acceleration
    if abs(a.z - 1.0) < 0.05:
        print("flat")
    sleep(0.2)
\`\`\`

Note the gyroscope measures **rate of turn**, not angle — hold the board still at
45° and it reads zero. Getting an angle out means integrating over time, and the
error accumulates; fusing it with the accelerometer is the usual answer.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoMovement

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

movement = ModulinoMovement(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino, and it brings the \`lsm6dsox\` driver with it:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | **Movement** | solder jumper only |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-movement/) (ABX00101)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-pixels",name:"Modulino Pixels",description:"Eight addressable RGB LEDs in a row, per-LED colour and brightness, on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Output",tags:["modulino","arduino","i2c","qwiic","addressable-led","rgb","led","output"],package:"SMD",voltage:"3.3V",partNumber:"ABX00109",properties:{interface:"I²C (0x36, re-addressable — onboard MCU)",leds:"8 × LC8822-2020 addressable RGB, 2.0 mm square",control:"per-LED colour and 0–100 brightness, applied on show()",mcu:"STM32C011F4",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.14",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"GND",type:"gnd",side:"rear",number:10,shape:"header",x:.2237909444173177,y:.05216997028274617},{name:"GND",type:"gnd",side:"rear",number:9,shape:"header",x:.28551470721209493,y:.05216997028274617},{name:"3v3",type:"pwr",side:"rear",number:8,shape:"header",x:.3475292294937621,y:.05216997028274617},{name:"PF2",type:"io",side:"rear",number:7,capabilities:["digital"],shape:"header",x:.41004730224609376,y:.05216997028274617},{name:"SWCLK",type:"io",side:"rear",number:6,shape:"header",x:.4718341657850477,y:.05216997028274617},{name:"SWDIO",type:"io",side:"rear",number:5,shape:"header",x:.5324097583912037,y:.05216997028274617},{name:"TX1",type:"io",side:"rear",number:4,capabilities:["uart"],signals:{uart:"TX"},buses:{uart:1},shape:"header",x:.5954078928629557,y:.05216997028274617},{name:"RX1",type:"io",side:"rear",number:3,capabilities:["uart"],signals:{uart:"RX"},buses:{uart:1},shape:"header",x:.6558572839807582,y:.05216997028274617},{name:"D0",type:"io",side:"rear",number:2,capabilities:["digital"],shape:"header",x:.7175810467755354,y:.05216997028274617},{name:"C0",type:"io",side:"rear",number:1,capabilities:["digital"],shape:"header",x:.7793048095703126,y:.05216997028274617},{name:"GND",type:"gnd",side:"rear",number:11,shape:"header",x:.41004730224609376,y:.9499496671554293},{name:"3v3",type:"pwr",side:"rear",number:12,shape:"header",x:.4718341657850477,y:.9499496671554293},{name:"SDA",type:"io",side:"rear",number:13,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.5324097583912037,y:.9499496671554293},{name:"SCL",type:"io",side:"rear",number:14,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.5954078928629557,y:.9499496671554293}]}],mountingHoles:[{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],onboardLeds:[{kind:"neopixel",x:.235,y:.5,label:"1",sizeMm:2},{kind:"neopixel",x:.3107,y:.5,label:"2",sizeMm:2},{kind:"neopixel",x:.3864,y:.5,label:"3",sizeMm:2},{kind:"neopixel",x:.4621,y:.5,label:"4",sizeMm:2},{kind:"neopixel",x:.5379,y:.5,label:"5",sizeMm:2},{kind:"neopixel",x:.6136,y:.5,label:"6",sizeMm:2},{kind:"neopixel",x:.6893,y:.5,label:"7",sizeMm:2},{kind:"neopixel",x:.765,y:.5,label:"8",sizeMm:2}],connectors:[{z:0,kind:"qwiic",x:.05183,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94817,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",imageLayer:{x:-.00028734842936198324,y:0,w:1,h:1},rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[54],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-pixels/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Pixels

Eight **LC8822-2020** addressable RGB LEDs in a row, each with its own colour and
its own brightness. An onboard **STM32C011F4** drives them, so there's no strict
bit-banged timing to get right — you send colours over I²C.

## Address — \`0x36\`

There's an MCU on this one, so the address is **software-configurable** — which
is how you run two Pixels strips on one chain.

Mind the shift if you go reading Arduino's own material: the library declares the
module's *pinstrap* as \`0x6C\`, and the firmware answers on **half** that. \`0x36\`
is what a bus scan reports.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

Eight LEDs at full white is roughly **80 mA** off the QWIIC 3V3 rail. That's fine
on its own; it's worth remembering when this is the fourth module on a chain.

## Code

Every setter only stages a change. **Nothing lights up until \`.show()\`** — that's
the one thing that catches people out:

\`\`\`python
from modulino import ModulinoPixels, ModulinoColor

pixels = ModulinoPixels()

pixels.set_all_color(ModulinoColor.BLUE, 50)
pixels.show()
\`\`\`

| Call | What |
|---|---|
| \`.set_rgb(i, r, g, b, brightness)\` | one LED, 0–255 each, brightness 0–100 |
| \`.set_color(i, color, brightness)\` | one LED from a \`ModulinoColor\` |
| \`.set_range_rgb(from, to, r, g, b, brightness)\` | an inclusive span |
| \`.set_all_rgb(r, g, b, brightness)\` / \`.set_all_color(…)\` | all eight |
| \`.set_brightness(i, b)\` / \`.set_all_brightness(b)\` | brightness alone |
| \`.clear(i)\` / \`.clear_range(from, to)\` / \`.clear_all()\` | off |
| \`.show()\` | push the staged frame to the LEDs |

\`ModulinoColor\` ships \`RED\`, \`GREEN\`, \`BLUE\`, \`YELLOW\`, \`CYAN\`, \`MAGENTA\` and
\`WHITE\`, and you can build your own with \`ModulinoColor(r, g, b)\`.

### Index them like a list

The setters return the object, so they chain; and \`pixels[i] = …\` works with a
3- or 4-tuple (the fourth being brightness), or \`None\` to clear one:

\`\`\`python
from modulino import ModulinoPixels

pixels = ModulinoPixels()

pixels[0] = (255, 0, 0)        # red, full brightness
pixels[1] = (0, 255, 0, 25)    # green, dimmed
pixels[2] = None               # off
pixels.show()
\`\`\`

### A moving dot

Brightness is separate from colour, which makes a fading trail easy — set the
colour once, then walk the brightness along:

\`\`\`python
from modulino import ModulinoPixels, ModulinoColor
from time import sleep

pixels = ModulinoPixels()

while True:
    for i in range(8):
        pixels.clear_all()
        pixels.set_color(i, ModulinoColor.CYAN, 60)
        pixels.show()
        sleep(0.08)
\`\`\`

Indices are **0–7**; anything outside raises \`ValueError\` rather than silently
doing nothing.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoPixels

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

pixels = ModulinoPixels(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | **Pixels** | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | solder jumper only |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-pixels/) (ABX00109)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-thermo",name:"Modulino Thermo",description:"HS3003 temperature and relative-humidity sensor on an I²C Modulino, daisy-chainable over QWIIC.",manufacturer:"Arduino",family:"Sensor",tags:["modulino","arduino","i2c","qwiic","temperature","humidity","env","hs3003","sensor"],package:"SMD",voltage:"3.3V",partNumber:"ABX00103",properties:{interface:"I²C (0x44, fixed in silicon — no onboard MCU)",sensor:"Renesas HS3003 temperature + relative humidity",measures:"−40 °C to +125 °C, 0–100 % RH, 14-bit each",accuracy:"±0.25 °C, ±2.8 % RH",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.2",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"SCL",type:"io",number:1,gpio:0,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4083082834879558,y:.951690015983381},{name:"SDA",type:"io",number:2,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.4702770657009549,y:.951690015983381},{name:"3v3",type:"pwr",number:3,shape:"header",x:.532245847913954,y:.951690015983381},{name:"GND",type:"gnd",shape:"header",x:.5941137186686198,y:.951690015983381}]}],mountingHoles:[{x:.10976,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10976,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05183,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94817,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",imageLayer:{x:.0002330525716145726,y:0,w:1,h:1},rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:3.6,i2cAddresses:[68],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-thermo/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Thermo

A Renesas **HS3003** temperature and relative-humidity sensor. It reads
−40 °C to +125 °C and 0–100 % RH, at ±0.25 °C and ±2.8 % RH, 14 bits each.

## Address — \`0x44\`, and it can't move

There's **no MCU** on this board; the HS3003 answers for itself, so the address
is fixed by the silicon. Unlike the modules with an MCU, it can't be changed in
software *or* by a solder jumper — which means **you can never have two Thermos
on one bus**. Two rooms means two buses (or a Modulino Hub).

Because it's the bare sensor, the address is also **not** shifted: \`0x44\` is what
the library asks for and \`0x44\` is what a scan reports.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

## Code

\`\`\`python
from modulino import ModulinoThermo

thermo = ModulinoThermo()

print(thermo.temperature)        # °C
print(thermo.relative_humidity)  # % RH
\`\`\`

| Property | Returns |
|---|---|
| \`.temperature\` | degrees Celsius |
| \`.relative_humidity\` | percent RH |
| \`.measurements\` | both at once, as a \`Measurement\` named tuple |

### Read both in one go

\`.temperature\` and \`.relative_humidity\` each trigger a **fresh** sensor read, so
asking for both separately costs two conversions and can hand you two readings
taken microseconds apart. \`.measurements\` gets them from one:

\`\`\`python
from modulino import ModulinoThermo

thermo = ModulinoThermo()

m = thermo.measurements
print(m.temperature, m.relative_humidity)

t, rh = thermo.measurements     # it unpacks, too
\`\`\`

### Handle \`None\`

If a conversion is still in flight the sensor reports stale data, and the driver
turns that into **\`None\`** rather than a wrong number. Check before you format,
or a \`:.1f\` will blow up on you:

\`\`\`python
from modulino import ModulinoThermo
from time import sleep

thermo = ModulinoThermo()

while True:
    t, rh = thermo.measurements
    if t is not None:
        print(f"{t:.1f} °C, {rh:.1f} %")
    sleep(2)
\`\`\`

The sensor self-heats slightly if you hammer it; a couple of seconds between
reads is plenty for room air, which moves slowly anyway.

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoThermo

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

thermo = ModulinoThermo(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino, and it pulls in the \`micropython_hs3003\`
driver this board needs as a dependency:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | Vibro | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | **Thermo** | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | solder jumper only |

Note \`0x44\` is a busy address — plenty of unrelated breakouts use it, so a scan
hit there isn't proof it's this board.

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-thermo/) (ABX00103)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"modulino-vibro",name:"Modulino Vibro",description:"Vibration motor for haptic feedback, driven over I²C by duration and power level, on a daisy-chainable Modulino.",manufacturer:"Arduino",family:"Output",tags:["modulino","arduino","i2c","qwiic","haptic","vibration","motor","output"],package:"SMD",voltage:"3.3V",partNumber:"ABX00130",properties:{interface:"I²C (0x38, re-addressable — onboard MCU)",motor:"VZ43FM1B8230001L vibration motor, 12,000 rpm rated",current:"67 mA typical, 85 mA maximum while running",control:"duration in milliseconds plus a PowerLevel intensity",mcu:"STM32C011F4",chain:"QWIIC socket at each end, same bus in parallel"},version:"0.1.2",pcbColor:"#00979d",aspect:1.617,dimensions:{width:41,height:25.36},shape:{kind:"rect",cornerRadiusMm:4.6},headers:[{edge:"left",pins:[{name:"SCL",type:"io",number:14,capabilities:["i2c"],signals:{i2c:"SCL"},shape:"header",x:.4076634724934896,y:.9515518685871369},{name:"SDA",type:"io",number:12,capabilities:["i2c"],signals:{i2c:"SDA"},shape:"header",x:.4685789659288195,y:.9515518685871369},{name:"3v3",type:"pwr",number:12,shape:"header",x:.5294944593641493,y:.9515518685871369},{name:"GND",type:"gnd",number:11,shape:"header",x:.5904099527994792,y:.9515518685871369},{name:"PA0",type:"io",number:1,capabilities:["digital"],shape:"header",x:.2793975830078125,y:.047769975712372056},{name:"RX1",type:"io",number:2,capabilities:["uart"],signals:{uart:"RX"},buses:{uart:1},shape:"header",x:.3417987496512277,y:.047769975712372056},{name:"TX1",type:"io",number:3,capabilities:["uart"],signals:{uart:"TX"},buses:{uart:1},shape:"header",x:.4046814836774554,y:.047769975712372056},{name:"SWDIO",type:"io",number:4,capabilities:["digital"],shape:"header",x:.4673234340122768,y:.047769975712372056},{name:"SWCLK",type:"io",number:5,capabilities:["digital"],shape:"header",x:.5299653843470982,y:.047769975712372056},{name:"PF2",type:"io",number:6,capabilities:["digital"],shape:"header",x:.5926073346819196,y:.047769975712372056},{name:"3v3",type:"pwr",number:9,shape:"header",x:.6552492850167411,y:.047769975712372056},{name:"GND",type:"gnd",number:10,shape:"header",x:.7178912353515625,y:.047769975712372056}]}],mountingHoles:[{x:.10642732788085937,y:.18454,diameter:1.5},{x:.89024,y:.18454,diameter:1.5},{x:.89024,y:.81546,diameter:1.5},{x:.10642732788085937,y:.81546,diameter:1.5}],rails:[{name:"GND",pins:["GND","GND-B"]},{name:"3V3",pins:["3V3","3V3-B"]},{name:"SDA",pins:["SDA","SDA-B"]},{name:"SCL",pins:["SCL","SCL-B"]}],connectors:[{z:0,kind:"qwiic",x:.05183,y:.5,rotation:270,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]},{z:0,kind:"qwiic",x:.94817,y:.5,rotation:90,pins:[{name:"GND-B",type:"gnd"},{name:"3V3-B",type:"pwr"},{name:"SDA-B",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"SCL-B",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}}]}],image:"image.jpg",imageLayer:{x:-.00024861653645832926,y:0,w:1,h:1},rear:{image:"rear.jpg"},mesh:"modulino.stl",meshUnits:"mm",mass_g:4.4,i2cAddresses:[56],library:{module:"modulino",docs:"https://docs.arduino.cc/hardware/modulino-vibro/"},drivers:[{source:"module:modulino",target:"lib/modulino",label:"Arduino Modulino library"}],layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Modulino Vibro

A **VZ43FM1B8230001L** vibration motor for haptic feedback, driven over I²C by an
onboard **STM32C011F4**. You give it a duration and an intensity; the board runs
the motor and stops it on time without your code waiting around.

## Address — \`0x38\`

There's an MCU on this one, so the address is **software-configurable** — which
is how you run two Vibros on one chain.

Mind the shift if you go reading Arduino's own material: the library declares the
module's *pinstrap* as \`0x70\`, and the firmware answers on **half** that. \`0x38\`
is what a bus scan reports — and note that clashes with the common
**AHT10 / AHT20** temperature-humidity breakout, so if a scan shows \`0x38\` and
you have one of those on the bus, one of them has to move.

## Wiring

A QWIIC socket at **each end**, both on the same bus in parallel — plug into
either and chain the next module off the other.

| Pin | What |
|---|---|
| GND | ground |
| 3V3 | 3.3 V |
| SDA | I²C data |
| SCL | I²C clock |

The motor draws **67 mA typical, 85 mA maximum** while running, on top of the
MCU's ~3.4 mA. That's the biggest single draw on a QWIIC chain — worth checking
your 3V3 supply if the bus misbehaves only while it's buzzing.

## Code

\`\`\`python
from modulino import ModulinoVibro

vibro = ModulinoVibro()

vibro.on(500)      # buzz for half a second, then stop by itself
\`\`\`

| Call | What |
|---|---|
| \`.on(length_ms, power, blocking)\` | run the motor |
| \`.off()\` | stop it now |

\`.on()\` **returns immediately** by default — the board's own timer stops the
motor after \`length_ms\`, so your loop carries on. Pass \`blocking=True\` if you
want the call to wait it out instead.

Called with no arguments at all, \`.on()\` runs for 65535 ms — effectively "until
told otherwise".

### Intensity

The \`power\` argument takes a \`PowerLevel\` constant rather than a raw number:

\`\`\`python
from modulino import ModulinoVibro, PowerLevel

vibro = ModulinoVibro()

vibro.on(200, PowerLevel.GENTLE)
\`\`\`

| Constant | Value |
|---|---|
| \`PowerLevel.STOP\` | 0 |
| \`PowerLevel.GENTLE\` | 25 |
| \`PowerLevel.MODERATE\` | 35 |
| \`PowerLevel.MEDIUM\` | 45 — the default |
| \`PowerLevel.INTENSE\` | 55 |
| \`PowerLevel.POWERFUL\` | 65 |
| \`PowerLevel.MAXIMUM\` | 75 |

### A double tap

Short bursts read as distinct events; long ones read as an alarm. Because
\`.on()\` doesn't block, a pattern needs its own timing:

\`\`\`python
from modulino import ModulinoVibro, PowerLevel
from time import sleep_ms

vibro = ModulinoVibro()

for _ in range(2):
    vibro.on(80, PowerLevel.INTENSE)
    sleep_ms(180)
\`\`\`

## On a non-Arduino board, pass the I²C bus yourself

The library works out which pins carry I²C from \`os.uname().machine\`, against a
table of **Arduino** boards. On anything else — a Pico, a Tiny 2350, an ESP32 —
that lookup fails and construction raises:

\`\`\`
RuntimeError: I2C interface couldn't be determined automatically for '<your board>'
\`\`\`

It isn't a wiring fault, and nothing is wrong with the module. Hand it a bus and
it works:

\`\`\`python
from machine import I2C, Pin
from modulino import ModulinoVibro

# Use YOUR board's I²C pins — Snakie shows them on the board's pinout.
i2c = I2C(0, sda=Pin(4), scl=Pin(5))

vibro = ModulinoVibro(i2c_bus=i2c)
\`\`\`

Every Modulino class takes \`i2c_bus\`, so one bus serves a whole chain — build it
once and pass it to each module.

## Install the library

One package covers every Modulino:

\`\`\`python
mip.install("github:arduino/arduino-modulino-mpy")
\`\`\`

Snakie offers this for you when you place a Modulino on the board — and only
once, however many Modulinos your design has.

## Modulino addresses

As they appear **in a bus scan**:

| Address | Module | Re-addressable? |
|---|---|---|
| \`0x02\` | Latch Relay | yes |
| \`0x1E\` | Buzzer | yes |
| \`0x24\` | Motors | yes |
| \`0x29\` | Distance | **no** — VL53L4CD |
| \`0x2C\` | Joystick | yes |
| \`0x36\` | Pixels | yes |
| \`0x38\` | **Vibro** | yes |
| \`0x39\` | LED Matrix | yes |
| \`0x3A\` / \`0x3B\` | Knob | yes |
| \`0x3E\` | Buttons | yes |
| \`0x44\` | Thermo | **no** — HS3003 |
| \`0x53\` | Light | **no** — LTR-381RGB-01 |
| \`0x6A\` / \`0x6B\` | Movement | solder jumper only |

## Links

- [Product page](https://docs.arduino.cc/hardware/modulino-vibro/) (ABX00130)
- [MicroPython library](https://github.com/arduino/arduino-modulino-mpy)
`},{id:"molex-5264-3",name:"Molex Mini-SPOX 5264 3-way plug",description:"Crimp housing on the end of a lead, 2.5 mm pitch. The lead on Feetech STS3215 bus servos (D V G).",manufacturer:"Molex",family:"Connector",tags:["connector","plug","molex-5264"],package:"Crimp housing",pinSpacing:2.5,partNumber:"50-37-5003",properties:{pitch:"2.5 mm",ways:3,servo:"Feetech STS3215 (two per servo, daisy chained)"},version:"0.1.0",pcbColor:"#f1ecd9",aspect:2.1522,dimensions:{width:9.9,height:4.6},shape:{kind:"rect",cornerRadius:.3},headers:[{edge:"bottom",pins:[{number:1,name:"D",label:"D",type:"io",shape:"header",x:.2475,y:.55},{number:2,name:"V",label:"V",type:"pwr",shape:"header",x:.5,y:.55},{number:3,name:"G",label:"G",type:"gnd",shape:"header",x:.7525,y:.55}]}],mesh:"model.stl",meshUnits:"mm"},{id:"motor2040",name:"Pimoroni Motor 2040",description:"RP2040 quad DC-motor controller with encoder inputs, current sensing and a Qw/ST connector",manufacturer:"Pimoroni",family:"Microcontroller",mcu:"RP2040",partNumber:"PIM618",package:"Board",pinSpacing:2.54,voltage:"3.3V",version:"0.1.0",pcbColor:"#12181f",aspect:1.368,dimensions:{width:52,height:38},shape:{kind:"rect",cornerRadius:.06},headers:[{edge:"left",pins:[{number:1,name:"EA A",type:"io",gpio:0,capabilities:["digital"],shape:"header",rotation:180},{number:2,name:"EA B",type:"io",gpio:1,capabilities:["digital"],shape:"header",rotation:180},{number:3,name:"EB A",type:"io",gpio:2,capabilities:["digital"],shape:"header",rotation:180},{number:4,name:"EB B",type:"io",gpio:3,capabilities:["digital"],shape:"header",rotation:180},{number:5,name:"EC A",type:"io",gpio:12,capabilities:["digital"],shape:"header",rotation:180},{number:6,name:"EC B",type:"io",gpio:13,capabilities:["digital"],shape:"header",rotation:180},{number:7,name:"ED A",type:"io",gpio:14,capabilities:["digital"],shape:"header",rotation:180},{number:8,name:"ED B",type:"io",gpio:15,capabilities:["digital"],shape:"header",rotation:180}]},{edge:"right",pins:[{number:9,name:"MA+",type:"io",gpio:4,capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"header",rotation:0},{number:10,name:"MA-",type:"io",gpio:5,capabilities:["digital","pwm"],signals:{pwm:"B"},shape:"header",rotation:0},{number:11,name:"MB+",type:"io",gpio:6,capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"header",rotation:0},{number:12,name:"MB-",type:"io",gpio:7,capabilities:["digital","pwm"],signals:{pwm:"B"},shape:"header",rotation:0},{number:13,name:"MC+",type:"io",gpio:8,capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"header",rotation:0},{number:14,name:"MC-",type:"io",gpio:9,capabilities:["digital","pwm"],signals:{pwm:"B"},shape:"header",rotation:0},{number:15,name:"MD+",type:"io",gpio:10,capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"header",rotation:0},{number:16,name:"MD-",type:"io",gpio:11,capabilities:["digital","pwm"],signals:{pwm:"B"},shape:"header",rotation:0}]},{edge:"bottom",pins:[{number:17,name:"TX",type:"io",gpio:16,capabilities:["digital","uart"],signals:{uart:"TX"},buses:{uart:0},shape:"header",rotation:90},{number:18,name:"RX",type:"io",gpio:17,capabilities:["digital","uart"],signals:{uart:"RX"},buses:{uart:0},shape:"header",rotation:90},{number:19,name:"INT",type:"io",gpio:19,capabilities:["digital"],shape:"header",rotation:90},{number:20,name:"USER",type:"io",gpio:23,capabilities:["digital"],shape:"header",rotation:90}]}],connectors:[{kind:"qwiic",label:"QW/ST",x:.5,y:.92,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",gpio:20,capabilities:["i2c"],signals:{i2c:"SDA"},buses:{i2c:0}},{name:"SCL",type:"io",gpio:21,capabilities:["i2c"],signals:{i2c:"SCL"},buses:{i2c:0}}]}],onboardLeds:[{kind:"neopixel",gpio:18,x:.5,y:.12}],tags:["rp2040","motor","encoder","robotics","pimoroni"],library:{module:"motor",docs:"https://github.com/pimoroni/pimoroni-pico/tree/main/micropython/examples/motor2040"},helpText:`# Pimoroni Motor 2040 (RP2040)

An **RP2040** board that drives **4 DC motors** (up to ~10 V / 0.5 A each) with
per-motor **current sensing**, **4 quadrature encoder** inputs, 2 analog sensor
inputs, a WS2812 RGB LED and a Qw/ST (Qwiic / STEMMA QT) **I²C** connector.

## Motors & encoders → GPIO

| Motor | +  | −  | Encoder | A | B |
|:------|:---|:---|:--------|:--|:--|
| A | GP4 | GP5 | A | GP0 | GP1 |
| B | GP6 | GP7 | B | GP2 | GP3 |
| C | GP8 | GP9 | C | GP12 | GP13 |
| D | GP10 | GP11 | D | GP14 | GP15 |

Other pins: TX/TRIG **GP16**, RX/ECHO **GP17**, WS2812 LED **GP18**, I²C **INT
GP19 · SDA GP20 · SCL GP21**, user button **GP23**, and a shared sense ADC on
**GP29** (per-motor current, board voltage, driver fault + 2 sensors via a mux).

## Powering motors

Feed motor power (up to ~10 V) into the board's **screw terminal**. Each motor
output is a **+ / −** pair driven as a complementary PWM H-bridge — don't wire a
motor pin to logic.

## MicroPython

The \`motor\` / \`motor2040\` (and \`encoder\`) modules are built into **Pimoroni's
MicroPython firmware** — flash the Pico-family Pimoroni build (link below), then:

\`\`\`python
import time
from motor import Motor, motor2040

m = Motor(motor2040.MOTOR_A)   # motor A = GP4 / GP5
m.enable()
m.full_positive();  time.sleep(2)   # full speed one way
m.stop();           time.sleep(1)
m.full_negative();  time.sleep(2)   # full speed the other way
m.coast()
\`\`\`

Read an encoder with the \`encoder\` module (\`Encoder(0, motor2040.ENCODER_A)\`),
or drive all four motors together with \`MotorCluster\`. See the examples below.

## Links
- [Pimoroni Motor 2040 product page](https://shop.pimoroni.com/products/motor-2040) (PIM618)
- [MicroPython examples](https://github.com/pimoroni/pimoroni-pico/tree/main/micropython/examples/motor2040)
- [Pimoroni MicroPython firmware releases](https://github.com/pimoroni/pimoroni-pico/releases)
`},{id:"mx1508",name:"MX1508",family:"Breakout",package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.2.1",pcbColor:"#b33e42",aspect:.5,dimensions:{width:24.5,height:21},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",shape:"round",x:.0969480895996094,y:.10008971320258248},{name:"GND",type:"gnd",shape:"round",x:.09532127380371093,y:.2604330698649089},{name:"IN1",type:"io",gpio:0,capabilities:["digital","pwm"],shape:"round",x:.23064493815104167,y:.5150479973687067},{name:"IN2",type:"io",gpio:1,capabilities:["digital","pwm"],shape:"round",x:.23064493815104167,y:.6400479973687067},{name:"IN3",type:"io",gpio:4,capabilities:["digital","pwm"],shape:"round",rotation:180,x:.23064493815104167,y:.7807955339219836},{name:"IN4",type:"io",gpio:5,capabilities:["digital"],shape:"round",rotation:180,x:.23064493815104167,y:.9057955339219836},{name:"OUT1",type:"io",gpio:6,capabilities:["digital"],shape:"round",x:.8296396891276043,y:.5150479973687067},{name:"OUT2",type:"io",gpio:7,capabilities:["digital"],shape:"round",x:.8296396891276043,y:.6400479973687067},{name:"OUT3",type:"io",gpio:8,capabilities:["digital"],shape:"round",x:.8296396891276043,y:.7807955339219836},{name:"OUT4",type:"io",gpio:9,capabilities:["digital"],shape:"round",rotation:0,x:.8296396891276043,y:.9057955339219836}]}],mountingHoles:[{x:.10914685567220052,y:.3961333889431423,diameter:1.2}],shapes:[{kind:"rect",x:.46435175577799487,y:.4775364091661241,fill:"#1c2227",stroke:"#8a8f96",strokeWidth:0,w:.16,h:.47},{kind:"circle",x:.37448577880859374,y:.22480242411295565,label:"100 16V VT",fill:"#b6b6be",stroke:"#ffffff",strokeWidth:1,r:.13,labelFontSize:15,labelAlign:"left",labelWrap:!0,labelColor:"#000000"},{kind:"circle",x:.6737740071614585,y:.22480242411295565,fill:"#b6b6be",stroke:"#ffffff",strokeWidth:1,r:.13}],image:"image.jpg",imageLayer:{x:-.03228909810384106,y:-.03272606743706563,w:1.0659733835856118,h:1.0659733835856118},library:{module:"mx1508"},drivers:[{source:"mx1508.py",target:"lib/mx1508.py",label:"MX1508 motor driver"}],mesh:"model.stl",meshUnits:"mm",electrical:{model:"consumer",maxCurrentA:2.5,currentDrawA:.4,stallCurrentA:3,terminals:{positive:"VCC",negative:"GND"}},layerVisibility:{pcb:!0,image:!0,holes:!0,pins:!0,components:!0},helpText:`# MX1508 Dual H-Bridge Motor Driver

A tiny, cheap dual H-bridge that drives **two DC motors** forwards and backwards.
Great for little robots — each motor gets two input pins, and PWM on those pins
sets the speed.

## Wiring

| Pin | Connect to |
|-----|------------|
| VCC | motor supply **+** (2–10 V, e.g. 4×AA or VBUS 5 V) |
| GND | supply **−** and board GND (**shared**) |
| IN1 / IN2 | two GPIOs (Motor A direction/speed) |
| IN3 / IN4 | two GPIOs (Motor B direction/speed) |
| OUT1 / OUT2 | Motor A terminals |
| OUT3 / OUT4 | Motor B terminals |

⚠️ **VCC is the motor supply, not logic power** — don't feed it from the Pico's
3V3 pin; motors will brown the board out. Power it from batteries or 5 V and
tie the grounds together. The 3.3 V GPIO inputs are fine as-is.

## Quick start

Add the \`mx1508\` library to the board, then:

\`\`\`python
import time
from mx1508 import MX1508

robot = MX1508(0, 1, 4, 5)     # IN1, IN2, IN3, IN4 as GPIO numbers

robot.drive(75, 75)            # both motors forward at 75%
time.sleep(2)
robot.drive(50, -50)           # turn on the spot
time.sleep(1)
robot.stop()
\`\`\`

For one motor, use \`Motor(0, 1)\` from the same library, then \`speed(-100)\` to
\`speed(100)\`, \`stop()\` and \`brake()\`.

Underneath, it drives **one input high and the other low** for direction, with
PWM on the high one for speed. Both low = coast, both high = brake.

⚠️ If a motor spins the wrong way, just swap its two OUT wires.

## 3-D model

The model shown in the Robot View is generated by \`scripts/robot-kit-meshes.mjs\`
from the module's listed 24.5 × 21 mm outline and this part's own photo — the
red 1.6 mm board with its IN1–IN4 and motor rows and VCC/GND pair as plated
holes, the two 100 µF electrolytics and the SOP-16 driver — at true size in
millimetres, board flat, underside on the ground plane. Every dimension is a
named constant in the script if you want to correct one.
`},{id:"n20-motor",name:"N20 Motor",manufacturer:"Generic",family:"Motor",package:"THT",pinSpacing:2.54,voltage:"6V",version:"0.2.1",pcbColor:"#0f5a2e",aspect:.5,dimensions:{width:12,height:35},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"VCC",type:"pwr",x:.7482312886855182,y:.9504546221564798},{name:"GND",type:"gnd",x:.2615317468082204,y:.9488681568818934}]}],shapes:[{kind:"rect",x:.11703055363075404,y:.5353271753647749,fill:"#667279",stroke:"#8a8f96",strokeWidth:0,w:.7776204000734817,h:.3725875585219438,z:0,cornerRadius:0},{kind:"rect",x:.11703055363075404,y:.2740695100672105,fill:"#897131",stroke:"#8a8f96",strokeWidth:0,w:.7688154848884132,h:.021959434958065294,z:1,cornerRadius:0},{kind:"rect",x:.39403553981407013,y:.013959000336001282,fill:"#84837f",stroke:"#8a8f96",strokeWidth:0,w:.2,h:.26,z:2,cornerRadius:0},{kind:"rect",x:.10584603851916734,y:.9075299072265623,fill:"#1c2227",stroke:"#8a8f96",strokeWidth:0,w:.78,h:.028429188447840148,z:3},{kind:"rect",x:.3240355398140701,y:.9359590956744025,fill:"#1c2227",stroke:"#8a8f96",strokeWidth:0,w:.34,h:.03,z:4},{kind:"rect",x:.1281247105317958,y:.29544462316176473,fill:"#897131",stroke:"#8a8f96",strokeWidth:0,w:.2668140725528492,h:.2398825522030102,z:5,cornerRadius:0},{kind:"rect",x:.11465095370423561,y:.515095376407399,fill:"#897131",stroke:"#8a8f96",strokeWidth:0,w:.78,h:.020231798957375924,z:6,cornerRadius:0}],image:"image.png",mesh:"model.stl",meshUnits:"mm",electrical:{model:"consumer",maxCurrentA:.32,currentDrawA:.06,stallCurrentA:.32,terminals:{positive:"VCC",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!1},sockets3d:{size:[12,39.1,10],sockets:[{id:"pin-vcc",point:[4.38,-19.55,0],normal:[0,-1,0],connector:"pin",name:"VCC",port:"header-1",pin:"VCC"},{id:"pin-gnd",point:[-4.38,-19.55,0],normal:[0,-1,0],connector:"pin",name:"GND",port:"header-1",pin:"GND"}]},helpText:`# N20 Motor

A tiny **6 V brushed DC gear motor** in the classic N20 metal-gearbox package —
small, quiet, and torquey for its size. A favourite for micro robots, line
followers, and anything on wheels.

## Wiring

| Pin | Connect to |
|-----|------------|
| VCC | motor driver **output** (e.g. MX1508 / DRV8833 OUT1) |
| GND | motor driver **output** (e.g. OUT2) |

⚠️ **Never wire a motor straight to a GPIO pin.** A GPIO supplies a few
milliamps; a motor wants hundreds. Drive it through an H-bridge (MX1508,
DRV8833, L298N…) powered from its own **6 V** supply, with GND shared with the
Pico.

⚠️ The two terminals aren't really "+" and "−" — swapping them just reverses
the spin direction. That's how the H-bridge reverses it too.

## Quick start

Via an H-bridge with its two inputs on **GP2** and **GP3** — PWM one input to
set the speed, swap which input gets the PWM to reverse:

\`\`\`python
from machine import Pin, PWM
import time

in1 = PWM(Pin(2), freq=1000)
in2 = PWM(Pin(3), freq=1000)

def drive(speed):                 # -100 … +100 %
    duty = int(abs(speed) * 65535 / 100)
    in1.duty_u16(duty if speed > 0 else 0)
    in2.duty_u16(duty if speed < 0 else 0)

drive(75)          # forward at 75 %
time.sleep(2)
drive(-75)         # reverse
time.sleep(2)
drive(0)           # stop
\`\`\`

## Tips

- Below ~30 % duty the gearbox may stall — start higher, then ease down.
- Solder a small **ceramic capacitor** across the terminals to tame electrical
  noise if your board resets when the motor kicks in.
- Gear ratios vary (100:1, 150:1, 298:1…) — higher ratio = slower but stronger.
`},{id:"pca9685",name:"PCA9685",description:"Servo and LED Driver board",manufacturer:"Generic",family:"Breakout",tags:["i2c","led","servo"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.11",pcbColor:"#0f5a2e",aspect:.5,dimensions:{width:65,height:25},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"V+",type:"pwr",group:"grp-w9ocjpe",number:6,shape:"octagonal",x:.09031791751054134,y:.738557493456828},{name:"GND",type:"gnd",group:"grp-w9ocjpe",number:1,shape:"octagonal",x:.09031791751054134,y:.24419973306030288},{name:"SDA",type:"io",group:"grp-w9ocjpe",number:4,gpio:0,shape:"octagonal",x:.09031791751054134,y:.5338844040625511},{name:"SCL",type:"io",group:"grp-w9ocjpe",number:3,capabilities:["digital"],shape:"octagonal",x:.09031791751054134,y:.43881837292902653},{name:"OE",type:"io",group:"grp-w9ocjpe",number:1,shape:"octagonal",x:.09031791751054134,y:.33738512853617364},{name:"VCC",type:"pwr",group:"grp-w9ocjpe",number:5,shape:"octagonal",x:.09031791751054134,y:.6367135503319805},{name:"S1",type:"io",group:"servo-1",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.16032190958658848,y:.7295051981608072},{name:"V1",type:"pwr",group:"servo-1",shape:"octagonal",x:.16032190958658848,y:.8295051981608071},{name:"G1",type:"gnd",group:"servo-1",shape:"octagonal",x:.16032190958658848,y:.9295051981608071},{name:"S2",type:"io",group:"servo-2",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.19878344804812695,y:.7295051981608072},{name:"V2",type:"pwr",group:"servo-2",shape:"octagonal",x:.19878344804812695,y:.8295051981608071},{name:"G2",type:"gnd",group:"servo-2",shape:"octagonal",x:.19878344804812695,y:.9295051981608071},{name:"S3",type:"io",group:"servo-3",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.23724498650966544,y:.7295051981608072},{name:"V3",type:"pwr",group:"servo-3",shape:"octagonal",x:.23724498650966544,y:.8295051981608071},{name:"G3",type:"gnd",group:"servo-3",shape:"octagonal",x:.23724498650966544,y:.9295051981608071},{name:"S4",type:"io",group:"servo-4",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.2813817263872195,y:.7295051981608072},{name:"V4",type:"pwr",group:"servo-4",shape:"octagonal",x:.2813817263872195,y:.8295051981608071},{name:"G4",type:"gnd",group:"servo-4",shape:"octagonal",x:.2813817263872195,y:.9295051981608071},{name:"S5",type:"io",group:"servo-5",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.3608583068847656,y:.7324003906249998},{name:"V5",type:"pwr",group:"servo-5",shape:"octagonal",x:.3608583068847656,y:.8324003906249998},{name:"G5",type:"gnd",group:"servo-5",shape:"octagonal",x:.3608583068847656,y:.9324003906249998},{name:"S6",type:"io",group:"servo-6",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.39931984534630405,y:.7324003906249998},{name:"V6",type:"pwr",group:"servo-6",shape:"octagonal",x:.39931984534630405,y:.8324003906249998},{name:"G6",type:"gnd",group:"servo-6",shape:"octagonal",x:.39931984534630405,y:.9324003906249998},{name:"S7",type:"io",group:"servo-7",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.43778138380784254,y:.7324003906249998},{name:"V7",type:"pwr",group:"servo-7",shape:"octagonal",x:.43778138380784254,y:.8324003906249998},{name:"G7",type:"gnd",group:"servo-7",shape:"octagonal",x:.43778138380784254,y:.9324003906249998},{name:"S8",type:"io",group:"servo-8",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.47624292226938103,y:.7324003906249998},{name:"V8",type:"pwr",group:"servo-8",shape:"octagonal",x:.47624292226938103,y:.8324003906249998},{name:"G8",type:"gnd",group:"servo-8",shape:"octagonal",x:.47624292226938103,y:.9324003906249998},{name:"S9",type:"io",group:"servo-9",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.5918541463216146,y:.7298086954752603},{name:"V9",type:"pwr",group:"servo-9",shape:"octagonal",x:.5918541463216146,y:.8298086954752603},{name:"G9",type:"gnd",group:"servo-9",shape:"octagonal",x:.5918541463216146,y:.9298086954752602},{name:"S10",type:"io",group:"servo-10",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.630315684783153,y:.7298086954752603},{name:"V10",type:"pwr",group:"servo-10",shape:"octagonal",x:.630315684783153,y:.8298086954752603},{name:"G10",type:"gnd",group:"servo-10",shape:"octagonal",x:.630315684783153,y:.9298086954752602},{name:"S11",type:"io",group:"servo-11",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.6687772232446916,y:.7298086954752603},{name:"V11",type:"pwr",group:"servo-11",shape:"octagonal",x:.6687772232446916,y:.8298086954752603},{name:"G11",type:"gnd",group:"servo-11",shape:"octagonal",x:.6687772232446916,y:.9298086954752602},{name:"S12",type:"io",group:"servo-12",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.70723876170623,y:.7298086954752603},{name:"V12",type:"pwr",group:"servo-12",shape:"octagonal",x:.70723876170623,y:.8298086954752603},{name:"G12",type:"gnd",group:"servo-12",shape:"octagonal",x:.70723876170623,y:.9298086954752602},{name:"S13",type:"io",group:"servo-13",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.7777625528971354,y:.7298086954752603},{name:"V13",type:"pwr",group:"servo-13",shape:"octagonal",x:.7777625528971354,y:.8298086954752603},{name:"G13",type:"gnd",group:"servo-13",shape:"octagonal",x:.7777625528971354,y:.9298086954752602},{name:"S14",type:"io",group:"servo-14",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.8162240913586738,y:.7298086954752603},{name:"V14",type:"pwr",group:"servo-14",shape:"octagonal",x:.8162240913586738,y:.8298086954752603},{name:"G14",type:"gnd",group:"servo-14",shape:"octagonal",x:.8162240913586738,y:.9298086954752602},{name:"S15",type:"io",group:"servo-15",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.8546856298202123,y:.7298086954752603},{name:"V15",type:"pwr",group:"servo-15",shape:"octagonal",x:.8546856298202123,y:.8298086954752603},{name:"G15",type:"gnd",group:"servo-15",shape:"octagonal",x:.8546856298202123,y:.9298086954752602},{name:"S16",type:"io",group:"servo-16",capabilities:["digital","pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.8931471682817508,y:.7298086954752603},{name:"V16",type:"pwr",group:"servo-16",shape:"octagonal",x:.8931471682817508,y:.8298086954752603},{name:"G16",type:"gnd",group:"servo-16",shape:"octagonal",x:.8931471682817508,y:.9298086954752602}]}],groups:[{id:"servo-1",name:"Servo 1",parent:"grp-knl1vut",housing:{kind:"dupont",x:.16280029296875,y:.8443308105468749,rotation:90}},{id:"servo-2",name:"Servo 2",parent:"grp-knl1vut",housing:{kind:"dupont",x:.20126183143028847,y:.8443308105468749,rotation:90}},{id:"servo-3",name:"Servo 3",parent:"grp-knl1vut",housing:{kind:"dupont",x:.23972336989182694,y:.8443308105468749,rotation:90}},{id:"servo-4",name:"Servo 4",parent:"grp-knl1vut",housing:{kind:"dupont",x:.2781849083533654,y:.8443308105468749,rotation:90}},{id:"servo-5",name:"Servo 5",parent:"grp-kmcnq5j",housing:{kind:"dupont",x:.3608583068847656,y:.8324003906249998,rotation:90}},{id:"servo-6",name:"Servo 6",parent:"grp-kmcnq5j",housing:{kind:"dupont",x:.39931984534630405,y:.8324003906249998,rotation:90}},{id:"servo-7",name:"Servo 7",parent:"grp-kmcnq5j",housing:{kind:"dupont",x:.43778138380784254,y:.8324003906249998,rotation:90}},{id:"servo-8",name:"Servo 8",parent:"grp-kmcnq5j",housing:{kind:"dupont",x:.47624292226938103,y:.8324003906249998,rotation:90}},{id:"servo-9",name:"Servo 9",parent:"grp-aglio8y",housing:{kind:"dupont",x:.5783575439453125,y:.8300189615885415,rotation:90}},{id:"servo-10",name:"Servo 10",parent:"grp-aglio8y",housing:{kind:"dupont",x:.6168190824068509,y:.8300189615885415,rotation:90}},{id:"servo-11",name:"Servo 11",parent:"grp-aglio8y",housing:{kind:"dupont",x:.6552806208683895,y:.8300189615885415,rotation:90}},{id:"servo-12",name:"Servo 12",parent:"grp-aglio8y",housing:{kind:"dupont",x:.6937421593299279,y:.8300189615885415,rotation:90}},{id:"servo-13",name:"Servo 13",parent:"grp-ttow5j4",housing:{kind:"dupont",x:.7777625528971354,y:.8298086954752603,rotation:90}},{id:"servo-14",name:"Servo 14",parent:"grp-ttow5j4",housing:{kind:"dupont",x:.8162240913586738,y:.8298086954752603,rotation:90}},{id:"servo-15",name:"Servo 15",parent:"grp-ttow5j4",housing:{kind:"dupont",x:.8546856298202123,y:.8298086954752603,rotation:90}},{id:"servo-16",name:"Servo 16",parent:"grp-ttow5j4",housing:{kind:"dupont",x:.8931471682817508,y:.8298086954752603,rotation:90}},{id:"grp-aglio8y"},{id:"grp-ttow5j4"},{id:"grp-kmcnq5j"},{id:"grp-knl1vut",parent:"grp-0bk0ajq"},{id:"grp-0bk0ajq"},{id:"grp-w9ocjpe"}],connectors:[{z:0,kind:"terminal",x:.5394592220587224,y:.17180067378986258,pins:[{name:"V+",type:"pwr"},{name:"GND",type:"gnd"}]}],image:"image.png",imageLayer:{x:-.027718060811360745,y:-.02911828198390576,w:1.029302838643392,h:1.0284366651466372},i2cAddresses:[64],library:{module:"pca9685"},drivers:[{source:"pca9685.py",target:"lib/pca9685.py",label:"PCA9685 servo driver"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},rails:[{name:"V+",pins:["V+","V1","V2","V3","V4","V5","V6","V7","V8","V9","V10","V11","V12","V13","V14","V15","V16"]},{name:"GND",pins:["GND","G1","G2","G3","G4","G5","G6","G7","G8","G9","G10","G11","G12","G13","G14","G15","G16"]}],helpText:`# PCA9685 16-channel servo and LED driver

Runs up to **16 servos or LEDs** from two I²C pins. The chip makes the pulses
itself, so servos stay steady while your program does other work.

## Wiring

| Pin | Connect to |
|-----|------------|
| VCC | 3V3 (powers the chip only) |
| GND | GND |
| SDA | SDA (I²C) |
| SCL | SCL (I²C) |
| OE | leave unconnected, or a GPIO: high switches every output off |
| V+ | servo supply, 5 to 6 V |

⚠️ **Power servos from V+**, with a supply that can give each one up to about
an amp. Don't run them from the board's 3V3 pin, and join the grounds together.

## Quick start

Add the \`pca9685\` library to the board, then:

\`\`\`python
from machine import I2C, Pin
from pca9685 import PCA9685

i2c = I2C(0, sda=Pin(4), scl=Pin(5))   # Pico pins, check your board
pca = PCA9685(i2c)

pca.angle(0, 90)        # first servo to 90 degrees

head = pca.servo(1)     # or name each servo
head.angle(45)
\`\`\`

Channels count from 0, so **S1 is channel 0** and S16 is channel 15.

## LEDs

\`\`\`python
pca.freq(1000)            # one frequency for all sixteen outputs
pca.duty_u16(0, 32768)    # half brightness
\`\`\`

Servos need 50 Hz (the default), so don't mix servos and 1000 Hz LEDs on one
board.

## Tips

- **No PCA9685 at address 0x40**: check SDA and SCL aren't swapped. The solder
  pads A0 to A5 change the address; pass it as \`PCA9685(i2c, address=0x41)\`.
- A servo that buzzes at the end of its travel needs narrower limits:
  \`pca.servo(0, min_us=600, max_us=2400)\`.
- \`pca.off()\` lets every servo go.
`},{id:"pico",mass_g:3,name:"Raspberry Pi Pico",description:"RP2040 microcontroller board (40-pin, same header layout as the Pico W / 2 W).",manufacturer:"Raspberry Pi",family:"Microcontroller",tags:["rp2040","pico"],package:"THT",pinSpacing:2.54,voltage:"1.8–5.5V",partNumber:"SC0915",version:"1.0.3",mcu:"RP2040",pcbColor:"#0f5a2e",aspect:.4098,dimensions:{width:21,height:51},ledLabel:"25",image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",inputRail:"VSYS",outputRail:"3V3",outputV:3.3,dropoutV:.3,maxCurrentA:.3},headers:[{edge:"left",pins:[{name:"GP0",type:"io",number:1,gpio:0,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:180,x:.058,y:.052},{name:"GP1",type:"io",number:2,gpio:1,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:180,x:.058,y:.099},{name:"GND",type:"gnd",number:3,shape:"castellated",rotation:180,x:.058,y:.146},{name:"GP2",type:"io",number:4,gpio:2,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.193},{name:"GP3",type:"io",number:5,gpio:3,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.24},{name:"GP4",type:"io",number:6,gpio:4,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:180,x:.058,y:.287},{name:"GP5",type:"io",number:7,gpio:5,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:180,x:.058,y:.334},{name:"GND",type:"gnd",number:8,shape:"castellated",rotation:180,x:.058,y:.381},{name:"GP6",type:"io",number:9,gpio:6,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.428},{name:"GP7",type:"io",number:10,gpio:7,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.475},{name:"GP8",type:"io",number:11,gpio:8,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"castellated",rotation:180,x:.058,y:.522},{name:"GP9",type:"io",number:12,gpio:9,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"castellated",rotation:180,x:.058,y:.569},{name:"GND",type:"gnd",number:13,shape:"castellated",rotation:180,x:.058,y:.616},{name:"GP10",type:"io",number:14,gpio:10,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.663},{name:"GP11",type:"io",number:15,gpio:11,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.71},{name:"GP12",type:"io",number:16,gpio:12,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,uart:0},shape:"castellated",rotation:180,x:.058,y:.757},{name:"GP13",type:"io",number:17,gpio:13,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:1,uart:0},shape:"castellated",rotation:180,x:.058,y:.804},{name:"GND",type:"gnd",number:18,shape:"castellated",rotation:180,x:.058,y:.851},{name:"GP14",type:"io",number:19,gpio:14,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.898},{name:"GP15",type:"io",number:20,gpio:15,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.945}]},{edge:"right",pins:[{name:"VBUS",type:"pwr",number:40,shape:"castellated",rotation:0,x:.942,y:.052},{name:"VSYS",type:"pwr",number:39,shape:"castellated",rotation:0,x:.942,y:.099},{name:"GND",type:"gnd",number:38,shape:"castellated",rotation:0,x:.942,y:.146},{name:"3V3_EN",type:"other",number:37,shape:"castellated",rotation:0,x:.942,y:.193},{name:"3V3",type:"pwr",number:36,shape:"castellated",rotation:0,x:.942,y:.24},{name:"ADC_VREF",type:"other",number:35,shape:"castellated",rotation:0,x:.942,y:.287},{name:"GP28",type:"io",number:34,gpio:28,capabilities:["digital","pwm","i2c","spi","adc","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0},shape:"castellated",rotation:0,x:.942,y:.334},{name:"GND",type:"gnd",number:33,shape:"castellated",rotation:0,x:.942,y:.381},{name:"GP27",type:"io",number:32,gpio:27,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:1,adc:1},shape:"castellated",rotation:0,x:.942,y:.428},{name:"GP26",type:"io",number:31,gpio:26,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1,adc:0},shape:"castellated",rotation:0,x:.942,y:.475},{name:"RUN",type:"other",number:30,shape:"castellated",rotation:0,x:.942,y:.522},{name:"GP22",type:"io",number:29,gpio:22,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"castellated",rotation:0,x:.942,y:.569},{name:"GND",type:"gnd",number:28,shape:"castellated",rotation:0,x:.942,y:.616},{name:"GP21",type:"io",number:27,gpio:21,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:0,x:.942,y:.663},{name:"GP20",type:"io",number:26,gpio:20,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:0,x:.942,y:.71},{name:"GP19",type:"io",number:25,gpio:19,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"B",i2c:"SCL",spi:"TX"},buses:{i2c:1,spi:0},shape:"castellated",rotation:0,x:.942,y:.757},{name:"GP18",type:"io",number:24,gpio:18,capabilities:["digital","pwm","i2c","spi"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:0},shape:"castellated",rotation:0,x:.942,y:.804},{name:"GND",type:"gnd",number:23,shape:"castellated",rotation:0,x:.942,y:.851},{name:"GP17",type:"io",number:22,gpio:17,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:0,x:.942,y:.898},{name:"GP16",type:"io",number:21,gpio:16,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:0,x:.942,y:.945}]}],helpText:`# Raspberry Pi Pico

Raspberry Pi's **RP2040** microcontroller board — a dual-core Arm chip on a 40-pin
board (same header layout as the Pico W / 2 W). Runs MicroPython beautifully.

## Wiring

Key power pins (right edge):

| Pin | What it is |
|-----|------------|
| **VBUS** (40) | 5 V straight from USB |
| **VSYS** (39) | power the Pico here (1.8–5.5 V) when not on USB |
| **3V3** (36) | 3.3 V out for sensors (keep it under ~300 mA) |
| **GND** | eight ground pins spread along both edges |

Notable GPIO groups:

- **GP0–GP15** down the left edge, **GP16–GP22** up the right — all do digital,
  PWM, I2C and SPI.
- **GP26 / GP27 / GP28** — the only three **ADC** channels (ADC0–2), for pots
  and analogue sensors. **ADC_VREF** (35) sets their reference.
- **I2C0** default pins: GP0 (SDA) / GP1 (SCL). **I2C1**: GP2 (SDA) / GP3 (SCL).
- The onboard **LED** is on **pin 25**.
- **RUN** (30) — short to GND to reset the board.

## Quick start

\`\`\`python
from machine import Pin
import time

led = Pin(25, Pin.OUT)   # onboard LED
while True:
    led.toggle()
    time.sleep(0.5)
\`\`\`

## Flashing MicroPython

Hold **BOOTSEL** while plugging in the USB cable and the Pico mounts as a USB
drive — or just use Snakie's **Flash firmware** button, which does it for you.

⚠️ GPIO pins are **3.3 V only** — 5 V on a GPIO will damage the RP2040. 5 V
sensors need a level shifter (or wire them to VBUS for power and check their
signal levels).
`},{id:"pico-carrier-base",name:"Pico Carrier Base",description:"A generic carrier a Raspberry Pi Pico plugs into — its 40-pin socket is broken out as a footprint you can wire to.",family:"Microcontroller",pcbColor:"#0f5a2e",dimensions:{width:55,height:80},shape:{kind:"rect",cornerRadius:.04},headers:[{edge:"left",pins:[{name:"GP0",type:"io",locked:!0,number:1,gpio:0,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"round",x:.34715705455433243,y:.22107806816101078,derived:"mount-1"},{name:"GP1",type:"io",locked:!0,number:2,gpio:1,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"round",x:.34715705455433243,y:.25053056816101077,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:3,shape:"round",x:.34715705455433243,y:.27998306816101076,derived:"mount-1"},{name:"GP2",type:"io",locked:!0,number:4,gpio:2,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"round",x:.34715705455433243,y:.30943556816101075,derived:"mount-1"},{name:"GP3",type:"io",locked:!0,number:5,gpio:3,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},shape:"round",x:.34715705455433243,y:.3388880681610108,derived:"mount-1"},{name:"GP4",type:"io",locked:!0,number:6,gpio:4,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"round",x:.34715705455433243,y:.36840431816101077,derived:"mount-1"},{name:"GP5",type:"io",locked:!0,number:7,gpio:5,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"round",x:.34715705455433243,y:.39785681816101076,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:8,shape:"round",x:.34715705455433243,y:.42730931816101075,derived:"mount-1"},{name:"GP6",type:"io",locked:!0,number:9,gpio:6,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"round",x:.34715705455433243,y:.45676181816101075,derived:"mount-1"},{name:"GP7",type:"io",locked:!0,number:10,gpio:7,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},shape:"round",x:.34715705455433243,y:.48621431816101074,derived:"mount-1"},{name:"GP8",type:"io",locked:!0,number:11,gpio:8,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"round",x:.34715705455433243,y:.5156668181610108,derived:"mount-1"},{name:"GP9",type:"io",locked:!0,number:12,gpio:9,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"round",x:.34715705455433243,y:.5451193181610107,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:13,shape:"round",x:.34715705455433243,y:.5745718181610107,derived:"mount-1"},{name:"GP10",type:"io",locked:!0,number:14,gpio:10,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1},shape:"round",x:.34715705455433243,y:.6040243181610108,derived:"mount-1"},{name:"GP11",type:"io",locked:!0,number:15,gpio:11,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1},shape:"round",x:.34715705455433243,y:.6334768181610108,derived:"mount-1"},{name:"GP12",type:"io",locked:!0,number:16,gpio:12,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:0},shape:"round",x:.34715705455433243,y:.6629930681610108,derived:"mount-1"},{name:"GP13",type:"io",locked:!0,number:17,gpio:13,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:0},shape:"round",x:.34715705455433243,y:.6924455681610108,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:18,shape:"round",x:.34715705455433243,y:.7218980681610108,derived:"mount-1"},{name:"GP14",type:"io",locked:!0,number:19,gpio:14,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1},shape:"round",x:.34715705455433243,y:.7513505681610108,derived:"mount-1"},{name:"GP15",type:"io",locked:!0,number:20,gpio:15,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1},shape:"round",x:.34715705455433243,y:.7808030681610106,derived:"mount-1"},{name:"VBUS",type:"pwr",locked:!0,number:40,shape:"round",x:.6538935546875,y:.22107806816101078,derived:"mount-1"},{name:"VSYS",type:"pwr",locked:!0,number:39,shape:"round",x:.6538935546875,y:.25053056816101077,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:38,shape:"round",x:.6538935546875,y:.27998306816101076,derived:"mount-1"},{name:"3V3_EN",type:"other",locked:!0,number:37,shape:"round",x:.6538935546875,y:.30943556816101075,derived:"mount-1"},{name:"3V3",type:"pwr",locked:!0,number:36,shape:"round",x:.6538935546875,y:.3388880681610108,derived:"mount-1"},{name:"ADC_VREF",type:"other",locked:!0,number:35,shape:"round",x:.6538935546875,y:.36840431816101077,derived:"mount-1"},{name:"GP28",type:"io",locked:!0,number:34,gpio:28,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0},shape:"round",x:.6538935546875,y:.39785681816101076,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:33,shape:"round",x:.6538935546875,y:.42730931816101075,derived:"mount-1"},{name:"GP27",type:"io",locked:!0,number:32,gpio:27,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1,adc:1},shape:"round",x:.6538935546875,y:.45676181816101075,derived:"mount-1"},{name:"GP26",type:"io",locked:!0,number:31,gpio:26,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1,adc:0},shape:"round",x:.6538935546875,y:.48621431816101074,derived:"mount-1"},{name:"RUN",type:"other",locked:!0,number:30,shape:"round",x:.6538935546875,y:.5156668181610108,derived:"mount-1"},{name:"GP22",type:"io",locked:!0,number:29,gpio:22,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"round",x:.6538935546875,y:.5451193181610107,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:28,shape:"round",x:.6538935546875,y:.5745718181610107,derived:"mount-1"},{name:"GP21",type:"io",locked:!0,number:27,gpio:21,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"round",x:.6538935546875,y:.6040243181610108,derived:"mount-1"},{name:"GP20",type:"io",locked:!0,number:26,gpio:20,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"round",x:.6538935546875,y:.6334768181610108,derived:"mount-1"},{name:"GP19",type:"io",locked:!0,number:25,gpio:19,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},shape:"round",x:.6538935546875,y:.6629930681610108,derived:"mount-1"},{name:"GP18",type:"io",locked:!0,number:24,gpio:18,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"round",x:.6538935546875,y:.6924455681610108,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:23,shape:"round",x:.6538935546875,y:.7218980681610108,derived:"mount-1"},{name:"GP17",type:"io",locked:!0,number:22,gpio:17,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"round",x:.6538935546875,y:.7513505681610108,derived:"mount-1"},{name:"GP16",type:"io",locked:!0,number:21,gpio:16,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"round",x:.6538935546875,y:.7808030681610106,derived:"mount-1"}]}],mounts:[{id:"mount-1",footprint:"pico",ref:{lib:"snakie-standard",part:"pico2w"},label:"Raspberry Pi Pico 2 W",x:.5,y:.5}]},{id:"pico-w",name:"Raspberry Pi Pico W",description:"RP2040 microcontroller board with CYW43439 2.4GHz wireless (Wi-Fi / BLE).",manufacturer:"Raspberry Pi",family:"Microcontroller",tags:["rp2040","wifi","pico"],package:"THT",pinSpacing:2.54,voltage:"1.8–5.5V",partNumber:"SC0918",version:"1.0.4",mcu:"RP2040",pcbColor:"#0f5a2e",aspect:.406,dimensions:{width:21,height:51},headers:[{edge:"left",pins:[{name:"GP0",type:"io",number:1,gpio:0,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:180,x:.058,y:.052},{name:"GP1",type:"io",number:2,gpio:1,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:180,x:.058,y:.099},{name:"GND",type:"gnd",number:3,shape:"castellated",rotation:180,x:.058,y:.146},{name:"GP2",type:"io",number:4,gpio:2,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.193},{name:"GP3",type:"io",number:5,gpio:3,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.24},{name:"GP4",type:"io",number:6,gpio:4,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:180,x:.058,y:.287},{name:"GP5",type:"io",number:7,gpio:5,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:180,x:.058,y:.334},{name:"GND",type:"gnd",number:8,shape:"castellated",rotation:180,x:.058,y:.381},{name:"GP6",type:"io",number:9,gpio:6,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.428},{name:"GP7",type:"io",number:10,gpio:7,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},shape:"castellated",rotation:180,x:.058,y:.475},{name:"GP8",type:"io",number:11,gpio:8,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"castellated",rotation:180,x:.058,y:.522},{name:"GP9",type:"io",number:12,gpio:9,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"castellated",rotation:180,x:.058,y:.569},{name:"GND",type:"gnd",number:13,shape:"castellated",rotation:180,x:.058,y:.616},{name:"GP10",type:"io",number:14,gpio:10,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.663},{name:"GP11",type:"io",number:15,gpio:11,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.71},{name:"GP12",type:"io",number:16,gpio:12,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:0},shape:"castellated",rotation:180,x:.058,y:.757},{name:"GP13",type:"io",number:17,gpio:13,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:0},shape:"castellated",rotation:180,x:.058,y:.804},{name:"GND",type:"gnd",number:18,shape:"castellated",rotation:180,x:.058,y:.851},{name:"GP14",type:"io",number:19,gpio:14,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.898},{name:"GP15",type:"io",number:20,gpio:15,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1},shape:"castellated",rotation:180,x:.058,y:.945}]},{edge:"right",pins:[{name:"VBUS",type:"pwr",number:40,shape:"castellated",rotation:0,x:.942,y:.052},{name:"VSYS",type:"pwr",number:39,shape:"castellated",rotation:0,x:.942,y:.099},{name:"GND",type:"gnd",number:38,shape:"castellated",rotation:0,x:.942,y:.146},{name:"3V3_EN",type:"other",number:37,shape:"castellated",rotation:0,x:.942,y:.193},{name:"3V3",type:"pwr",number:36,shape:"castellated",rotation:0,x:.942,y:.24},{name:"ADC_VREF",type:"other",number:35,shape:"castellated",rotation:0,x:.942,y:.287},{name:"GP28",type:"io",number:34,gpio:28,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0},shape:"castellated",rotation:0,x:.942,y:.334},{name:"GND",type:"gnd",number:33,shape:"castellated",rotation:0,x:.942,y:.381},{name:"GP27",type:"io",number:32,gpio:27,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:1,adc:1},shape:"castellated",rotation:0,x:.942,y:.428},{name:"GP26",type:"io",number:31,gpio:26,capabilities:["digital","pwm","adc","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:1,adc:0},shape:"castellated",rotation:0,x:.942,y:.475},{name:"RUN",type:"other",number:30,shape:"castellated",rotation:0,x:.942,y:.522},{name:"GP22",type:"io",number:29,gpio:22,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"castellated",rotation:0,x:.942,y:.569},{name:"GND",type:"gnd",number:28,shape:"castellated",rotation:0,x:.942,y:.616},{name:"GP21",type:"io",number:27,gpio:21,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:0,x:.942,y:.663},{name:"GP20",type:"io",number:26,gpio:20,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:0,x:.942,y:.71},{name:"GP19",type:"io",number:25,gpio:19,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SCL",spi:"TX",pwm:"B"},buses:{i2c:1,spi:0},shape:"castellated",rotation:0,x:.942,y:.757},{name:"GP18",type:"io",number:24,gpio:18,capabilities:["digital","pwm","spi","i2c"],signals:{i2c:"SDA",spi:"SCK",pwm:"A"},buses:{i2c:1,spi:0},shape:"castellated",rotation:0,x:.942,y:.804},{name:"GND",type:"gnd",number:23,shape:"castellated",rotation:0,x:.942,y:.851},{name:"GP17",type:"io",number:22,gpio:17,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:0,x:.942,y:.898},{name:"GP16",type:"io",number:21,gpio:16,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:0,x:.942,y:.945}]}],ledLabel:"LED",image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Raspberry Pi Pico W

The **Pico W** is Raspberry Pi's RP2040 microcontroller board with 2.4 GHz
wireless (Wi-Fi / Bluetooth via the CYW43439). It runs MicroPython brilliantly —
this is the "brain" you wire everything else to.

## Wiring (key pins)

| Pin | What it's for |
|-----|---------------|
| **VBUS** (40) | 5 V straight from USB — good for servos/LED strips |
| **VSYS** (39) | Power the board here (1.8–5.5 V) when not on USB |
| **3V3** (36) | 3.3 V out for sensors (regulated) |
| **GND** (3, 8, 13, 18, 23, 28, 33, 38) | Ground — every circuit needs one |
| **GP26 / GP27 / GP28** | The only **ADC** (analogue) pins — ADC0/1/2 |
| **GP0–GP15, GP16–GP22** | General GPIO — all do digital, PWM, I2C, SPI |
| **RUN** (30) | Pull to GND to reset the board |
| **3V3_EN** (37) | Pull low to switch off the 3.3 V regulator |

Handy defaults: **I2C0 = GP0 (SDA) / GP1 (SCL)**, **I2C1 = GP2 (SDA) / GP3 (SCL)**.
The onboard **LED** is on the wireless chip, so you address it as \`"LED"\`, not a
pin number.

## Quick start

\`\`\`python
from machine import Pin
import time

led = Pin("LED", Pin.OUT)   # the onboard LED (via the Wi-Fi chip)
while True:
    led.toggle()
    time.sleep(0.5)
\`\`\`

No MicroPython on it yet? Hold **BOOTSEL** while plugging in the USB cable, then
use Snakie's **Flash firmware** button — pick the **Pico W** build (the plain
Pico firmware won't drive the LED or Wi-Fi).

⚠️ GPIO pins are **3.3 V only** — connecting 5 V signals to a GPIO can kill the
RP2040. Level-shift anything 5 V.

⚠️ Powering heavy loads (servos, motors) from **3V3** will brown out the board —
take 5 V from **VBUS** instead and share GND.
`},{id:"pico2w",name:"Raspberry Pi Pico 2 W",description:"RP2350 microcontroller board with CYW43439 2.4GHz wireless (Wi-Fi / BLE).",manufacturer:"Raspberry Pi",family:"Microcontroller",tags:["rp2350","wifi","pico"],package:"THT",pinSpacing:2.54,voltage:"1.8–5.5V",partNumber:"SC1634",version:"1.1.1",mcu:"RP2350",pcbColor:"#0f5a2e",aspect:.3943,dimensions:{width:21,height:51},headers:[{edge:"left",pins:[{name:"GP0",type:"io",number:1,gpio:0,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.062475401036879596},{name:"GP1",type:"io",number:2,gpio:1,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.1086754010368796},{name:"GND",type:"gnd",number:3,shape:"castellated",rotation:180,x:.09969704764229911,y:.1548754010368796},{name:"GP2",type:"io",number:4,gpio:2,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:0,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.2010754010368796},{name:"GP3",type:"io",number:5,gpio:3,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",pwm:"B",uart:"RX"},buses:{i2c:1,spi:0,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.2472754010368796},{name:"GP4",type:"io",number:6,gpio:4,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.2935754010368796},{name:"GP5",type:"io",number:7,gpio:5,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.3397754010368796},{name:"GND",type:"gnd",number:8,shape:"castellated",rotation:180,x:.09969704764229911,y:.3859754010368796},{name:"GP6",type:"io",number:9,gpio:6,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:0,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.43217540103687957},{name:"GP7",type:"io",number:10,gpio:7,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",pwm:"B",uart:"RX"},buses:{i2c:1,spi:0,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.4783754010368796},{name:"GP8",type:"io",number:11,gpio:8,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.5245754010368796},{name:"GP9",type:"io",number:12,gpio:9,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.5707754010368795},{name:"GND",type:"gnd",number:13,shape:"castellated",rotation:180,x:.09969704764229911,y:.6169754010368795},{name:"GP10",type:"io",number:14,gpio:10,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:1,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.6631754010368796},{name:"GP11",type:"io",number:15,gpio:11,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",pwm:"B",uart:"RX"},buses:{i2c:1,spi:1,uart:1},shape:"castellated",rotation:180,x:.09969704764229911,y:.7093754010368796},{name:"GP12",type:"io",number:16,gpio:12,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.7556754010368796},{name:"GP13",type:"io",number:17,gpio:13,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:1,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.8018754010368796},{name:"GND",type:"gnd",number:18,shape:"castellated",rotation:180,x:.09969704764229911,y:.8480754010368796},{name:"GP14",type:"io",number:19,gpio:14,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:1,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.8942754010368796},{name:"GP15",type:"io",number:20,gpio:15,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",pwm:"B",uart:"RX"},buses:{i2c:1,spi:1,uart:0},shape:"castellated",rotation:180,x:.09969704764229911,y:.9404754010368794}]},{edge:"right",pins:[{name:"VBUS",type:"pwr",number:40,shape:"castellated",rotation:0,x:.9030545479910713,y:.062475401036879596},{name:"VSYS",type:"pwr",number:39,shape:"castellated",rotation:0,x:.9030545479910713,y:.1086754010368796},{name:"GND",type:"gnd",number:38,shape:"castellated",rotation:0,x:.9030545479910713,y:.1548754010368796},{name:"3V3_EN",type:"other",number:37,shape:"castellated",rotation:0,x:.9030545479910713,y:.2010754010368796},{name:"3V3",type:"pwr",number:36,shape:"castellated",rotation:0,x:.9030545479910713,y:.2472754010368796},{name:"ADC_VREF",type:"other",number:35,shape:"castellated",rotation:0,x:.9030545479910713,y:.2935754010368796},{name:"GP28",type:"io",number:34,gpio:28,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:1,adc:2,uart:0},shape:"castellated",rotation:0,x:.9030545479910713,y:.3397754010368796},{name:"GND",type:"gnd",number:33,shape:"castellated",rotation:0,x:.9030545479910713,y:.3859754010368796},{name:"GP27",type:"io",number:32,gpio:27,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",pwm:"B",uart:"RX"},buses:{i2c:1,spi:1,adc:1,uart:1},shape:"castellated",rotation:0,x:.9030545479910713,y:.43217540103687957},{name:"GP26",type:"io",number:31,gpio:26,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:1,adc:0,uart:1},shape:"castellated",rotation:0,x:.9030545479910713,y:.4783754010368796},{name:"RUN",type:"other",number:30,shape:"castellated",rotation:0,x:.9030545479910713,y:.5245754010368796},{name:"GP22",type:"io",number:29,gpio:22,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:0,uart:1},shape:"castellated",rotation:0,x:.9030545479910713,y:.5707754010368795},{name:"GND",type:"gnd",number:28,shape:"castellated",rotation:0,x:.9030545479910713,y:.6169754010368795},{name:"GP21",type:"io",number:27,gpio:21,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:0,x:.9030545479910713,y:.6631754010368796},{name:"GP20",type:"io",number:26,gpio:20,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:1},shape:"castellated",rotation:0,x:.9030545479910713,y:.7093754010368796},{name:"GP19",type:"io",number:25,gpio:19,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",pwm:"B",uart:"RX"},buses:{i2c:1,spi:0,uart:0},shape:"castellated",rotation:0,x:.9030545479910713,y:.7556754010368796},{name:"GP18",type:"io",number:24,gpio:18,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",pwm:"A",uart:"TX"},buses:{i2c:1,spi:0,uart:0},shape:"castellated",rotation:0,x:.9030545479910713,y:.8018754010368796},{name:"GND",type:"gnd",number:23,shape:"castellated",rotation:0,x:.9030545479910713,y:.8480754010368796},{name:"GP17",type:"io",number:22,gpio:17,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",pwm:"B",uart:"RX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:0,x:.9030545479910713,y:.8942754010368796},{name:"GP16",type:"io",number:21,gpio:16,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",pwm:"A",uart:"TX"},buses:{i2c:0,spi:0,uart:0},shape:"castellated",rotation:0,x:.9030545479910713,y:.9404754010368794}]}],ledLabel:"LED",image:"image.png",imageLayer:{x:.038349914550781294,y:.010895316277623301,w:.9309969220842635,h:.9567124380906831},mesh:"model.stl",meshUnits:"mm",electrical:{model:"regulator",maxCurrentA:.3,inputRail:"VSYS",outputRail:"3V3",outputV:3.3,dropoutV:.3},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Raspberry Pi Pico 2 W

Raspberry Pi's RP2350 microcontroller board with a CYW43439 radio for 2.4 GHz
**Wi-Fi and Bluetooth LE**. The brain of your project — everything else in the
parts library wires into it.

## Wiring

The key pins (40-pin board, both edges castellated):

| Pin | What it's for |
|-----|---------------|
| **VBUS** (40) | 5 V straight from USB — power servos/motors here |
| **VSYS** (39) | Power the board from a battery (1.8–5.5 V in) |
| **3V3** (36) | 3.3 V out for sensors (keep the load light) |
| **GND** (3, 8, 13, 18, 23, 28, 33, 38) | Ground — share it with everything |
| **GP0–GP15** (left edge) | General GPIO — digital, PWM, I2C, SPI |
| **GP16–GP22** (right edge) | More GPIO — digital, PWM, I2C, SPI |
| **GP26 / GP27 / GP28** | The only **ADC** pins (ADC0/1/2) — analogue sensors go here |
| **RUN** (30) | Pull to GND to reset the board |

⚠️ All GPIO are **3.3 V only** — never feed 5 V into a GP pin. 5 V belongs on
VBUS/VSYS only.

## Quick start

Blink the onboard LED (it's on the wireless chip, so use the name \`"LED"\`):

\`\`\`python
from machine import Pin
import time

led = Pin("LED", Pin.OUT)
while True:
    led.toggle()
    time.sleep(0.5)
\`\`\`

## Flashing MicroPython

New board, or no REPL? Use Snakie's **Flash firmware** button — or hold
**BOOTSEL** while plugging in USB and drop the Pico 2 W \`.uf2\` onto the
\`RP2350\` drive. Make sure you grab the **Pico 2 W** firmware, not plain Pico 2 —
Wi-Fi and the LED won't work otherwise.

## Wi-Fi in one line (well, four)

\`\`\`python
import network
wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("your-ssid", "your-password")
\`\`\`

## 3-D model

The model shown in the Robot View is generated by \`scripts/robot-kit-meshes.mjs\`
from Raspberry Pi's published mechanical drawing — the 51 × 21 × 1 mm board with
its 40 castellated pads, Ø2.1 mm mounting holes 47 × 11.4 mm apart, the micro-USB
socket, BOOTSEL, the RP2350, the flash and the wireless module's shield can — at
true size in millimetres, board flat, underside on the ground plane. It is a
clean-room model (no vendor STEP is redistributed), so the fine components are
representative rather than exact; every dimension is a named constant in the
script if you want to correct one.
`},{id:"pimoroni-pico-lipo-2",name:"Pimoroni Pico LiPo 2",description:"RP2350B board in the Pico form factor with LiPo charging, Qw/ST and SP/CE.",manufacturer:"Pimoroni",family:"Microcontroller",tags:["rp2350","pico","lipo"],package:"THT",pinSpacing:2.54,voltage:"3.0–5.5V",partNumber:"PIM775",version:"0.1.0",mcu:"RP2350",footprint:"pico",pcbColor:"#15171a",aspect:.4118,dimensions:{width:21,height:51},headers:[{edge:"left",pins:[{name:"GP0",type:"io",number:1,gpio:0,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.0254},{name:"GP1",type:"io",number:2,gpio:1,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.0754},{name:"GND",type:"gnd",number:3,castellated:!0,shape:"castellated",rotation:180,x:.062,y:.1253},{name:"GP2",type:"io",number:4,gpio:2,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.1753},{name:"GP3",type:"io",number:5,gpio:3,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.2252},{name:"GP4",type:"io",number:6,gpio:4,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.2752},{name:"GP5",type:"io",number:7,gpio:5,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.3251},{name:"GND",type:"gnd",number:8,castellated:!0,shape:"castellated",rotation:180,x:.062,y:.3751},{name:"GP6",type:"io",number:9,gpio:6,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.4251},{name:"GP7",type:"io",number:10,gpio:7,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.475},{name:"GP8",type:"io",number:11,gpio:8,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.525},{name:"GP9",type:"io",number:12,gpio:9,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.5749},{name:"GND",type:"gnd",number:13,castellated:!0,shape:"castellated",rotation:180,x:.062,y:.6249},{name:"GP10",type:"io",number:14,gpio:10,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.6749},{name:"GP11",type:"io",number:15,gpio:11,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.7248},{name:"GP12",type:"io",number:16,gpio:12,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.7748},{name:"GP13",type:"io",number:17,gpio:13,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.8247},{name:"GND",type:"gnd",number:18,castellated:!0,shape:"castellated",rotation:180,x:.062,y:.8747},{name:"GP14",type:"io",number:19,gpio:14,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.9246},{name:"GP15",type:"io",number:20,gpio:15,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.062,y:.9746}]},{edge:"right",pins:[{name:"VBUS",type:"pwr",number:40,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.0254},{name:"VSYS",type:"pwr",number:39,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.0754},{name:"GND",type:"gnd",number:38,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.1253},{name:"3V3_EN",type:"other",number:37,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.1753},{name:"3V3",type:"pwr",number:36,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.2252},{name:"ADC_VREF",type:"other",number:35,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.2752},{name:"GP28",type:"io",number:34,gpio:28,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0,adc:2},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.3251},{name:"GND",type:"gnd",number:33,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.3751},{name:"GP27",type:"io",number:32,gpio:27,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:1,adc:1},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.4251},{name:"GP26",type:"io",number:31,gpio:26,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:1,adc:0},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.475},{name:"RUN",type:"other",number:30,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.525},{name:"GP22",type:"io",number:29,gpio:22,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.5749},{name:"GND",type:"gnd",number:28,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.6249},{name:"GP21",type:"io",number:27,gpio:21,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.6749},{name:"GP20",type:"io",number:26,gpio:20,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.7248},{name:"GP19",type:"io",number:25,gpio:19,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.7748},{name:"GP18",type:"io",number:24,gpio:18,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.8247},{name:"GND",type:"gnd",number:23,castellated:!0,shape:"castellated",rotation:0,x:.938,y:.8747},{name:"GP17",type:"io",number:22,gpio:17,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.9246},{name:"GP16",type:"io",number:21,gpio:16,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.938,y:.9746}]}],buttons:[{label:"BOOT",x:.367,y:.279},{label:"PWR",x:.654,y:.28}],onboardLeds:[{kind:"single",label:"LED",gpio:25,x:.335,y:.173,sizeMm:1.6}],connectors:[{kind:"qwiic",label:"QW/ST",x:.346,y:.785,pins:[{name:"GND-QW",type:"gnd"},{name:"3V3-QW",type:"pwr"},{name:"SDA-QW",type:"io",gpio:4,capabilities:["digital","i2c"],signals:{i2c:"SDA"},buses:{i2c:0}},{name:"SCL-QW",type:"io",gpio:5,capabilities:["digital","i2c"],signals:{i2c:"SCL"},buses:{i2c:0}}]},{kind:"jst",variant:"sh",label:"SP/CE",side:"rear",x:.5,y:.925,pins:[{name:"GND-SP",type:"gnd"},{name:"BL-SP",type:"io",gpio:36,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1}},{name:"RX-SP",type:"io",gpio:32,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0}},{name:"TX-SP",type:"io",gpio:35,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0}},{name:"SCK-SP",type:"io",gpio:34,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0}},{name:"CS-SP",type:"io",gpio:33,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0}},{name:"3V3-SP",type:"pwr"},{name:"VSYS-SP",type:"pwr"}]},{kind:"jst",variant:"sh",label:"DBUG",x:.692,y:.785,pins:[{name:"SWCLK",type:"other"},{name:"GND-DBG",type:"gnd"},{name:"SWDIO",type:"other"}]},{kind:"jst",variant:"ph",label:"LIPO",x:.505,y:.94,pins:[{name:"BAT+",type:"pwr"},{name:"BAT-",type:"gnd"}]}],rails:[{name:"GND",pins:["GND","GND-QW","GND-DBG","GND-SP","BAT-"]},{name:"3V3",pins:["3V3","3V3-QW","3V3-SP"]},{name:"VSYS",pins:["VSYS","VSYS-SP"]},{name:"GP4",pins:["GP4","SDA-QW"]},{name:"GP5",pins:["GP5","SCL-QW"]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",maxCurrentA:.3,inputRail:"VSYS",outputRail:"3V3"},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Pimoroni Pico LiPo 2

A Raspberry Pi Pico–shaped RP2350B board (PIM775) with **onboard LiPo charging**,
a **Qw/ST** (Qwiic / STEMMA QT) socket and 16MB flash + 8MB PSRAM. 51 × 21 mm,
40 castellated-and-through-hole pads, 26 GPIO broken out, **3.3 V** logic.

No radio on this one — if you need Wi-Fi, use the
**Pimoroni Pico LiPo 2 XL W** instead.

## Wiring

The 40 header pads are the **standard Pico pinout**, so Pico HATs and carriers
drop straight on:

| Edge (USB at the top) | Pads |
|---|---|
| **Left**, pin 1 → 20 | GP0, GP1, GND, GP2–GP5, GND, GP6–GP9, GND, GP10–GP13, GND, GP14, GP15 |
| **Right**, pin 40 → 21 | VBUS, VSYS, GND, 3V3_EN, 3V3, ADC_VREF, GP28, GND, GP27, GP26, RUN, GP22, GND, GP21–GP18, GND, GP17, GP16 |

**ADC**: GP26 / GP27 / GP28 = A0 / A1 / A2.

### Connectors

| Socket | What it is |
|---|---|
| **Qw/ST** | 4-pin JST-SH — GND · 3V3 · **SDA = GP4** · **SCL = GP5** (I2C0). Qwiic / STEMMA QT / Arduino Modulino cables plug straight in. |
| **LIPO** | 2-pin JST-PH for a 3.7 V single-cell LiPo. Charged over USB at ~215 mA (MCP73831) with XB6096I protection. |
| **DBUG** | 3-pin JST-SH debug — SWCLK · GND · SWDIO. |
| **SP/CE** | 8-pin JST-SH on the **underside** — GND · BL(GP36) · RX(GP32) · TX(GP35) · SCK(GP34) · CS(GP33) · 3V3 · VSYS. These five GPIO are *only* on this connector; they are not on the headers. |

## Quick start

\`\`\`python
from machine import Pin, I2C
import time

led = Pin(25, Pin.OUT)                      # onboard user LED
boot = Pin(45, Pin.IN, Pin.PULL_UP)         # BOOT / USER button, active low

i2c = I2C(0, sda=Pin(4), scl=Pin(5))        # the Qw/ST socket
print(i2c.scan())

while True:
    led.toggle()
    if not boot.value():
        print('pressed')
    time.sleep(0.5)
\`\`\`

## Flashing MicroPython

Hold **BOOT** while plugging in USB-C (or while tapping **RUN**) to get the
\`RP2350\` drive, then use Snakie's **Flash firmware** button. Pick **Pimoroni's
build for this board** — it is an RP2350**B** (48 GPIO), so a stock Raspberry Pi
Pico 2 build won't map the extra pins.

⚠️ Everything is **3.3 V** — GPIO are not 5 V tolerant. **VBUS** and **VSYS** are
5 V-ish rails, not logic pins.

⚠️ **Check LiPo polarity before you plug a battery in.** JST-PH leads are not
wired consistently between suppliers — match the **+** and **−** silk next to
the connector, not the wire colours.

## Links

- [Product page](https://shop.pimoroni.com/products/pimoroni-pico-lipo-2)
- [Pinout diagram (PDF)](https://cdn.shopify.com/s/files/1/0174/1800/files/ppico_lipo_2_pinout_diagram.pdf)
- [Schematic (PDF)](https://cdn.shopify.com/s/files/1/0174/1800/files/Pimoroni_Pico_LiPo_2_Schematic.pdf)
`},{id:"pimoroni-pico-lipo-2-xl-w",name:"Pimoroni Pico LiPo 2 XL W",description:"RP2350B board with RM2 2.4GHz wireless, 40 GPIO, LiPo charging and Qw/ST.",manufacturer:"Pimoroni",family:"Microcontroller",tags:["rp2350","wifi","pico","lipo"],package:"THT",pinSpacing:2.54,voltage:"3.0–5.5V",partNumber:"PIM776",version:"0.1.0",mcu:"RP2350",pcbColor:"#15171a",aspect:.2749,dimensions:{width:21,height:76.4},headers:[{edge:"left",pins:[{name:"GP0",type:"io",number:1,gpio:0,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.0156},{name:"GP1",type:"io",number:2,gpio:1,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.0489},{name:"GND",type:"gnd",number:3,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.0823},{name:"GP2",type:"io",number:4,gpio:2,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.1156},{name:"GP3",type:"io",number:5,gpio:3,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.149},{name:"GP4",type:"io",number:6,gpio:4,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.1823},{name:"GP5",type:"io",number:7,gpio:5,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.2156},{name:"GND",type:"gnd",number:8,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.249},{name:"GP6",type:"io",number:9,gpio:6,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.2823},{name:"GP7",type:"io",number:10,gpio:7,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.3156},{name:"GP8",type:"io",number:11,gpio:8,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.349},{name:"GP9",type:"io",number:12,gpio:9,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.3823},{name:"GND",type:"gnd",number:13,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.4157},{name:"GP10",type:"io",number:14,gpio:10,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.449},{name:"GP11",type:"io",number:15,gpio:11,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.4823},{name:"GP12",type:"io",number:16,gpio:12,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.5157},{name:"GP13",type:"io",number:17,gpio:13,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.549},{name:"GND",type:"gnd",number:18,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.5823},{name:"GP14",type:"io",number:19,gpio:14,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.6157},{name:"GP15",type:"io",number:20,gpio:15,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.649},{name:"3V3",type:"pwr",number:21,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.6824},{name:"GP31",type:"io",number:22,gpio:31,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.7157},{name:"GND",type:"gnd",number:23,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.749},{name:"GP32",type:"io",number:24,gpio:32,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.7824},{name:"GP33",type:"io",number:25,gpio:33,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.8157},{name:"GP34",type:"io",number:26,gpio:34,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.849},{name:"GP35",type:"io",number:27,gpio:35,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.8824},{name:"GND",type:"gnd",number:28,castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.9157},{name:"GP36",type:"io",number:29,gpio:36,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.9491},{name:"GP37",type:"io",number:30,gpio:37,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:180,x:.0585,y:.9824}]},{edge:"right",pins:[{name:"VBUS",type:"pwr",number:60,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.0156},{name:"VSYS",type:"pwr",number:59,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.0489},{name:"GND",type:"gnd",number:58,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.0823},{name:"3V3_EN",type:"other",number:57,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.1156},{name:"3V3",type:"pwr",number:56,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.149},{name:"ADC_VREF",type:"other",number:55,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.1823},{name:"GP28",type:"io",number:54,gpio:28,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0,adc:2},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.2156},{name:"GND",type:"gnd",number:53,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.249},{name:"GP27",type:"io",number:52,gpio:27,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:1,adc:1},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.2823},{name:"GP26",type:"io",number:51,gpio:26,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:1,adc:0},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.3156},{name:"RUN",type:"other",number:50,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.349},{name:"GP22",type:"io",number:49,gpio:22,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.3823},{name:"GND",type:"gnd",number:48,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.4157},{name:"GP21",type:"io",number:47,gpio:21,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.449},{name:"GP20",type:"io",number:46,gpio:20,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.4823},{name:"GP19",type:"io",number:45,gpio:19,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.5157},{name:"GP18",type:"io",number:44,gpio:18,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.549},{name:"GND",type:"gnd",number:43,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.5823},{name:"GP17",type:"io",number:42,gpio:17,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.6157},{name:"GP16",type:"io",number:41,gpio:16,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.649},{name:"BOOT",type:"io",number:40,gpio:30,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.6824},{name:"GP47",type:"io",number:39,gpio:47,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:0,adc:7},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.7157},{name:"GND",type:"gnd",number:38,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.749},{name:"GP46",type:"io",number:37,gpio:46,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:0,adc:6},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.7824},{name:"GP45",type:"io",number:36,gpio:45,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:0,adc:5},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.8157},{name:"GP44",type:"io",number:35,gpio:44,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0,adc:4},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.849},{name:"GP43",type:"io",number:34,gpio:43,capabilities:["digital","pwm","adc","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:1,adc:3},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.8824},{name:"GND",type:"gnd",number:33,castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.9157},{name:"GP39",type:"io",number:32,gpio:39,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.9491},{name:"GP38",type:"io",number:31,gpio:38,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.9415,y:.9824}]}],buttons:[{label:"BOOT",x:.358,y:.183},{label:"PWR",x:.649,y:.185}],onboardLeds:[{kind:"single",label:"LED",x:.335,y:.114,sizeMm:1.6}],connectors:[{kind:"qwiic",label:"QW/ST",x:.365,y:.79,pins:[{name:"GND-QW",type:"gnd"},{name:"3V3-QW",type:"pwr"},{name:"SDA-QW",type:"io",gpio:4,capabilities:["digital","i2c"],signals:{i2c:"SDA"},buses:{i2c:0}},{name:"SCL-QW",type:"io",gpio:5,capabilities:["digital","i2c"],signals:{i2c:"SCL"},buses:{i2c:0}}]},{kind:"jst",variant:"sh",label:"SP/CE",x:.514,y:.533,pins:[{name:"GND-SP",type:"gnd"},{name:"BL-SP",type:"io",gpio:36,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1}},{name:"RX-SP",type:"io",gpio:32,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0}},{name:"TX-SP",type:"io",gpio:35,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0}},{name:"SCK-SP",type:"io",gpio:34,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0}},{name:"CS-SP",type:"io",gpio:33,capabilities:["digital","pwm","i2c","spi","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0}},{name:"3V3-SP",type:"pwr"},{name:"VSYS-SP",type:"pwr"}]},{kind:"jst",variant:"sh",label:"DBUG",x:.652,y:.79,pins:[{name:"SWCLK",type:"other"},{name:"GND-DBG",type:"gnd"},{name:"SWDIO",type:"other"}]},{kind:"jst",variant:"ph",label:"LIPO",x:.511,y:.947,pins:[{name:"BAT+",type:"pwr"},{name:"BAT-",type:"gnd"}]}],rails:[{name:"GND",pins:["GND","GND-QW","GND-DBG","GND-SP","BAT-"]},{name:"3V3",pins:["3V3","3V3-QW","3V3-SP"]},{name:"VSYS",pins:["VSYS","VSYS-SP"]},{name:"GP4",pins:["GP4","SDA-QW"]},{name:"GP5",pins:["GP5","SCL-QW"]},{name:"GP32",pins:["GP32","RX-SP"]},{name:"GP33",pins:["GP33","CS-SP"]},{name:"GP34",pins:["GP34","SCK-SP"]},{name:"GP35",pins:["GP35","TX-SP"]},{name:"GP36",pins:["GP36","BL-SP"]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",maxCurrentA:.3,inputRail:"VSYS",outputRail:"3V3"},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Pimoroni Pico LiPo 2 XL W

A stretched RP2350B board (PIM776) with **2.4 GHz Wi-Fi + Bluetooth** (Raspberry
Pi RM2 module), **onboard LiPo charging**, a **Qw/ST** (Qwiic / STEMMA QT) socket,
16MB flash and 8MB PSRAM. 76.4 × 21 mm, 60 pads, **40 GPIO** broken out,
**3.3 V** logic.

The three-in-one board for battery-powered I2C projects: Wi-Fi, a Qwiic chain and
a JST-PH battery all on one stick.

## Wiring

The first 20 pads of each edge are the **standard Pico pinout**; the XL then adds
ten more per edge:

| Edge (USB at the top) | Pads |
|---|---|
| **Left**, pin 1 → 30 | GP0, GP1, GND, GP2–GP5, GND, GP6–GP9, GND, GP10–GP13, GND, GP14, GP15, **3V3, GP31, GND, GP32–GP35, GND, GP36, GP37** |
| **Right**, pin 60 → 31 | VBUS, VSYS, GND, 3V3_EN, 3V3, ADC_VREF, GP28, GND, GP27, GP26, RUN, GP22, GND, GP21–GP18, GND, GP17, GP16, **BOOT(GP30), GP47, GND, GP46, GP45, GP44, GP43, GND, GP39, GP38** |

**ADC**: GP26/27/28 = A0/A1/A2 and GP43–GP47 = A3–A7 (eight analogue inputs).
**HSTX**: GP12–GP19.

### Connectors

| Socket | What it is |
|---|---|
| **Qw/ST** | 4-pin JST-SH — GND · 3V3 · **SDA = GP4** · **SCL = GP5** (I2C0). Qwiic / STEMMA QT / Arduino Modulino cables plug straight in. |
| **LIPO** | 2-pin JST-PH for a 3.7 V single-cell LiPo. Charged over USB at ~215 mA (MCP73831) with XB6096I protection. |
| **DBUG** | 3-pin JST-SH debug — SWCLK · GND · SWDIO. |
| **SP/CE** | 8-pin JST-SH — GND · BL(GP36) · RX(GP32) · TX(GP35) · SCK(GP34) · CS(GP33) · 3V3 · VSYS. Shares its nets with those same pads on the left header. |

## Quick start

\`\`\`python
from machine import Pin, I2C
import network, time

led = Pin('LED', Pin.OUT)                   # user LED — it hangs off the RM2's
                                            # WL_GPIO0, not a numbered GPIO
boot = Pin(30, Pin.IN, Pin.PULL_UP)         # BOOT / USER button, active low

i2c = I2C(0, sda=Pin(4), scl=Pin(5))        # the Qw/ST socket
print(i2c.scan())

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect('ssid', 'password')
while not wlan.isconnected():
    led.toggle()
    time.sleep(0.5)
print(wlan.ifconfig())
\`\`\`

## Flashing MicroPython

Hold **BOOT** while plugging in USB-C (or while tapping **RUN**) to get the
\`RP2350\` drive, then use Snakie's **Flash firmware** button. Pick **Pimoroni's
build for this board** — it is an RP2350**B** (48 GPIO) with an RM2 radio, so a
stock Raspberry Pi Pico 2 / Pico 2 W build won't map the extra pins.

⚠️ Everything is **3.3 V** — GPIO are not 5 V tolerant. **VBUS** and **VSYS** are
5 V-ish rails, not logic pins.

⚠️ **Check LiPo polarity before you plug a battery in.** JST-PH leads are not
wired consistently between suppliers — match the **+** and **−** silk next to
the connector, not the wire colours.

⚠️ Two of the broken-out pads are **already in use** and need a solder-bridge cut
before you can use them as GPIO:

- **GP43** is the battery-voltage sense — cut **“BtS”** to free it.
- **GP47** is the PSRAM chip-select — cut **“PSRAM”** to free it (you lose the
  8MB PSRAM).

## Links

- [Product page](https://shop.pimoroni.com/products/pimoroni-pico-lipo-2-xl-w)
- [Pinout diagram (PDF)](https://cdn.shopify.com/s/files/1/0174/1800/files/ppico_lipo_2_xl_w_pinout_diagram.pdf)
- [Schematic (PDF)](https://cdn.shopify.com/s/files/1/0174/1800/files/Pimoroni_Pico_LiPo_2_XL_W_Schematic.pdf)
`},{id:"potentiometer",name:"Potentiometer",manufacturer:"Generic",family:"Input",tags:["potentiometer","analog","adc"],package:"THT",pinSpacing:2.54,voltage:"3.3V",version:"0.1.0",pcbColor:"#1c4e78",dimensions:{width:16,height:14},shape:{kind:"rect",cornerRadius:3},headers:[{edge:"bottom",pins:[{name:"VCC",type:"pwr",shape:"round",x:.25,y:.86},{name:"OUT",type:"io",capabilities:["adc"],shape:"round",x:.5,y:.86},{name:"GND",type:"gnd",shape:"round",x:.75,y:.86}]}],shapes:[{kind:"circle",x:.5,y:.4,r:.34,fill:"#0d3556",stroke:"#7fb0d8",strokeWidth:1.5},{kind:"circle",x:.5,y:.4,r:.12,fill:"#c9ccd1",z:2}],labels:[{text:"10kΩ",x:.5,y:.66,fontSize:9,color:"#dfeaf5"}],electrical:{model:"potentiometer",resistanceOhms:1e4,wiper:"OUT",terminals:{positive:"VCC",negative:"GND"}},helpText:`---
kevsrobots: https://www.kevsrobots.com/learn/parts/potentiometer/
example: potentiometer_read.py
---
# Potentiometer

A **potentiometer** ("pot") is a rotary variable resistor. Wire the two outer
pins to **3V3** (VCC) and **GND**, and the middle **wiper** (OUT) to an **ADC**
pin — turning the knob sweeps the wiper voltage from 0 V to 3.3 V.

## Wiring

| Pin | Connect to |
|-----|------------|
| VCC | 3V3 |
| OUT | an ADC-capable GPIO (Pico: **GP26 / GP27 / GP28**) |
| GND | GND |

## Read it in MicroPython

\`\`\`python
from machine import ADC, Pin
import time

pot = ADC(Pin(26))            # OUT wired to GP26 (ADC0)
while True:
    raw = pot.read_u16()      # 0 … 65535
    pct = raw * 100 // 65535  # 0 … 100 %
    volts = raw / 65535 * 3.3
    print(pct, "%", round(volts, 2), "V")
    time.sleep(0.1)
\`\`\`

## See it on the Potentiometer instrument

Open the **Potentiometer** instrument (a vintage 0–100 % ammeter) and stream the
value with the Snakie library — no polling, works inside your loop:

\`\`\`python
import instruments as inst
from machine import ADC, Pin

pot = ADC(Pin(26))
inst.watch(pot=pot)           # the dial + knob follow it by type
while True:
    inst.update()             # SNK METER pot <volts> → the meter needle
    inst.control.poll()
\`\`\`

Only three ADC channels exist on the Pico (GP26–28), and the reading is a little
noisy — average a few samples for a steadier needle.
`},{id:"power-switch",name:"DPDT Slide Switch (power)",description:"Small 6-pin double-pole double-throw slide switch, used as the Open Duck Mini's main power switch. Each pole has a middle common pin that connects to one end pin or the other.",manufacturer:"Generic",family:"Input",tags:["switch","slide","dpdt","power","input"],package:"THT",voltage:"50V DC max",partNumber:"SS22F (2P2T)",properties:{poles:"2 (DPDT)",rating:"0.5 A @ 50 V DC",body:"15.6 × 7.6 × 7 mm",actuator:"6 mm"},version:"0.1.0",pcbColor:"#222222",aspect:1.219,dimensions:{width:26,height:21.3},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"bottom",pins:[{name:"A1",type:"other",number:1,shape:"header",rotation:90,x:.313,y:.825},{name:"COM A",type:"other",number:2,shape:"header",rotation:90,x:.456,y:.88},{name:"A2",type:"other",number:3,shape:"header",rotation:90,x:.605,y:.952},{name:"B1",type:"other",number:4,shape:"header",rotation:90,x:.37,y:.77},{name:"COM B",type:"other",number:5,shape:"header",rotation:90,x:.515,y:.825},{name:"B2",type:"other",number:6,shape:"header",rotation:90,x:.665,y:.895}]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:2,electrical:{model:"switch",maxCurrentA:.5,terminals:{positive:"COM A",negative:"A1"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"raspberry-pi-zero-2w",name:"Raspberry Pi Zero 2 W",description:"Tiny Linux computer: quad-core 64-bit Arm Cortex-A53 (RP3A0), 512 MB RAM, Wi-Fi + Bluetooth, 40-pin GPIO header. The Open Duck Mini's brain.",manufacturer:"Raspberry Pi",family:"Computer",tags:["computer","raspberry-pi","linux","wifi","bluetooth","sbc"],package:"THT",pinSpacing:2.54,voltage:"5V (GPIO 3.3V)",partNumber:"SC1146",properties:{soc:"RP3A0 (BCM2710A1), 4× Cortex-A53 @ 1 GHz",ram:"512 MB",wireless:"2.4 GHz 802.11 b/g/n, Bluetooth 4.2 / BLE",gpio:"40-pin header (unpopulated), 3.3 V logic"},version:"0.1.0",pcbColor:"#1f7a3a",aspect:2.167,dimensions:{width:65,height:30},shape:{kind:"rect",cornerRadiusMm:3},headers:[{edge:"top",pins:[{name:"3V3",type:"pwr",number:1,shape:"square",rotation:270,x:.127,y:.148},{name:"5V",type:"pwr",number:2,shape:"header",rotation:270,x:.127,y:.072},{name:"GPIO2",type:"io",number:3,gpio:2,capabilities:["digital","i2c"],signals:{i2c:"SDA"},buses:{i2c:1},label:"GPIO2 (SDA)",shape:"header",rotation:270,x:.1655,y:.148},{name:"5V",type:"pwr",number:4,shape:"header",rotation:270,x:.1655,y:.072},{name:"GPIO3",type:"io",number:5,gpio:3,capabilities:["digital","i2c"],signals:{i2c:"SCL"},buses:{i2c:1},label:"GPIO3 (SCL)",shape:"header",rotation:270,x:.2039,y:.148},{name:"GND",type:"gnd",number:6,shape:"header",rotation:270,x:.2039,y:.072},{name:"GPIO4",type:"io",number:7,gpio:4,capabilities:["digital"],shape:"header",rotation:270,x:.2424,y:.148},{name:"GPIO14",type:"io",number:8,gpio:14,capabilities:["digital","uart"],signals:{uart:"TX"},buses:{uart:0},label:"GPIO14 (TXD)",shape:"header",rotation:270,x:.2424,y:.072},{name:"GND",type:"gnd",number:9,shape:"header",rotation:270,x:.2809,y:.148},{name:"GPIO15",type:"io",number:10,gpio:15,capabilities:["digital","uart"],signals:{uart:"RX"},buses:{uart:0},label:"GPIO15 (RXD)",shape:"header",rotation:270,x:.2809,y:.072},{name:"GPIO17",type:"io",number:11,gpio:17,capabilities:["digital","spi"],signals:{spi:"CSn"},buses:{spi:1},shape:"header",rotation:270,x:.3194,y:.148},{name:"GPIO18",type:"io",number:12,gpio:18,capabilities:["digital","pwm","spi"],signals:{pwm:"A",spi:"CSn"},buses:{spi:1},label:"GPIO18 (PWM0)",shape:"header",rotation:270,x:.3194,y:.072},{name:"GPIO27",type:"io",number:13,gpio:27,capabilities:["digital"],shape:"header",rotation:270,x:.3578,y:.148},{name:"GND",type:"gnd",number:14,shape:"header",rotation:270,x:.3578,y:.072},{name:"GPIO22",type:"io",number:15,gpio:22,capabilities:["digital"],shape:"header",rotation:270,x:.3963,y:.148},{name:"GPIO23",type:"io",number:16,gpio:23,capabilities:["digital"],shape:"header",rotation:270,x:.3963,y:.072},{name:"3V3",type:"pwr",number:17,shape:"header",rotation:270,x:.4348,y:.148},{name:"GPIO24",type:"io",number:18,gpio:24,capabilities:["digital"],shape:"header",rotation:270,x:.4348,y:.072},{name:"GPIO10",type:"io",number:19,gpio:10,capabilities:["digital","spi"],signals:{spi:"TX"},buses:{spi:0},label:"GPIO10 (MOSI)",shape:"header",rotation:270,x:.4733,y:.148},{name:"GND",type:"gnd",number:20,shape:"header",rotation:270,x:.4733,y:.072},{name:"GPIO9",type:"io",number:21,gpio:9,capabilities:["digital","spi"],signals:{spi:"RX"},buses:{spi:0},label:"GPIO9 (MISO)",shape:"header",rotation:270,x:.5117,y:.148},{name:"GPIO25",type:"io",number:22,gpio:25,capabilities:["digital"],shape:"header",rotation:270,x:.5117,y:.072},{name:"GPIO11",type:"io",number:23,gpio:11,capabilities:["digital","spi"],signals:{spi:"SCK"},buses:{spi:0},label:"GPIO11 (SCLK)",shape:"header",rotation:270,x:.5502,y:.148},{name:"GPIO8",type:"io",number:24,gpio:8,capabilities:["digital","spi"],signals:{spi:"CSn"},buses:{spi:0},label:"GPIO8 (CE0)",shape:"header",rotation:270,x:.5502,y:.072},{name:"GND",type:"gnd",number:25,shape:"header",rotation:270,x:.5887,y:.148},{name:"GPIO7",type:"io",number:26,gpio:7,capabilities:["digital","spi"],signals:{spi:"CSn"},buses:{spi:0},label:"GPIO7 (CE1)",shape:"header",rotation:270,x:.5887,y:.072},{name:"GPIO0",type:"io",number:27,gpio:0,capabilities:["digital"],label:"GPIO0 (ID_SD)",shape:"header",rotation:270,x:.6272,y:.148},{name:"GPIO1",type:"io",number:28,gpio:1,capabilities:["digital"],label:"GPIO1 (ID_SC)",shape:"header",rotation:270,x:.6272,y:.072},{name:"GPIO5",type:"io",number:29,gpio:5,capabilities:["digital"],shape:"header",rotation:270,x:.6656,y:.148},{name:"GND",type:"gnd",number:30,shape:"header",rotation:270,x:.6656,y:.072},{name:"GPIO6",type:"io",number:31,gpio:6,capabilities:["digital"],shape:"header",rotation:270,x:.7041,y:.148},{name:"GPIO12",type:"io",number:32,gpio:12,capabilities:["digital","pwm"],signals:{pwm:"A"},label:"GPIO12 (PWM0)",shape:"header",rotation:270,x:.7041,y:.072},{name:"GPIO13",type:"io",number:33,gpio:13,capabilities:["digital","pwm"],signals:{pwm:"B"},label:"GPIO13 (PWM1)",shape:"header",rotation:270,x:.7426,y:.148},{name:"GND",type:"gnd",number:34,shape:"header",rotation:270,x:.7426,y:.072},{name:"GPIO19",type:"io",number:35,gpio:19,capabilities:["digital","pwm","spi"],signals:{pwm:"B",spi:"RX"},buses:{spi:1},label:"GPIO19 (PWM1)",shape:"header",rotation:270,x:.7811,y:.148},{name:"GPIO16",type:"io",number:36,gpio:16,capabilities:["digital","spi"],signals:{spi:"CSn"},buses:{spi:1},shape:"header",rotation:270,x:.7811,y:.072},{name:"GPIO26",type:"io",number:37,gpio:26,capabilities:["digital"],shape:"header",rotation:270,x:.8195,y:.148},{name:"GPIO20",type:"io",number:38,gpio:20,capabilities:["digital","spi"],signals:{spi:"TX"},buses:{spi:1},shape:"header",rotation:270,x:.8195,y:.072},{name:"GND",type:"gnd",number:39,shape:"header",rotation:270,x:.858,y:.148},{name:"GPIO21",type:"io",number:40,gpio:21,capabilities:["digital","spi"],signals:{spi:"SCK"},buses:{spi:1},shape:"header",rotation:270,x:.858,y:.072}]}],mountingHoles:[{x:.054,y:.1,diameter:1.375},{x:.946,y:.1,diameter:1.375},{x:.054,y:.9,diameter:1.375},{x:.946,y:.9,diameter:1.375}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:10,electrical:{model:"consumer",operatingV:[4.75,5.25],currentDrawA:.35,stallCurrentA:.8,terminals:{positive:"5V",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},rear:{image:"rear.png"},mesh:"model.stl"},{id:"rcwl-1601",name:"RCWL-1601 Ultrasonic",description:"Ultrasonic distance sensor, 2-400 cm. Pin- and software-compatible with the HC-SR04 but specified down to 3 V, so it works on a Pico, micro:bit or any 3V3 board without a level shifter.",manufacturer:"RCWL",partNumber:"RCWL-1601",family:"Sensor",tags:["ultrasonic","distance","hc-sr04-compatible"],package:"THT",pinSpacing:2.54,voltage:"3.0-5.5V",version:"0.1.1",mass_g:6,pcbColor:"#0f7a3e",dimensions:{width:40,height:18},aspect:2.222,image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},library:{module:"hcsr04"},drivers:[{source:"module:hcsr04",target:"lib/hcsr04.py",label:"HC-SR04 ultrasonic driver"}],headers:[{edge:"bottom",pins:[{number:1,name:"VCC",type:"pwr",x:.391,y:.83,shape:"header",rotation:90},{number:2,name:"Trig",type:"io",capabilities:["digital"],x:.453,y:.83,shape:"header",rotation:90},{number:3,name:"Echo",type:"io",capabilities:["digital"],x:.516,y:.83,shape:"header",rotation:90},{number:4,name:"GND",type:"gnd",x:.578,y:.83,shape:"header",rotation:90}]}],mountingHoles:[{x:.034,y:.084,diameter:1},{x:.963,y:.084,diameter:1},{x:.034,y:.906,diameter:1},{x:.963,y:.906,diameter:1}],electrical:{model:"consumer",maxCurrentA:.005,currentDrawA:.0022,stallCurrentA:.0022,terminals:{positive:"VCC",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!1},helpText:`# RCWL-1601 Ultrasonic Distance Sensor

An ultrasonic range finder: it pings a burst of sound from one transducer and
times the echo back into the other. 2 cm to about 4 m — obstacle avoidance,
parking sensors, level gauges.

It is **pin- and software-compatible with the [HC-SR04](hc-sr04)**, so any code
or wiring diagram written for that part works unchanged. The reason to reach for
this one instead is the power rail.

## Why this one on a Pico

A classic HC-SR04 is a **5 V** part. On a 3.3 V board that means powering it
from VBUS and putting a **voltage divider on Echo**, because a 5 V echo pulse
straight into a Pico GPIO can damage the pin — a step that is easy to skip and
expensive to get wrong.

The RCWL-1601 is specified from **3.0 V to 5.5 V**. Run it from **3V3** and the
echo pulse comes back at 3.3 V. **No divider, no level shifter, nothing to get
wrong.** That is the whole point of the part, and it is why it suits a workshop
or a classroom.

Range is slightly shorter at 3.3 V (about 4 m, against 4.5 m at 5 V), which is
rarely the limiting factor on a small robot.

## Wiring

| Pin | Connect to |
|-----|------------|
| VCC | **3V3** |
| Trig | any GPIO (e.g. **GP1**) |
| Echo | any GPIO (e.g. **GP0**) |
| GND | GND |

The middle two pads carry extra silk — \`Trig/SCL/Rx\` and \`Echo/Tx/SDA\` — for the
I²C and serial modes some RCWL modules offer. In the ordinary ultrasonic mode
they are just Trig and Echo.

## Quick start

Add the \`hcsr04\` library to the board (it runs the RCWL-1601 too), then:

\`\`\`python
import time
from hcsr04 import HCSR04

sensor = HCSR04(trigger=1, echo=0)     # Trig on GP1, Echo on GP0

while True:
    print(sensor.distance_cm(), "cm")  # -1 when there is no echo
    time.sleep(0.2)
\`\`\`

## Tips

- **-1 readings** → no echo came back: nothing in range, or Trig and Echo are
  swapped.
- Soft or angled surfaces scatter the ping, so readings get flaky. Average a few
  samples for a steadier number.
- Leave ~60 ms between pings so a late echo doesn't bleed into the next reading.
- The beam is about 15° wide, so it sees the *nearest* thing in a cone — not
  necessarily what is straight ahead.

## Links

- [Adafruit product page](https://www.adafruit.com/product/4007)
`},{id:"robot-car-chassis-2wd",name:"2WD Robot Car Chassis",description:'The classic clear-acrylic "smart car" kit — 210 × 150 mm plate, two TT gear motors on T-brackets, Ø65 mm wheels, a ball caster and a 4×AA battery box — modelled in 3-D for the Robot View, with the motors and the pack brought out as pins.',manufacturer:"Generic",family:"Chassis",tags:["chassis","2wd","robot car","smart car","tt motor","kit","acrylic"],package:"THT",pinSpacing:2.54,voltage:"6V",properties:{plate:"210 × 150 × 3 mm acrylic",wheels:"2 × Ø65 × 26 mm",motors:"2 × TT gear motor, 1:48, 3–6 V",caster:"Ø15 mm steel ball on M3 × 30 mm standoffs",wheelbase:"135 mm (axle to caster)",track:"120 mm","ground clearance":"50 mm under the plate",battery:"4×AA holder with switch (~6 V)"},mass_g:250,com_xyz:[-22,0,41],contacts:[[-55,60,0],[-55,-60,0],[80,0,0]],version:"0.1.0",pcbColor:"#c9e4f2",aspect:1.4,dimensions:{width:210,height:150},shape:{kind:"rect",cornerRadiusMm:10},image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},mesh:"model.stl",meshUnits:"mm",headers:[{edge:"left",pins:[{name:"V+",type:"pwr",x:.033,y:.467},{name:"GND",type:"gnd",x:.033,y:.533}]},{edge:"top",pins:[{name:"ML+",type:"other",x:.5,y:.24},{name:"ML-",type:"other",x:.5,y:.293}]},{edge:"bottom",pins:[{name:"MR+",type:"other",x:.5,y:.707},{name:"MR-",type:"other",x:.5,y:.76}]}],electrical:{model:"source",supplyV:6,resistanceOhms:.3,maxCurrentA:2,capacityMah:2400,terminals:{positive:"V+",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},mountingHoles:[{x:.8333,y:.5,diameter:3.2},{x:.9286,y:.5,diameter:3.2},{x:.4524,y:.8,diameter:3.2},{x:.4524,y:.7,diameter:3.2},{x:.4524,y:.6,diameter:3.2},{x:.4524,y:.5,diameter:3.2},{x:.4524,y:.4,diameter:3.2},{x:.4524,y:.3,diameter:3.2},{x:.4524,y:.2,diameter:3.2},{x:.5238,y:.8,diameter:3.2},{x:.5238,y:.7,diameter:3.2},{x:.5238,y:.6,diameter:3.2},{x:.5238,y:.5,diameter:3.2},{x:.5238,y:.4,diameter:3.2},{x:.5238,y:.3,diameter:3.2},{x:.5238,y:.2,diameter:3.2},{x:.5952,y:.8,diameter:3.2},{x:.5952,y:.7,diameter:3.2},{x:.5952,y:.6,diameter:3.2},{x:.5952,y:.5,diameter:3.2},{x:.5952,y:.4,diameter:3.2},{x:.5952,y:.3,diameter:3.2},{x:.5952,y:.2,diameter:3.2},{x:.6667,y:.8,diameter:3.2},{x:.6667,y:.7,diameter:3.2},{x:.6667,y:.6,diameter:3.2},{x:.6667,y:.5,diameter:3.2},{x:.6667,y:.4,diameter:3.2},{x:.6667,y:.3,diameter:3.2},{x:.6667,y:.2,diameter:3.2},{x:.7381,y:.8,diameter:3.2},{x:.7381,y:.7,diameter:3.2},{x:.7381,y:.6,diameter:3.2},{x:.7381,y:.5,diameter:3.2},{x:.7381,y:.4,diameter:3.2},{x:.7381,y:.3,diameter:3.2},{x:.7381,y:.2,diameter:3.2},{x:.119,y:.7533,diameter:3.2},{x:.119,y:.2467,diameter:3.2},{x:.2143,y:.7533,diameter:3.2},{x:.2143,y:.2467,diameter:3.2},{x:.3095,y:.7533,diameter:3.2},{x:.3095,y:.2467,diameter:3.2}],helpText:`# 2WD Robot Car Chassis

The clear-acrylic **"smart car" kit** that starts most first robots: a
laser-cut plate, two yellow **TT gear motors** on T-brackets, two Ø65 mm
wheels rising through notches in the plate, a **steel-ball caster** under the
nose and a **4×AA battery box** on top. Sold under dozens of names (DollaTek,
Emgreat, Elegoo, diymore, "2WD Smart Robot Car Chassis Kit" …) and all cut to
the same pattern. This part is the assembled kit, modelled in 3-D for the
Robot View, with the motors and the battery pack brought out as pins so it
wires like the real thing.

## What's in the box

| Item | Detail |
|---|---|
| Plate | 210 × 150 × 3 mm acrylic, two wheel notches, an M3 hole grid |
| Motors | 2 × TT gear motor, 1:48, 3–6 V, dual Ø5.4 mm D-shaft, ~29 g each |
| Wheels | 2 × Ø65 × 26 mm yellow hub with a rubber tyre, ~26 g each |
| Caster | Steel-ball "universal wheel", 18 × 25 × 20 mm, on two M3 × 30 mm brass standoffs |
| Encoders | 2 × 20-slot discs for the inner shafts (the optical sensor module is **not** included) |
| Power | 4×AA holder with a slide switch — ~6 V, ~2 A comfortably |
| Hardware | 4 × acrylic T-brackets, M3 screws and nuts |

Wheelbase (axle to caster) is 135 mm, track 120 mm, and the plate rides 50 mm
off the floor. Weight is about 250 g assembled; four alkaline AAs add ~90 g.
The exact hole pattern varies between batches — the model's grid is
representative, not gospel.

## Wiring

| Pin | Connect to |
|-----|------------|
| \`ML+\` / \`ML-\` | motor driver **output** A (e.g. MX1508 / DRV8833 OUT1, OUT2) |
| \`MR+\` / \`MR-\` | motor driver **output** B (OUT3, OUT4) |
| \`V+\` | motor driver **VIN / VM** (the pack's ~6 V) |
| \`GND\` | motor driver GND **and** the Pico's GND |

⚠️ **Never wire a motor straight to a GPIO pin.** A GPIO supplies a few
milliamps; a stalled TT motor wants close to an amp. Drive each motor through
an H-bridge channel powered from the battery pack, with the pack's GND shared
with the Pico. The \`+\`/\`-\` on the motor pins are only nominal — swapping a pair
just reverses that wheel, which is the easiest way to fix a motor that spins
the wrong way.

The 4×AA pack is fine for the motors. Running the Pico from it too means
feeding **6 V into VSYS** (the Pico regulates it down); do not put it on 3V3.

## Quick start

An MX1508 with its inputs on **GP2–GP5**: PWM one input of each channel for
speed, and swap which input gets the PWM to reverse.

\`\`\`python
from machine import Pin, PWM
import time

left = (PWM(Pin(2), freq=1000), PWM(Pin(3), freq=1000))
right = (PWM(Pin(4), freq=1000), PWM(Pin(5), freq=1000))

def motor(pair, speed):            # -100 … +100 %
    duty = int(abs(speed) * 65535 / 100)
    pair[0].duty_u16(duty if speed > 0 else 0)
    pair[1].duty_u16(duty if speed < 0 else 0)

def drive(l, r):
    motor(left, l)
    motor(right, r)

drive(70, 70)      # forward
time.sleep(1.5)
drive(60, -60)     # spin on the spot
time.sleep(0.8)
drive(0, 0)        # stop
\`\`\`

## Tips

- The wheels poke **up through the side notches** — that is by design, and it
  is why nothing tall goes at the outer rear corners of the plate.
- Two 1:48 motors never run at quite the same speed, so a car driven
  open-loop drifts. Trim one side's duty, or add the optical encoder modules
  the slotted discs are made for and count pulses.
- The T-brackets crack if the long screws are over-tightened; snug is enough.
  A dab of hot glue between the gearbox and the plate stops the motors
  walking.
- Fresh alkaline cells sag hard under a stall. If the Pico resets when the
  motors start, that is the pack, not your code — NiMH cells or a 2S LiPo
  behave much better.

## In the Robot View

The 3-D model is millimetres, +x forward, and sits with its wheels on z = 0,
so a placed chassis rests on the floor. Its three ground \`contacts\` are the
two tyres and the caster ball; the declared mass and centre of mass are for
the assembled kit without cells.
`},{id:"seeed-xiao-expansion-base",name:"Seeed XIAO Expansion Base",description:"Carrier board for the XIAO family — OLED, RTC, buzzer, SD slot and four Grove ports. A XIAO plugs into the socket on top.",manufacturer:"Seeed Studio",family:"Carrier",tags:["xiao","seeed","carrier","expansion","grove","oled"],package:"THT",pinSpacing:2.54,voltage:"3.3V",partNumber:"103030356",properties:{display:'0.96" SSD1306 OLED, I²C 0x3C',rtc:"PCF8563, I²C 0x51, CR1220 backup",grove:"2x I²C, 1x UART, 1x analog/digital",storage:"microSD (SPI, CS on D2)"},version:"0.1.19",pcbColor:"#1b4d3e",aspect:1.365,dimensions:{width:58,height:42.5},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"TX6",type:"io",group:"grp-0f21cxf",gpio:6,capabilities:["digital","uart"],signals:{uart:"TX"},rotation:0,x:.9369244384765626,y:.4482262103510838},{name:"5v",type:"pwr",group:"grp-0f21cxf",rotation:0,x:.9369244384765626,y:.49764884320427394},{name:"GND",type:"gnd",group:"grp-0f21cxf",rotation:180,x:.89090584941294,y:.5543363216624541},{name:"RX07",type:"io",group:"grp-0f21cxf",gpio:7,capabilities:["digital","uart"],signals:{uart:"RX"},rotation:0,x:.9369244384765626,y:.3886679825128293},{name:"3v3",type:"pwr",group:"grp-0f21cxf",rotation:180,x:.89090584941294,y:.49764884320427394},{name:"GND",type:"gnd",group:"grp-0f21cxf",rotation:0,x:.9369244384765626,y:.5543363216624541},{name:"SWDIO",type:"other",group:"grp-0f21cxf",rotation:180,x:.89090584941294,y:.4482262103510838},{name:"SWCLK",type:"other",group:"grp-0f21cxf",rotation:180,x:.89090584941294,y:.3886679825128293},{name:"BAT+",type:"pwr",label:"B+",shape:"pogo",x:.035059,y:.436203},{name:"BAT-",type:"gnd",label:"B-",shape:"pogo",x:.035059,y:.519968},{name:"GND",type:"gnd",x:.8799811808268229,y:.6970861912147671},{name:"5V",type:"pwr",x:.8799811808268229,y:.7455997194776347},{name:"SCL",type:"io",group:"grp-sr33gak",capabilities:["i2c"],signals:{i2c:"SCL"},x:.6395083661751281,y:.11081541779548931},{name:"SDA",type:"io",group:"grp-sr33gak",capabilities:["digital","i2c"],signals:{i2c:"SDA"},x:.6713615593130969,y:.11081541779548931},{name:"VCC",type:"pwr",group:"grp-sr33gak",x:.7086321043139839,y:.11081541779548931},{name:"GND",type:"gnd",group:"grp-sr33gak",x:.7505139479648129,y:.11081541779548931},{name:"GPIO0",type:"io",group:"grp-sr33gak-copy-3",gpio:0,capabilities:["digital","pwm"],signals:{i2c:"SCL"},rotation:90,x:.5462715394157396,y:.914719370528234},{name:"N/A",type:"other",group:"grp-sr33gak-copy-3",rotation:90,x:.5144183462777707,y:.914719370528234},{name:"VCC",type:"pwr",group:"grp-sr33gak-copy-3",rotation:90,x:.4771478012768837,y:.914719370528234},{name:"GND",type:"gnd",group:"grp-sr33gak-copy-3",rotation:90,x:.43526595762605474,y:.914719370528234},{name:"RX7",type:"io",group:"grp-sr33gak-copy-3-copy-4",gpio:7,capabilities:["digital","pwm","i2c","uart"],signals:{i2c:"SCL",uart:"RX"},buses:{i2c:0,uart:0},rotation:90,x:.7478195658898286,y:.9147965236081677},{name:"TX6",type:"io",group:"grp-sr33gak-copy-3-copy-4",gpio:6,capabilities:["digital","pwm","i2c","uart"],signals:{i2c:"SDA",uart:"TX"},buses:{i2c:0,uart:0},rotation:90,x:.7159663727518597,y:.9147965236081677},{name:"VCC",type:"pwr",group:"grp-sr33gak-copy-3-copy-4",rotation:90,x:.6786958277509727,y:.9147965236081677},{name:"GND",type:"gnd",group:"grp-sr33gak-copy-3-copy-4",rotation:90,x:.6368139841001437,y:.9147965236081677}]},{edge:"left",pins:[{name:"D0",type:"io",locked:!0,number:1,gpio:26,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:0},shape:"round",x:.07149010029018933,y:.634778167372771,derived:"mount-1"},{name:"D1",type:"io",locked:!0,number:2,gpio:27,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:1},shape:"round",x:.11218116354861002,y:.634778167372771,derived:"mount-1"},{name:"D2",type:"io",locked:!0,number:3,gpio:28,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:2},shape:"round",x:.15182057718646383,y:.634778167372771,derived:"mount-1"},{name:"D3",type:"io",locked:!0,number:4,gpio:29,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:3},shape:"round",x:.191086080209004,y:.634778167372771,derived:"mount-1"},{name:"D4",type:"io",locked:!0,number:5,gpio:6,capabilities:["digital","pwm","i2c"],signals:{i2c:"SDA",pwm:"A"},buses:{i2c:1},shape:"round",x:.23008041628887813,y:.634778167372771,derived:"mount-1"},{name:"D5",type:"io",locked:!0,number:6,gpio:7,capabilities:["digital","pwm","i2c"],signals:{i2c:"SCL",pwm:"B"},buses:{i2c:1},shape:"round",x:.270300359222864,y:.634778167372771,derived:"mount-1"},{name:"D6",type:"io",locked:!0,number:7,gpio:0,capabilities:["digital","pwm","uart"],signals:{uart:"TX",pwm:"A"},buses:{uart:0},shape:"round",x:.30790395740007936,y:.6347781673727708,derived:"mount-1"},{name:"5V",type:"pwr",locked:!0,number:8,shape:"round",x:.07167496763838632,y:.3114766864993727,derived:"mount-1"},{name:"GND",type:"gnd",locked:!0,number:9,shape:"round",x:.11218116354861002,y:.3114766864993727,derived:"mount-1"},{name:"3V3",type:"pwr",locked:!0,number:10,shape:"round",x:.15182057718646372,y:.3114766864993727,derived:"mount-1"},{name:"D10",type:"io",locked:!0,number:11,gpio:3,capabilities:["digital","pwm","spi"],signals:{spi:"TX",pwm:"B"},buses:{spi:0},shape:"round",x:.19108608020900394,y:.3114766864993727,derived:"mount-1"},{name:"D9",type:"io",locked:!0,number:12,gpio:4,capabilities:["digital","pwm","spi"],signals:{spi:"RX",pwm:"A"},buses:{spi:0},shape:"round",x:.23008041628887813,y:.3114766864993727,derived:"mount-1"},{name:"D8",type:"io",locked:!0,number:13,gpio:2,capabilities:["digital","pwm","spi"],signals:{spi:"SCK",pwm:"A"},buses:{spi:0},shape:"round",x:.270300359222864,y:.3114766864993727,derived:"mount-1"},{name:"D7",type:"io",locked:!0,number:14,gpio:1,capabilities:["digital","pwm","spi","uart"],signals:{spi:"CSn",uart:"RX",pwm:"B"},buses:{spi:0,uart:0},shape:"round",x:.30790395740007936,y:.31147668649937255,derived:"mount-1"}]}],mountingHoles:[{x:.06976427714029948,y:.10291208304610905,diameter:1.5},{x:.9345549519856771,y:.10291208304610905,diameter:1.5},{x:.9345549519856771,y:.9031413023705576,diameter:1.5},{x:.06976427714029948,y:.9031413023705576,diameter:1.5}],groups:[{id:"grp-0f21cxf",name:"Edge connector"},{id:"grp-sr33gak",housing:{kind:"grove",x:.6913569423529278,y:.20731914528300358}},{id:"grp-sr33gak-copy-3",housing:{kind:"grove",x:.7313569423529278,y:.24731914528300358}},{id:"grp-sr33gak-copy-3-copy-4",housing:{kind:"grove",x:.7713569423529278,y:.28731914528300356}}],connectors:[{z:0,kind:"grove",variant:"i2c",x:.49144683837890624,y:.1077782485064338,pins:[{name:"SCL",type:"io",capabilities:["i2c"],signals:{i2c:"SCL"}},{name:"SDA",type:"io",capabilities:["i2c"],signals:{i2c:"SDA"}},{name:"VCC",type:"pwr"},{name:"GND",type:"gnd"}]}],mounts:[{id:"mount-1",footprint:"xiao",ref:{lib:"snakie-standard",part:"seeed-xiao-rp2350"},label:"Seeed Studio XIAO RP2350",x:.17445560075618602,y:.4780852094570392,rotation:270}],image:"image.png",imageLayer:{x:-9040832519531528e-20,y:-.00020834171070771568,w:1,h:1},display:{width:128,height:64,colour:"mono"},suggests:[{module:"ssd1306",unlocks:'the 0.96" OLED'},{module:"pcf8563",unlocks:"the PCF8563 real-time clock"},{module:"buzzer",unlocks:"tones and RTTTL melodies on the buzzer"},{module:"sdcard",unlocks:"the microSD slot"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:"# Seeed XIAO Expansion Base\n\nA carrier for the XIAO family: plug a XIAO into the socket and you get an OLED,\na real-time clock, a buzzer, a user button, a microSD slot and four Grove ports\nwith no soldering.\n\n**58 × 42.5 mm.** The board is a *carrier*, not a microcontroller — it has no MCU\nof its own. Drop a XIAO into the socket and the seated board's pins become this\nboard's pins (`D4` on the XIAO **is** `D4` here), which is how the Grove ports\nbelow resolve to real GPIOs.\n\n## What's on it\n\n| Peripheral | Connection |\n|---|---|\n| 0.96\" OLED (SSD1306) | I²C, address `0x3C` |\n| RTC (PCF8563) | I²C, address `0x51`, CR1220 backup cell |\n| Passive buzzer | `A3` (= `D3`) |\n| User button | `D1` |\n| microSD | SPI, CS on `D2` (SCK `D8`, MISO `D9`, MOSI `D10`) |\n| Grove I²C ×2 | SCL `D5`, SDA `D4` |\n| Grove UART ×1 | RX `D7`, TX `D6` |\n| Grove analog/digital ×1 | `D0`, `D1` |\n\nThere is **no motor driver on this board** — that's a separate Grove module.\n\n## Drivers you need\n\nOnly two of the onboard peripherals need anything installed. The part's **Works\nwith** list in the Parts panel installs each one on its own — nothing is pushed at\nyou, because most projects use only some of this board.\n\n| Peripheral | Driver |\n|---|---|\n| OLED | **already works** — `inst.display` has a built-in SSD1306, or install `ssd1306` for the full driver |\n| Buzzer | **already works** — `inst.buzzer`, or install `buzzer` for RTTTL melodies |\n| User button | **nothing to install** — it's a `Pin` |\n| RTC | install **`pcf8563`** |\n| microSD | install **`sdcard`** |\n\nThe RTC is worth a warning: the PCF8563's seconds register shares its top bit with\na **voltage-low flag**, so a clock whose backup cell has gone flat doesn't run\nslow — it reports nonsense. Check `rtc.unset()` before trusting a reading.\n\n## Pin gotchas\n\nThree collisions are worth knowing before you wire anything up:\n\n- **The buzzer sits on `A3`, and on the XIAO RP2350 `A3`/`D3` is also the battery\n  voltage sense (GPIO 29).** You can't beep and read the battery on the same\n  pin. Seeed put a cuttable trace under the buzzer if you need `A3` back.\n- **The user button is on `D1`, which is also the second pin of the Grove\n  analog/digital port.** Plug a module into that port and it fights the button.\n- `A3` and `D3` are the same physical GPIO — the two silk names refer to one pin.\n\n## GPIO numbers\n\nThe Grove ports on this part are labelled with the **RP2040/RP2350 XIAO** GPIO\nmapping, which is the same for both:\n\n| Silk | GPIO | | Silk | GPIO |\n|---|---|---|---|---|\n| `D0` | GP26 | | `D6` | GP0 |\n| `D1` | GP27 | | `D7` | GP1 |\n| `D2` | GP28 | | `D8` | GP2 |\n| `D3` | GP29 | | `D9` | GP4 |\n| `D4` | GP6 (SDA) | | `D10` | GP3 |\n| `D5` | GP7 (SCL) | | | |\n\n### A XIAO with a different MCU has different numbers\n\nThe silk names stay the same when you seat a different XIAO; the GPIOs behind\nthem do not. This is the single commonest way to get a dead bus on this board,\nbecause the port you plugged into is right and the code is addressing something\nelse entirely. On a **XIAO ESP32-S3**:\n\n| Silk | GPIO | | Silk | GPIO |\n|---|---|---|---|---|\n| `D0` | 1 | | `D6` | 43 (TX) |\n| `D1` | 2 | | `D7` | 44 (RX) |\n| `D2` | 3 | | `D8` | 7 (SCK) |\n| `D3` | 4 | | `D9` | 8 (MISO) |\n| `D4` | **5** (SDA) | | `D10` | 9 (MOSI) |\n| `D5` | **6** (SCL) | | | |\n\nSo the I²C bus everything hangs off — OLED, RTC and both Grove I²C ports — is\n**GP6/GP7 on an RP2040/RP2350** and **GPIO5/GPIO6 on an ESP32-S3**:\n\n```python\nfrom machine import Pin, I2C\n\n# i2c = I2C(1, sda=Pin(6), scl=Pin(7), freq=400_000)   # XIAO RP2040 / RP2350\ni2c = I2C(1, sda=Pin(5), scl=Pin(6), freq=400_000)     # XIAO ESP32-S3\nprint([hex(a) for a in i2c.scan()])   # 0x3c OLED, 0x51 RTC, + your modules\n```\n\n**That scan is the board's own self-test.** The OLED (`0x3c`) and RTC (`0x51`)\nare soldered to this bus, so they answer whatever you have plugged in. See both\nand your pins are right — anything still missing is the module or the port. See\nnothing at all and you are on the wrong pins for the XIAO you seated.\n\nTwo of the four Grove ports are I²C; the others are UART (`D6`/`D7`) and\nanalog/digital (`D0`/`D1`). A module in one of those will never show in a scan.\n\n## Silk layout\n\nThe component positions here are representative rather than a copy of the\nartwork: the four Grove ports are drawn along the bottom edge for legibility.\nThe **pin assignments are the real ones**, which is what matters for wiring.\n"},{id:"seeed-xiao-rp2040",name:"Seeed Studio XIAO RP2040",description:"RP2040 dual Cortex-M0+ @133MHz — XIAO form factor",manufacturer:"Seeed Studio",family:"Microcontroller",tags:["rp2040","xiao","seeed","microcontroller"],package:"SMD",pinSpacing:2.54,voltage:"3.3V",version:"0.1.5",footprint:"xiao",mcu:"RP2040",pcbColor:"#177a48",aspect:.848,dimensions:{width:17.8,height:21},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"D0",type:"io",number:1,gpio:26,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:0},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.17343754039091222},{name:"D1",type:"io",number:2,gpio:27,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:1},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.2885095521515491},{name:"D2",type:"io",number:3,gpio:28,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:2},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.40358156391218597},{name:"D3",type:"io",number:4,gpio:29,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:3},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.5186535756728229},{name:"D4",type:"io",number:5,gpio:6,capabilities:["digital","pwm","i2c"],signals:{i2c:"SDA",pwm:"A"},buses:{i2c:1},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.6337255874334597},{name:"D5",type:"io",number:6,gpio:7,capabilities:["digital","pwm","i2c"],signals:{i2c:"SCL",pwm:"B"},buses:{i2c:1},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.7487975991940966},{name:"D6",type:"io",number:7,gpio:0,capabilities:["digital","pwm","uart"],signals:{uart:"TX",pwm:"A"},buses:{uart:0},castellated:!0,shape:"castellated",rotation:180,x:.09,y:.8638696109547335}]},{edge:"right",pins:[{name:"5V",type:"pwr",number:8,castellated:!0,shape:"castellated",rotation:0,x:.91,y:.17343754039091222},{name:"GND",type:"gnd",number:9,castellated:!0,shape:"castellated",rotation:0,x:.91,y:.2885095521515491},{name:"3V3",type:"pwr",number:10,castellated:!0,shape:"castellated",rotation:0,x:.91,y:.40358156391218597},{name:"D10",type:"io",number:11,gpio:3,capabilities:["digital","pwm","spi"],signals:{spi:"TX",pwm:"B"},buses:{spi:0},castellated:!0,shape:"castellated",rotation:0,x:.91,y:.5186535756728229},{name:"D9",type:"io",number:12,gpio:4,capabilities:["digital","pwm","spi"],signals:{spi:"RX",pwm:"A"},buses:{spi:0},castellated:!0,shape:"castellated",rotation:0,x:.91,y:.6337255874334597},{name:"D8",type:"io",number:13,gpio:2,capabilities:["digital","pwm","spi"],signals:{spi:"SCK",pwm:"A"},buses:{spi:0},castellated:!0,shape:"castellated",rotation:0,x:.91,y:.7487975991940966},{name:"D7",type:"io",number:14,gpio:1,capabilities:["digital","pwm","spi","uart"],signals:{spi:"CSn",uart:"RX",pwm:"B"},buses:{spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.91,y:.8638696109547335}]}],ledLabel:"25",image:"image.png",imageLayer:{x:-.02132224154172946,y:-.07242718864889708,w:1.0349044951081512,h:1.125746111900978},electrical:{model:"consumer",maxCurrentA:.045,currentDrawA:.045,stallCurrentA:.045,terminals:{positive:"5V",negative:"GND"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},onboardLeds:[{kind:"rgb",label:"RGB",rgb:{r:17,g:16,b:25},activeLow:!0,x:.807,y:.277,sizeMm:1.6},{kind:"neopixel",gpio:12,power:11,x:.496,y:.904,sizeMm:2}]},{id:"seeed-xiao-rp2350",name:"Seeed Studio XIAO RP2350",description:"RP2350 dual Cortex-M33 @150MHz — XIAO form factor",manufacturer:"Seeed Studio",family:"Microcontroller",tags:["rp2350","xiao","seeed","microcontroller"],package:"SMD",pinSpacing:2.54,voltage:"3.3V",version:"0.1.4",footprint:"xiao",mcu:"RP2350",pcbColor:"#101216",aspect:.848,dimensions:{width:17.8,height:21},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"D0",type:"io",number:1,gpio:26,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:0},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.215619093951057},{name:"D1",type:"io",number:2,gpio:27,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:1},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.32800393533145683},{name:"D2",type:"io",number:3,gpio:28,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:2},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.43748422061695774},{name:"D3",type:"io",number:4,gpio:29,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:3},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.5459318003934972},{name:"D4",type:"io",number:5,gpio:6,capabilities:["digital","pwm","i2c"],signals:{i2c:"SDA",pwm:"A"},buses:{i2c:1},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.6536304428998162},{name:"D5",type:"io",number:6,gpio:7,capabilities:["digital","pwm","i2c"],signals:{i2c:"SCL",pwm:"B"},buses:{i2c:1},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.7647140948127298},{name:"D6",type:"io",number:7,gpio:0,capabilities:["digital","pwm","uart"],signals:{uart:"TX",pwm:"A"},buses:{uart:0},castellated:!0,shape:"castellated",rotation:180,x:.12587355553828086,y:.8685716516831342},{name:"BAT+",type:"pwr",shape:"smd",side:"rear",label:"B+",x:.4,y:.115},{name:"BAT-",type:"gnd",shape:"smd",side:"rear",label:"B-",x:.6,y:.115}]},{edge:"right",pins:[{name:"5V",type:"pwr",number:8,castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.21612967996036306},{name:"GND",type:"gnd",number:9,castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.32800393533145683},{name:"3V3",type:"pwr",number:10,castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.43748422061695774},{name:"D10",type:"io",number:11,gpio:3,capabilities:["digital","pwm","spi"],signals:{spi:"TX",pwm:"B"},buses:{spi:0},castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.5459318003934972},{name:"D9",type:"io",number:12,gpio:4,capabilities:["digital","pwm","spi"],signals:{spi:"RX",pwm:"A"},buses:{spi:0},castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.6536304428998162},{name:"D8",type:"io",number:13,gpio:2,capabilities:["digital","pwm","spi"],signals:{spi:"SCK",pwm:"A"},buses:{spi:0},castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.7647140948127298},{name:"D7",type:"io",number:14,gpio:1,capabilities:["digital","pwm","spi","uart"],signals:{spi:"CSn",uart:"RX",pwm:"B"},buses:{spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.897801248634878,y:.8685716516831342}]}],shapes:[{kind:"rect",x:.3,y:.02,label:"USB-C",fill:"#b8bcc4",stroke:"#8a8f96",strokeWidth:1,w:.4,h:.11},{kind:"rect",x:.182273969631359,y:.35850769042968766,label:"RP2350",fill:"#1c2227",stroke:"#8a8f96",strokeWidth:1,w:.635452060737282,h:.546341256534352}],onboardLeds:[{kind:"neopixel",x:.8170988104316627,y:.14613188799689797,gpio:22},{kind:"single",x:.2142065140244509,y:.13346391565659466}],ledLabel:"25",image:"image.png",imageLayer:{x:-.6344096863892246,y:-.24575128695544057,w:2.3168637369613494,h:1.4728633756397151},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!1}},{id:"servo2040",name:"Pimoroni Servo 2040",description:"RP2040 18-channel servo controller with current sensing, 6 sensor inputs and a Qw/ST connector",manufacturer:"Pimoroni",family:"Microcontroller",tags:["rp2040","servo","motor","robotics","pimoroni"],pinSpacing:2.54,voltage:"3.3V",partNumber:"PIM613",version:"0.1.24",mcu:"RP2040",pcbColor:"#12181f",aspect:1.476,dimensions:{width:62.2,height:42},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"S5",type:"io",number:5,gpio:4,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.2860378881628041,y:.14747292378722665,group:"grp-7q4b7cy"},{name:"S6",type:"io",number:6,gpio:5,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.32578898519710425,y:.14764106872567648,group:"grp-g1t15fs"},{name:"S4",type:"io",number:4,gpio:3,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.24881737463748532,y:.14747292378722665,group:"grp-idk0mpn"},{name:"S3",type:"io",number:3,gpio:2,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.21427769529379595,y:.14786943859325988,group:"grp-x8zl6s2"},{name:"S2",type:"io",number:2,gpio:1,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.17388334181265375,y:.14784847928702924,group:"grp-pynihf8"},{name:"S1",type:"io",number:1,gpio:0,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.13511306302516146,y:.14782044289833954,group:"grp-wa5n0k2"},{name:"S7",type:"io",number:7,gpio:6,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.3954155132361286,y:.14764106872567648,group:"grp-ethxa0b"},{name:"S8",type:"io",number:8,gpio:7,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.4336502073103842,y:.14747292378722665,group:"grp-9p2t4l2"},{name:"S9",type:"io",number:9,gpio:8,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.47176757178120937,y:.14747292378722665,group:"grp-m4gq5id"},{name:"5V",type:"pwr",shape:"round",x:.24356443405151368,y:.9726497510274251},{name:"GND",type:"gnd",shape:"round",x:.28153549007415773,y:.9662265428373548},{name:"3v3",type:"pwr",shape:"round",x:.3195485800806682,y:.9724979743675962},{name:"SDA",type:"io",gpio:20,capabilities:["digital","i2c"],signals:{i2c:"SDA"},shape:"round",x:.3577452885437013,y:.966508804830158},{name:"SCL",type:"io",gpio:21,capabilities:["digital","i2c"],signals:{i2c:"SCL"},shape:"round",x:.395532842839559,y:.9724979743675962},{name:"GND",type:"gnd",shape:"round",x:.4711612942728679,y:.9741392739407346},{name:"SWCLK",type:"other",shape:"round",x:.6246033474627444,y:.972402364856426},{name:"SWDIO",type:"other",shape:"round",x:.6628859827720641,y:.96785859395447},{name:"GND",type:"gnd",shape:"round",x:.7001735364499408,y:.9730737310388485},{name:"GND",type:"gnd",shape:"round",x:.7762116056897481,y:.9741392739407346},{name:"GND",type:"gnd",shape:"round",x:.8534770007095337,y:.9722116888164082},{name:"RST",type:"other",shape:"round",x:.7382632370915732,y:.9674784025211562},{name:"BOOT",type:"other",shape:"round",x:.8146339777852376,y:.9685386077003028},{name:"V5",type:"pwr",rotation:90,x:.2860378881628041,y:.08562790337024585,group:"grp-7q4b7cy"},{name:"G5",type:"gnd",rotation:0,x:.2860378881628041,y:.023782882953265055,group:"grp-7q4b7cy"},{name:"V6",type:"pwr",rotation:90,x:.32553167778379455,y:.08562790337024585,group:"grp-g1t15fs"},{name:"G6",type:"gnd",rotation:90,x:.32578898519710425,y:.023782882953265055,group:"grp-g1t15fs"},{name:"V4",type:"pwr",rotation:90,x:.24881737463748532,y:.08562790337024585,group:"grp-idk0mpn"},{name:"G4",type:"gnd",rotation:90,x:.24870006981327417,y:.023782882953265055,group:"grp-idk0mpn"},{name:"V3",type:"pwr",rotation:90,x:.21427769529379595,y:.08730457376369569,group:"grp-x8zl6s2"},{name:"G3",type:"gnd",rotation:90,x:.21427769529379595,y:.024870210436082136,group:"grp-x8zl6s2"},{name:"V2",type:"pwr",rotation:90,x:.1740006466368649,y:.08600345887004844,group:"grp-pynihf8"},{name:"G2",type:"gnd",rotation:90,x:.1740006466368649,y:.024158438453067647,group:"grp-pynihf8"},{name:"V1",type:"pwr",rotation:90,x:.13511306302516146,y:.08597542248135874,group:"grp-wa5n0k2"},{name:"G1",type:"gnd",rotation:90,x:.13511306302516146,y:.024130402064377943,group:"grp-wa5n0k2"},{name:"V7",type:"pwr",x:.3954155132361286,y:.08579604830869568,group:"grp-ethxa0b"},{name:"G7",type:"gnd",x:.3954155132361286,y:.023951027891714882,group:"grp-ethxa0b"},{name:"V8",type:"pwr",x:.4336502073103842,y:.08562790337024585,group:"grp-9p2t4l2"},{name:"G8",type:"gnd",x:.4336502073103842,y:.023782882953265055,group:"grp-9p2t4l2"},{name:"V9",type:"pwr",x:.47176757178120937,y:.08562790337024585,group:"grp-m4gq5id"},{name:"G9",type:"gnd",x:.47176757178120937,y:.023782882953265055,group:"grp-m4gq5id"},{name:"GND",type:"gnd",shape:"round",x:.8947658355686482,y:.3620081817349676},{name:"5V",type:"pwr",shape:"round",x:.8947658355686482,y:.28028806759650954},{name:"GP26",type:"io",gpio:26,capabilities:["digital","adc"],buses:{adc:0},rotation:0,x:.8582754965276573,y:.7689979436440734,group:"sensor-1"},{name:"V1",type:"pwr",rotation:0,x:.8979955646192026,y:.7672499574546955,group:"sensor-1"},{name:"G1",type:"gnd",rotation:0,x:.9374373123982478,y:.7672499574546955,group:"sensor-1"},{name:"GP27",type:"io",gpio:27,capabilities:["digital","adc"],buses:{adc:1},rotation:0,x:.8583737328014182,y:.7069666501194981,group:"sensor-2"},{name:"V2",type:"pwr",rotation:0,x:.897981700523955,y:.7068006651390794,group:"sensor-2"},{name:"G2",type:"gnd",rotation:0,x:.9378138689845087,y:.7063884106844818,group:"sensor-2"},{name:"GP28",type:"io",gpio:28,capabilities:["digital","adc"],buses:{adc:2},rotation:0,x:.8584798459785951,y:.6453746828651016,group:"sensor-3"},{name:"V3",type:"pwr",rotation:0,x:.8981999140701403,y:.6453746828651016,group:"sensor-3"},{name:"G3",type:"gnd",rotation:0,x:.9379199821616856,y:.6453746828651016,group:"sensor-3"},{name:"GP29",type:"io",gpio:29,capabilities:["adc"],buses:{adc:6},rotation:0,x:.8594355550695281,y:.5842154079387196,group:"sensor-4"},{name:"V4",type:"pwr",rotation:0,x:.8991556231610733,y:.5842154079387196,group:"sensor-4"},{name:"G4",type:"gnd",rotation:0,x:.9388756912526186,y:.5842154079387196,group:"sensor-4"},{name:"GP27",type:"io",gpio:27,capabilities:["adc"],buses:{adc:1},rotation:0,x:.8600479550348125,y:.4617533158034195,group:"sensor-5"},{name:"V5",type:"pwr",rotation:0,x:.8997680231263577,y:.4617533158034195,group:"sensor-5"},{name:"G5",type:"gnd",rotation:0,x:.9396324586664829,y:.4617533158034195,group:"sensor-5"},{name:"GP26",type:"io",gpio:26,capabilities:["adc"],buses:{adc:0},rotation:0,x:.8577872841595492,y:.5229125604018314,group:"sensor-6"},{name:"V6",type:"pwr",rotation:0,x:.8975073522510945,y:.5229125604018314,group:"sensor-6"},{name:"G6",type:"gnd",rotation:0,x:.9372274203426397,y:.5229125604018314,group:"sensor-6"}]},{edge:"right",pins:[{name:"S10",type:"io",number:10,gpio:9,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.5094907193149059,y:.14747292378722665,group:"grp-vcspefm"},{name:"S11",type:"io",number:11,gpio:10,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.5480023007228598,y:.14747292378722665,group:"grp-6h8zflg"},{name:"S12",type:"io",number:12,gpio:11,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.586119665193685,y:.14747292378722665,group:"grp-gyp6zey"},{name:"S13",type:"io",number:13,gpio:12,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.6573770904541015,y:.14747292378722665,group:"grp-q6kmqg8"},{name:"S14",type:"io",number:14,gpio:13,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.6956894969459534,y:.1476956790377033,group:"grp-yqf71i4"},{name:"S15",type:"io",number:15,gpio:14,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.733967107040914,y:.14767905101452544,group:"grp-ftk6lrf"},{name:"S16",type:"io",number:16,gpio:15,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.7722941047498068,y:.14747292378722665,group:"grp-tuh1i9p"},{name:"S17",type:"io",number:17,gpio:16,capabilities:["digital","pwm"],signals:{pwm:"A"},rotation:270,x:.810522327230835,y:.14747292378722665,group:"grp-wz4ltnc"},{name:"S18",type:"io",number:18,gpio:17,capabilities:["digital","pwm"],signals:{pwm:"B"},rotation:270,x:.8490797424316406,y:.14747292378722665,group:"grp-ngrz33p"},{name:"V10",type:"pwr",x:.5094907193149059,y:.08562790337024585,group:"grp-vcspefm"},{name:"G10",type:"gnd",x:.5102791531891633,y:.023782882953265055,group:"grp-vcspefm"},{name:"V11",type:"pwr",x:.5480023007228598,y:.08562790337024585,group:"grp-6h8zflg"},{name:"G11",type:"gnd",x:.5480023007228598,y:.023782882953265055,group:"grp-6h8zflg"},{name:"V12",type:"pwr",x:.586119665193685,y:.08562790337024585,group:"grp-gyp6zey"},{name:"G12",type:"gnd",x:.586119665193685,y:.023782882953265055,group:"grp-gyp6zey"},{name:"V13",type:"pwr",rotation:90,x:.6574466832478841,y:.08562790337024585,group:"grp-q6kmqg8"},{name:"G13",type:"gnd",rotation:90,x:.6574466832478841,y:.023676486202466755,group:"grp-q6kmqg8"},{name:"V14",type:"pwr",rotation:90,x:.6956894969459534,y:.08583403059754464,group:"grp-yqf71i4"},{name:"G14",type:"gnd",rotation:90,x:.6956894969459534,y:.023676486202466755,group:"grp-yqf71i4"},{name:"V15",type:"pwr",rotation:90,x:.733967107040914,y:.08573096698389525,group:"grp-ftk6lrf"},{name:"G15",type:"gnd",rotation:90,x:.733967107040914,y:.023782882953265055,group:"grp-ftk6lrf"},{name:"V16",type:"pwr",rotation:90,x:.7721953295219421,y:.08573096698389525,group:"grp-tuh1i9p"},{name:"G16",type:"gnd",rotation:90,x:.7721953295219421,y:.02367981933961566,group:"grp-tuh1i9p"},{name:"V17",type:"pwr",rotation:90,x:.810522327230835,y:.08562790337024585,group:"grp-wz4ltnc"},{name:"G17",type:"gnd",rotation:90,x:.810522327230835,y:.023782882953265055,group:"grp-wz4ltnc"},{name:"V18",type:"pwr",rotation:90,x:.8490797424316406,y:.08562790337024585,group:"grp-ngrz33p"},{name:"G18",type:"gnd",rotation:90,x:.8485201322199505,y:.023782882953265055,group:"grp-ngrz33p"}]},{edge:"bottom",pins:[{name:"INT",type:"io",gpio:19,capabilities:["digital"],shape:"header",rotation:90,x:.4337205251057943,y:.9673287116156684},{name:"USER",type:"io",number:20,gpio:23,capabilities:["digital"],shape:"header",rotation:180,x:.057563883463541694,y:.7813607497442335},{name:"A0",type:"io",gpio:26,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:0},shape:"header",rotation:90,x:.5097764450038295,y:.9676767554006643},{name:"A1",type:"io",gpio:27,capabilities:["digital","pwm","adc"],signals:{pwm:"B"},buses:{adc:1},shape:"header",rotation:90,x:.5481055814799453,y:.9731164308587106},{name:"A2",type:"io",gpio:28,capabilities:["digital","pwm","adc"],signals:{pwm:"A"},buses:{adc:2},shape:"header",rotation:90,x:.586119665193685,y:.966355692100192}]}],mountingHoles:[{x:.06566599527994792,y:.06234221951923672,diameter:1},{x:.9134111531575521,y:.061916632516043506,diameter:1},{x:.9134111531575521,y:.9424985501728361,diameter:1},{x:.06566599527994792,y:.9424985501728361,diameter:1}],groups:[{id:"sensor-4",name:"Sensor 4",housing:{kind:"dupont",x:.899156,y:.584215,rotation:90}},{id:"sensor-5",name:"Sensor 5",housing:{kind:"dupont",x:.899816,y:.461753,rotation:90}},{id:"sensor-6",name:"Sensor 6",housing:{kind:"dupont",x:.897507,y:.522913,rotation:90}},{id:"grp-ethxa0b",name:"S7",housing:{kind:"dupont",x:.395416,y:.085796,rotation:90}},{id:"grp-9p2t4l2",name:"S8",housing:{kind:"dupont",x:.43365,y:.085628,rotation:90}},{id:"grp-m4gq5id",name:"S9",housing:{kind:"dupont",x:.471768,y:.085628,rotation:90}},{id:"grp-vcspefm",name:"S10",housing:{kind:"dupont",x:.509754,y:.085628,rotation:90}},{id:"grp-6h8zflg",name:"S11",housing:{kind:"dupont",x:.548002,y:.085628,rotation:90}},{id:"grp-gyp6zey",name:"S12",housing:{kind:"dupont",x:.58612,y:.085628,rotation:90}},{id:"grp-ngrz33p",name:"S18",housing:{kind:"dupont",x:.848893,y:.085628,rotation:90}},{id:"grp-wz4ltnc",name:"S17",housing:{kind:"dupont",x:.810522,y:.085628,rotation:90}},{id:"grp-tuh1i9p",name:"S16",housing:{kind:"dupont",x:.772228,y:.085628,rotation:90}},{id:"grp-ftk6lrf",name:"S15",housing:{kind:"dupont",x:.733967,y:.085731,rotation:90}},{id:"grp-yqf71i4",name:"S14",housing:{kind:"dupont",x:.695689,y:.085735,rotation:90}},{id:"grp-q6kmqg8",name:"S13",housing:{kind:"dupont",x:.657423,y:.085592,rotation:90}},{id:"grp-wa5n0k2",name:"s1",parent:"grp-dezaf9e",housing:{kind:"dupont",x:.135113,y:.085975,rotation:90}},{id:"grp-pynihf8",name:"S2",parent:"grp-dezaf9e",housing:{kind:"dupont",x:.173962,y:.086003,rotation:90}},{id:"grp-x8zl6s2",name:"S3",parent:"grp-dezaf9e",housing:{kind:"dupont",x:.214278,y:.086681,rotation:90}},{id:"grp-idk0mpn",name:"S4",parent:"grp-dezaf9e",housing:{kind:"dupont",x:.248778,y:.085628,rotation:90}},{id:"grp-7q4b7cy",name:"S5",parent:"grp-dezaf9e",housing:{kind:"dupont",x:.286038,y:.085628,rotation:90}},{id:"grp-g1t15fs",name:"S6",parent:"grp-dezaf9e",housing:{kind:"dupont",x:.325703,y:.085684,rotation:90}},{id:"sensor-1",name:"Sensor 1",housing:{kind:"dupont",x:.897903,y:.767833,rotation:90}},{id:"grp-dezaf9e",name:"Servo Block 1"},{id:"sensor-2",name:"Sensor 2",housing:{kind:"dupont",x:.898056,y:.706719,rotation:90}},{id:"sensor-3",name:"Sensor 3",housing:{kind:"dupont",x:.8982,y:.645375,rotation:90}}],onboardLeds:[{kind:"neopixel",x:.7472065635101834,y:.7575462557328969,gpio:18}],connectors:[{kind:"qwiic",label:"QW/ST",x:.16262144037993023,y:.9435839538350882,labelOffset:{x:-.06288587977653823,y:.10732821328078623},pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",gpio:20,capabilities:["i2c"],signals:{i2c:"SDA"},buses:{i2c:0}},{name:"SCL",type:"io",gpio:21,capabilities:["i2c"],signals:{i2c:"SCL"},buses:{i2c:0}}]}],image:"image.png",imageLayer:{x:.00555134894892384,y:-.002499220962038945,w:.9510153198242184,h:1.0098463564435756,opacity:1},electrical:{model:"regulator",maxCurrentA:.3,inputRail:"5V",outputRail:"3v3",outputV:3.3,dropoutV:.3},library:{module:"servo",docs:"https://github.com/pimoroni/pimoroni-pico/tree/main/micropython/examples/servo2040"},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},rails:[{name:"Servo V+",pins:["V1","V1","V2","V2","V3","V3","V4","V4","V5","V5","V6","V6","V7","V8","V9","V10","V11","V12","V13","V14","V15","V16","V17","V18"]},{name:"GND",pins:["GND","G1","G1","G2","G2","G3","G3","G4","G4","G5","G5","G6","G6","G7","G8","G9","G10","G11","G12","G13","G14","G15","G16","G17","G18"]}],helpText:`# Pimoroni Servo 2040 (RP2040)

An **RP2040** board that drives up to **18 servos** with 3-pin headers, plus
current/voltage sensing, **6 analog sensor inputs**, **6 RGB LEDs** (WS2812) and
a Qw/ST (Qwiic / STEMMA QT) **I²C** connector. Servo signals are **GP0–GP17**.

## Servo channels → GPIO

| Servo | GPIO | Servo | GPIO |
|------:|:-----|------:|:-----|
| 1 | GP0 | 10 | GP9 |
| 2 | GP1 | 11 | GP10 |
| 3 | GP2 | 12 | GP11 |
| 4 | GP3 | 13 | GP12 |
| 5 | GP4 | 14 | GP13 |
| 6 | GP5 | 15 | GP14 |
| 7 | GP6 | 16 | GP15 |
| 8 | GP7 | 17 | GP16 |
| 9 | GP8 | 18 | GP17 |

Other pins: WS2812 LEDs **GP18**, I²C **INT GP19 · SDA GP20 · SCL GP21**, user
button **GP23**, analog **A0 GP26 · A1 GP27 · A2 GP28**, and a shared sense ADC on
**GP29** (current/voltage + the 6 sensor inputs, read through an analog mux).

## Why 18 servos need PIO, not hardware PWM

Each servo pin shows a **PWM A** or **PWM B** badge in the Part Editor. That's
accurate — it's the hardware PWM channel the GPIO muxes to — but it is *not* 18
independent channels, and the reason matters if you ever drive these pins
yourself.

The RP2040 has **8 PWM slices**, each with an A and a B channel, and every
channel is shared by two GPIOs:

| Channel | GPIOs | Servos |
|---|---|---|
| PWM0 A | GP0, **GP16** | 1 and **17** |
| PWM0 B | GP1, **GP17** | 2 and **18** |
| PWM1 A … PWM7 B | GP2 … GP15 | 3 … 16 |

So **servo 17 shares a PWM channel with servo 1**, and **servo 18 with servo 2**.
Drive them with \`machine.PWM\` and the pair can't hold different angles — the
second one you set drags the first with it, because they're the same counter and
the same compare register.

That's the whole reason the board's own driver uses the RP2040's **PIO** instead:
\`ServoCluster\` builds the pulse train in a state machine, so all 18 really are
independent. If you're hand-rolling with \`machine.PWM\`, either stay under 16
servos avoiding the GP0/GP16 and GP1/GP17 pairs, or use \`ServoCluster\`.

\`\`\`python
from servo import ServoCluster, servo2040

# All 18, genuinely independent — PIO, not the PWM blocks.
cluster = ServoCluster(pio=0, sm=0, pins=list(range(servo2040.SERVO_1, servo2040.SERVO_18 + 1)))
cluster.enable_all()
cluster.to_percent(0, 100)   # servo 1 hard over
cluster.to_percent(16, 0)    # servo 17 the other way — no interaction
\`\`\`

## Powering servos

Feed servo power into the board's **screw terminal** (2.8–8 V for typical hobby
servos — check your servo's rating). Each servo header is **Signal · V+ · GND**;
V+ comes from that terminal, not from the RP2040's 3V3.

## MicroPython

The \`servo\` / \`servo2040\` modules are built into **Pimoroni's MicroPython
firmware** — flash the Pico-family Pimoroni build (see the release link below),
then:

\`\`\`python
import time
from servo import Servo, servo2040

s = Servo(servo2040.SERVO_1)   # servo 1 = GP0
s.enable()
while True:
    s.to_min(); time.sleep(1)   # ~ -90°
    s.to_mid(); time.sleep(1)   # ~ 0°
    s.to_max(); time.sleep(1)   # ~ +90°
\`\`\`

Control many at once with \`ServoCluster\` (uses the RP2040 PIO). See the examples
directory linked below.

## Links
- [Pimoroni Servo 2040 product page](https://shop.pimoroni.com/products/servo-2040) (PIM613)
- [MicroPython examples](https://github.com/pimoroni/pimoroni-pico/tree/main/micropython/examples/servo2040)
- [Pimoroni MicroPython firmware releases](https://github.com/pimoroni/pimoroni-pico/releases)
`},{id:"sg90",name:"SG90 Micro Servo",description:"9g hobby micro servo, ~180° range, 50 Hz PWM control.",manufacturer:"TowerPro",family:"Motor",tags:["servo","pwm","motor"],package:"THT",pinSpacing:2.54,voltage:"4.8–6V",partNumber:"SG90",properties:{torque:"1.8 kg·cm @4.8V",speed:"0.1 s/60°",rotation:"180°",signal:"50 Hz PWM (1–2 ms)"},version:"0.1.8",pcbColor:"#2b6cb0",aspect:.38,dimensions:{width:12.2,height:32.2},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"Signal",type:"io",group:"servo-1",capabilities:["pwm"],signals:{pwm:"A"},shape:"octagonal",rotation:90,x:.2781314659981702,y:.7982772136705493},{name:"VCC",type:"pwr",group:"servo-1",shape:"octagonal",rotation:90,x:.48115794771317666,y:.7982772136705493},{name:"GND",type:"gnd",group:"servo-1",shape:"octagonal",rotation:90,x:.6841844294281828,y:.7982772136705493}]}],mountingHoles:[{x:.5114881664485802,y:.07762830397661995,diameter:1.5},{x:.4571048990394937,y:.9242361629710477,diameter:1.5}],shapes:[{kind:"rect",x:.16,y:.15,z:0,fill:"#2b6cb0",stroke:"#1a4a80",strokeWidth:1,w:.68,h:.58,cornerRadius:3},{kind:"rect",x:.02,y:.1,z:1,fill:"#2b6cb0",stroke:"#1a4a80",strokeWidth:1,w:.96,h:.06,cornerRadius:2},{kind:"rect",x:.02,y:.72,z:2,fill:"#2b6cb0",stroke:"#1a4a80",strokeWidth:1,w:.96,h:.06,cornerRadius:2},{kind:"circle",x:.5,y:.31,z:3,fill:"#f2f2f2",stroke:"#b9bec6",strokeWidth:1,r:.15},{kind:"circle",x:.5,y:.31,z:4,fill:"#3a3f44",stroke:"#8a8f96",strokeWidth:1,r:.045},{kind:"rect",x:0,y:.412,z:5,fill:"#e8862b",stroke:"#8a8f96",strokeWidth:1,w:.16,h:.016},{kind:"rect",x:0,y:.492,z:6,fill:"#c0392b",stroke:"#8a8f96",strokeWidth:1,w:.16,h:.016},{kind:"rect",x:0,y:.572,z:7,fill:"#5a3a22",stroke:"#8a8f96",strokeWidth:1,w:.16,h:.016}],labels:[{text:"SG90",x:.5,y:.55,z:8,fontSize:10,color:"#ffffff"}],image:"image.png",mesh:"model.stl",meshUnits:"mm",horn:{xyz:[6.1,3.5,6.1],axis:[0,1,0],range:[-90,90]},mass_g:9,electrical:{model:"consumer",maxCurrentA:.65,currentDrawA:.1,stallCurrentA:.65,terminals:{positive:"VCC",negative:"GND"}},library:{module:"servo"},drivers:[{source:"servo.py",target:"lib/servo.py",label:"Servo driver"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!1},groups:[{id:"servo-1",name:"Servo lead",housing:{kind:"dupont",x:.481158,y:.798277}}],helpText:`---
kevsrobots: https://www.kevsrobots.com/learn/parts/sg90/
example: sg90_sweep.py
---
# SG90 Micro Servo

A 9 g hobby servo with ~180° of travel, controlled by a 50 Hz PWM signal. Cheap,
light, and everywhere — pan/tilt rigs, robot arms, grippers, RC.

## Wiring

| Wire | Signal | Connect to |
|------|--------|-----------|
| **Orange** | Signal (PWM) | any GPIO |
| **Red** | VCC (+5 V) | a **5 V** supply (4.8–6 V) |
| **Brown** | GND | board GND (**shared** with your supply) |

⚠️ Don't power a servo from the Pico's **3V3** pin — it browns out under load.
Use the **VBUS/5 V** pin or a separate 5 V supply, and tie the grounds together.

## Quick start

\`\`\`python
from servo import Servo

s = Servo(16)      # signal on GP16
s.angle(90)        # centre
s.angle(0)         # one end
s.angle(180)       # the other end
\`\`\`

## How it works — the PWM signal

The servo reads a **50 Hz** signal (a 20 ms frame). The **pulse width** sets the
angle:

- **1.0 ms → 0°**, **1.5 ms → 90°**, **2.0 ms → 180°**
- Many SG90s accept a wider **0.5–2.5 ms** for a fuller sweep.

In the **Servo instrument** you can drag the dial, sweep between limits, and set
the min/max — it sends the angle to the board live.

## API cheatsheet

\`\`\`text
Servo(pin, freq=50, min_us=500, max_us=2500, min_angle=0, max_angle=180)
angle(deg)      set (or, with no arg, read) the angle
min() / max()   go to the angle limits
write_us(us)    drive a raw pulse width
sweep(a, b)     blocking end-to-end sweep
ease(target, ms, easing="in_out")   smooth glide (linear/in/out/in_out)
detach()        release (stop holding torque)
\`\`\`

## Specs

- Torque ≈ 1.8 kg·cm @ 4.8 V · speed ≈ 0.1 s/60° · rotation ≈ 180°
- Body ≈ 22.8 × 12.2 × 22.7 mm · weight ≈ 9 g

## Troubleshooting

- **Jitter / twitching** → shared GND + a dedicated 5 V supply (not 3V3).
- **Buzzing at rest** → \`detach()\` once it reaches the end stop.
- **Limited range** → widen \`min_us\` / \`max_us\` in the \`Servo(...)\` constructor.
`},{id:"ss-10-microswitch",name:"SS-10 Micro Switch",description:"Subminiature snap-action micro switch with a pin plunger. The Open Duck Mini puts one in each foot (4 total) to sense ground contact. COM connects to NC at rest and to NO when pressed. Lugs left to right, plunger end first, are C (COM), NO and NC, as moulded on the body.",manufacturer:"Omron",family:"Input",tags:["switch","microswitch","limit","contact","input"],package:"THT",voltage:"250V AC max",partNumber:"SS-10",properties:{rating:"10.1 A @ 250 V AC",actuator:"pin plunger",body:"19.8 × 10.2 × 6.4 mm"},version:"0.1.0",pcbColor:"#1e1e1e",aspect:1.65,dimensions:{width:19.8,height:12},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"bottom",pins:[{name:"COM",type:"other",number:1,shape:"header",rotation:90,x:.1,y:.95},{name:"NO",type:"other",number:2,shape:"header",rotation:90,x:.53,y:.95},{name:"NC",type:"other",number:3,shape:"header",rotation:90,x:.89,y:.95}]}],mountingHoles:[{x:.27,y:.6,diameter:1.15},{x:.73,y:.6,diameter:1.15}],shapes:[{kind:"rect",x:.02,y:.1,z:0,fill:"#1e1e1e",stroke:"#000000",strokeWidth:1,w:.96,h:.68,cornerRadius:.08},{kind:"rect",x:.3,y:0,z:1,fill:"#e8862b",stroke:"#9a5410",strokeWidth:1,w:.1,h:.12,cornerRadius:.4},{kind:"rect",x:.085,y:.78,z:2,fill:"#d9d9d9",stroke:"#8a8f96",strokeWidth:1,w:.03,h:.2},{kind:"rect",x:.515,y:.78,z:3,fill:"#d9d9d9",stroke:"#8a8f96",strokeWidth:1,w:.03,h:.2},{kind:"rect",x:.875,y:.78,z:4,fill:"#d9d9d9",stroke:"#8a8f96",strokeWidth:1,w:.03,h:.2}],labels:[{text:"SS-10",x:.5,y:.33,z:5,fontSize:9,color:"#e6e6e6"},{text:"C",x:.1,y:.7,z:6,fontSize:6,color:"#e6e6e6"},{text:"NO",x:.53,y:.7,z:7,fontSize:6,color:"#e6e6e6"},{text:"NC",x:.89,y:.7,z:8,fontSize:6,color:"#e6e6e6"}],mass_g:1.5,electrical:{model:"switch",maxCurrentA:10,terminals:{positive:"COM",negative:"NO"}},layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0}},{id:"sts3215-bus-servo",name:"Feetech STS3215 Bus Servo",description:"Serial bus servo with a 360° magnetic encoder, position/speed/load feedback and ID-addressed half-duplex TTL control. Two daisy-chain ports. The Open Duck Mini uses 14 of the 7.4 V version.",manufacturer:"Feetech",family:"Motor",tags:["servo","bus","sts3215","motor","serial"],package:"THT",voltage:"6-8.4V (7.4V version)",partNumber:"STS3215",properties:{torque:"19.5 kg·cm @ 7.4 V",speed:"0.222 s/60° @ 7.4 V",encoder:"12-bit magnetic, 360°",interface:"half-duplex TTL serial bus, 1 Mbps default",connector:"2× 5264-3P (daisy chain)",pinout:"D V G, left to right with the horn up: data, VCC (middle), GND"},version:"0.2.2",pcbColor:"#26282b",aspect:.546,dimensions:{width:24.7,height:45.2},shape:{kind:"rect",cornerRadiusMm:2},headers:[],connectors:[{kind:"jst",variant:"xh",label:"BUS 1",labelOffset:{x:0,y:.035},x:.296,y:.518,pins:[{name:"D1",type:"io",label:"D"},{name:"V1",type:"pwr",label:"V"},{name:"G1",type:"gnd",label:"G"}]},{kind:"jst",variant:"xh",label:"BUS 2",labelOffset:{x:0,y:.035},x:.705,y:.518,pins:[{name:"D2",type:"io",label:"D"},{name:"V2",type:"pwr",label:"V"},{name:"G2",type:"gnd",label:"G"}]}],mountingHoles:[{x:.075,y:.415,diameter:1},{x:.925,y:.415,diameter:1},{x:.075,y:.955,diameter:1},{x:.925,y:.955,diameter:1}],image:"image.png",mesh:"model.stl",meshUnits:"mm",horn:{xyz:[0,12.57,35],axis:[0,0,1],range:[-180,180]},imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:55,library:{module:"sts_servo",docs:"https://www.waveshare.com/wiki/ST3215_Servo",replaces:["scservo_sdk","STservo_sdk"]},drivers:[{source:"sts_servo.py",target:"lib/sts_servo.py",label:"Bus servo driver"}],electrical:{model:"consumer",operatingV:[6,8.4],currentDrawA:.18,stallCurrentA:2.7,terminals:{positive:"V1",negative:"G1"}},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Feetech STS3215 Bus Servo

A smart servo on a shared serial bus. Each servo has an ID, a 12-bit magnetic
encoder (360°), and reports its position, speed, load, voltage and temperature.
The Open Duck Mini uses 14 of the **7.4 V** version (the 12 V version is a
different part).

## Wiring

Each servo has two identical 3-pin ports, so servos daisy-chain. Connect one
port to a bus adapter and chain the rest.

| Servo pin | Connect to |
|-----------|-----------|
| D (data) | the adapter's D (half-duplex TTL serial) |
| V | servo supply, 6–8.4 V (a 2S Li-ion pack) |
| G | GND, shared with the controller |

**Pin order.** With the horn up and the ports facing you (the connector's
notched side at the bottom), each port reads **D, V, G** from left to right.
V is always the middle pin. Feetech's spec numbers them from the other end
(pin 1 GND, pin 2 VCC, pin 3 signal) and Waveshare's adapter schematic from
this end (pin 1 DATA), but the wiring is the same. The cable is straight
through, so the order matches the D V G silk on the Waveshare adapter. Check
with a meter before powering a new build: the G pin has continuity to the
supply's minus on a working chain.

Don't connect D straight to a microcontroller TX/RX pair. The bus is
half-duplex, so it needs an adapter such as the Waveshare Bus Servo Adapter.

## MicroPython (on a Pico or other board)

Snakie puts the \`sts_servo\` library on the board for you (Libraries chip, or
**Install** on the import error). Wire the board to a Waveshare Bus Servo
Adapter (A) with its jumper on **A**: board TX to adapter RX, RX to TX, GND to
GND.

\`\`\`python
from machine import UART, Pin
from sts_servo import ServoBus, STS3215

bus = ServoBus(UART(0, tx=Pin(0), rx=Pin(1)))   # 1 Mbps, the servo default
print(bus.scan())             # IDs that answer, e.g. [1]

servo = STS3215(bus, 1)
servo.move_to(2048)           # centre; 0-4095 is one turn
print(servo.position())
\`\`\`

### Set a servo's ID

Every servo ships as ID 1, so connect **one servo at a time** and give each
its own ID before chaining them:

\`\`\`python
print(bus.find_one())         # the ID of the one servo on the bus
bus.set_id(1, 7)              # ID 1 becomes ID 7, saved in the servo
\`\`\`

\`set_id\` refuses an ID another servo already answers on, and the servo keeps
its new ID after power off.

Also there: \`servo.ping()\`, \`angle()\`, \`move_to_angle()\`, \`speed()\`,
\`load()\`, \`voltage()\`, \`temperature()\`, \`torque(False)\` to go limp, and
\`bus.sync_move({1: 1000, 2: 3000})\` to move several servos together.

## Python on a computer

With the adapter's jumper on **B** and USB-C to a Raspberry Pi or PC, use
Feetech's \`scservo_sdk\` (\`pip install feetech-servo-sdk\`). It doesn't run on
a board: use \`sts_servo\` there.

\`\`\`python
from scservo_sdk import PortHandler, sms_sts

port = PortHandler('/dev/ttyACM0')
port.openPort(); port.setBaudRate(1_000_000)
servo = sms_sts(port)
servo.WritePosEx(1, 2048, 1500, 50)   # id 1 to centre, speed, accel
print(servo.ReadPos(1))
\`\`\`

## Links

- [Waveshare ST3215 wiki (SDK, manual)](https://www.waveshare.com/wiki/ST3215_Servo)
- [Feetech STS3215 spec (pin definition, section 6-7)](https://core-electronics.com.au/attachments/uploads/sts3215-smart-servo-datasheet-translated.pdf)
- [Bus Servo Adapter (A) schematic](https://files.waveshare.com/wiki/Bus-Servo-Adapter-(A)/Bus%20Servo%20Adapter%20(A)-Sch.pdf)
- [Open Duck Mini](https://github.com/apirrone/Open_Duck_Mini)
`},{id:"tiny-fx",name:"Pimoroni Tiny FX",description:"RP2040 light and sound controller: six mono LED outputs, an RGB output, a 3W speaker amp, a sensor port and Qw/ST",manufacturer:"Pimoroni",family:"Microcontroller",tags:["rp2040","led","audio","model","pimoroni"],package:"SMD",voltage:"3.0–6.0V",partNumber:"PIM718",version:"0.1.1",mcu:"RP2040",pcbColor:"#15171a",aspect:1.3448,dimensions:{width:31.2,height:23.2},shape:{kind:"rect",cornerRadius:.01},headers:[],shapes:[{kind:"rect",label:"USB-C",labelColor:"transparent",fill:"transparent",stroke:"transparent",x:0,y:.6,w:.231,h:.365}],buttons:[{label:"RST",x:.3601,y:.4675,labelHidden:!0},{label:"BOOT",gpio:22,x:.649,y:.4675,labelHidden:!0}],onboardLeds:[{kind:"single",label:"1",gpio:3,color:"#fff4d6",x:.0766,y:.1791,sizeMm:1,labelHidden:!0},{kind:"single",label:"2",gpio:2,color:"#fff4d6",x:.2461,y:.1791,sizeMm:1,labelHidden:!0},{kind:"single",label:"3",gpio:4,color:"#fff4d6",x:.4129,y:.1791,sizeMm:1,labelHidden:!0},{kind:"single",label:"4",gpio:5,color:"#fff4d6",x:.5852,y:.1791,sizeMm:1,labelHidden:!0},{kind:"single",label:"5",gpio:8,color:"#fff4d6",x:.7557,y:.1791,sizeMm:1,labelHidden:!0},{kind:"single",label:"6",gpio:9,color:"#fff4d6",x:.9225,y:.1791,sizeMm:1,labelHidden:!0},{kind:"rgb",label:"RGB",rgb:{r:13,g:14,b:15},x:.8523,y:.4675,sizeMm:1.4,labelHidden:!0}],connectors:[{kind:"jst",variant:"sur",label:"1",x:.0793,y:.0748,pins:[{name:"OUT1",type:"io",gpio:3,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"2",x:.2489,y:.0748,pins:[{name:"OUT2",type:"io",gpio:2,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"3",x:.4175,y:.0748,pins:[{name:"OUT3",type:"io",gpio:4,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"4",x:.5871,y:.0748,pins:[{name:"OUT4",type:"io",gpio:5,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"5",x:.7557,y:.0748,pins:[{name:"OUT5",type:"io",gpio:8,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"6",x:.9253,y:.0748,pins:[{name:"OUT6",type:"io",gpio:9,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"RGB",x:.9562,y:.4663,rotation:90,pins:[{name:"B",type:"io",gpio:15,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"G",type:"io",gpio:14,capabilities:["digital","pwm"],signals:{pwm:"A"}},{name:"R",type:"io",gpio:13,capabilities:["digital","pwm"],signals:{pwm:"B"}},{name:"5V",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"sur",label:"5V IN",x:.0602,y:.427,rotation:90,pins:[{name:"5V",type:"pwr"},{name:"GND",type:"gnd"}],labelHidden:!0},{kind:"qwiic",label:"QW/ST",x:.4011,y:.9104,pins:[{name:"GND",type:"gnd"},{name:"3V3",type:"pwr"},{name:"SDA",type:"io",gpio:16,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"A",i2c:"SDA",spi:"RX",uart:"TX"},buses:{i2c:0,spi:0,uart:0}},{name:"SCL",type:"io",gpio:17,capabilities:["digital","pwm","i2c","spi","uart"],signals:{pwm:"B",i2c:"SCL",spi:"CSn",uart:"RX"},buses:{i2c:0,spi:0,uart:0}}],labelHidden:!0},{kind:"jst",variant:"sh",label:"SENSOR",x:.618,y:.9104,pins:[{name:"GND",type:"gnd"},{name:"SENSOR",label:"S",type:"io",gpio:26,capabilities:["digital","pwm","i2c","spi","adc"],signals:{pwm:"A",i2c:"SDA",spi:"SCK"},buses:{i2c:1,spi:1,adc:0}},{name:"3V3",type:"pwr"}],labelHidden:!0},{kind:"jst",variant:"gh",label:"AUDIO",x:.8605,y:.9018,pins:[{name:"SPK+",type:"other"},{name:"SPK-",type:"other"}],labelHidden:!0}],rails:[{name:"5V",pins:["5V","5V","5V","5V","5V","5V","5V","5V"]},{name:"GND",pins:["GND","GND","GND"]},{name:"3V3",pins:["3V3","3V3"]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1},electrical:{model:"regulator",inputRail:"5V",outputRail:"3V3",outputV:3.3},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Pimoroni Tiny FX

A small RP2040 board (PIM718) for lighting up models and dioramas: six mono LED
outputs, one RGB LED output, a speaker amp and a sensor port. 31.2 × 23.2 mm,
**3.3 V** logic, no soldering. The wireless **Tiny FX W** (PIM728) has the same
connectors on the same pins.

## Connectors

| Socket | Pins, left to right or top to bottom |
|---|---|
| **1 to 6** | LED −, 5V. Driven by **GP3, GP2, GP4, GP5, GP8, GP9** (note 1 is GP3 and 2 is GP2) |
| **RGB** | B (GP15), G (GP14), R (GP13), 5V |
| **5V** | 5V in, GND. 3 to 6 V, 1 A at most |
| **QW/ST** | GND, 3V3, SDA (GP16), SCL (GP17), on I2C0 |
| **- S +** | GND, signal (GP26, also ADC0), 3V3 |
| **AUDIO** | Speaker + and −, from the 3 W amp (PicoBlade-style plug) |

The LED outputs switch the **negative** side of an LED. Set the pin high to light
it. Each output's small LED on the board lights with it. Buttons: **BOOT** is
also a user button on **GP22** (low when pressed).

Inside the board: speaker amp I2S data GP18, bit clock GP19, word clock GP20,
amp enable GP21, and supply voltage sensing on GP28.

## MicroPython

\`\`\`python
from machine import Pin, PWM
import time

one = PWM(Pin(3), freq=1000)      # output 1

while True:
    for level in range(0, 65536, 2048):
        one.duty_u16(level)
        time.sleep(0.02)
\`\`\`

With Pimoroni's firmware you also get their effects:

\`\`\`python
from tiny_fx import TinyFX

tiny = TinyFX()
tiny.one.brightness(0.5)
tiny.rgb.set_rgb(255, 0, 0)
\`\`\`

⚠️ Not for addressable LEDs (NeoPixels). Use the Mighty FX for those.

⚠️ GPIO and the sensor signal are **3.3 V** only.

## Links

- [Product page](https://shop.pimoroni.com/products/tinyfx)
- [Pinout diagram (PDF)](https://cdn.shopify.com/s/files/1/0174/1800/files/tinyfx_pinout_diagram.pdf)
- [Schematic (PDF)](https://cdn.shopify.com/s/files/1/0174/1800/files/Pimoroni_Tiny_FX_Schematic.pdf)
- [Firmware and examples](https://github.com/pimoroni/picofx)
`},{id:"tiny2350",name:"Pimoroni Tiny 2350",description:"RP2350A in a tiny castellated board with an RGB LED + USB-C",manufacturer:"Pimoroni",family:"Microcontroller",package:"SMD",pinSpacing:2.54,voltage:"3.3V",partNumber:"PIM721",version:"0.1.14",mcu:"RP2350",pcbColor:"#15171a",aspect:.786,dimensions:{width:18,height:22.9},shape:{kind:"rect",cornerRadius:.08},headers:[{edge:"left",pins:[{name:"5V",type:"pwr",number:1,castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.207},{name:"GND",type:"gnd",number:2,castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.3027142857142857},{name:"3V3",type:"pwr",number:3,castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.39842857142857147},{name:"A3",type:"io",number:4,gpio:29,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:0,adc:3},castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.4941428571428571},{name:"A2",type:"io",number:5,gpio:28,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0,adc:2},castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.5898571428571429},{name:"A1",type:"io",number:6,gpio:27,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:1,uart:1,adc:1},castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.6855714285714286},{name:"A0",type:"io",number:7,gpio:26,capabilities:["digital","pwm","adc","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:1,uart:1,adc:0},castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.7812857142857143},{name:"GND",type:"gnd",number:8,castellated:!0,shape:"castellated",rotation:180,x:.1440379948086209,y:.877}]},{edge:"right",pins:[{name:"GP0",type:"io",number:9,gpio:0,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.207},{name:"GP1",type:"io",number:10,gpio:1,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.3027142857142857},{name:"GP2",type:"io",number:11,gpio:2,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.39842857142857147},{name:"GP3",type:"io",number:12,gpio:3,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:0},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.4941428571428571},{name:"GP4",type:"io",number:13,gpio:4,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.5898571428571429},{name:"GP5",type:"io",number:14,gpio:5,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.6855714285714286},{name:"GP6",type:"io",number:15,gpio:6,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"SCK",uart:"TX",pwm:"A"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.7812857142857143},{name:"GP7",type:"io",number:16,gpio:7,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"TX",uart:"RX",pwm:"B"},buses:{i2c:1,spi:0,uart:1},castellated:!0,shape:"castellated",rotation:0,x:.8715978315764783,y:.877},{name:"GND",type:"gnd",group:"conn-1",number:20,x:.411502461900898,y:.8552174736471737},{name:"3V3",type:"pwr",group:"conn-1",number:19,x:.47816912856756466,y:.8552174736471737},{name:"SDA",type:"io",group:"conn-1",number:18,gpio:12,capabilities:["pwm","spi","i2c","uart"],signals:{i2c:"SDA",spi:"RX",uart:"TX",pwm:"A"},buses:{i2c:0,spi:1,uart:0},x:.5448357952342313,y:.8552174736471737},{name:"SCL",type:"io",group:"conn-1",number:17,gpio:13,capabilities:["digital","pwm","spi","i2c","uart"],signals:{i2c:"SCL",spi:"CSn",uart:"RX",pwm:"B"},buses:{i2c:0,spi:1,uart:0},x:.611502461900898,y:.8552174736471737}]}],groups:[{id:"conn-1",name:"QWIIC",housing:{kind:"qwiic",x:.5109181435279596,y:.8554505740894991}}],image:"image.png",imageLayer:{x:0,y:.00021250107709099367,w:1,h:1},layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},onboardLeds:[{kind:"rgb",label:"RGB",rgb:{r:18,g:19,b:20},activeLow:!0,x:.51,y:.582,sizeMm:1.6}],helpText:`# Pimoroni Tiny 2350

A postage-stamp RP2350 board (PIM721) with USB-C, an onboard RGB LED and
castellated edges — solder it flat onto your own PCB or use it on a breadboard.
16 pads, 8 per edge, running MicroPython at **3.3 V** logic.

## Wiring

**Left edge** (USB at the top):

| Pin | What it is |
|-----|------------|
| 5V | power in/out (from USB-C) |
| GND | ground (×2 — top and bottom of the edge) |
| 3V3 | 3.3 V out for sensors |
| A3–A0 | **GP29–GP26** — the four ADC-capable GPIOs (also digital, PWM, I2C, SPI, UART) |

**Right edge**: **GP0–GP7** — general-purpose GPIO (digital, PWM, I2C, SPI, UART).

## Quick start

\`\`\`python
from machine import ADC, Pin
import time

led = Pin(0, Pin.OUT)     # something on GP0
pot = ADC(Pin(26))        # analogue input on A0 (GP26)

while True:
    led.toggle()
    print(pot.read_u16())  # 0 … 65535
    time.sleep(0.5)
\`\`\`

## Flashing MicroPython

Hold the **BOOT** button while plugging in the USB-C cable (or while tapping
**RST**) to enter bootloader mode, then use Snakie's **Flash firmware** button
and pick an RP2350 (Pico 2 family) MicroPython build.

⚠️ Everything here is **3.3 V** — don't feed 5 V signals into any GPIO. The
**5V** pad is fine as a power input, but logic pins are not 5 V tolerant.

⚠️ Only **A0–A3** (GP26–GP29) can read analogue voltages — the GP0–GP7 edge
is digital-only (with PWM, I2C, SPI and UART available on every pin).
`},{id:"tt-motor",name:"Yellow TT Motor",description:'The classic yellow-gearbox "TT" brushed DC gear motor — the standard drive motor bundled with almost every 2WD/4WD robot car chassis kit.',manufacturer:"Generic",family:"Motor",tags:["tt-motor","dc-motor","gearmotor","robot-car","chassis","yellow"],package:"THT",pinSpacing:2.54,voltage:"3-6V",properties:{gearRatio:"48:1 (kits also sell 1:120 / 1:298 variants)",noLoadSpeed:"~200 RPM @ 6V",shaft:"D-shaft, 5mm dia"},version:"0.3.0",pcbColor:"#0f5a2e",aspect:.518,dimensions:{width:36.6,height:70.6},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"bottom",pins:[{name:"VCC",type:"pwr",x:.4639,y:.966},{name:"GND",type:"gnd",x:.5361,y:.966}]}],mountingHoles:[{x:.2475,y:.2918,diameter:3},{x:.7525,y:.2918,diameter:3}],shapes:[{kind:"rect",x:0,y:.1077,z:0,fill:"#b6bbc1",stroke:"#6b7075",strokeWidth:1,w:.2455,h:.0708},{kind:"rect",x:.7545,y:.1077,z:0,fill:"#b6bbc1",stroke:"#6b7075",strokeWidth:1,w:.2455,h:.0708},{kind:"circle",x:.5,y:.034,z:4,fill:"#c9ccd1",stroke:"#6b7075",strokeWidth:1,r:.027},{kind:"rect",x:.2355,y:.0637,z:0,fill:"#f2c50c",stroke:"#a8790a",strokeWidth:1,w:.529,h:.4561,cornerRadius:4},{kind:"circle",x:.5,y:.1431,z:1,fill:"#e0e0e0",stroke:"#8a8f96",strokeWidth:1,r:.0541},{kind:"rect",x:.2896,y:.3017,z:1,fill:"#c99a0a",stroke:"none",strokeWidth:0,w:.4208,h:.0297},{kind:"rect",x:.2896,y:.4405,z:1,fill:"#c99a0a",stroke:"none",strokeWidth:0,w:.4208,h:.0297},{kind:"rect",x:.3077,y:.5397,z:0,fill:"#9aa0a6",stroke:"#5b6066",strokeWidth:1,w:.3847,h:.3371,cornerRadius:6},{kind:"rect",x:.3377,y:.5793,z:2,fill:"#c7ccd1",stroke:"none",strokeWidth:0,w:.0481,h:.2578},{kind:"rect",x:.3798,y:.8669,z:2,fill:"#4a4f54",stroke:"none",strokeWidth:0,w:.2404,h:.0397},{kind:"rect",x:.4459,y:.8966,z:3,fill:"#c0392b",stroke:"none",strokeWidth:0,w:.0361,h:.0992},{kind:"rect",x:.518,y:.8966,z:3,fill:"#1c2227",stroke:"none",strokeWidth:0,w:.0361,h:.0992}],mesh:"model.stl",meshUnits:"mm",meshRotation:[0,-90,-90],meshOffset:[0,19.3,11.2],electrical:{model:"consumer",maxCurrentA:1.2,currentDrawA:.15,stallCurrentA:1.2,terminals:{positive:"VCC",negative:"GND"}},layerVisibility:{pcb:!1,image:!1,holes:!0,pins:!0,components:!0},helpText:`# Yellow TT Motor

A **3–6 V brushed DC gear motor** in the classic yellow-plastic "TT" gearbox —
the motor bolted to the wheels on nearly every budget robot chassis kit.

## Wiring

| Pin | Connect to |
|-----|------------|
| VCC | motor driver **output** (e.g. MX1508 / DRV8833 OUT1) |
| GND | motor driver **output** (e.g. OUT2) |

⚠️ **Never wire a motor straight to a GPIO pin.** A GPIO supplies a few
milliamps; a motor wants hundreds. Drive it through an H-bridge (MX1508,
DRV8833, L298N…) powered from its own supply, with GND shared with the Pico.

⚠️ The two terminals aren't really "+" and "−" — swapping them just reverses
the spin direction. That's how the H-bridge reverses it too.

## Quick start

Via an H-bridge with its two inputs on **GP2** and **GP3** — PWM one input to
set the speed, swap which input gets the PWM to reverse:

\`\`\`python
from machine import Pin, PWM
import time

in1 = PWM(Pin(2), freq=1000)
in2 = PWM(Pin(3), freq=1000)

def drive(speed):                 # -100 … +100 %
    duty = int(abs(speed) * 65535 / 100)
    in1.duty_u16(duty if speed > 0 else 0)
    in2.duty_u16(duty if speed < 0 else 0)

drive(75)          # forward at 75 %
time.sleep(2)
drive(-75)         # reverse
time.sleep(2)
drive(0)           # stop
\`\`\`

## Tips

- The plastic gearbox is bolted on with two screws through the mounting
  tabs either side — matching wheel hubs simply press onto the D-shaft.
- Gear ratios vary (48:1, 120:1, 298:1…) — higher ratio = slower but stronger.
- Two of these plus a caster make a simple two-wheel-drive chassis; drive
  each motor from its own H-bridge channel.

## 3-D model

The model shown in the Robot View is the **3777 TT Motor** from
[Adafruit_CAD_Parts](https://github.com/adafruit/Adafruit_CAD_Parts)
(MIT licence, © 2016 Adafruit Industries) — the 1:48 gearbox with the standard
double-sided 5.5 mm D-shaft. It is real-size in millimetres, so it lines up with
wheel hubs and chassis mounts drawn to the same spec:

| Axis | Spans | What it is |
|------|-------|------------|
| X | 36.6 mm | shaft tip to shaft tip |
| Y | 70.6 mm | gearbox nose to the back of the motor can |
| Z | 22.4 mm | how tall it stands |

It is placed lying flat as it would sit in a chassis — axle horizontal across
X, body running fore-and-aft along Y, underside on the ground plane. The part
carries the \`meshRotation\` and \`meshOffset\` that get it there; the file itself
is Adafruit's, untouched. STEP and Fusion 360 versions live in the same
repository if you want to edit it.
`},{id:"usb-c-charger-2s",name:"USB-C 2S Li-ion Charger (8.4 V)",description:"Boost charger module (MRB045): 5 V USB-C or VIN in, charges a 2-cell lithium pack to 8.4 V at up to 2 A. Red CR LED while charging, OK LED when full. Wire BAT/GND to the pack side of the BMS (P+/P-).",manufacturer:"Adeept",family:"Power",tags:["charger","usb-c","2s","li-ion","power"],package:"SMD",voltage:"IN 5V, OUT 8.4V",partNumber:"MRB045",properties:{input:"USB-C or VIN pad, 5 V (3-6 V)",output:"8.4 V CC/CV","charge current":"2 A (rear jumper 1A/2A/4A)",cells:"2S (rear jumper 2S/3S/4S)",size:"37 × 17 mm"},version:"0.1.0",pcbColor:"#111111",aspect:2.13,dimensions:{width:37,height:17.4},shape:{kind:"rect",cornerRadius:0},headers:[{edge:"left",pins:[{name:"BAT",type:"pwr",number:1,shape:"round",rotation:180,x:.049,y:.083},{name:"BAT",type:"pwr",number:2,shape:"square",rotation:180,x:.049,y:.4},{name:"GND",type:"gnd",number:3,shape:"square",rotation:180,x:.049,y:.6},{name:"GND",type:"gnd",number:4,shape:"round",rotation:180,x:.049,y:.896}]},{edge:"right",pins:[{name:"GND",type:"gnd",number:5,shape:"square",rotation:0,x:.923,y:.083},{name:"VIN",type:"pwr",number:6,shape:"square",rotation:0,x:.923,y:.917}]}],image:"image.png",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},mass_g:3,layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0}},{id:"waveshare-bus-servo-adapter",name:"Waveshare Bus Servo Adapter (A)",description:"Drives Feetech/Waveshare serial bus servos (STS/SCS) from a USB-C port or a 3.3/5 V UART. Jumpers pick A (UART) or B (USB). Two servo ports, servo power from the DC jack or DC+/DC- terminal.",manufacturer:"Waveshare",family:"Motor",tags:["servo","bus","driver","usb","uart","sts3215"],package:"THT",pinSpacing:2.54,voltage:"Servo supply per servo spec; UART 3.3/5V",partNumber:"Bus Servo Adapter (A)",properties:{host:"USB-C (CH343) or TX/RX UART header","servo ports":"2× 5264-3P (D V G)",jumpers:"A = UART ↔ servo, B = USB ↔ servo"},version:"0.1.2",pcbColor:"#111111",aspect:1.233,dimensions:{width:42,height:34},shape:{kind:"rect",cornerRadiusMm:2},headers:[],connectors:[{kind:"jst",variant:"xh",label:"SERVO 1",labelOffset:{x:0,y:-.27},x:.251,y:.085,pins:[{name:"D1",type:"io",label:"D"},{name:"V1",type:"pwr",label:"V"},{name:"G1",type:"gnd",label:"G"}]},{kind:"jst",variant:"xh",label:"SERVO 2",labelOffset:{x:0,y:-.27},x:.536,y:.085,pins:[{name:"D2",type:"io",label:"D"},{name:"V2",type:"pwr",label:"V"},{name:"G2",type:"gnd",label:"G"}]},{kind:"dupont",label:"UART",labelOffset:{x:0,y:-.17},x:.796,y:.052,pins:[{name:"TX",type:"io",capabilities:["uart"],signals:{uart:"TX"}},{name:"RX",type:"io",capabilities:["uart"],signals:{uart:"RX"}},{name:"GND",type:"gnd"}]},{kind:"terminal",label:"DC IN",labelOffset:{x:0,y:.04},x:.5,y:.875,pins:[{name:"DC+",type:"pwr"},{name:"DC-",type:"gnd"}]}],mountingHoles:[{x:.065,y:.08,diameter:1.5},{x:.926,y:.08,diameter:1.5},{x:.065,y:.897,diameter:1.5},{x:.926,y:.897,diameter:1.5}],image:"image.png",mesh:"model.stl",meshUnits:"mm",imageLayer:{x:0,y:0,w:1,h:1,opacity:1},library:{module:"sts_servo",docs:"https://www.waveshare.com/wiki/Bus_Servo_Adapter_(A)",replaces:["scservo_sdk","STservo_sdk"]},drivers:[{source:"sts_servo.py",target:"lib/sts_servo.py",label:"Bus servo driver"}],layerVisibility:{pcb:!1,image:!0,holes:!0,pins:!0,components:!0},helpText:`# Waveshare Bus Servo Adapter (A)

Connects a computer or microcontroller to Feetech/Waveshare serial bus servos
(STS/SCS series, such as the STS3215). It turns USB-C or a TTL UART into the
servos' half-duplex bus and passes servo power through.

## Jumpers

| Position | Use |
|----------|-----|
| **A** | UART header (TX/RX/GND) drives the servos, e.g. from a Pico or a Pi's GPIO UART |
| **B** | USB-C drives the servos, e.g. from a Raspberry Pi or PC (the Open Duck Mini uses this) |

## Wiring

| Adapter | Connect to |
|---------|-----------|
| D V G ports | servo ports (D to D, V to V, G to G) |
| DC jack or DC+ / DC- | servo supply. Match the servos' voltage, e.g. 7.4 V for STS3215 7.4 V |
| TX / RX (jumper A) | the controller's RX / TX (crossed), GND to GND |
| USB-C (jumper B) | the computer |

Servo V comes straight from the supply, so the supply voltage must suit the
servos.

## Code

On a Pico or other MicroPython board (jumper **A**), add the \`sts_servo\` library
to the board, then:

\`\`\`python
from machine import UART, Pin
from sts_servo import ServoBus

bus = ServoBus(UART(0, tx=Pin(0), rx=Pin(1)))
print(bus.scan())     # the servo IDs on the bus
\`\`\`

## Links

- [Waveshare wiki](https://www.waveshare.com/wiki/Bus_Servo_Adapter_(A))
- [STS3215 servo](https://www.waveshare.com/wiki/ST3215_Servo)
`}];for(const e of cn){const t=oi[e.id];t&&(e.imageData=t);const n=pi[e.id];n&&e.rear&&(e.rear={...e.rear,imageData:n})}const he={"bme280/bme280.py":"IiIiQk1FMjgwIHRlbXBlcmF0dXJlIC8gcHJlc3N1cmUgLyBodW1pZGl0eSBkcml2ZXIgZm9yIE1pY3JvUHl0aG9uLgoKQSBwdXJlLU1pY3JvUHl0aG9uIEnCskMgZHJpdmVyIGZvciB0aGUgQm9zY2ggQk1FMjgwIGNvbWJpbmVkIGh1bWlkaXR5LCBwcmVzc3VyZQphbmQgdGVtcGVyYXR1cmUgc2Vuc29yIChhcyBicm9rZW4gb3V0IG9uIHRoZSBQaW1vcm9uaSBCTUUyODAgQnJlYWtvdXQpLiBJdCByZWFkcwp0aGUgZmFjdG9yeSB0cmltbWluZyAoY2FsaWJyYXRpb24pIHBhcmFtZXRlcnMgYW5kIGFwcGxpZXMgdGhlIEJvc2NoIGNvbXBlbnNhdGlvbgpmb3JtdWxhcyBmcm9tIHRoZSBCTUUyODAgZGF0YXNoZWV0IOKAlCBCb3NjaCBTZW5zb3J0ZWMsIGRvY3VtZW50IEJTVC1CTUUyODAtRFMwMDIg4oCUCnRvIHJldHVybiBjYWxpYnJhdGVkIHJlYWRpbmdzLgoKICAgIGZyb20gbWFjaGluZSBpbXBvcnQgSTJDLCBQaW4KICAgIGZyb20gYm1lMjgwIGltcG9ydCBCTUUyODAKCiAgICAjIEV4YW1wbGUgcGlucyDigJQgY2hlY2sgeW91ciBib2FyZC4gT24gYSBYSUFPIHRoZSBHcm92ZSBJMkMgcG9ydCBpcyBENC9ENSwKICAgICMgd2hpY2ggaXMgUGluKDYpL1Bpbig3KSBvbiBhbiBSUDIwNDAvUlAyMzUwIGFuZCBQaW4oNSkvUGluKDYpIG9uIGFuIEVTUDMyLVMzLgogICAgaTJjID0gSTJDKDAsIHNkYT1QaW4oMCksIHNjbD1QaW4oMSkpCiAgICBibWUgPSBCTUUyODAoaTJjKSAgICAgICAgICAgICAjIFBpbW9yb25pIGRlZmF1bHQgYWRkcmVzcyAweDc2ICgweDc3IHNlbGVjdGFibGUpCiAgICB0ZW1wLCBwcmVzc3VyZSwgaHVtaWRpdHkgPSBibWUucmVhZCgpICAgIyDCsEMsIGhQYSwgJVJICiAgICBwcmludCh0ZW1wLCBwcmVzc3VyZSwgaHVtaWRpdHkpCgpEZXBlbmRzIG9ubHkgb24gYHRpbWVgIGFuZCBgdXN0cnVjdGAgZnJvbSBNaWNyb1B5dGhvbiAodGhlIEnCskMgYnVzIG9iamVjdCBpcwpwYXNzZWQgaW4pLiBJbXBvcnRpbmcgdGhlIG1vZHVsZSBoYXMgbm8gc2lkZSBlZmZlY3RzOyB0aGUgc2Vuc29yIGlzIGNvbmZpZ3VyZWQKd2hlbiBhIEJNRTI4MCBpbnN0YW5jZSBpcyBjcmVhdGVkLgoiIiIKCmltcG9ydCB0aW1lCmltcG9ydCB1c3RydWN0CgpfQ0hJUF9JRCA9IDB4NjAgICMgdmFsdWUgcmVhZCBmcm9tIHRoZSBpZCByZWdpc3RlciBvbiBhIGdlbnVpbmUgQk1FMjgwCgojIFJlZ2lzdGVyIG1hcCAoQk1FMjgwIGRhdGFzaGVldCDCpzUuMykuCl9SRUdfSUQgPSAweEQwCl9SRUdfUkVTRVQgPSAweEUwCl9SRUdfQ1RSTF9IVU0gPSAweEYyCl9SRUdfU1RBVFVTID0gMHhGMwpfUkVHX0NUUkxfTUVBUyA9IDB4RjQKX1JFR19DT05GSUcgPSAweEY1Cl9SRUdfREFUQSA9IDB4RjcgICMgYnVyc3QtcmVhZCBzdGFydDogcHJlc3MoMykgKyB0ZW1wKDMpICsgaHVtKDIpID0gOCBieXRlcwpfUkVHX0NBTElCXzAwID0gMHg4OCAgIyBkaWdfVDEuLmRpZ19IMSAgKDB4ODguLjB4QTEpCl9SRUdfQ0FMSUJfMjYgPSAweEUxICAjIGRpZ19IMi4uZGlnX0g2ICAoMHhFMS4uMHhFNykKCgpkZWYgX3MxMih2KToKICAgICIiIlNpZ24tZXh0ZW5kIGEgMTItYml0IHZhbHVlICh1c2VkIGZvciB0aGUgcGFja2VkIGRpZ19INCAvIGRpZ19INSkuIiIiCiAgICByZXR1cm4gdiAtIDQwOTYgaWYgdiAmIDB4ODAwIGVsc2UgdgoKCmNsYXNzIEJNRTI4MDoKICAgICIiIk9uZSBCb3NjaCBCTUUyODAgb24gYW4gScKyQyBidXMuIiIiCgogICAgZGVmIF9faW5pdF9fKHNlbGYsIGkyYywgYWRkcj0weDc2KToKICAgICAgICBzZWxmLmkyYyA9IGkyYwogICAgICAgIHNlbGYudF9maW5lID0gMAogICAgICAgICMgUHJvYmUgMHg3NiB0aGVuIDB4NzcgKHRoZSBBRERSIHN0cmFwIHBpY2tzIG9uZSkgd2l0aCBhIGNoaXAtaWQgcmVhZCwKICAgICAgICAjIGFuZCByYWlzZSBhIFNQRUNJRklDIGVycm9yOiBhbiBhZGRyZXNzIHRoYXQgQUNLcyAoc2hvd3MgaW4gaTJjLnNjYW4oKSkKICAgICAgICAjIGJ1dCB3aG9zZSByZWFkcyBmYWlsIGlzIGEgQlVTL3dpcmluZyBmYXVsdDsgYSByZWFkYWJsZSBjaGlwIHdpdGggYQogICAgICAgICMgZm9yZWlnbiBpZCBpcyB0aGUgd3JvbmcgcGFydDsgc2lsZW5jZSBhdCBib3RoIG1lYW5zIG5vdCBjb25uZWN0ZWQuCiAgICAgICAgc2VsZi5hZGRyID0gYWRkcgogICAgICAgIHNlZW4gPSBOb25lICAjIChhZGRyLCBjaGlwX2lkKSBhdCBhIHJlYWRhYmxlLWJ1dC1mb3JlaWduIGFkZHJlc3MKICAgICAgICBmYXVsdCA9IE5vbmUgICMgYW4gYWRkcmVzcyB0aGF0IEFDS2VkIGJ1dCBjb3VsZG4ndCBiZSByZWFkCiAgICAgICAgZm9yIGEgaW4gW2FkZHJdICsgW3ggZm9yIHggaW4gKDB4NzYsIDB4NzcpIGlmIHggIT0gYWRkcl06CiAgICAgICAgICAgIHNlbGYuYWRkciA9IGEKICAgICAgICAgICAgdHJ5OgogICAgICAgICAgICAgICAgY2hpcCA9IHNlbGYuX3JlYWQ4KF9SRUdfSUQpCiAgICAgICAgICAgIGV4Y2VwdCBPU0Vycm9yOgogICAgICAgICAgICAgICAgdHJ5OgogICAgICAgICAgICAgICAgICAgIHByZXNlbnQgPSBhIGluIGkyYy5zY2FuKCkKICAgICAgICAgICAgICAgIGV4Y2VwdCBFeGNlcHRpb246CiAgICAgICAgICAgICAgICAgICAgcHJlc2VudCA9IEZhbHNlCiAgICAgICAgICAgICAgICBpZiBwcmVzZW50IGFuZCBmYXVsdCBpcyBOb25lOgogICAgICAgICAgICAgICAgICAgIGZhdWx0ID0gYQogICAgICAgICAgICAgICAgY29udGludWUKICAgICAgICAgICAgaWYgY2hpcCA9PSBfQ0hJUF9JRDoKICAgICAgICAgICAgICAgIGJyZWFrCiAgICAgICAgICAgIGlmIHNlZW4gaXMgTm9uZToKICAgICAgICAgICAgICAgIHNlZW4gPSAoYSwgY2hpcCkKICAgICAgICBlbHNlOgogICAgICAgICAgICBpZiBmYXVsdCBpcyBub3QgTm9uZToKICAgICAgICAgICAgICAgIHJhaXNlIE9TRXJyb3IoCiAgICAgICAgICAgICAgICAgICAgIjB4JTAyeCBBQ0tzIGl0cyBhZGRyZXNzIGJ1dCByZWFkcyBmYWlsIChFSU8pIOKAlCBhIEJVUy8iCiAgICAgICAgICAgICAgICAgICAgIndpcmluZyBmYXVsdDogYWRkIHN0cm9uZyBTREEvU0NMIHB1bGwtdXBzICgyLjJrLTQuN2sgdG8gIgogICAgICAgICAgICAgICAgICAgICIzVjMpLCBjaGVjayBhIHNvbGlkIGNvbW1vbiBHTkQsIGFuZCByZS1zZWF0IFNEQS9TQ0wuIgogICAgICAgICAgICAgICAgICAgICUgZmF1bHQKICAgICAgICAgICAgICAgICkKICAgICAgICAgICAgaWYgc2VlbiBpcyBub3QgTm9uZToKICAgICAgICAgICAgICAgIHJhaXNlIE9TRXJyb3IoCiAgICAgICAgICAgICAgICAgICAgIjB4JTAyeCByZXBvcnRzIGNoaXAgaWQgMHglMDJ4LCBub3QgYSBCTUUyODAgKDB4NjApLiAiCiAgICAgICAgICAgICAgICAgICAgIjB4NTg9Qk1QMjgwIChubyBodW1pZGl0eSksIDB4NjE9Qk1FNjgwLiIgJSBzZWVuCiAgICAgICAgICAgICAgICApCiAgICAgICAgICAgIHJhaXNlIE9TRXJyb3IoCiAgICAgICAgICAgICAgICAiQk1FMjgwIG5vdCBmb3VuZCBhdCAweDc2LzB4Nzcg4oCUIGNoZWNrIHdpcmluZyAoU0RBL1NDTC8zVjMvIgogICAgICAgICAgICAgICAgIkdORCkgYW5kIHJ1biBpMmMuc2NhbigpIHRvIHNlZSB3aGF0J3Mgb24gdGhlIGJ1cyIKICAgICAgICAgICAgKQogICAgICAgIHNlbGYuX2xvYWRfY2FsaWJyYXRpb24oKQogICAgICAgICMgSHVtaWRpdHkgb3ZlcnNhbXBsaW5nIMOXMSAobXVzdCBiZSB3cml0dGVuIGJlZm9yZSBjdHJsX21lYXMgdGFrZXMgaXQpLgogICAgICAgIHNlbGYuX3dyaXRlOChfUkVHX0NUUkxfSFVNLCAweDAxKQogICAgICAgICMgVGVtcGVyYXR1cmUgw5cxLCBwcmVzc3VyZSDDlzEsIG5vcm1hbCBtb2RlICgwYjAwMV8wMDFfMTEgPSAweDI3KS4KICAgICAgICBzZWxmLl93cml0ZTgoX1JFR19DVFJMX01FQVMsIDB4MjcpCiAgICAgICAgIyB0X3N0YW5kYnkgPSAxMDAwIG1zLCBJSVIgZmlsdGVyIG9mZiAoMGIxMDFfMDAwXzAwID0gMHhBMCkuCiAgICAgICAgc2VsZi5fd3JpdGU4KF9SRUdfQ09ORklHLCAweEEwKQogICAgICAgIHRpbWUuc2xlZXBfbXMoNTApICAjIGxldCB0aGUgZmlyc3QgY29udmVyc2lvbiBjb21wbGV0ZQoKICAgICMgLS0tIGxvdy1sZXZlbCBJwrJDIGhlbHBlcnMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tCiAgICBkZWYgX3JlYWQoc2VsZiwgcmVnLCBuKToKICAgICAgICByZXR1cm4gc2VsZi5pMmMucmVhZGZyb21fbWVtKHNlbGYuYWRkciwgcmVnLCBuKQoKICAgIGRlZiBfcmVhZDgoc2VsZiwgcmVnKToKICAgICAgICByZXR1cm4gc2VsZi5pMmMucmVhZGZyb21fbWVtKHNlbGYuYWRkciwgcmVnLCAxKVswXQoKICAgIGRlZiBfd3JpdGU4KHNlbGYsIHJlZywgdmFsKToKICAgICAgICBzZWxmLmkyYy53cml0ZXRvX21lbShzZWxmLmFkZHIsIHJlZywgYnl0ZXMoW3ZhbF0pKQoKICAgICMgLS0tIGZhY3RvcnkgY2FsaWJyYXRpb24gKGRhdGFzaGVldCDCpzQuMi4yLCBUYWJsZSAxNikgLS0tLS0tLS0tLS0tLS0tLS0tLS0tCiAgICBkZWYgX2xvYWRfY2FsaWJyYXRpb24oc2VsZik6CiAgICAgICAgYyA9IHNlbGYuX3JlYWQoX1JFR19DQUxJQl8wMCwgMjYpCiAgICAgICAgKAogICAgICAgICAgICBzZWxmLmRpZ19UMSwgc2VsZi5kaWdfVDIsIHNlbGYuZGlnX1QzLAogICAgICAgICAgICBzZWxmLmRpZ19QMSwgc2VsZi5kaWdfUDIsIHNlbGYuZGlnX1AzLCBzZWxmLmRpZ19QNCwgc2VsZi5kaWdfUDUsCiAgICAgICAgICAgIHNlbGYuZGlnX1A2LCBzZWxmLmRpZ19QNywgc2VsZi5kaWdfUDgsIHNlbGYuZGlnX1A5LAogICAgICAgICkgPSB1c3RydWN0LnVucGFjaygiPEhoaEhoaGhoaGhoaCIsIGNbMDoyNF0pCiAgICAgICAgc2VsZi5kaWdfSDEgPSBjWzI1XSAgIyAweEExLCB1bnNpZ25lZCBjaGFyCgogICAgICAgIGggPSBzZWxmLl9yZWFkKF9SRUdfQ0FMSUJfMjYsIDcpICAjIDB4RTEuLjB4RTcKICAgICAgICBzZWxmLmRpZ19IMiwgc2VsZi5kaWdfSDMgPSB1c3RydWN0LnVucGFjaygiPGhCIiwgaFswOjNdKQogICAgICAgICMgZGlnX0g0IC8gZGlnX0g1IGFyZSBzaWduZWQgMTItYml0IHZhbHVlcyBwYWNrZWQgYWNyb3NzIHRocmVlIGJ5dGVzOgogICAgICAgICMgICAweEU0ID0gSDRbMTE6NF0sIDB4RTUgPSBINVszOjBdPDw0IHwgSDRbMzowXSwgMHhFNiA9IEg1WzExOjRdCiAgICAgICAgc2VsZi5kaWdfSDQgPSBfczEyKChoWzNdIDw8IDQpIHwgKGhbNF0gJiAweDBGKSkKICAgICAgICBzZWxmLmRpZ19INSA9IF9zMTIoKGhbNV0gPDwgNCkgfCAoaFs0XSA+PiA0KSkKICAgICAgICBzZWxmLmRpZ19INiA9IHVzdHJ1Y3QudW5wYWNrKCI8YiIsIGhbNjo3XSlbMF0gICMgc2lnbmVkIGNoYXIKCiAgICAjIC0tLSByYXcgQURDIHJlYWQgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tCiAgICBkZWYgX3JlYWRfcmF3KHNlbGYpOgogICAgICAgIGQgPSBzZWxmLl9yZWFkKF9SRUdfREFUQSwgOCkKICAgICAgICByYXdfcCA9IChkWzBdIDw8IDEyKSB8IChkWzFdIDw8IDQpIHwgKGRbMl0gPj4gNCkKICAgICAgICByYXdfdCA9IChkWzNdIDw8IDEyKSB8IChkWzRdIDw8IDQpIHwgKGRbNV0gPj4gNCkKICAgICAgICByYXdfaCA9IChkWzZdIDw8IDgpIHwgZFs3XQogICAgICAgIHJldHVybiByYXdfdCwgcmF3X3AsIHJhd19oCgogICAgIyAtLS0gQm9zY2ggY29tcGVuc2F0aW9uIGZvcm11bGFzIChkYXRhc2hlZXQgwqc0LjIuMywgZmxvYXRpbmcgcG9pbnQpIC0tLS0tLS0KICAgIGRlZiBfY29tcGVuc2F0ZV90ZW1wKHNlbGYsIHJhd190KToKICAgICAgICB2MSA9IChyYXdfdCAvIDE2Mzg0LjAgLSBzZWxmLmRpZ19UMSAvIDEwMjQuMCkgKiBzZWxmLmRpZ19UMgogICAgICAgIHYyID0gKChyYXdfdCAvIDEzMTA3Mi4wIC0gc2VsZi5kaWdfVDEgLyA4MTkyLjApICoqIDIpICogc2VsZi5kaWdfVDMKICAgICAgICBzZWxmLnRfZmluZSA9IHYxICsgdjIKICAgICAgICByZXR1cm4gc2VsZi50X2ZpbmUgLyA1MTIwLjAgICMgwrBDCgogICAgZGVmIF9jb21wZW5zYXRlX3ByZXNzdXJlKHNlbGYsIHJhd19wKToKICAgICAgICB2MSA9IHNlbGYudF9maW5lIC8gMi4wIC0gNjQwMDAuMAogICAgICAgIHYyID0gdjEgKiB2MSAqIHNlbGYuZGlnX1A2IC8gMzI3NjguMAogICAgICAgIHYyID0gdjIgKyB2MSAqIHNlbGYuZGlnX1A1ICogMi4wCiAgICAgICAgdjIgPSB2MiAvIDQuMCArIHNlbGYuZGlnX1A0ICogNjU1MzYuMAogICAgICAgIHYxID0gKHNlbGYuZGlnX1AzICogdjEgKiB2MSAvIDUyNDI4OC4wICsgc2VsZi5kaWdfUDIgKiB2MSkgLyA1MjQyODguMAogICAgICAgIHYxID0gKDEuMCArIHYxIC8gMzI3NjguMCkgKiBzZWxmLmRpZ19QMQogICAgICAgIGlmIHYxID09IDAuMDoKICAgICAgICAgICAgcmV0dXJuIDAuMCAgIyBhdm9pZCBkaXZpc2lvbiBieSB6ZXJvCiAgICAgICAgcCA9IDEwNDg1NzYuMCAtIHJhd19wCiAgICAgICAgcCA9IChwIC0gdjIgLyA0MDk2LjApICogNjI1MC4wIC8gdjEKICAgICAgICB2MSA9IHNlbGYuZGlnX1A5ICogcCAqIHAgLyAyMTQ3NDgzNjQ4LjAKICAgICAgICB2MiA9IHAgKiBzZWxmLmRpZ19QOCAvIDMyNzY4LjAKICAgICAgICBwID0gcCArICh2MSArIHYyICsgc2VsZi5kaWdfUDcpIC8gMTYuMAogICAgICAgIHJldHVybiBwICAjIFBhCgogICAgZGVmIF9jb21wZW5zYXRlX2h1bWlkaXR5KHNlbGYsIHJhd19oKToKICAgICAgICBoID0gc2VsZi50X2ZpbmUgLSA3NjgwMC4wCiAgICAgICAgaCA9IChyYXdfaCAtIChzZWxmLmRpZ19INCAqIDY0LjAgKyBzZWxmLmRpZ19INSAvIDE2Mzg0LjAgKiBoKSkgKiAoCiAgICAgICAgICAgIHNlbGYuZGlnX0gyIC8gNjU1MzYuMCAqICgKICAgICAgICAgICAgICAgIDEuMCArIHNlbGYuZGlnX0g2IC8gNjcxMDg4NjQuMCAqIGggKiAoCiAgICAgICAgICAgICAgICAgICAgMS4wICsgc2VsZi5kaWdfSDMgLyA2NzEwODg2NC4wICogaAogICAgICAgICAgICAgICAgKQogICAgICAgICAgICApCiAgICAgICAgKQogICAgICAgIGggPSBoICogKDEuMCAtIHNlbGYuZGlnX0gxICogaCAvIDUyNDI4OC4wKQogICAgICAgIGlmIGggPiAxMDAuMDoKICAgICAgICAgICAgaCA9IDEwMC4wCiAgICAgICAgZWxpZiBoIDwgMC4wOgogICAgICAgICAgICBoID0gMC4wCiAgICAgICAgcmV0dXJuIGggICMgJVJICgogICAgIyAtLS0gcHVibGljIEFQSSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQogICAgZGVmIHJlYWQoc2VsZik6CiAgICAgICAgIiIiUmVhZCB0aGUgc2Vuc29yIGFuZCByZXR1cm4gYGAodGVtcGVyYXR1cmUgwrBDLCBwcmVzc3VyZSBoUGEsIGh1bWlkaXR5ICVSSClgYC4iIiIKICAgICAgICByYXdfdCwgcmF3X3AsIHJhd19oID0gc2VsZi5fcmVhZF9yYXcoKQogICAgICAgIHRlbXAgPSBzZWxmLl9jb21wZW5zYXRlX3RlbXAocmF3X3QpICAjIHNldHMgdF9maW5lLCBuZWVkZWQgYnkgdGhlIG90aGVycwogICAgICAgIHByZXNzdXJlID0gc2VsZi5fY29tcGVuc2F0ZV9wcmVzc3VyZShyYXdfcCkgLyAxMDAuMCAgIyBQYSDihpIgaFBhCiAgICAgICAgaHVtaWRpdHkgPSBzZWxmLl9jb21wZW5zYXRlX2h1bWlkaXR5KHJhd19oKQogICAgICAgIHJldHVybiB0ZW1wLCBwcmVzc3VyZSwgaHVtaWRpdHkKCiAgICBAcHJvcGVydHkKICAgIGRlZiB0ZW1wZXJhdHVyZShzZWxmKToKICAgICAgICAiIiJUZW1wZXJhdHVyZSBpbiDCsEMuIiIiCiAgICAgICAgcmF3X3QsIF8sIF8gPSBzZWxmLl9yZWFkX3JhdygpCiAgICAgICAgcmV0dXJuIHNlbGYuX2NvbXBlbnNhdGVfdGVtcChyYXdfdCkKCiAgICBAcHJvcGVydHkKICAgIGRlZiBwcmVzc3VyZShzZWxmKToKICAgICAgICAiIiJCYXJvbWV0cmljIHByZXNzdXJlIGluIGhQYSAoaGVjdG9wYXNjYWxzKS4iIiIKICAgICAgICByYXdfdCwgcmF3X3AsIF8gPSBzZWxmLl9yZWFkX3JhdygpCiAgICAgICAgc2VsZi5fY29tcGVuc2F0ZV90ZW1wKHJhd190KSAgIyByZWZyZXNoIHRfZmluZSBiZWZvcmUgY29tcGVuc2F0aW5nCiAgICAgICAgcmV0dXJuIHNlbGYuX2NvbXBlbnNhdGVfcHJlc3N1cmUocmF3X3ApIC8gMTAwLjAKCiAgICBAcHJvcGVydHkKICAgIGRlZiBwcmVzc3VyZV9wYShzZWxmKToKICAgICAgICAiIiJCYXJvbWV0cmljIHByZXNzdXJlIGluIFBhIChwYXNjYWxzKS4iIiIKICAgICAgICByYXdfdCwgcmF3X3AsIF8gPSBzZWxmLl9yZWFkX3JhdygpCiAgICAgICAgc2VsZi5fY29tcGVuc2F0ZV90ZW1wKHJhd190KQogICAgICAgIHJldHVybiBzZWxmLl9jb21wZW5zYXRlX3ByZXNzdXJlKHJhd19wKQoKICAgIEBwcm9wZXJ0eQogICAgZGVmIGh1bWlkaXR5KHNlbGYpOgogICAgICAgICIiIlJlbGF0aXZlIGh1bWlkaXR5IGluICVSSC4iIiIKICAgICAgICByYXdfdCwgXywgcmF3X2ggPSBzZWxmLl9yZWFkX3JhdygpCiAgICAgICAgc2VsZi5fY29tcGVuc2F0ZV90ZW1wKHJhd190KQogICAgICAgIHJldHVybiBzZWxmLl9jb21wZW5zYXRlX2h1bWlkaXR5KHJhd19oKQo=","icm20948/icm20948.py":"IiIiUHVyZS1NaWNyb1B5dGhvbiBkcml2ZXIgZm9yIHRoZSBUREsgSW52ZW5TZW5zZSBJQ00tMjA5NDggOS1Eb0YgSU1VLgoKVGhlIElDTS0yMDk0OCBpcyBhIDMtYXhpcyBhY2NlbGVyb21ldGVyICsgMy1heGlzIGd5cm9zY29wZSBpbiBvbmUgZGllLCBwbHVzIGFuCkFLMDk5MTYgMy1heGlzIG1hZ25ldG9tZXRlciBvbiBhbiBpbnRlcm5hbCBhdXhpbGlhcnkgSTJDIGJ1cy4gSXRzIHJlZ2lzdGVycyBhcmUKcGFnZWQgaW50byBmb3VyICp1c2VyIGJhbmtzKiBzZWxlY3RlZCB0aHJvdWdoIFJFR19CQU5LX1NFTCAoMHg3Rik7IHRoaXMgZHJpdmVyCnN3aXRjaGVzIGJhbmtzIGZvciB5b3UuIFJlZ2lzdGVyIGFkZHJlc3NlcyBmb2xsb3cgdGhlIElDTS0yMDk0OCBkYXRhc2hlZXQKKERTLTAwMDE4OSkgcmVnaXN0ZXIgbWFwIGFuZCB0aGUgQUswOTkxNiBkYXRhc2hlZXQuCgogICAgZnJvbSBtYWNoaW5lIGltcG9ydCBJMkMsIFBpbgogICAgZnJvbSBpY20yMDk0OCBpbXBvcnQgSUNNMjA5NDgKCiAgICBpMmMgPSBJMkMoMCwgc2RhPVBpbig0KSwgc2NsPVBpbig1KSwgZnJlcT00MDBfMDAwKQogICAgaW11ID0gSUNNMjA5NDgoaTJjKSAgICAgICAgICAgICMgYWRkcj0weDY5IGlmIHlvdSBjdXQgdGhlIGFkZHJlc3MgdHJhY2UKICAgIGF4LCBheSwgYXogPSBpbXUucmVhZF9hY2NlbCgpICAjIGcKICAgIGd4LCBneSwgZ3ogPSBpbXUucmVhZF9neXJvKCkgICAjIGRlZ3JlZXMgLyBzZWNvbmQKICAgIG14LCBteSwgbXogPSBpbXUucmVhZF9tYWcoKSAgICAjIG1pY3JvdGVzbGEKClRoZSBtYWduZXRvbWV0ZXIgaXMgcmVhZCB0aHJvdWdoIHRoZSBJQ00tMjA5NDgncyBJMkMtbWFzdGVyIHBhc3MtdGhyb3VnaCAodGhlCkFLMDk5MTYgaGFuZ3Mgb2ZmIHRoZSBhdXggYnVzIGF0IDB4MEMpOyBgcmVhZF9tYWcoKWAgdHJpZ2dlcnMgYSBzaW5nbGUtc2hvdAptZWFzdXJlbWVudCBhbmQgd2FpdHMgZm9yIHRoZSBkYXRhLXJlYWR5IGZsYWcuIElmIHRoZSBBSzA5OTE2IGNhbid0IGJlIHJlYWNoZWQKYXQgc3RhcnQtdXAsIGFjY2VsICsgZ3lybyBzdGlsbCB3b3JrIGFuZCBgcmVhZF9tYWcoKWAgcmFpc2VzLiBTZWxmLWNvbnRhaW5lZDoKb25seSBgbWFjaGluZWAgKHBhc3NlZCBpbiksIGB0aW1lYCBhbmQgYHVzdHJ1Y3RgLiBObyBzaWRlIGVmZmVjdHMgb24gaW1wb3J0LgoiIiIKCnRyeToKICAgIGltcG9ydCB1c3RydWN0IGFzIHN0cnVjdApleGNlcHQgSW1wb3J0RXJyb3I6ICAjIENQeXRob24gZmFsbGJhY2sgc28gdGhlIGZpbGUgaXMgaW1wb3J0LXNhZmUgb2ZmLWRldmljZQogICAgaW1wb3J0IHN0cnVjdAoKaW1wb3J0IHRpbWUKCiMgLS0tIElDTS0yMDk0OCBpZGVudGl0eSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQpfQ0hJUF9JRCA9IDB4RUEgICAgICAgICAgICMgV0hPX0FNX0kgdmFsdWUgKGdlbnVpbmUgSUNNLTIwOTQ4KQojIFdIT19BTV9JIGJ5dGVzIHdlIGFjY2VwdDogMHhFQSBpcyB0aGUgSUNNLTIwOTQ4OyAweEUwLzB4RTEgYXJlIHRoZSByZWdpc3Rlci0KIyBjb21wYXRpYmxlIElDTS0yMDY0OCAvIElDTS0yMDY0OS4KX0tOT1dOX0lEUyA9ICgweEVBLCAweEUxLCAweEUwKQpfUkVHX0JBTktfU0VMID0gMHg3RiAgICAgICMgYmFuayBzZWxlY3QgKHJlYWNoYWJsZSBmcm9tIGV2ZXJ5IGJhbmspCgojIC0tLSBCYW5rIDAgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0KX1dIT19BTV9JID0gMHgwMApfVVNFUl9DVFJMID0gMHgwMwpfUFdSX01HTVRfMSA9IDB4MDYKX1BXUl9NR01UXzIgPSAweDA3Cl9JTlRfUElOX0NGRyA9IDB4MEYKX0kyQ19NU1RfU1RBVFVTID0gMHgxNyAgICAjIGJpdDYgKDB4NDApID0gU0xWNCBzaW5nbGUtdHJhbnNhY3Rpb24gZG9uZQpfQUNDRUxfWE9VVF9IID0gMHgyRCAgICAgICMgYXgsYXksYXosZ3gsZ3ksZ3og4oCUIDEyIGJ5dGVzLCBiaWctZW5kaWFuCl9HWVJPX1hPVVRfSCA9IDB4MzMKX0VYVF9TTFZfU0VOU19EQVRBXzAwID0gMHgzQgojIFVTRVJfQ1RSTCAvIElOVF9QSU5fQ0ZHIC8gSTJDX01TVF9TVEFUVVMgYml0IG1hc2tzLgpfVVNFUl9DVFJMX0kyQ19NU1RfRU4gPSAweDIwCl9VU0VSX0NUUkxfSTJDX01TVF9SU1QgPSAweDAyCl9JTlRfUElOX0NGR19CWVBBU1NfRU4gPSAweDAyCl9NU1RfU1RBVFVTX1NMVjRfRE9ORSA9IDB4NDAKCiMgLS0tIEJhbmsgMiAoYWNjZWwgKyBneXJvIGNvbmZpZ3VyYXRpb24pIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQpfR1lST19TTVBMUlRfRElWID0gMHgwMApfR1lST19DT05GSUdfMSA9IDB4MDEKX0FDQ0VMX1NNUExSVF9ESVZfMSA9IDB4MTAKX0FDQ0VMX1NNUExSVF9ESVZfMiA9IDB4MTEKX0FDQ0VMX0NPTkZJRyA9IDB4MTQKCiMgLS0tIEJhbmsgMyAoYXV4LUkyQyBtYXN0ZXIg4oaSIEFLMDk5MTYpLiBTTFYwIHN0cmVhbXMgdGhlIG1lYXN1cmVtZW50IHJlZ2lzdGVycwojIGNvbnRpbnVvdXNseSBpbnRvIEVYVF9TTFZfU0VOU19EQVRBOyBTTFY0IGRvZXMgb25lLW9mZiBBSzA5OTE2IGNvbmZpZyByZWFkcy8KIyB3cml0ZXMsIHBvbGxlZCB2aWEgSTJDX01TVF9TVEFUVVMg4oCUIHRoZSByb2J1c3QgQWRhZnJ1aXQvU3BhcmtGdW4gc2NoZW1lLgpfSTJDX01TVF9DVFJMID0gMHgwMQpfSTJDX1NMVjBfQUREUiA9IDB4MDMKX0kyQ19TTFYwX1JFRyA9IDB4MDQKX0kyQ19TTFYwX0NUUkwgPSAweDA1Cl9JMkNfU0xWNF9BRERSID0gMHgxMwpfSTJDX1NMVjRfUkVHID0gMHgxNApfSTJDX1NMVjRfQ1RSTCA9IDB4MTUKX0kyQ19TTFY0X0RPID0gMHgxNgpfSTJDX1NMVjRfREkgPSAweDE3CgojIC0tLSBBSzA5OTE2IG1hZ25ldG9tZXRlciAob24gdGhlIGF1eCBidXMgYXQgMHgwQykgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0KX0FLMDk5MTZfQUREUiA9IDB4MEMKX0FLMDk5MTZfQ0hJUF9JRCA9IDB4MDkKX0FLMDk5MTZfV0lBID0gMHgwMSAgICAgICAgICAgIyBXSE9fQU1fSSAoZGV2aWNlIGlkKQpfQUswOTkxNl9IWEwgPSAweDExICAgICAgICAgICAjIG1lYXN1cmVtZW50IGRhdGEgc3RhcnQgKFgvWS9aLCA2IGJ5dGVzIExFKQpfQUswOTkxNl9DTlRMMiA9IDB4MzEgICAgICAgICAjIG1lYXN1cmVtZW50LW1vZGUgcmVnaXN0ZXIKX0FLMDk5MTZfTU9ERV9TSFVURE9XTiA9IDB4MDAKX0FLMDk5MTZfTU9ERV8xMDBIWiA9IDB4MDggICAgIyBjb250aW51b3VzIG1lYXN1cmVtZW50LCAxMDAgSHoKX0FLMDk5MTZfVVRfUEVSX0xTQiA9IDAuMTUgICAgIyDCtVQgcGVyIGxlYXN0LXNpZ25pZmljYW50LWJpdAoKX0FDQ0VMX0dTID0gezI6IDE2Mzg0LjAsIDQ6IDgxOTIuMCwgODogNDA5Ni4wLCAxNjogMjA0OC4wfQpfR1lST19EUFMgPSB7MjUwOiAxMzEuMCwgNTAwOiA2NS41LCAxMDAwOiAzMi44LCAyMDAwOiAxNi40fQoKCmNsYXNzIElDTTIwOTQ4OgogICAgIiIiSUNNLTIwOTQ4IDktRG9GIElNVSBvbiBhbiBleGlzdGluZyBgbWFjaGluZS5JMkNgIGJ1cy4iIiIKCiAgICBkZWYgX19pbml0X18oc2VsZiwgaTJjLCBhZGRyPTB4NjgpOgogICAgICAgIHNlbGYuaTJjID0gaTJjCiAgICAgICAgc2VsZi5fYWNjZWxfZ3MgPSBfQUNDRUxfR1NbMTZdCiAgICAgICAgc2VsZi5fZ3lyb19kcHMgPSBfR1lST19EUFNbMjUwXQogICAgICAgIHNlbGYuX21hZ19vayA9IEZhbHNlCgogICAgICAgICMgVGhlIElDTS0yMDk0OCdzIEFEMCBwaW4gLyB0aGUgYnJlYWtvdXQncyBhZGRyZXNzIHRyYWNlIHNlbGVjdHMgMHg2OCBvcgogICAgICAgICMgMHg2OS4gUHJvYmUgYGFkZHJgIGZpcnN0LCB0aGVuIHRoZSBhbHRlcm5hdGUsIHNvIHRoZSBkcml2ZXIgd29ya3MgaG93ZXZlcgogICAgICAgICMgdGhlIGJvYXJkIGlzIHN0cmFwcGVkIOKAlCBpbnN0ZWFkIG9mIGFuIG9wYXF1ZSBFSU8gb24gdGhlIHdyb25nIGFkZHJlc3MuCiAgICAgICAgc2VsZi5hZGRyID0gc2VsZi5fcHJvYmVfYWRkcihhZGRyKQoKICAgICAgICAjIFJlc2V0LCB3YWl0LCB0aGVuIHdha2Ugd2l0aCB0aGUgYmVzdCBhdmFpbGFibGUgY2xvY2s7IGVuYWJsZSBhbGwgYXhlcy4KICAgICAgICBzZWxmLl93cml0ZShfUFdSX01HTVRfMSwgMHg4MCkKICAgICAgICB0aW1lLnNsZWVwX21zKDEwKQogICAgICAgIHNlbGYuX3dyaXRlKF9QV1JfTUdNVF8xLCAweDAxKQogICAgICAgIHNlbGYuX3dyaXRlKF9QV1JfTUdNVF8yLCAweDAwKQogICAgICAgIHRpbWUuc2xlZXBfbXMoMTApCgogICAgICAgICMgQ29uZmlndXJlIGd5cm8gKyBhY2NlbCBleGFjdGx5IGFzIHRoZSBQaW1vcm9uaSBkcml2ZXIgZG9lczogc2FtcGxlIHJhdGUsCiAgICAgICAgIyB0aGVuIGxvdy1wYXNzIGZpbHRlciAobW9kZSA1KSwgdGhlbiBmdWxsLXNjYWxlIHJhbmdlLgogICAgICAgIHNlbGYuc2V0X2d5cm9fc2FtcGxlX3JhdGUoMTAwKQogICAgICAgIHNlbGYuc2V0X2d5cm9fbG93X3Bhc3MoZW5hYmxlZD1UcnVlLCBtb2RlPTUpCiAgICAgICAgc2VsZi5zZXRfZ3lyb19mdWxsX3NjYWxlKDI1MCkKICAgICAgICBzZWxmLnNldF9hY2NlbF9zYW1wbGVfcmF0ZSgxMjUpCiAgICAgICAgc2VsZi5zZXRfYWNjZWxfbG93X3Bhc3MoZW5hYmxlZD1UcnVlLCBtb2RlPTUpCiAgICAgICAgc2VsZi5zZXRfYWNjZWxfZnVsbF9zY2FsZSgxNikKCiAgICAgICAgIyBCZXN0LWVmZm9ydCBtYWduZXRvbWV0ZXIgYnJpbmctdXA7IGFjY2VsICsgZ3lybyBzdGlsbCB3b3JrIGlmIGl0IGZhaWxzLgogICAgICAgIHRyeToKICAgICAgICAgICAgc2VsZi5fbWFnX2luaXQoKQogICAgICAgICAgICBzZWxmLl9tYWdfb2sgPSBUcnVlCiAgICAgICAgZXhjZXB0IEV4Y2VwdGlvbjogICMgbm9xYTogQkxFMDAxIOKAlCBkZWdyYWRlIGdyYWNlZnVsbHkgdG8gNi1Eb0YKICAgICAgICAgICAgc2VsZi5fbWFnX29rID0gRmFsc2UKCiAgICAjIC0tLSBhZGRyZXNzIGRpc2NvdmVyeSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQogICAgZGVmIF9yZWFkX3dob2FtaShzZWxmKToKICAgICAgICAiIiJSZWFkIFdIT19BTV9JIGFzIHR3byBTVE9QLXNlcGFyYXRlZCB0cmFuc2FjdGlvbnMgKHdyaXRlIHRoZSByZWdpc3RlcgogICAgICAgIHBvaW50ZXIsIHRoZW4gcmVhZCkgcmF0aGVyIHRoYW4gcmVhZGZyb21fbWVtJ3MgcmVwZWF0ZWQtU1RBUlQg4oCUIHRoZQogICAgICAgIHJlcGVhdGVkLVNUQVJUIGlzIHRoZSBwaGFzZSBtb3N0IGxpa2VseSB0byBnbGl0Y2ggb24gYSBsb2FkZWQgLyB3ZWFrLQogICAgICAgIHB1bGwtdXAgYnVzLiIiIgogICAgICAgIHNlbGYuaTJjLndyaXRldG8oc2VsZi5hZGRyLCBieXRlcyhbX1dIT19BTV9JXSkpCiAgICAgICAgcmV0dXJuIHNlbGYuaTJjLnJlYWRmcm9tKHNlbGYuYWRkciwgMSlbMF0KCiAgICBkZWYgX3Byb2JlX2FkZHIoc2VsZiwgcHJlZmVycmVkKToKICAgICAgICAiIiJGaW5kIHRoZSBJQ00tMjA5NDggKDB4NjgvMHg2OSksIHRyeWluZyBgcHJlZmVycmVkYCBmaXJzdCwgd2l0aCBhIHJvYnVzdAogICAgICAgIGlkZW50aXR5IHJlYWQ7IG9uIGZhaWx1cmUgcmFpc2UgYSBTUEVDSUZJQyBlcnJvciBzbyBhIHdpcmluZyBmYXVsdCwgYQogICAgICAgIHdyb25nIGNoaXAgYW5kIGFuIGFic2VudCBjaGlwIGFyZSB0b2xkIGFwYXJ0OgogICAgICAgICAgKiBhbiBhZGRyZXNzIHRoYXQgQUNLcyAoaXMgaW4gaTJjLnNjYW4oKSkgYnV0IHdob3NlIHRyYW5zZmVycyBhbGwgRUlPCiAgICAgICAgICAgIC0+IGEgQlVTL3dpcmluZyBmYXVsdCAoYmFkIHB1bGwtdXBzLCBsb29zZSBTREEvU0NML0dORCk7CiAgICAgICAgICAqIGFuIGFkZHJlc3MgdGhhdCByZWFkcyBidXQgcmVwb3J0cyBhIGZvcmVpZ24gV0hPX0FNX0kgLT4gd3JvbmcgY2hpcDsKICAgICAgICAgICogbm90aGluZyBvbiB0aGUgYnVzIGF0IDB4NjgvMHg2OSAtPiBub3QgY29ubmVjdGVkLgogICAgICAgICIiIgogICAgICAgIHRyeToKICAgICAgICAgICAgcHJlc2VudCA9IHNldChzZWxmLmkyYy5zY2FuKCkpCiAgICAgICAgZXhjZXB0IEV4Y2VwdGlvbjogICMgbm9xYTogQkxFMDAxIOKAlCBzY2FuIHVuc3VwcG9ydGVkOyBwcm9iZSBibGluZGx5CiAgICAgICAgICAgIHByZXNlbnQgPSBOb25lCgogICAgICAgIHRyYW5zZmVyX2ZhdWx0ID0gW10gICAjIEFDS3MgaXRzIGFkZHJlc3MgYnV0IHJlYWRzL3dyaXRlcyBFSU8KICAgICAgICB3cm9uZ19jaGlwID0gW10gICAgICAgIyByZWFkcyBPSyBidXQgV0hPX0FNX0kgaXNuJ3QgYW4gSW52ZW5TZW5zZSBJTVUKICAgICAgICBmb3IgYSBpbiBbcHJlZmVycmVkXSArIFt4IGZvciB4IGluICgweDY4LCAweDY5KSBpZiB4ICE9IHByZWZlcnJlZF06CiAgICAgICAgICAgIGlmIHByZXNlbnQgaXMgbm90IE5vbmUgYW5kIGEgbm90IGluIHByZXNlbnQ6CiAgICAgICAgICAgICAgICBjb250aW51ZQogICAgICAgICAgICBzZWxmLmFkZHIgPSBhCiAgICAgICAgICAgIGdvdCA9IE5vbmUKICAgICAgICAgICAgZm9yIF8gaW4gcmFuZ2UoNCk6CiAgICAgICAgICAgICAgICB0cnk6CiAgICAgICAgICAgICAgICAgICAgc2VsZi5fYmFuayA9IC0xICAjIGZvcmNlIGEgZnJlc2ggYmFuay1zZWxlY3QgZWFjaCBhdHRlbXB0CiAgICAgICAgICAgICAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMCkKICAgICAgICAgICAgICAgICAgICB0aW1lLnNsZWVwX21zKDEpICAjIGxldCB0aGUgYmFuayB3cml0ZSBzZXR0bGUgYmVmb3JlIHJlYWRpbmcKICAgICAgICAgICAgICAgICAgICBnb3QgPSBzZWxmLl9yZWFkX3dob2FtaSgpCiAgICAgICAgICAgICAgICBleGNlcHQgT1NFcnJvcjoKICAgICAgICAgICAgICAgICAgICBnb3QgPSBOb25lCiAgICAgICAgICAgICAgICAgICAgIyBCZXN0LWVmZm9ydDogY2xlYXIgYSBwb3NzaWJsZSBkaXJ0eSBzdGF0ZSAoYXV4LUkyQyBtYXN0ZXIKICAgICAgICAgICAgICAgICAgICAjIGxlZnQgcnVubmluZyBieSBhIHByaW9yIHNvZnQtcmVib290KSBiZWZvcmUgcmV0cnlpbmcuCiAgICAgICAgICAgICAgICAgICAgdHJ5OgogICAgICAgICAgICAgICAgICAgICAgICBzZWxmLmkyYy53cml0ZXRvX21lbShhLCBfUFdSX01HTVRfMSwgYiJceDgwIikKICAgICAgICAgICAgICAgICAgICAgICAgdGltZS5zbGVlcF9tcygxMCkKICAgICAgICAgICAgICAgICAgICBleGNlcHQgT1NFcnJvcjoKICAgICAgICAgICAgICAgICAgICAgICAgcGFzcwogICAgICAgICAgICAgICAgICAgIHRpbWUuc2xlZXBfbXMoNSkKICAgICAgICAgICAgICAgICAgICBjb250aW51ZQogICAgICAgICAgICAgICAgaWYgZ290IGluIF9LTk9XTl9JRFM6CiAgICAgICAgICAgICAgICAgICAgc2VsZi5fYmFuayA9IDAgICMgYWZ0ZXIgYSBzZXR0bGUgdGhlIGNoaXAgaXMgaW4gYmFuayAwCiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGEKICAgICAgICAgICAgICAgIHRpbWUuc2xlZXBfbXMoNSkKICAgICAgICAgICAgKHRyYW5zZmVyX2ZhdWx0IGlmIGdvdCBpcyBOb25lIGVsc2Ugd3JvbmdfY2hpcCkuYXBwZW5kKAogICAgICAgICAgICAgICAgYSBpZiBnb3QgaXMgTm9uZSBlbHNlIChhLCBnb3QpCiAgICAgICAgICAgICkKCiAgICAgICAgaWYgdHJhbnNmZXJfZmF1bHQ6CiAgICAgICAgICAgIHJhaXNlIE9TRXJyb3IoCiAgICAgICAgICAgICAgICAiMHglMDJYIEFDS3MgaXRzIGFkZHJlc3MgYnV0IGV2ZXJ5IEkyQyB0cmFuc2ZlciBmYWlscyAoRUlPKS4gIgogICAgICAgICAgICAgICAgIlRoaXMgaXMgYSBCVVMvd2lyaW5nIGZhdWx0LCBub3QgdGhlIGRyaXZlcjogYWRkIFNUUk9ORyBTREEvU0NMICIKICAgICAgICAgICAgICAgICJwdWxsLXVwcyB0byAzVjMgKDIuMmstNC43ayksIGEgc29saWQgY29tbW9uIEdORCwgYW5kIHJlLXNlYXQgIgogICAgICAgICAgICAgICAgIlNEQS9TQ0wuIE9uIFJQMjM1MCBib2FyZHMgKGUuZy4gVGlueSAyMzUwKSB1c2UgfjIuMmsg4oCUIGVycmF0dW0gIgogICAgICAgICAgICAgICAgIlJQMjM1MC1FOSBhZGRzIGEgbGVha3kgfjguMmsgaW50ZXJuYWwgcHVsbC1kb3duIHRoYXQgYSA0LjdrICIKICAgICAgICAgICAgICAgICJjYW4ndCBvdmVyY29tZSwgc28gdGhlIGJ1cyBBQ0tzIGJ1dCBjYW4ndCBjbG9jayBkYXRhLiIKICAgICAgICAgICAgICAgICUgdHJhbnNmZXJfZmF1bHRbMF0KICAgICAgICAgICAgKQogICAgICAgIGlmIHdyb25nX2NoaXA6CiAgICAgICAgICAgIGEsIGdvdCA9IHdyb25nX2NoaXBbMF0KICAgICAgICAgICAgcmFpc2UgT1NFcnJvcigKICAgICAgICAgICAgICAgICIweCUwMlggcmVwb3J0cyBXSE9fQU1fST0weCUwMlgsIG5vdCBhbiBJQ00tMjA5NDggKDB4RUEpLiAiCiAgICAgICAgICAgICAgICAiMHg3MS8weDcwLzB4NjggKGF0IHJlZyAweDc1KSA9IE1QVS05MjUwLzY1MDAvNjA1MDsgIgogICAgICAgICAgICAgICAgIjB4RkYvMHgwMCA9IGEgYnVzIGdsaXRjaC4iICUgKGEsIGdvdCkKICAgICAgICAgICAgKQogICAgICAgIHJhaXNlIE9TRXJyb3IoCiAgICAgICAgICAgICJJQ00yMDk0OCBub3QgZm91bmQgYXQgMHg2OC8weDY5IOKAlCBjaGVjayB3aXJpbmcgKFNEQS9TQ0wvM1YzL0dORCkgIgogICAgICAgICAgICAiYW5kIHJ1biBpMmMuc2NhbigpIHRvIHNlZSB3aGF0J3Mgb24gdGhlIGJ1cyIKICAgICAgICApCgogICAgIyAtLS0gbG93LWxldmVsIEkyQyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0KICAgIGRlZiBfd3JpdGUoc2VsZiwgcmVnLCB2YWx1ZSk6CiAgICAgICAgc2VsZi5pMmMud3JpdGV0b19tZW0oc2VsZi5hZGRyLCByZWcsIGJ5dGVzKFt2YWx1ZSAmIDB4RkZdKSkKICAgICAgICB0aW1lLnNsZWVwX3VzKDEwMCkgICMgbWF0Y2ggUGltb3Jvbmk6IGxldCB0aGUgcmVnaXN0ZXIgd3JpdGUgc2V0dGxlCgogICAgZGVmIF9yZWFkKHNlbGYsIHJlZyk6CiAgICAgICAgcmV0dXJuIHNlbGYuaTJjLnJlYWRmcm9tX21lbShzZWxmLmFkZHIsIHJlZywgMSlbMF0KCiAgICBkZWYgX3JlYWRfYnl0ZXMoc2VsZiwgcmVnLCBsZW5ndGgpOgogICAgICAgIHJldHVybiBzZWxmLmkyYy5yZWFkZnJvbV9tZW0oc2VsZi5hZGRyLCByZWcsIGxlbmd0aCkKCiAgICBkZWYgX2Jhbmtfc2VsZWN0KHNlbGYsIGJhbmspOgogICAgICAgICIiIlN3aXRjaCB0aGUgYWN0aXZlIHVzZXIgYmFuayAoY2FjaGVkIHRvIHNraXAgcmVkdW5kYW50IHdyaXRlcykuIiIiCiAgICAgICAgaWYgc2VsZi5fYmFuayAhPSBiYW5rOgogICAgICAgICAgICBzZWxmLmkyYy53cml0ZXRvX21lbShzZWxmLmFkZHIsIF9SRUdfQkFOS19TRUwsIGJ5dGVzKFtiYW5rIDw8IDRdKSkKICAgICAgICAgICAgc2VsZi5fYmFuayA9IGJhbmsKCiAgICAjIC0tLSBpZGVudGl0eSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQogICAgZGVmIHdob19hbV9pKHNlbGYpOgogICAgICAgICIiIlJldHVybiB0aGUgV0hPX0FNX0kgYnl0ZSAoMHhFQSBvbiBhIGhlYWx0aHkgSUNNLTIwOTQ4KS4iIiIKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgwKQogICAgICAgIHJldHVybiBzZWxmLl9yZWFkKF9XSE9fQU1fSSkKCiAgICBAcHJvcGVydHkKICAgIGRlZiBtYWdfc3VwcG9ydGVkKHNlbGYpOgogICAgICAgICIiIlRydWUgd2hlbiB0aGUgQUswOTkxNiBtYWduZXRvbWV0ZXIgd2FzIGZvdW5kIGF0IHN0YXJ0LXVwLiIiIgogICAgICAgIHJldHVybiBzZWxmLl9tYWdfb2sKCiAgICAjIC0tLSBjb25maWd1cmF0aW9uIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQogICAgZGVmIHNldF9hY2NlbF9mdWxsX3NjYWxlKHNlbGYsIGc9MTYpOgogICAgICAgICIiIlNldCB0aGUgYWNjZWxlcm9tZXRlciByYW5nZSB0byDCsWBnYCAob25lIG9mIDIsIDQsIDgsIDE2KS4iIiIKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgyKQogICAgICAgIHZhbHVlID0gKHNlbGYuX3JlYWQoX0FDQ0VMX0NPTkZJRykgJiAwYjExMTExMDAxKSB8ICh7MjogMCwgNDogMSwgODogMiwgMTY6IDN9W2ddIDw8IDEpCiAgICAgICAgc2VsZi5fd3JpdGUoX0FDQ0VMX0NPTkZJRywgdmFsdWUpCiAgICAgICAgc2VsZi5fYWNjZWxfZ3MgPSBfQUNDRUxfR1NbZ10KCiAgICBkZWYgc2V0X2d5cm9fZnVsbF9zY2FsZShzZWxmLCBkcHM9MjUwKToKICAgICAgICAiIiJTZXQgdGhlIGd5cm8gcmFuZ2UgdG8gwrFgZHBzYCAob25lIG9mIDI1MCwgNTAwLCAxMDAwLCAyMDAwKS4iIiIKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgyKQogICAgICAgIHZhbHVlID0gKHNlbGYuX3JlYWQoX0dZUk9fQ09ORklHXzEpICYgMGIxMTExMTAwMSkgfCAoezI1MDogMCwgNTAwOiAxLCAxMDAwOiAyLCAyMDAwOiAzfVtkcHNdIDw8IDEpCiAgICAgICAgc2VsZi5fd3JpdGUoX0dZUk9fQ09ORklHXzEsIHZhbHVlKQogICAgICAgIHNlbGYuX2d5cm9fZHBzID0gX0dZUk9fRFBTW2Rwc10KCiAgICAjIFNhbXBsZS1yYXRlICsgbG93LXBhc3MgZmlsdGVyIGNvbmZpZywgbWlycm9yaW5nIHRoZSBQaW1vcm9uaSBkcml2ZXIncyBpbml0IHNvCiAgICAjIHRoZSBhY2NlbC9neXJvIGFyZSBmaWx0ZXJlZC9wYWNlZCBpZGVudGljYWxseSAobm90IGxlZnQgYXQgcmF3IGRlZmF1bHRzKS4KICAgIGRlZiBzZXRfZ3lyb19zYW1wbGVfcmF0ZShzZWxmLCByYXRlPTEwMCk6CiAgICAgICAgIiIiU2V0IHRoZSBneXJvIG91dHB1dCBkYXRhIHJhdGUgaW4gSHogKDEuMTI1IGtIeiAvICgxICsgZGl2KSkuIiIiCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMikKICAgICAgICBzZWxmLl93cml0ZShfR1lST19TTVBMUlRfRElWLCBpbnQoKDExMjUuMCAvIHJhdGUpIC0gMSkgJiAweEZGKQoKICAgIGRlZiBzZXRfZ3lyb19sb3dfcGFzcyhzZWxmLCBlbmFibGVkPVRydWUsIG1vZGU9NSk6CiAgICAgICAgIiIiQ29uZmlndXJlIHRoZSBneXJvIGRpZ2l0YWwgbG93LXBhc3MgZmlsdGVyIChtb2RlIDAuLjcpLiIiIgogICAgICAgIHNlbGYuX2Jhbmtfc2VsZWN0KDIpCiAgICAgICAgdmFsdWUgPSBzZWxmLl9yZWFkKF9HWVJPX0NPTkZJR18xKSAmIDBiMTAwMDExMTAKICAgICAgICBpZiBlbmFibGVkOgogICAgICAgICAgICB2YWx1ZSB8PSAwYjEKICAgICAgICB2YWx1ZSB8PSAobW9kZSAmIDB4MDcpIDw8IDQKICAgICAgICBzZWxmLl93cml0ZShfR1lST19DT05GSUdfMSwgdmFsdWUpCgogICAgZGVmIHNldF9hY2NlbF9zYW1wbGVfcmF0ZShzZWxmLCByYXRlPTEyNSk6CiAgICAgICAgIiIiU2V0IHRoZSBhY2NlbGVyb21ldGVyIG91dHB1dCBkYXRhIHJhdGUgaW4gSHogKDEuMTI1IGtIeiAvICgxICsgZGl2KSkuIiIiCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMikKICAgICAgICBkaXYgPSBpbnQoKDExMjUuMCAvIHJhdGUpIC0gMSkKICAgICAgICBzZWxmLl93cml0ZShfQUNDRUxfU01QTFJUX0RJVl8xLCAoZGl2ID4+IDgpICYgMHhGRikKICAgICAgICBzZWxmLl93cml0ZShfQUNDRUxfU01QTFJUX0RJVl8yLCBkaXYgJiAweEZGKQoKICAgIGRlZiBzZXRfYWNjZWxfbG93X3Bhc3Moc2VsZiwgZW5hYmxlZD1UcnVlLCBtb2RlPTUpOgogICAgICAgICIiIkNvbmZpZ3VyZSB0aGUgYWNjZWxlcm9tZXRlciBkaWdpdGFsIGxvdy1wYXNzIGZpbHRlciAobW9kZSAwLi43KS4iIiIKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgyKQogICAgICAgIHZhbHVlID0gc2VsZi5fcmVhZChfQUNDRUxfQ09ORklHKSAmIDBiMTAwMDExMTAKICAgICAgICBpZiBlbmFibGVkOgogICAgICAgICAgICB2YWx1ZSB8PSAwYjEKICAgICAgICB2YWx1ZSB8PSAobW9kZSAmIDB4MDcpIDw8IDQKICAgICAgICBzZWxmLl93cml0ZShfQUNDRUxfQ09ORklHLCB2YWx1ZSkKCiAgICAjIC0tLSBhY2NlbCArIGd5cm8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQogICAgZGVmIHJlYWRfYWNjZWxfZ3lybyhzZWxmKToKICAgICAgICAiIiJSZWFkIGFjY2VsIChnKSBhbmQgZ3lybyAoZHBzKSB0b2dldGhlcjogKGF4LCBheSwgYXosIGd4LCBneSwgZ3opLiIiIgogICAgICAgIHNlbGYuX2Jhbmtfc2VsZWN0KDApCiAgICAgICAgYXgsIGF5LCBheiwgZ3gsIGd5LCBneiA9IHN0cnVjdC51bnBhY2soIj5oaGhoaGgiLCBzZWxmLl9yZWFkX2J5dGVzKF9BQ0NFTF9YT1VUX0gsIDEyKSkKICAgICAgICBncywgZHBzID0gc2VsZi5fYWNjZWxfZ3MsIHNlbGYuX2d5cm9fZHBzCiAgICAgICAgcmV0dXJuIChheCAvIGdzLCBheSAvIGdzLCBheiAvIGdzLCBneCAvIGRwcywgZ3kgLyBkcHMsIGd6IC8gZHBzKQoKICAgIGRlZiByZWFkX2FjY2VsKHNlbGYpOgogICAgICAgICIiIlJldHVybiB0aGUgMy1heGlzIGFjY2VsZXJhdGlvbiBhcyAoeCwgeSwgeikgaW4gZy4iIiIKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgwKQogICAgICAgIGF4LCBheSwgYXogPSBzdHJ1Y3QudW5wYWNrKCI+aGhoIiwgc2VsZi5fcmVhZF9ieXRlcyhfQUNDRUxfWE9VVF9ILCA2KSkKICAgICAgICBncyA9IHNlbGYuX2FjY2VsX2dzCiAgICAgICAgcmV0dXJuIChheCAvIGdzLCBheSAvIGdzLCBheiAvIGdzKQoKICAgIGRlZiByZWFkX2d5cm8oc2VsZik6CiAgICAgICAgIiIiUmV0dXJuIHRoZSAzLWF4aXMgYW5ndWxhciByYXRlIGFzICh4LCB5LCB6KSBpbiBkZWdyZWVzL3NlY29uZC4iIiIKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgwKQogICAgICAgIGd4LCBneSwgZ3ogPSBzdHJ1Y3QudW5wYWNrKCI+aGhoIiwgc2VsZi5fcmVhZF9ieXRlcyhfR1lST19YT1VUX0gsIDYpKQogICAgICAgIGRwcyA9IHNlbGYuX2d5cm9fZHBzCiAgICAgICAgcmV0dXJuIChneCAvIGRwcywgZ3kgLyBkcHMsIGd6IC8gZHBzKQoKICAgICMgLS0tIG1hZ25ldG9tZXRlciAoQUswOTkxNiB2aWEgdGhlIElDTS0yMDk0OCdzIGF1eC1JMkMgbWFzdGVyKSAtLS0tLS0tLS0tCiAgICAjIFJvYnVzdCBBZGFmcnVpdC9TcGFya0Z1biBzY2hlbWU6IFNMVjQgZG9lcyBzaW5nbGUgQUswOTkxNiByZWdpc3RlciByZWFkcy8KICAgICMgd3JpdGVzIChjb25maWcpLCBlYWNoIHBvbGxlZCB0byBjb21wbGV0aW9uIHZpYSBJMkNfTVNUX1NUQVRVUzsgU0xWMCB0aGVuCiAgICAjIHN0cmVhbXMgdGhlIG1lYXN1cmVtZW50IHJlZ2lzdGVycyBjb250aW51b3VzbHkgaW50byB0aGUgSUNNJ3Mgb3duCiAgICAjIEVYVF9TTFZfU0VOU19EQVRBIHJlZ3MsIHNvIHJlYWRfbWFnKCkgaXMganVzdCBhIGxvY2FsIHJlZ2lzdGVyIHJlYWQg4oCUIG5vCiAgICAjIHBlci1yZWFkIHRyaWdnZXIsIGFuZCBhIHN0dWNrIGF1eC1tYXN0ZXIgaXMgcmVjb3ZlcmVkIGJ5IGEgcmVzZXQgKyByZXRyeS4KICAgIGRlZiBfbXN0X3dhaXQoc2VsZik6CiAgICAgICAgIiIiV2FpdCBmb3IgdGhlIFNMVjQgc2luZ2xlIHRyYW5zYWN0aW9uIHRvIGZpbmlzaC4gVHJ1ZSBpZiBpdCBjb21wbGV0ZWQuIiIiCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMCkKICAgICAgICBmb3IgXyBpbiByYW5nZSgxMDApOgogICAgICAgICAgICBpZiBzZWxmLl9yZWFkKF9JMkNfTVNUX1NUQVRVUykgJiBfTVNUX1NUQVRVU19TTFY0X0RPTkU6CiAgICAgICAgICAgICAgICByZXR1cm4gVHJ1ZQogICAgICAgICAgICB0aW1lLnNsZWVwX21zKDEwKQogICAgICAgIHJldHVybiBGYWxzZQoKICAgIGRlZiBfcmVzZXRfaTJjX21hc3RlcihzZWxmKToKICAgICAgICAiIiJQdWxzZSBVU0VSX0NUUkwuSTJDX01TVF9SU1QgdG8gdW5zdGljayBhIGh1bmcgYXV4LUkyQyBtYXN0ZXIuIiIiCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMCkKICAgICAgICBzZWxmLl93cml0ZShfVVNFUl9DVFJMLCBzZWxmLl9yZWFkKF9VU0VSX0NUUkwpIHwgX1VTRVJfQ1RSTF9JMkNfTVNUX1JTVCkKICAgICAgICB0aW1lLnNsZWVwX21zKDEwKQoKICAgIGRlZiBfbWFnX3JlYWQoc2VsZiwgcmVnKToKICAgICAgICAiIiJSZWFkIG9uZSBBSzA5OTE2IHJlZ2lzdGVyIHZpYSBTTFY0IChOb25lIGlmIGl0IG5ldmVyIGNvbXBsZXRlcykuIiIiCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMykKICAgICAgICBzZWxmLl93cml0ZShfSTJDX1NMVjRfQUREUiwgX0FLMDk5MTZfQUREUiB8IDB4ODApICAgIyByZWFkIGRpcmVjdGlvbgogICAgICAgIHNlbGYuX3dyaXRlKF9JMkNfU0xWNF9SRUcsIHJlZykKICAgICAgICBzZWxmLl93cml0ZShfSTJDX1NMVjRfQ1RSTCwgMHg4MCkgICAgICAgICAgICAgICAgICAgIyBlbmFibGUsIDEgYnl0ZQogICAgICAgIGlmIG5vdCBzZWxmLl9tc3Rfd2FpdCgpOgogICAgICAgICAgICByZXR1cm4gTm9uZQogICAgICAgIHNlbGYuX2Jhbmtfc2VsZWN0KDMpCiAgICAgICAgcmV0dXJuIHNlbGYuX3JlYWQoX0kyQ19TTFY0X0RJKQoKICAgIGRlZiBfbWFnX3dyaXRlKHNlbGYsIHJlZywgdmFsdWUpOgogICAgICAgICIiIldyaXRlIG9uZSBBSzA5OTE2IHJlZ2lzdGVyIHZpYSBTTFY0LiIiIgogICAgICAgIHNlbGYuX2Jhbmtfc2VsZWN0KDMpCiAgICAgICAgc2VsZi5fd3JpdGUoX0kyQ19TTFY0X0FERFIsIF9BSzA5OTE2X0FERFIpICAgICAgICAgICMgd3JpdGUgZGlyZWN0aW9uCiAgICAgICAgc2VsZi5fd3JpdGUoX0kyQ19TTFY0X1JFRywgcmVnKQogICAgICAgIHNlbGYuX3dyaXRlKF9JMkNfU0xWNF9ETywgdmFsdWUpCiAgICAgICAgc2VsZi5fd3JpdGUoX0kyQ19TTFY0X0NUUkwsIDB4ODApICAgICAgICAgICAgICAgICAgICMgZW5hYmxlCiAgICAgICAgc2VsZi5fbXN0X3dhaXQoKQoKICAgIGRlZiBfbWFnX2luaXQoc2VsZik6CiAgICAgICAgIyBFbmFibGUgdGhlIElDTSdzIGF1eC1JMkMgbWFzdGVyIChubyBieXBhc3MpLCB+MzQ1IGtIeiwgbm8gcmVwZWF0ZWQgc3RhcnQuCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMCkKICAgICAgICBzZWxmLl93cml0ZShfSU5UX1BJTl9DRkcsIHNlbGYuX3JlYWQoX0lOVF9QSU5fQ0ZHKSAmIH5fSU5UX1BJTl9DRkdfQllQQVNTX0VOKQogICAgICAgIHRpbWUuc2xlZXBfbXMoNSkKICAgICAgICBzZWxmLl9iYW5rX3NlbGVjdCgzKQogICAgICAgIHNlbGYuX3dyaXRlKF9JMkNfTVNUX0NUUkwsIDB4MTcpCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMCkKICAgICAgICBzZWxmLl93cml0ZShfVVNFUl9DVFJMLCBzZWxmLl9yZWFkKF9VU0VSX0NUUkwpIHwgX1VTRVJfQ1RSTF9JMkNfTVNUX0VOKQogICAgICAgIHRpbWUuc2xlZXBfbXMoMjApCiAgICAgICAgIyBDb25maXJtIHRoZSBBSzA5OTE2LCByZXRyeWluZyB3aXRoIGEgbWFzdGVyIHJlc2V0IGlmIHRoZSBhdXggYnVzIGlzIHN0dWNrLgogICAgICAgIGZvciBfIGluIHJhbmdlKDUpOgogICAgICAgICAgICBpZiBzZWxmLl9tYWdfcmVhZChfQUswOTkxNl9XSUEpID09IF9BSzA5OTE2X0NISVBfSUQ6CiAgICAgICAgICAgICAgICBicmVhawogICAgICAgICAgICBzZWxmLl9yZXNldF9pMmNfbWFzdGVyKCkKICAgICAgICBlbHNlOgogICAgICAgICAgICByYWlzZSBSdW50aW1lRXJyb3IoIkFLMDk5MTYgbWFnbmV0b21ldGVyIG5vdCBmb3VuZCBvbiBhdXggYnVzIikKICAgICAgICAjIDEwMCBIeiBjb250aW51b3VzIChwb3dlci1kb3duIGZpcnN0LCBwZXIgdGhlIGRhdGFzaGVldCkuCiAgICAgICAgc2VsZi5fbWFnX3dyaXRlKF9BSzA5OTE2X0NOVEwyLCBfQUswOTkxNl9NT0RFX1NIVVRET1dOKQogICAgICAgIHRpbWUuc2xlZXBfbXMoMSkKICAgICAgICBzZWxmLl9tYWdfd3JpdGUoX0FLMDk5MTZfQ05UTDIsIF9BSzA5OTE2X01PREVfMTAwSFopCiAgICAgICAgIyBTdHJlYW0gOSBieXRlcyAoSFhMLi5TVDIpIGZyb20gdGhlIEFLMDk5MTYgaW50byBFWFRfU0xWX1NFTlNfREFUQSB2aWEKICAgICAgICAjIFNMVjAsIHNvIHRoZSBtYWcgZGF0YSByZWZyZXNoZXMgaW4gdGhlIElDTSdzIHJlZ2lzdGVycyBhdXRvbWF0aWNhbGx5LgogICAgICAgIHNlbGYuX2Jhbmtfc2VsZWN0KDMpCiAgICAgICAgc2VsZi5fd3JpdGUoX0kyQ19TTFYwX0FERFIsIF9BSzA5OTE2X0FERFIgfCAweDgwKSAgICMgcmVhZCBkaXJlY3Rpb24KICAgICAgICBzZWxmLl93cml0ZShfSTJDX1NMVjBfUkVHLCBfQUswOTkxNl9IWEwpCiAgICAgICAgc2VsZi5fd3JpdGUoX0kyQ19TTFYwX0NUUkwsIDB4ODAgfCAweDA5KSAgICAgICAgICAgICMgZW5hYmxlLCA5IGJ5dGVzCiAgICAgICAgc2VsZi5fYmFua19zZWxlY3QoMCkKICAgICAgICB0aW1lLnNsZWVwX21zKDUwKQoKICAgIGRlZiByZWFkX21hZyhzZWxmKToKICAgICAgICAiIiJSZXR1cm4gdGhlIDMtYXhpcyBtYWduZXRpYyBmaWVsZCBhcyAoeCwgeSwgeikgaW4gbWljcm90ZXNsYSAowrVUKSwgcmVhZAogICAgICAgIGZyb20gdGhlIGNvbnRpbnVvdXNseS1zdHJlYW1lZCBBSzA5OTE2IGRhdGEuIFJhaXNlcyBpZiB0aGUgbWFnbmV0b21ldGVyCiAgICAgICAgd2Fzbid0IGZvdW5kIGF0IHN0YXJ0LXVwIChgbWFnX3N1cHBvcnRlZGAgaXMgRmFsc2UpLiIiIgogICAgICAgIGlmIG5vdCBzZWxmLl9tYWdfb2s6CiAgICAgICAgICAgIHJhaXNlIFJ1bnRpbWVFcnJvcigiTWFnbmV0b21ldGVyIHVuYXZhaWxhYmxlIChBSzA5OTE2IG5vdCBpbml0aWFsaXNlZCkiKQogICAgICAgIHNlbGYuX2Jhbmtfc2VsZWN0KDApCiAgICAgICAgbXgsIG15LCBteiA9IHN0cnVjdC51bnBhY2soIjxoaGgiLCBzZWxmLl9yZWFkX2J5dGVzKF9FWFRfU0xWX1NFTlNfREFUQV8wMCwgNikpCiAgICAgICAgcyA9IF9BSzA5OTE2X1VUX1BFUl9MU0IKICAgICAgICByZXR1cm4gKG14ICogcywgbXkgKiBzLCBteiAqIHMpCg==","mx1508/mx1508.py":"IyBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogTUlUCiIiIk1YMTUwOCBkdWFsIG1vdG9yIGRyaXZlciBmb3IgTWljcm9QeXRob24uCgpUd28gREMgbW90b3JzLCB0d28gcGlucyBlYWNoLiBTcGVlZHMgcnVuIGZyb20gLTEwMCAoZnVsbCByZXZlcnNlKSB0byAxMDAgKGZ1bGwKZm9yd2FyZCkuCgogICAgZnJvbSBteDE1MDggaW1wb3J0IE1YMTUwOAoKICAgIHJvYm90ID0gTVgxNTA4KDAsIDEsIDQsIDUpICAgICAjIElOMSwgSU4yLCBJTjMsIElONCBhcyBHUElPIG51bWJlcnMKICAgIHJvYm90LmRyaXZlKDc1LCA3NSkgICAgICAgICAgICAjIGJvdGggbW90b3JzIGZvcndhcmQgYXQgNzUlCiAgICByb2JvdC5kcml2ZSg1MCwgLTUwKSAgICAgICAgICAgIyB0dXJuIG9uIHRoZSBzcG90CiAgICByb2JvdC5zdG9wKCkKCk9yIG9uZSBtb3RvciBvbiBpdHMgb3duOgoKICAgIGZyb20gbXgxNTA4IGltcG9ydCBNb3RvcgoKICAgIHdoZWVsID0gTW90b3IoMCwgMSkKICAgIHdoZWVsLnNwZWVkKC00MCkgICAgICAgICAgICAgICAjIHJldmVyc2UgYXQgNDAlCiAgICB3aGVlbC5icmFrZSgpCgpBbGwgZm91ciBpbnB1dCBwaW5zIG5lZWQgUFdNLiBUaGUgc2FtZSBjb2RlIGRyaXZlcyBvdGhlciBib2FyZHMgd2l0aCB0d28gaW5wdXRzCnBlciBtb3Rvciwgc3VjaCBhcyB0aGUgRFJWODgzMyBhbmQgTDkxMTBTLgoiIiIKCmZyb20gbWFjaGluZSBpbXBvcnQgUGluLCBQV00KCl9fdmVyc2lvbl9fID0gIjEuMC4wIgoKCmRlZiBkdXRpZXMoc3BlZWQpOgogICAgIiIiVGhlIHR3byBpbnB1dCBkdXRpZXMgKDAgdG8gNjU1MzUpIGZvciBhIHNwZWVkIG9mIC0xMDAgdG8gMTAwLiBQdXJlLiIiIgogICAgc3BlZWQgPSAtMTAwIGlmIHNwZWVkIDwgLTEwMCBlbHNlIDEwMCBpZiBzcGVlZCA+IDEwMCBlbHNlIHNwZWVkCiAgICBkdXR5ID0gaW50KGFicyhzcGVlZCkgKiA2NTUzNSAvIDEwMCkKICAgIHJldHVybiAoZHV0eSwgMCkgaWYgc3BlZWQgPj0gMCBlbHNlICgwLCBkdXR5KQoKCmNsYXNzIE1vdG9yOgogICAgIiIiT25lIERDIG1vdG9yIG9uIHR3byBpbnB1dCBwaW5zIChHUElPIG51bWJlcnMgb3IgYFBpbmBzKS4iIiIKCiAgICBkZWYgX19pbml0X18oc2VsZiwgaW4xLCBpbjIsIGZyZXE9MTAwMCk6CiAgICAgICAgc2VsZi5fYSA9IFBXTShpbjEgaWYgaXNpbnN0YW5jZShpbjEsIFBpbikgZWxzZSBQaW4oaW4xKSkKICAgICAgICBzZWxmLl9iID0gUFdNKGluMiBpZiBpc2luc3RhbmNlKGluMiwgUGluKSBlbHNlIFBpbihpbjIpKQogICAgICAgIHNlbGYuX2EuZnJlcShmcmVxKQogICAgICAgIHNlbGYuX2IuZnJlcShmcmVxKQogICAgICAgIHNlbGYuX3NwZWVkID0gMAogICAgICAgIHNlbGYuc3RvcCgpCgogICAgZGVmIF93cml0ZShzZWxmLCBhLCBiKToKICAgICAgICAjIERyb3AgdGhlIGlucHV0IHRoYXQgaXMgZ29pbmcgbG93IGZpcnN0LCBzbyBhIGNoYW5nZSBvZiBkaXJlY3Rpb24gbmV2ZXIKICAgICAgICAjIHBhc3NlcyB0aHJvdWdoIGJvdGggaGlnaC4KICAgICAgICBpZiBhOgogICAgICAgICAgICBzZWxmLl9iLmR1dHlfdTE2KGIpCiAgICAgICAgICAgIHNlbGYuX2EuZHV0eV91MTYoYSkKICAgICAgICBlbHNlOgogICAgICAgICAgICBzZWxmLl9hLmR1dHlfdTE2KGEpCiAgICAgICAgICAgIHNlbGYuX2IuZHV0eV91MTYoYikKCiAgICBkZWYgc3BlZWQoc2VsZiwgcGVyY2VudD1Ob25lKToKICAgICAgICAiIiJHZXQgdGhlIHNwZWVkLCBvciBzZXQgaXQgZnJvbSAtMTAwIChyZXZlcnNlKSB0byAxMDAgKGZvcndhcmQpLiIiIgogICAgICAgIGlmIHBlcmNlbnQgaXMgbm90IE5vbmU6CiAgICAgICAgICAgIHNlbGYuX3NwZWVkID0gLTEwMCBpZiBwZXJjZW50IDwgLTEwMCBlbHNlIDEwMCBpZiBwZXJjZW50ID4gMTAwIGVsc2UgcGVyY2VudAogICAgICAgICAgICBzZWxmLl93cml0ZSgqZHV0aWVzKHNlbGYuX3NwZWVkKSkKICAgICAgICByZXR1cm4gc2VsZi5fc3BlZWQKCiAgICBkZWYgc3RvcChzZWxmKToKICAgICAgICAiIiJMZXQgdGhlIG1vdG9yIGNvYXN0IHRvIGEgc3RvcC4iIiIKICAgICAgICBzZWxmLl9zcGVlZCA9IDAKICAgICAgICBzZWxmLl93cml0ZSgwLCAwKQoKICAgIGRlZiBicmFrZShzZWxmKToKICAgICAgICAiIiJTdG9wIHRoZSBtb3RvciBxdWlja2x5LiIiIgogICAgICAgIHNlbGYuX3NwZWVkID0gMAogICAgICAgIHNlbGYuX3dyaXRlKDY1NTM1LCA2NTUzNSkKCiAgICBkZWYgZGVpbml0KHNlbGYpOgogICAgICAgICIiIlN0b3AsIGFuZCByZWxlYXNlIHRoZSB0d28gUFdNIHBpbnMuIiIiCiAgICAgICAgc2VsZi5zdG9wKCkKICAgICAgICBzZWxmLl9hLmRlaW5pdCgpCiAgICAgICAgc2VsZi5fYi5kZWluaXQoKQoKCmNsYXNzIE1YMTUwODoKICAgICIiIlRoZSB3aG9sZSBib2FyZDogYGxlZnRgIGlzIG1vdG9yIEEgKElOMSwgSU4yKSwgYHJpZ2h0YCBpcyBCIChJTjMsIElONCkuIiIiCgogICAgZGVmIF9faW5pdF9fKHNlbGYsIGluMSwgaW4yLCBpbjMsIGluNCwgZnJlcT0xMDAwKToKICAgICAgICBzZWxmLmxlZnQgPSBNb3RvcihpbjEsIGluMiwgZnJlcSkKICAgICAgICBzZWxmLnJpZ2h0ID0gTW90b3IoaW4zLCBpbjQsIGZyZXEpCgogICAgZGVmIGRyaXZlKHNlbGYsIGxlZnQsIHJpZ2h0KToKICAgICAgICAiIiJTZXQgYm90aCBzcGVlZHMsIGVhY2ggZnJvbSAtMTAwIHRvIDEwMC4iIiIKICAgICAgICBzZWxmLmxlZnQuc3BlZWQobGVmdCkKICAgICAgICBzZWxmLnJpZ2h0LnNwZWVkKHJpZ2h0KQoKICAgIGRlZiBzdG9wKHNlbGYpOgogICAgICAgICIiIkxldCBib3RoIG1vdG9ycyBjb2FzdC4iIiIKICAgICAgICBzZWxmLmxlZnQuc3RvcCgpCiAgICAgICAgc2VsZi5yaWdodC5zdG9wKCkKCiAgICBkZWYgYnJha2Uoc2VsZik6CiAgICAgICAgIiIiU3RvcCBib3RoIG1vdG9ycyBxdWlja2x5LiIiIgogICAgICAgIHNlbGYubGVmdC5icmFrZSgpCiAgICAgICAgc2VsZi5yaWdodC5icmFrZSgpCgogICAgZGVmIGRlaW5pdChzZWxmKToKICAgICAgICAiIiJTdG9wLCBhbmQgcmVsZWFzZSBhbGwgZm91ciBwaW5zLiIiIgogICAgICAgIHNlbGYubGVmdC5kZWluaXQoKQogICAgICAgIHNlbGYucmlnaHQuZGVpbml0KCkK","pca9685/pca9685.py":"IyBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogTUlUCiIiIlBDQTk2ODUgMTYtY2hhbm5lbCBzZXJ2byBhbmQgTEVEIGRyaXZlciBmb3IgTWljcm9QeXRob24uCgpPbmUgSTJDIGJvYXJkLCBzaXh0ZWVuIFBXTSBvdXRwdXRzLiBFdmVyeSBvdXRwdXQgc2hhcmVzIG9uZSBmcmVxdWVuY3k6IDUwIEh6CnN1aXRzIHNlcnZvcywgMTAwMCBIeiBzdWl0cyBMRURzLgoKICAgIGZyb20gbWFjaGluZSBpbXBvcnQgSTJDLCBQaW4KICAgIGZyb20gcGNhOTY4NSBpbXBvcnQgUENBOTY4NQoKICAgICMgRXhhbXBsZSBwaW5zIGZvciBhIFJhc3BiZXJyeSBQaSBQaWNvLiBDaGVjayB5b3VyIG93biBib2FyZC4KICAgIGkyYyA9IEkyQygwLCBzZGE9UGluKDQpLCBzY2w9UGluKDUpKQogICAgcGNhID0gUENBOTY4NShpMmMpCgogICAgcGNhLmFuZ2xlKDAsIDkwKSAgICAgICAgICAgICMgc2Vydm8gb24gdGhlIGZpcnN0IG91dHB1dCB0byA5MCBkZWdyZWVzCiAgICBoZWFkID0gcGNhLnNlcnZvKDEpICAgICAgICAgIyBvciBrZWVwIGEgbmFtZSBmb3IgZWFjaCBzZXJ2bwogICAgaGVhZC5hbmdsZSg0NSkKICAgIHBjYS5vZmYoKSAgICAgICAgICAgICAgICAgICAjIGxldCBldmVyeSBzZXJ2byBnbwoKQ2hhbm5lbHMgY291bnQgZnJvbSAwIHRvIDE1LCBhcyBwcmludGVkIG9uIG1vc3QgYm9hcmRzLiBUaGUgZmlyc3Qgb3V0cHV0IChTMSBvbgp0aGUgU25ha2llIGRyYXdpbmcpIGlzIGNoYW5uZWwgMCBhbmQgdGhlIGxhc3QgKFMxNikgaXMgY2hhbm5lbCAxNS4KCkZvciBMRURzOgoKICAgIHBjYS5mcmVxKDEwMDApCiAgICBwY2EuZHV0eV91MTYoMCwgMzI3NjgpICAgICAgIyBoYWxmIGJyaWdodG5lc3MKCk1ha2luZyBhIFBDQTk2ODUgc3dpdGNoZXMgZXZlcnkgb3V0cHV0IG9mZiwgc28gbm90aGluZyBtb3ZlcyB1bnRpbCB5b3UgYXNrIGl0IHRvLgpTZXJ2b3MgdGFrZSB0aGVpciBwb3dlciBmcm9tIFYrLCBuZXZlciBmcm9tIHRoZSBib2FyZCdzIDNWMyBwaW4uCiIiIgoKaW1wb3J0IHRpbWUKCl9fdmVyc2lvbl9fID0gIjEuMC4wIgoKX01PREUxID0gMHgwMApfTU9ERTIgPSAweDAxCl9MRUQwID0gMHgwNgpfQUxMX0xFRCA9IDB4RkEKX1BSRVNDQUxFID0gMHhGRQoKX1JFU1RBUlQgPSAweDgwCl9TTEVFUCA9IDB4MTAKX0FVVE9fSU5DID0gMHgyMApfQUxMQ0FMTCA9IDB4MDEKX09VVERSViA9IDB4MDQKX0ZVTEwgPSAweDEwMDAKCl9PU0NfTUhaID0gMjUgICMgdGhlIGNoaXAncyBpbnRlcm5hbCBjbG9jawoKQ0hBTk5FTFMgPSAxNgoKCmRlZiBwcmVzY2FsZV9mb3IoZnJlcSk6CiAgICAiIiJUaGUgcHJlc2NhbGVyIHJlZ2lzdGVyIHZhbHVlIGZvciBgZnJlcWAgSHogKGFib3V0IDI0IHRvIDE1MjYpLiBQdXJlLiIiIgogICAgaWYgZnJlcSA8PSAwOgogICAgICAgIHJhaXNlIFZhbHVlRXJyb3IoImZyZXEgbXVzdCBiZSBhYm92ZSAwIEh6IikKICAgIHByZSA9IGludChfT1NDX01IWiAqIDEwMDAwMDAgLyAoNDA5NiAqIGZyZXEpICsgMC41KSAtIDEKICAgIHJldHVybiAzIGlmIHByZSA8IDMgZWxzZSAyNTUgaWYgcHJlID4gMjU1IGVsc2UgcHJlCgoKZGVmIHB1bHNlX2NvdW50cyh1cywgcHJlc2NhbGUpOgogICAgIiIiSG93IG1hbnkgb2YgYSBjeWNsZSdzIDQwOTYgc3RlcHMgbWFrZSBhIHB1bHNlIGB1c2AgbWljcm9zZWNvbmRzIGxvbmcuIFB1cmUuIiIiCiAgICBjb3VudHMgPSBpbnQodXMgKiBfT1NDX01IWiAvIChwcmVzY2FsZSArIDEpICsgMC41KQogICAgcmV0dXJuIDAgaWYgY291bnRzIDwgMCBlbHNlIDQwOTYgaWYgY291bnRzID4gNDA5NiBlbHNlIGNvdW50cwoKCmRlZiBjaGFubmVsX2J5dGVzKGNvdW50cyk6CiAgICAiIiJUaGUgZm91ciByZWdpc3RlciBieXRlcyBmb3IgYW4gb3V0cHV0IHRoYXQgaXMgb24gZm9yIGBjb3VudHNgIHN0ZXBzLiBQdXJlLiIiIgogICAgaWYgY291bnRzIDw9IDA6CiAgICAgICAgb24sIG9mZiA9IDAsIF9GVUxMICAjIGZ1bGx5IG9mZgogICAgZWxpZiBjb3VudHMgPj0gNDA5NjoKICAgICAgICBvbiwgb2ZmID0gX0ZVTEwsIDAgICMgZnVsbHkgb24KICAgIGVsc2U6CiAgICAgICAgb24sIG9mZiA9IDAsIGNvdW50cwogICAgcmV0dXJuIGJ5dGVzKChvbiAmIDB4RkYsIG9uID4+IDgsIG9mZiAmIDB4RkYsIG9mZiA+PiA4KSkKCgpjbGFzcyBQQ0E5Njg1OgogICAgIiIiQSBQQ0E5Njg1IGJvYXJkIG9uIGFuIEkyQyBidXMuIiIiCgogICAgZGVmIF9faW5pdF9fKHNlbGYsIGkyYywgYWRkcmVzcz0weDQwLCBmcmVxPTUwKToKICAgICAgICBzZWxmLl9pMmMgPSBpMmMKICAgICAgICBzZWxmLmFkZHJlc3MgPSBhZGRyZXNzCiAgICAgICAgdHJ5OgogICAgICAgICAgICBzZWxmLl93cml0ZShfTU9ERTEsIF9BVVRPX0lOQyB8IF9BTExDQUxMKQogICAgICAgIGV4Y2VwdCBPU0Vycm9yOgogICAgICAgICAgICByYWlzZSBPU0Vycm9yKAogICAgICAgICAgICAgICAgIk5vIFBDQTk2ODUgYXQgYWRkcmVzcyAweCUwMnguIENoZWNrIFNEQSwgU0NMLCBHTkQgYW5kIFZDQy4iICUgYWRkcmVzcwogICAgICAgICAgICApCiAgICAgICAgc2VsZi5fd3JpdGUoX01PREUyLCBfT1VURFJWKQogICAgICAgIHNlbGYub2ZmKCkKICAgICAgICBzZWxmLmZyZXEoZnJlcSkKCiAgICBkZWYgX3dyaXRlKHNlbGYsIHJlZywgdmFsdWUpOgogICAgICAgIHNlbGYuX2kyYy53cml0ZXRvX21lbShzZWxmLmFkZHJlc3MsIHJlZywgYnl0ZXMoKHZhbHVlLCkpKQoKICAgIGRlZiBfY2hlY2soc2VsZiwgY2hhbm5lbCk6CiAgICAgICAgaWYgbm90IDAgPD0gY2hhbm5lbCA8IENIQU5ORUxTOgogICAgICAgICAgICByYWlzZSBWYWx1ZUVycm9yKCJjaGFubmVsIG11c3QgYmUgMCB0byAxNSIpCiAgICAgICAgcmV0dXJuIGNoYW5uZWwKCiAgICBkZWYgZnJlcShzZWxmLCBoej1Ob25lKToKICAgICAgICAiIiJHZXQgdGhlIGZyZXF1ZW5jeSBpbiBIeiwgb3Igc2V0IGl0IGZvciBhbGwgc2l4dGVlbiBvdXRwdXRzLiIiIgogICAgICAgIGlmIGh6IGlzIG5vdCBOb25lOgogICAgICAgICAgICBzZWxmLl9wcmVzY2FsZSA9IHByZXNjYWxlX2ZvcihoeikKICAgICAgICAgICAgIyBUaGUgcHJlc2NhbGVyIGNhbiBvbmx5IGJlIHdyaXR0ZW4gd2hpbGUgdGhlIGNoaXAgc2xlZXBzLgogICAgICAgICAgICBzZWxmLl93cml0ZShfTU9ERTEsIF9BVVRPX0lOQyB8IF9BTExDQUxMIHwgX1NMRUVQKQogICAgICAgICAgICBzZWxmLl93cml0ZShfUFJFU0NBTEUsIHNlbGYuX3ByZXNjYWxlKQogICAgICAgICAgICBzZWxmLl93cml0ZShfTU9ERTEsIF9BVVRPX0lOQyB8IF9BTExDQUxMKQogICAgICAgICAgICB0aW1lLnNsZWVwX3VzKDUwMCkgICMgdGhlIG9zY2lsbGF0b3IgbmVlZHMgdGhpcyB0byBzdGFydCBhZ2FpbgogICAgICAgICAgICAjIE91dHB1dHMgdGhhdCB3ZXJlIHJ1bm5pbmcgcGF1c2Ugd2hpbGUgdGhlIGNoaXAgc2xlZXBzOiByZXN1bWUgdGhlbS4KICAgICAgICAgICAgc2VsZi5fd3JpdGUoX01PREUxLCBfQVVUT19JTkMgfCBfQUxMQ0FMTCB8IF9SRVNUQVJUKQogICAgICAgIHJldHVybiBfT1NDX01IWiAqIDEwMDAwMDAgLyAoNDA5NiAqIChzZWxmLl9wcmVzY2FsZSArIDEpKQoKICAgIGRlZiBfc2V0KHNlbGYsIGNoYW5uZWwsIGNvdW50cyk6CiAgICAgICAgc2VsZi5faTJjLndyaXRldG9fbWVtKAogICAgICAgICAgICBzZWxmLmFkZHJlc3MsIF9MRUQwICsgNCAqIHNlbGYuX2NoZWNrKGNoYW5uZWwpLCBjaGFubmVsX2J5dGVzKGNvdW50cykKICAgICAgICApCgogICAgZGVmIGR1dHlfdTE2KHNlbGYsIGNoYW5uZWwsIGR1dHkpOgogICAgICAgICIiIlNldCBob3cgbG9uZyBhbiBvdXRwdXQgaXMgb24sIDAgKG9mZikgdG8gNjU1MzUgKGFsd2F5cyBvbikuIiIiCiAgICAgICAgZHV0eSA9IDAgaWYgZHV0eSA8IDAgZWxzZSA2NTUzNSBpZiBkdXR5ID4gNjU1MzUgZWxzZSBpbnQoZHV0eSkKICAgICAgICBzZWxmLl9zZXQoY2hhbm5lbCwgKGR1dHkgKiA0MDk2ICsgMzI3NjcpIC8vIDY1NTM1KQoKICAgIGRlZiB3cml0ZV91cyhzZWxmLCBjaGFubmVsLCB1cyk6CiAgICAgICAgIiIiU2VuZCBhIHNlcnZvIHB1bHNlIGB1c2AgbWljcm9zZWNvbmRzIGxvbmcuIiIiCiAgICAgICAgc2VsZi5fc2V0KGNoYW5uZWwsIHB1bHNlX2NvdW50cyh1cywgc2VsZi5fcHJlc2NhbGUpKQoKICAgIGRlZiBhbmdsZShzZWxmLCBjaGFubmVsLCBkZWcsIG1pbl91cz01MDAsIG1heF91cz0yNTAwLCBtYXhfYW5nbGU9MTgwKToKICAgICAgICAiIiJUdXJuIHRoZSBzZXJ2byBvbiBgY2hhbm5lbGAgdG8gYGRlZ2AgZGVncmVlcy4iIiIKICAgICAgICBkZWcgPSAwIGlmIGRlZyA8IDAgZWxzZSBtYXhfYW5nbGUgaWYgZGVnID4gbWF4X2FuZ2xlIGVsc2UgZGVnCiAgICAgICAgc2VsZi53cml0ZV91cyhjaGFubmVsLCBtaW5fdXMgKyAobWF4X3VzIC0gbWluX3VzKSAqIGRlZyAvIG1heF9hbmdsZSkKICAgICAgICByZXR1cm4gZGVnCgogICAgZGVmIHNlcnZvKHNlbGYsIGNoYW5uZWwsIG1pbl91cz01MDAsIG1heF91cz0yNTAwLCBtYXhfYW5nbGU9MTgwKToKICAgICAgICAiIiJBIGBTZXJ2b2AgZm9yIG9uZSBvdXRwdXQsIHNvIHlvdXIgY29kZSBjYW4gZ2l2ZSBpdCBhIG5hbWUuIiIiCiAgICAgICAgcmV0dXJuIFNlcnZvKHNlbGYsIGNoYW5uZWwsIG1pbl91cywgbWF4X3VzLCBtYXhfYW5nbGUpCgogICAgZGVmIG9mZihzZWxmLCBjaGFubmVsPU5vbmUpOgogICAgICAgICIiIlN3aXRjaCBvbmUgb3V0cHV0IG9mZiwgb3IgYWxsIG9mIHRoZW0uIEEgc2Vydm8gc3RvcHMgaG9sZGluZy4iIiIKICAgICAgICByZWcgPSBfQUxMX0xFRCBpZiBjaGFubmVsIGlzIE5vbmUgZWxzZSBfTEVEMCArIDQgKiBzZWxmLl9jaGVjayhjaGFubmVsKQogICAgICAgIHNlbGYuX2kyYy53cml0ZXRvX21lbShzZWxmLmFkZHJlc3MsIHJlZywgY2hhbm5lbF9ieXRlcygwKSkKCgpjbGFzcyBTZXJ2bzoKICAgICIiIk9uZSBzZXJ2byBvbiBhIFBDQTk2ODUgb3V0cHV0LiBNYWtlIGl0IHdpdGggYHBjYS5zZXJ2byhjaGFubmVsKWAuIiIiCgogICAgZGVmIF9faW5pdF9fKHNlbGYsIHBjYSwgY2hhbm5lbCwgbWluX3VzPTUwMCwgbWF4X3VzPTI1MDAsIG1heF9hbmdsZT0xODApOgogICAgICAgIHNlbGYuX3BjYSA9IHBjYQogICAgICAgIHNlbGYuY2hhbm5lbCA9IHBjYS5fY2hlY2soY2hhbm5lbCkKICAgICAgICBzZWxmLm1pbl91cyA9IG1pbl91cwogICAgICAgIHNlbGYubWF4X3VzID0gbWF4X3VzCiAgICAgICAgc2VsZi5tYXhfYW5nbGUgPSBtYXhfYW5nbGUKICAgICAgICBzZWxmLl9hbmdsZSA9IE5vbmUKCiAgICBkZWYgYW5nbGUoc2VsZiwgZGVnPU5vbmUpOgogICAgICAgICIiIkdldCB0aGUgbGFzdCBhbmdsZSBhc2tlZCBmb3IsIG9yIHR1cm4gdG8gYSBuZXcgb25lLiIiIgogICAgICAgIGlmIGRlZyBpcyBub3QgTm9uZToKICAgICAgICAgICAgc2VsZi5fYW5nbGUgPSBzZWxmLl9wY2EuYW5nbGUoCiAgICAgICAgICAgICAgICBzZWxmLmNoYW5uZWwsIGRlZywgc2VsZi5taW5fdXMsIHNlbGYubWF4X3VzLCBzZWxmLm1heF9hbmdsZQogICAgICAgICAgICApCiAgICAgICAgcmV0dXJuIHNlbGYuX2FuZ2xlCgogICAgZGVmIHdyaXRlX3VzKHNlbGYsIHVzKToKICAgICAgICAiIiJTZW5kIGEgcmF3IHB1bHNlLCBrZXB0IGJldHdlZW4gYG1pbl91c2AgYW5kIGBtYXhfdXNgLiIiIgogICAgICAgIHVzID0gc2VsZi5taW5fdXMgaWYgdXMgPCBzZWxmLm1pbl91cyBlbHNlIHNlbGYubWF4X3VzIGlmIHVzID4gc2VsZi5tYXhfdXMgZWxzZSB1cwogICAgICAgIHNlbGYuX3BjYS53cml0ZV91cyhzZWxmLmNoYW5uZWwsIHVzKQoKICAgIGRlZiBkZXRhY2goc2VsZik6CiAgICAgICAgIiIiU3RvcCBob2xkaW5nIHRoZSBwb3NpdGlvbi4iIiIKICAgICAgICBzZWxmLl9wY2Eub2ZmKHNlbGYuY2hhbm5lbCkK","sg90/servo.py":"IiIiU0c5MC1zdHlsZSBob2JieS1zZXJ2byBkcml2ZXIgZm9yIE1pY3JvUHl0aG9uLgoKT25lIHNlcnZvIG9uIG9uZSBQV00gR1BJTyAoNTAgSHosIH4wLjUtMi41IG1zIHB1bHNlKS4gQW5nbGUgc2V0dGVyL2dldHRlciwgbWluL21heAphbmdsZSArIHB1bHNlIGxpbWl0cywgYmxvY2tpbmcgYHN3ZWVwYCwgYW5kIGVhc2VkIG1vdGlvbiAoYGVhc2VgKS4KCiAgICBmcm9tIHNlcnZvIGltcG9ydCBTZXJ2bwogICAgcyA9IFNlcnZvKDE2KSAgICAgICAgICAjIHNpZ25hbCBvbiBHUDE2CiAgICBzLmFuZ2xlKDkwKSAgICAgICAgICAgICMgY2VudHJlCiAgICBzLnN3ZWVwKDAsIDE4MCkgICAgICAgICMgZ28gZW5kIHRvIGVuZAogICAgcy5lYXNlKDAsIDYwMCkgICAgICAgICAjIHNtb290aCBnbGlkZSB0byAwIG92ZXIgNjAwIG1zCiAgICBzLmRldGFjaCgpICAgICAgICAgICAgICMgcmVsZWFzZSAoc3RvcCBob2xkaW5nIHRvcnF1ZSkKCllvdSBjYW4gYWxzbyBoYW5kIGl0IGEgUFdNIHlvdSBtYWRlIHlvdXJzZWxmLCBzbyB0aGUgd2lyaW5nIHJlYWRzCnBpbiAtPiBQV00gLT4gU2Vydm8gLT4gKGpvaW50IGluIHRoZSBtb2RlbCk6CgogICAgZnJvbSBtYWNoaW5lIGltcG9ydCBQaW4sIFBXTQogICAgYmFzZV9wd20gPSBQV00oUGluKDApKSAgICAgIyB0aGUgR1AwIHNpZ25hbAogICAgYmFzZSA9IFNlcnZvKGJhc2VfcHdtKSAgICAgIyBnaXZlIHRoZSBzZXJ2byB0aGF0IFBXTQoiIiIKCmZyb20gbWFjaGluZSBpbXBvcnQgUGluLCBQV00KaW1wb3J0IHRpbWUKCgpkZWYgX2NsYW1wKG4sIGxvLCBoaSk6CiAgICByZXR1cm4gbG8gaWYgbiA8IGxvIGVsc2UgaGkgaWYgbiA+IGhpIGVsc2UgbgoKCmNsYXNzIFNlcnZvOgogICAgZGVmIF9faW5pdF9fKHNlbGYsIHBpbiwgZnJlcT01MCwgbWluX3VzPTUwMCwgbWF4X3VzPTI1MDAsIG1pbl9hbmdsZT0wLCBtYXhfYW5nbGU9MTgwKToKICAgICAgICAjIGBwaW5gIG1heSBiZSBhIEdQSU8gbnVtYmVyLCBhIG1hY2hpbmUuUGluLCBPUiBhbiBhbHJlYWR5LW1hZGUgbWFjaGluZS5QV00KICAgICAgICAjIOKAlCBzbyBgU2Vydm8oMTYpYCwgYFNlcnZvKFBpbigxNikpYCBhbmQgYFNlcnZvKFBXTShQaW4oMTYpKSlgIGFsbCB3b3JrLiBUaGlzCiAgICAgICAgIyBsZXRzIHRoZSBjb2RlIHJlYWQgcGluIC0+IFBXTSAtPiBTZXJ2byAtPiBqb2ludDogeW91IG1ha2UgdGhlIFBXTSwgdGhlbiBwYXNzCiAgICAgICAgIyBpdCBpbi4gQSBiYXJlIHBpbiBpcyB3cmFwcGVkIGZvciB5b3U7IGEgUFdNIGlzIHVzZWQgKGFuZCBzaGFyZWQpIGFzLWlzLgogICAgICAgIGlmIGlzaW5zdGFuY2UocGluLCBQV00pOgogICAgICAgICAgICBzZWxmLl9wd20gPSBwaW4KICAgICAgICBlbGlmIGlzaW5zdGFuY2UocGluLCBQaW4pOgogICAgICAgICAgICBzZWxmLl9wd20gPSBQV00ocGluKQogICAgICAgIGVsc2U6CiAgICAgICAgICAgIHNlbGYuX3B3bSA9IFBXTShQaW4ocGluKSkKICAgICAgICBzZWxmLl9wd20uZnJlcShmcmVxKQogICAgICAgIHNlbGYuX3BlcmlvZF91cyA9IDFfMDAwXzAwMCAvLyBmcmVxICAjIDIwMDAwIHVzIEAgNTAgSHoKICAgICAgICBzZWxmLm1pbl91cyA9IG1pbl91cwogICAgICAgIHNlbGYubWF4X3VzID0gbWF4X3VzCiAgICAgICAgc2VsZi5taW5fYW5nbGUgPSBtaW5fYW5nbGUKICAgICAgICBzZWxmLm1heF9hbmdsZSA9IG1heF9hbmdsZQogICAgICAgIHNlbGYuX2FuZ2xlID0gTm9uZQoKICAgIGRlZiB3cml0ZV91cyhzZWxmLCB1cyk6CiAgICAgICAgIiIiRHJpdmUgYSByYXcgcHVsc2Ugd2lkdGggKMK1cyksIGNsYW1wZWQgdG8gW21pbl91cywgbWF4X3VzXS4iIiIKICAgICAgICB1cyA9IF9jbGFtcCh1cywgc2VsZi5taW5fdXMsIHNlbGYubWF4X3VzKQogICAgICAgIHNlbGYuX3B3bS5kdXR5X3UxNihpbnQodXMgKiA2NTUzNSAvLyBzZWxmLl9wZXJpb2RfdXMpKQoKICAgIGRlZiBhbmdsZShzZWxmLCBkZWc9Tm9uZSk6CiAgICAgICAgIiIiR2V0IHRoZSBsYXN0IGNvbW1hbmRlZCBhbmdsZSwgb3Igc2V0IGEgbmV3IG9uZSAoY2xhbXBlZCB0byBsaW1pdHMpLiIiIgogICAgICAgIGlmIGRlZyBpcyBOb25lOgogICAgICAgICAgICByZXR1cm4gc2VsZi5fYW5nbGUKICAgICAgICBkZWcgPSBfY2xhbXAoZGVnLCBzZWxmLm1pbl9hbmdsZSwgc2VsZi5tYXhfYW5nbGUpCiAgICAgICAgc3BhbiA9IChkZWcgLSBzZWxmLm1pbl9hbmdsZSkgLyAoc2VsZi5tYXhfYW5nbGUgLSBzZWxmLm1pbl9hbmdsZSkKICAgICAgICBzZWxmLndyaXRlX3VzKHNlbGYubWluX3VzICsgc3BhbiAqIChzZWxmLm1heF91cyAtIHNlbGYubWluX3VzKSkKICAgICAgICBzZWxmLl9hbmdsZSA9IGRlZwogICAgICAgIHJldHVybiBkZWcKCiAgICBkZWYgbWluKHNlbGYpOgogICAgICAgICIiIkdvIHRvIHRoZSBtaW5pbXVtIGFuZ2xlLiIiIgogICAgICAgIHJldHVybiBzZWxmLmFuZ2xlKHNlbGYubWluX2FuZ2xlKQoKICAgIGRlZiBtYXgoc2VsZik6CiAgICAgICAgIiIiR28gdG8gdGhlIG1heGltdW0gYW5nbGUuIiIiCiAgICAgICAgcmV0dXJuIHNlbGYuYW5nbGUoc2VsZi5tYXhfYW5nbGUpCgogICAgZGVmIHN3ZWVwKHNlbGYsIHN0YXJ0LCBlbmQsIHN0ZXA9MSwgZGVsYXlfbXM9MTUpOgogICAgICAgICIiIkJsb2NraW5nIHN3ZWVwIGZyb20gYHN0YXJ0YCB0byBgZW5kYCBpbiBgc3RlcGDCsCBpbmNyZW1lbnRzLiIiIgogICAgICAgIHN0ZXAgPSBhYnMoc3RlcCkgb3IgMQogICAgICAgIHJuZyA9IHJhbmdlKHN0YXJ0LCBlbmQgKyAxLCBzdGVwKSBpZiBlbmQgPj0gc3RhcnQgZWxzZSByYW5nZShzdGFydCwgZW5kIC0gMSwgLXN0ZXApCiAgICAgICAgZm9yIGEgaW4gcm5nOgogICAgICAgICAgICBzZWxmLmFuZ2xlKGEpCiAgICAgICAgICAgIHRpbWUuc2xlZXBfbXMoZGVsYXlfbXMpCgogICAgZGVmIGVhc2Uoc2VsZiwgdGFyZ2V0LCBkdXJhdGlvbl9tcz01MDAsIHN0ZXBzPTMwLCBlYXNpbmc9ImluX291dCIpOgogICAgICAgICIiIkdsaWRlIHRvIGB0YXJnZXRgIG92ZXIgYGR1cmF0aW9uX21zYCB3aXRoIGFuIGVhc2luZyBjdXJ2ZS4KCiAgICAgICAgYGVhc2luZ2A6ICJsaW5lYXIiLCAiaW4iIChhY2NlbGVyYXRlKSwgIm91dCIgKGRlY2VsZXJhdGUpLCAiaW5fb3V0IgogICAgICAgIChzbW9vdGhzdGVwKS4gQmxvY2tpbmcuCiAgICAgICAgIiIiCiAgICAgICAgc3RhcnQgPSBzZWxmLl9hbmdsZSBpZiBzZWxmLl9hbmdsZSBpcyBub3QgTm9uZSBlbHNlIHRhcmdldAogICAgICAgIHN0ZXBzID0gbWF4KDEsIHN0ZXBzKQogICAgICAgIGZvciBpIGluIHJhbmdlKHN0ZXBzICsgMSk6CiAgICAgICAgICAgIHQgPSBpIC8gc3RlcHMKICAgICAgICAgICAgaWYgZWFzaW5nID09ICJpbiI6CiAgICAgICAgICAgICAgICB0ID0gdCAqIHQKICAgICAgICAgICAgZWxpZiBlYXNpbmcgPT0gIm91dCI6CiAgICAgICAgICAgICAgICB0ID0gMSAtICgxIC0gdCkgKiAoMSAtIHQpCiAgICAgICAgICAgIGVsaWYgZWFzaW5nID09ICJpbl9vdXQiOgogICAgICAgICAgICAgICAgdCA9IHQgKiB0ICogKDMgLSAyICogdCkgICMgc21vb3Roc3RlcAogICAgICAgICAgICBzZWxmLmFuZ2xlKHN0YXJ0ICsgKHRhcmdldCAtIHN0YXJ0KSAqIHQpCiAgICAgICAgICAgIHRpbWUuc2xlZXBfbXMoZHVyYXRpb25fbXMgLy8gc3RlcHMpCgogICAgZGVmIGRldGFjaChzZWxmKToKICAgICAgICAiIiJTdG9wIGhvbGRpbmcgdG9ycXVlIChpZGxlKSDigJQgcXVlbGxzIGJ1enogYXQgYW4gZW5kIHN0b3AuIiIiCiAgICAgICAgc2VsZi5fcHdtLmR1dHlfdTE2KDApCgogICAgZGVmIGRlaW5pdChzZWxmKToKICAgICAgICAiIiJSZWxlYXNlIHRoZSBQV00gcGVyaXBoZXJhbC4iIiIKICAgICAgICBzZWxmLl9wd20uZGVpbml0KCkK","sts3215-bus-servo/sts_servo.py":"IiIiRmVldGVjaCBTVFMgLyBTQ1Mgc2VyaWFsIGJ1cyBzZXJ2b3MgKFNUUzMyMTUgYW5kIGZyaWVuZHMpIGZvciBNaWNyb1B5dGhvbi4KClRhbGtzIHRvIHRoZSBzZXJ2b3MgdGhyb3VnaCBhIGhhbGYtZHVwbGV4IGJ1cyBhZGFwdGVyIHN1Y2ggYXMgdGhlIFdhdmVzaGFyZQpCdXMgU2Vydm8gQWRhcHRlciAoQSkgKGp1bXBlciBvbiBBLCBVQVJUKS4gV2lyZSB0aGUgYm9hcmQncyBUWCB0byB0aGUKYWRhcHRlcidzIFJYLCBSWCB0byBUWCwgYW5kIEdORCB0byBHTkQuIFRoZSBzZXJ2b3MgZGVmYXVsdCB0byBJRCAxIGF0CjEsMDAwLDAwMCBiYXVkLgoKICAgIGZyb20gbWFjaGluZSBpbXBvcnQgVUFSVCwgUGluCiAgICBmcm9tIHN0c19zZXJ2byBpbXBvcnQgU2Vydm9CdXMsIFNUUzMyMTUKCiAgICBidXMgPSBTZXJ2b0J1cyhVQVJUKDAsIHR4PVBpbigwKSwgcng9UGluKDEpKSkgICAjIHNldHMgMSBNYnBzIGZvciB5b3UKICAgIHByaW50KGJ1cy5zY2FuKCkpICAgICAgICAgICAgICAjIElEcyB0aGF0IGFuc3dlciwgZS5nLiBbMV0KCiAgICBzZXJ2byA9IFNUUzMyMTUoYnVzLCAxKQogICAgc2Vydm8ucGluZygpICAgICAgICAgICAgICAgICAgICMgVHJ1ZSB3aGVuIGl0IGFuc3dlcnMKICAgIHNlcnZvLm1vdmVfdG8oMjA0OCkgICAgICAgICAgICAjIGNlbnRyZSAoMC00MDk1IGlzIG9uZSB0dXJuKQogICAgcHJpbnQoc2Vydm8ucG9zaXRpb24oKSkKCiAgICBidXMuc2V0X2lkKDEsIDcpICAgICAgICAgICAgICAgIyBnaXZlIHRoZSBzZXJ2byBvbiBJRCAxIHRoZSBuZXcgSUQgNwoKU2V0IElEcyB3aXRoIE9ORSBzZXJ2byBvbiB0aGUgYnVzOiBldmVyeSBzZXJ2byBzaGlwcyBhcyBJRCAxLCBzbyB0d28gbmV3CnNlcnZvcyB3b3VsZCBib3RoIGFuc3dlciB0byBpdC4gYFNUUzMyMTUodWFydCwgaWQpYCBhbHNvIHdvcmtzIHdpdGggYSBwbGFpbgpVQVJUOiBpdCBtYWtlcyB0aGUgYnVzIGZvciB5b3UuCgpTcGVha3MgdGhlIHNhbWUgcHJvdG9jb2wgYXMgRmVldGVjaCdzIFNDU2Vydm8gU0RLIChzY3NlcnZvX3Nkaywgd2hpY2ggcnVucyBvbgphIGNvbXB1dGVyLCBub3QgYSBib2FyZCkuIFNUUyByZWdpc3RlcnMgYXJlIGxpdHRsZS1lbmRpYW47IFNDUy1zZXJpZXMgc2Vydm9zCihTQ1MwMDA5LCBTQ1MxNSkgYXJlIGJpZy1lbmRpYW46IHBhc3MgYGJpZ19lbmRpYW49VHJ1ZWAgdG8gU2Vydm9CdXMuCgpNSVQgbGljZW5jZS4gUGFydCBvZiBTbmFraWUgKGh0dHBzOi8vc25ha2llLm9yZykuCiIiIgoKaW1wb3J0IHRpbWUKCnRyeToKICAgIGZyb20gbWljcm9weXRob24gaW1wb3J0IGNvbnN0CmV4Y2VwdCBJbXBvcnRFcnJvcjogICMgQ1B5dGhvbiwgZm9yIHRlc3RzCiAgICBkZWYgY29uc3QoeCk6CiAgICAgICAgcmV0dXJuIHgKCl9fdmVyc2lvbl9fID0gIjEuMC4wIgoKQlJPQURDQVNUID0gY29uc3QoMHhGRSkKCiMgSW5zdHJ1Y3Rpb25zClBJTkcgPSBjb25zdCgweDAxKQpSRUFEID0gY29uc3QoMHgwMikKV1JJVEUgPSBjb25zdCgweDAzKQpSRUdfV1JJVEUgPSBjb25zdCgweDA0KQpBQ1RJT04gPSBjb25zdCgweDA1KQpTWU5DX1dSSVRFID0gY29uc3QoMHg4MykKCiMgU1RTIChTTVNfU1RTKSBjb250cm9sIHRhYmxlCkFERFJfSUQgPSBjb25zdCg1KQpBRERSX0JBVUQgPSBjb25zdCg2KQpBRERSX01JTl9BTkdMRSA9IGNvbnN0KDkpCkFERFJfTUFYX0FOR0xFID0gY29uc3QoMTEpCkFERFJfT0ZGU0VUID0gY29uc3QoMzEpCkFERFJfTU9ERSA9IGNvbnN0KDMzKQpBRERSX1RPUlFVRSA9IGNvbnN0KDQwKQpBRERSX0FDQyA9IGNvbnN0KDQxKQpBRERSX0dPQUxfUE9TSVRJT04gPSBjb25zdCg0MikKQUREUl9HT0FMX1RJTUUgPSBjb25zdCg0NCkKQUREUl9HT0FMX1NQRUVEID0gY29uc3QoNDYpCkFERFJfTE9DSyA9IGNvbnN0KDU1KQpBRERSX1BPU0lUSU9OID0gY29uc3QoNTYpCkFERFJfU1BFRUQgPSBjb25zdCg1OCkKQUREUl9MT0FEID0gY29uc3QoNjApCkFERFJfVk9MVEFHRSA9IGNvbnN0KDYyKQpBRERSX1RFTVBFUkFUVVJFID0gY29uc3QoNjMpCkFERFJfTU9WSU5HID0gY29uc3QoNjYpCkFERFJfQ1VSUkVOVCA9IGNvbnN0KDY5KQoKIyBTdGF0dXMgZXJyb3IgYml0cwpfRVJST1JTID0gKAogICAgKDB4MDEsICJ2b2x0YWdlIiksCiAgICAoMHgwMiwgImFuZ2xlIHNlbnNvciIpLAogICAgKDB4MDQsICJvdmVyaGVhdCIpLAogICAgKDB4MDgsICJvdmVyY3VycmVudCIpLAogICAgKDB4MjAsICJvdmVybG9hZCIpLAopCgojIEJhdWQtcmF0ZSByZWdpc3RlciB2YWx1ZXMKQkFVRF9SQVRFUyA9IHsKICAgIDEwMDAwMDA6IDAsCiAgICA1MDAwMDA6IDEsCiAgICAyNTAwMDA6IDIsCiAgICAxMjgwMDA6IDMsCiAgICAxMTUyMDA6IDQsCiAgICA3NjgwMDogNSwKICAgIDU3NjAwOiA2LAogICAgMzg0MDA6IDcsCn0KCgpjbGFzcyBTZXJ2b0Vycm9yKEV4Y2VwdGlvbik6CiAgICAiIiJBIHNlcnZvIGRpZG4ndCBhbnN3ZXIsIG9yIGFuc3dlcmVkIHdpdGggYSBiYWQgcGFja2V0LiIiIgoKCmRlZiBfY2hlY2tzdW0oYm9keSk6CiAgICByZXR1cm4gKH5zdW0oYm9keSkpICYgMHhGRgoKCmRlZiBfc2lnbmVkKHZhbHVlLCBzaWduX2JpdCk6CiAgICAiIiJGZWV0ZWNoIHNpZ24tbWFnbml0dWRlIC0+IGludCAoYml0IDE1IGZvciBwb3NpdGlvbi9zcGVlZCwgYml0IDEwIGZvciBsb2FkKS4iIiIKICAgIGlmIHZhbHVlICYgKDEgPDwgc2lnbl9iaXQpOgogICAgICAgIHJldHVybiAtKHZhbHVlICYgKCgxIDw8IHNpZ25fYml0KSAtIDEpKQogICAgcmV0dXJuIHZhbHVlCgoKZGVmIF91bnNpZ25lZCh2YWx1ZSwgc2lnbl9iaXQpOgogICAgIiIiaW50IC0+IEZlZXRlY2ggc2lnbi1tYWduaXR1ZGUuIiIiCiAgICBpZiB2YWx1ZSA8IDA6CiAgICAgICAgcmV0dXJuICgoLXZhbHVlKSAmICgoMSA8PCBzaWduX2JpdCkgLSAxKSkgfCAoMSA8PCBzaWduX2JpdCkKICAgIHJldHVybiB2YWx1ZSAmICgoMSA8PCBzaWduX2JpdCkgLSAxKQoKCmRlZiBfdGlja3NfbXMoKToKICAgIHRyeToKICAgICAgICByZXR1cm4gdGltZS50aWNrc19tcygpCiAgICBleGNlcHQgQXR0cmlidXRlRXJyb3I6ICAjIENQeXRob24KICAgICAgICByZXR1cm4gaW50KHRpbWUubW9ub3RvbmljKCkgKiAxMDAwKQoKCmRlZiBfdGlja3NfZGlmZihhLCBiKToKICAgIHRyeToKICAgICAgICByZXR1cm4gdGltZS50aWNrc19kaWZmKGEsIGIpCiAgICBleGNlcHQgQXR0cmlidXRlRXJyb3I6CiAgICAgICAgcmV0dXJuIGEgLSBiCgoKZGVmIF9zbGVlcF9tcyhtcyk6CiAgICB0cnk6CiAgICAgICAgdGltZS5zbGVlcF9tcyhtcykKICAgIGV4Y2VwdCBBdHRyaWJ1dGVFcnJvcjoKICAgICAgICB0aW1lLnNsZWVwKG1zIC8gMTAwMCkKCgpjbGFzcyBTZXJ2b0J1czoKICAgICIiIk9uZSBzZXJpYWwgYnVzIG9mIEZlZXRlY2ggc2Vydm9zLgoKICAgIHVhcnQ6ICAgICAgIGEgbWFjaGluZS5VQVJULCBvciBhIFVBUlQgbnVtYmVyICh0aGVuIHBhc3MgdHg9IGFuZCByeD0pLgogICAgYmF1ZHJhdGU6ICAgdGhlIHNlcnZvcycgYmF1ZCByYXRlIChTVFMzMjE1IGRlZmF1bHQgMSwwMDAsMDAwKS4gVGhlIFVBUlQgaXMKICAgICAgICAgICAgICAgIHN3aXRjaGVkIHRvIGl0OyBwYXNzIE5vbmUgdG8gbGVhdmUgdGhlIFVBUlQgYXMgaXQgaXMuCiAgICB0aW1lb3V0X21zOiBob3cgbG9uZyB0byB3YWl0IGZvciBhbiBhbnN3ZXIuCiAgICByZXBvcnQ6ICAgICB0ZWxsIFNuYWtpZSB3aGVyZSBlYWNoIHNlcnZvIGlzIHNlbnQsIHNvIHRoZSByb2JvdCBpbiBCdWlsZAogICAgICAgICAgICAgICAgbW92ZXMgd2l0aCB5b3VyIGNvZGUgKG9uZSBzaG9ydCBsaW5lIHBlciBtb3ZlLCBoaWRkZW4gZnJvbSB0aGUKICAgICAgICAgICAgICAgIGNvbnNvbGUpLiBQYXNzIEZhbHNlIHRvIHN3aXRjaCBpdCBvZmYuCiAgICAiIiIKCiAgICBkZWYgX19pbml0X18oc2VsZiwgdWFydCwgYmF1ZHJhdGU9MTAwMDAwMCwgdHg9Tm9uZSwgcng9Tm9uZSwgdGltZW91dF9tcz0yMCwgYmlnX2VuZGlhbj1GYWxzZSwgcmVwb3J0PVRydWUpOgogICAgICAgIGlmIGlzaW5zdGFuY2UodWFydCwgaW50KToKICAgICAgICAgICAgZnJvbSBtYWNoaW5lIGltcG9ydCBVQVJULCBQaW4KCiAgICAgICAgICAgIGt3ID0geyJiYXVkcmF0ZSI6IGJhdWRyYXRlIG9yIDEwMDAwMDB9CiAgICAgICAgICAgIGlmIHR4IGlzIG5vdCBOb25lOgogICAgICAgICAgICAgICAga3dbInR4Il0gPSBQaW4odHgpIGlmIGlzaW5zdGFuY2UodHgsIGludCkgZWxzZSB0eAogICAgICAgICAgICBpZiByeCBpcyBub3QgTm9uZToKICAgICAgICAgICAgICAgIGt3WyJyeCJdID0gUGluKHJ4KSBpZiBpc2luc3RhbmNlKHJ4LCBpbnQpIGVsc2UgcngKICAgICAgICAgICAgdWFydCA9IFVBUlQodWFydCwgKiprdykKICAgICAgICBlbGlmIGJhdWRyYXRlOgogICAgICAgICAgICB0cnk6CiAgICAgICAgICAgICAgICB1YXJ0LmluaXQoYmF1ZHJhdGU9YmF1ZHJhdGUpCiAgICAgICAgICAgIGV4Y2VwdCBFeGNlcHRpb246CiAgICAgICAgICAgICAgICBwYXNzICAjIGEgc3RhbmQtaW4gVUFSVCAodGVzdHMpIG9yIGEgcG9ydCB0aGF0IGNhbid0IGNoYW5nZQogICAgICAgIHNlbGYudWFydCA9IHVhcnQKICAgICAgICBzZWxmLnRpbWVvdXRfbXMgPSB0aW1lb3V0X21zCiAgICAgICAgc2VsZi5iaWdfZW5kaWFuID0gYmlnX2VuZGlhbgogICAgICAgIHNlbGYucmVwb3J0ID0gcmVwb3J0CiAgICAgICAgc2VsZi5fdG9sZCA9IHt9CgogICAgZGVmIF90ZWxsKHNlbGYsIHNlcnZvX2lkLCBwb3NpdGlvbiwgc3RlcHM9NDA5Nik6CiAgICAgICAgIiIiUmVwb3J0IGEgbW92ZSB0byBTbmFraWU6IFNOSyBTRVJWTyBidXM8aWQ+IDxkZWdyZWVzPi4gT25seSB3aGVuIHRoZQogICAgICAgIHdob2xlIGRlZ3JlZSBjaGFuZ2VzLCBzbyBhIHRpZ2h0IGxvb3AgZG9lc24ndCBmbG9vZCB0aGUgc2VyaWFsIGxpbmUuIiIiCiAgICAgICAgaWYgbm90IHNlbGYucmVwb3J0OgogICAgICAgICAgICByZXR1cm4KICAgICAgICBkZWcgPSByb3VuZChwb3NpdGlvbiAqIDM2MCAvIHN0ZXBzKQogICAgICAgIGlmIHNlbGYuX3RvbGQuZ2V0KHNlcnZvX2lkKSAhPSBkZWc6CiAgICAgICAgICAgIHNlbGYuX3RvbGRbc2Vydm9faWRdID0gZGVnCiAgICAgICAgICAgIHByaW50KCJTTksgU0VSVk8gYnVzJWQgJWQiICUgKHNlcnZvX2lkLCBkZWcpKQoKICAgICMgLS0tIHBhY2tldHMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQoKICAgIGRlZiBfZHJhaW4oc2VsZik6CiAgICAgICAgdHJ5OgogICAgICAgICAgICB3aGlsZSBzZWxmLnVhcnQuYW55KCk6CiAgICAgICAgICAgICAgICBzZWxmLnVhcnQucmVhZCgpCiAgICAgICAgZXhjZXB0IEF0dHJpYnV0ZUVycm9yOgogICAgICAgICAgICBwYXNzCgogICAgZGVmIF9zZW5kKHNlbGYsIHNlcnZvX2lkLCBpbnN0cnVjdGlvbiwgcGFyYW1zPWIiIik6CiAgICAgICAgYm9keSA9IGJ5dGVzKChzZXJ2b19pZCwgbGVuKHBhcmFtcykgKyAyLCBpbnN0cnVjdGlvbikpICsgYnl0ZXMocGFyYW1zKQogICAgICAgIHBhY2tldCA9IGIiXHhmZlx4ZmYiICsgYm9keSArIGJ5dGVzKChfY2hlY2tzdW0oYm9keSksKSkKICAgICAgICBzZWxmLl9kcmFpbigpCiAgICAgICAgc2VsZi51YXJ0LndyaXRlKHBhY2tldCkKICAgICAgICB0cnk6CiAgICAgICAgICAgIHNlbGYudWFydC5mbHVzaCgpCiAgICAgICAgZXhjZXB0IEF0dHJpYnV0ZUVycm9yOgogICAgICAgICAgICBwYXNzCiAgICAgICAgcmV0dXJuIHBhY2tldAoKICAgIGRlZiBfcmVhZChzZWxmLCBuLCBkZWFkbGluZSk6CiAgICAgICAgYnVmID0gYiIiCiAgICAgICAgd2hpbGUgbGVuKGJ1ZikgPCBuOgogICAgICAgICAgICBjaHVuayA9IHNlbGYudWFydC5yZWFkKG4gLSBsZW4oYnVmKSkKICAgICAgICAgICAgaWYgY2h1bms6CiAgICAgICAgICAgICAgICBidWYgKz0gY2h1bmsKICAgICAgICAgICAgZWxpZiBfdGlja3NfZGlmZihkZWFkbGluZSwgX3RpY2tzX21zKCkpIDw9IDA6CiAgICAgICAgICAgICAgICBicmVhawogICAgICAgIHJldHVybiBidWYKCiAgICBkZWYgX3JlY2VpdmUoc2VsZiwgc2Vydm9faWQsIHNlbnQpOgogICAgICAgICIiIlJlYWQgb25lIHN0YXR1cyBwYWNrZXQgZnJvbSBzZXJ2b19pZDogKGVycm9yLCBwYXJhbXMpLiBTa2lwcyBhbiBlY2hvCiAgICAgICAgb2Ygb3VyIG93biBwYWNrZXQsIHdoaWNoIHNvbWUgYWRhcHRlcnMgc2VuZCBiYWNrLiIiIgogICAgICAgIGRlYWRsaW5lID0gX3RpY2tzX21zKCkgKyBzZWxmLnRpbWVvdXRfbXMKICAgICAgICB3aGlsZSBUcnVlOgogICAgICAgICAgICAjIEZpbmQgdGhlIEZGIEZGIGhlYWRlci4KICAgICAgICAgICAgZ290ID0gMAogICAgICAgICAgICB3aGlsZSBnb3QgPCAyOgogICAgICAgICAgICAgICAgYiA9IHNlbGYuX3JlYWQoMSwgZGVhZGxpbmUpCiAgICAgICAgICAgICAgICBpZiBub3QgYjoKICAgICAgICAgICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJObyBhbnN3ZXIgZnJvbSBzZXJ2byAlZCIgJSBzZXJ2b19pZCkKICAgICAgICAgICAgICAgIGdvdCA9IGdvdCArIDEgaWYgYlswXSA9PSAweEZGIGVsc2UgMAogICAgICAgICAgICBoZWFkID0gc2VsZi5fcmVhZCgyLCBkZWFkbGluZSkKICAgICAgICAgICAgIyBBIHRoaXJkIDB4RkYgaXMgcGFkZGluZzogc2hpZnQgYWxvbmcuCiAgICAgICAgICAgIHdoaWxlIGxlbihoZWFkKSA9PSAyIGFuZCBoZWFkWzBdID09IDB4RkY6CiAgICAgICAgICAgICAgICBoZWFkID0gaGVhZFsxOl0gKyBzZWxmLl9yZWFkKDEsIGRlYWRsaW5lKQogICAgICAgICAgICBpZiBsZW4oaGVhZCkgPCAyOgogICAgICAgICAgICAgICAgcmFpc2UgU2Vydm9FcnJvcigiTm8gYW5zd2VyIGZyb20gc2Vydm8gJWQiICUgc2Vydm9faWQpCiAgICAgICAgICAgIHNpZCwgbGVuZ3RoID0gaGVhZFswXSwgaGVhZFsxXQogICAgICAgICAgICByZXN0ID0gc2VsZi5fcmVhZChsZW5ndGgsIGRlYWRsaW5lKQogICAgICAgICAgICBpZiBsZW4ocmVzdCkgPCBsZW5ndGggb3IgbGVuZ3RoIDwgMjoKICAgICAgICAgICAgICAgIHJhaXNlIFNlcnZvRXJyb3IoIlNob3J0IGFuc3dlciBmcm9tIHNlcnZvICVkIiAlIHNlcnZvX2lkKQogICAgICAgICAgICBwYWNrZXQgPSBiIlx4ZmZceGZmIiArIGhlYWQgKyByZXN0CiAgICAgICAgICAgIGlmIHBhY2tldCA9PSBzZW50OgogICAgICAgICAgICAgICAgY29udGludWUgICMgb3VyIG93biBlY2hvCiAgICAgICAgICAgIGlmIF9jaGVja3N1bShoZWFkICsgcmVzdFs6LTFdKSAhPSByZXN0Wy0xXToKICAgICAgICAgICAgICAgIHJhaXNlIFNlcnZvRXJyb3IoIkJhZCBjaGVja3N1bSBmcm9tIHNlcnZvICVkIiAlIHNlcnZvX2lkKQogICAgICAgICAgICBpZiBzZXJ2b19pZCAhPSBCUk9BRENBU1QgYW5kIHNpZCAhPSBzZXJ2b19pZDoKICAgICAgICAgICAgICAgIGNvbnRpbnVlICAjIHNvbWVvbmUgZWxzZSdzIGFuc3dlcgogICAgICAgICAgICByZXR1cm4gc2lkLCByZXN0WzBdLCByZXN0WzE6LTFdCgogICAgZGVmIHRyYW5zYWN0KHNlbGYsIHNlcnZvX2lkLCBpbnN0cnVjdGlvbiwgcGFyYW1zPWIiIik6CiAgICAgICAgIiIiU2VuZCBvbmUgaW5zdHJ1Y3Rpb24gYW5kIHJldHVybiAoaWQsIGVycm9yX2JpdHMsIHBhcmFtcykgZnJvbSB0aGUgYW5zd2VyLiIiIgogICAgICAgIHNlbnQgPSBzZWxmLl9zZW5kKHNlcnZvX2lkLCBpbnN0cnVjdGlvbiwgcGFyYW1zKQogICAgICAgIHJldHVybiBzZWxmLl9yZWNlaXZlKHNlcnZvX2lkLCBzZW50KQoKICAgICMgLS0tIHJlZ2lzdGVycyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQoKICAgIGRlZiBfd29yZChzZWxmLCBsb19oaSk6CiAgICAgICAgaWYgc2VsZi5iaWdfZW5kaWFuOgogICAgICAgICAgICByZXR1cm4gKGxvX2hpWzBdIDw8IDgpIHwgbG9faGlbMV0KICAgICAgICByZXR1cm4gbG9faGlbMF0gfCAobG9faGlbMV0gPDwgOCkKCiAgICBkZWYgX2J5dGVzKHNlbGYsIHZhbHVlKToKICAgICAgICB2YWx1ZSAmPSAweEZGRkYKICAgICAgICBpZiBzZWxmLmJpZ19lbmRpYW46CiAgICAgICAgICAgIHJldHVybiBieXRlcygodmFsdWUgPj4gOCwgdmFsdWUgJiAweEZGKSkKICAgICAgICByZXR1cm4gYnl0ZXMoKHZhbHVlICYgMHhGRiwgdmFsdWUgPj4gOCkpCgogICAgZGVmIHJlYWQoc2VsZiwgc2Vydm9faWQsIGFkZHJlc3MsIGxlbmd0aCk6CiAgICAgICAgIiIiUmVhZCBgbGVuZ3RoYCBieXRlcyBmcm9tIGEgc2Vydm8ncyBjb250cm9sIHRhYmxlLiIiIgogICAgICAgIF8sIGVyciwgZGF0YSA9IHNlbGYudHJhbnNhY3Qoc2Vydm9faWQsIFJFQUQsIGJ5dGVzKChhZGRyZXNzLCBsZW5ndGgpKSkKICAgICAgICBpZiBsZW4oZGF0YSkgIT0gbGVuZ3RoOgogICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJTZXJ2byAlZCBzZW50ICVkIGJ5dGVzLCBub3QgJWQiICUgKHNlcnZvX2lkLCBsZW4oZGF0YSksIGxlbmd0aCkpCiAgICAgICAgc2VsZi5sYXN0X2Vycm9yID0gZXJyCiAgICAgICAgcmV0dXJuIGRhdGEKCiAgICBkZWYgcmVhZF9ieXRlKHNlbGYsIHNlcnZvX2lkLCBhZGRyZXNzKToKICAgICAgICByZXR1cm4gc2VsZi5yZWFkKHNlcnZvX2lkLCBhZGRyZXNzLCAxKVswXQoKICAgIGRlZiByZWFkX3dvcmQoc2VsZiwgc2Vydm9faWQsIGFkZHJlc3MpOgogICAgICAgIHJldHVybiBzZWxmLl93b3JkKHNlbGYucmVhZChzZXJ2b19pZCwgYWRkcmVzcywgMikpCgogICAgZGVmIHdyaXRlKHNlbGYsIHNlcnZvX2lkLCBhZGRyZXNzLCBkYXRhLCB3YWl0PVRydWUpOgogICAgICAgICIiIldyaXRlIGJ5dGVzIHRvIGEgc2Vydm8ncyBjb250cm9sIHRhYmxlLiBCcm9hZGNhc3Qgd3JpdGVzIGdldCBubyBhbnN3ZXIuIiIiCiAgICAgICAgcGFyYW1zID0gYnl0ZXMoKGFkZHJlc3MsKSkgKyBieXRlcyhkYXRhKQogICAgICAgIGlmIHNlcnZvX2lkID09IEJST0FEQ0FTVCBvciBub3Qgd2FpdDoKICAgICAgICAgICAgc2VsZi5fc2VuZChzZXJ2b19pZCwgV1JJVEUsIHBhcmFtcykKICAgICAgICAgICAgcmV0dXJuIDAKICAgICAgICBfLCBlcnIsIF8gPSBzZWxmLnRyYW5zYWN0KHNlcnZvX2lkLCBXUklURSwgcGFyYW1zKQogICAgICAgIHNlbGYubGFzdF9lcnJvciA9IGVycgogICAgICAgIHJldHVybiBlcnIKCiAgICBkZWYgd3JpdGVfYnl0ZShzZWxmLCBzZXJ2b19pZCwgYWRkcmVzcywgdmFsdWUpOgogICAgICAgIHJldHVybiBzZWxmLndyaXRlKHNlcnZvX2lkLCBhZGRyZXNzLCBieXRlcygodmFsdWUgJiAweEZGLCkpKQoKICAgIGRlZiB3cml0ZV93b3JkKHNlbGYsIHNlcnZvX2lkLCBhZGRyZXNzLCB2YWx1ZSk6CiAgICAgICAgcmV0dXJuIHNlbGYud3JpdGUoc2Vydm9faWQsIGFkZHJlc3MsIHNlbGYuX2J5dGVzKHZhbHVlKSkKCiAgICAjIC0tLSB3aG9sZS1idXMgam9icyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQoKICAgIGRlZiBwaW5nKHNlbGYsIHNlcnZvX2lkKToKICAgICAgICAiIiJUcnVlIHdoZW4gdGhlIHNlcnZvIHdpdGggdGhpcyBJRCBhbnN3ZXJzLiIiIgogICAgICAgIHRyeToKICAgICAgICAgICAgc2VsZi50cmFuc2FjdChzZXJ2b19pZCwgUElORykKICAgICAgICAgICAgcmV0dXJuIFRydWUKICAgICAgICBleGNlcHQgU2Vydm9FcnJvcjoKICAgICAgICAgICAgcmV0dXJuIEZhbHNlCgogICAgZGVmIGZpbmRfb25lKHNlbGYpOgogICAgICAgICIiIlRoZSBJRCBvZiB0aGUgb25lIHNlcnZvIG9uIHRoZSBidXMgKGJyb2FkY2FzdCBwaW5nKSwgb3IgTm9uZS4KICAgICAgICBPbmx5IG1lYW5pbmdmdWwgd2l0aCBhIHNpbmdsZSBzZXJ2byBjb25uZWN0ZWQuIiIiCiAgICAgICAgdHJ5OgogICAgICAgICAgICBzaWQsIF8sIF8gPSBzZWxmLnRyYW5zYWN0KEJST0FEQ0FTVCwgUElORykKICAgICAgICAgICAgcmV0dXJuIHNpZAogICAgICAgIGV4Y2VwdCBTZXJ2b0Vycm9yOgogICAgICAgICAgICByZXR1cm4gTm9uZQoKICAgIGRlZiBzY2FuKHNlbGYsIGlkcz1yYW5nZSgwLCAyNTQpKToKICAgICAgICAiIiJUaGUgSURzIHRoYXQgYW5zd2VyIGEgcGluZywgaW4gb3JkZXIuIENoZWNrcyAwLTI1MyBieSBkZWZhdWx0CiAgICAgICAgKGFib3V0IGEgc2Vjb25kIGF0IDEgTWJwcykuIiIiCiAgICAgICAgcmV0dXJuIFtpIGZvciBpIGluIGlkcyBpZiBzZWxmLnBpbmcoaSldCgogICAgZGVmIHNldF9pZChzZWxmLCBvbGRfaWQsIG5ld19pZCk6CiAgICAgICAgIiIiR2l2ZSB0aGUgc2Vydm8gb24gb2xkX2lkIHRoZSBJRCBuZXdfaWQgKDAtMjUzKSwgc2F2ZWQgaW4gaXRzIEVFUFJPTS4KCiAgICAgICAgQ29ubmVjdCBvbmx5IHRoZSBzZXJ2byB5b3UncmUgY2hhbmdpbmcuIFJhaXNlcyBTZXJ2b0Vycm9yIGlmIG5vIHNlcnZvCiAgICAgICAgYW5zd2VycyBvbiBvbGRfaWQgb3IgYW5vdGhlciBzZXJ2byBhbHJlYWR5IHVzZXMgbmV3X2lkLgogICAgICAgICIiIgogICAgICAgIGlmIG5vdCAwIDw9IG5ld19pZCA8PSAyNTM6CiAgICAgICAgICAgIHJhaXNlIFZhbHVlRXJyb3IoIkEgc2Vydm8gSUQgaXMgMCB0byAyNTMsIG5vdCAlZCIgJSBuZXdfaWQpCiAgICAgICAgaWYgb2xkX2lkID09IG5ld19pZDoKICAgICAgICAgICAgcmV0dXJuCiAgICAgICAgaWYgbm90IHNlbGYucGluZyhvbGRfaWQpOgogICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJObyBzZXJ2byBhbnN3ZXJzIG9uIElEICVkLiBDaGVjayB0aGUgd2lyaW5nLCBwb3dlciBhbmQgYmF1ZCByYXRlLCBvciB0cnkgYnVzLnNjYW4oKSIgJSBvbGRfaWQpCiAgICAgICAgaWYgc2VsZi5waW5nKG5ld19pZCk6CiAgICAgICAgICAgIHJhaXNlIFNlcnZvRXJyb3IoIklEICVkIGlzIGFscmVhZHkgdGFrZW4uIENvbm5lY3Qgb25seSB0aGUgc2Vydm8geW91J3JlIGNoYW5naW5nIiAlIG5ld19pZCkKICAgICAgICBzZWxmLndyaXRlX2J5dGUob2xkX2lkLCBBRERSX0xPQ0ssIDApICAjIHVubG9jayB0aGUgRUVQUk9NCiAgICAgICAgIyBUaGUgc2Vydm8gbWF5IGFuc3dlciB0aGlzIHdyaXRlIGZyb20gZWl0aGVyIElELCBzbyBkb24ndCB3YWl0IGZvciBpdC4KICAgICAgICBzZWxmLndyaXRlKG9sZF9pZCwgQUREUl9JRCwgYnl0ZXMoKG5ld19pZCwpKSwgd2FpdD1GYWxzZSkKICAgICAgICBfc2xlZXBfbXMoMjApCiAgICAgICAgc2VsZi5fZHJhaW4oKQogICAgICAgIHNlbGYud3JpdGVfYnl0ZShuZXdfaWQsIEFERFJfTE9DSywgMSkgICMgbG9jayBpdCBhZ2Fpbiwgc28gaXQgc3RpY2tzCiAgICAgICAgaWYgbm90IHNlbGYucGluZyhuZXdfaWQpOgogICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJUaGUgc2Vydm8gZGlkbid0IGFuc3dlciBvbiBpdHMgbmV3IElEICVkIiAlIG5ld19pZCkKCiAgICBkZWYgc2V0X2JhdWRyYXRlKHNlbGYsIHNlcnZvX2lkLCBiYXVkcmF0ZSk6CiAgICAgICAgIiIiQ2hhbmdlIGEgc2Vydm8ncyBiYXVkIHJhdGUgKHNhdmVkKS4gU3dpdGNoIHRoZSBVQVJUIHRvIG1hdGNoIGFmdGVyLiIiIgogICAgICAgIGlmIGJhdWRyYXRlIG5vdCBpbiBCQVVEX1JBVEVTOgogICAgICAgICAgICByYWlzZSBWYWx1ZUVycm9yKCJVc2Ugb25lIG9mICVzIiAlIHNvcnRlZChCQVVEX1JBVEVTKSkKICAgICAgICBzZWxmLndyaXRlX2J5dGUoc2Vydm9faWQsIEFERFJfTE9DSywgMCkKICAgICAgICBzZWxmLndyaXRlKHNlcnZvX2lkLCBBRERSX0JBVUQsIGJ5dGVzKChCQVVEX1JBVEVTW2JhdWRyYXRlXSwpKSwgd2FpdD1GYWxzZSkKICAgICAgICBfc2xlZXBfbXMoMjApCiAgICAgICAgc2VsZi5fZHJhaW4oKQoKICAgIGRlZiBzeW5jX21vdmUoc2VsZiwgdGFyZ2V0cywgc3BlZWQ9MTUwMCwgYWNjPTUwKToKICAgICAgICAiIiJNb3ZlIHNldmVyYWwgc2Vydm9zIGF0IG9uY2U6IHRhcmdldHMgPSB7aWQ6IHBvc2l0aW9uLCAuLi59LiIiIgogICAgICAgIHBhcmFtcyA9IGJ5dGVhcnJheSgoQUREUl9BQ0MsIDcpKQogICAgICAgIGZvciBzaWQsIHBvcyBpbiB0YXJnZXRzLml0ZW1zKCk6CiAgICAgICAgICAgIHBhcmFtcy5hcHBlbmQoc2lkKQogICAgICAgICAgICBwYXJhbXMuYXBwZW5kKGFjYyAmIDB4RkYpCiAgICAgICAgICAgIHBhcmFtcyArPSBzZWxmLl9ieXRlcyhfdW5zaWduZWQoaW50KHBvcyksIDE1KSkKICAgICAgICAgICAgcGFyYW1zICs9IHNlbGYuX2J5dGVzKDApCiAgICAgICAgICAgIHBhcmFtcyArPSBzZWxmLl9ieXRlcyhfdW5zaWduZWQoaW50KHNwZWVkKSwgMTUpKQogICAgICAgIHNlbGYuX3NlbmQoQlJPQURDQVNULCBTWU5DX1dSSVRFLCBwYXJhbXMpCiAgICAgICAgZm9yIHNpZCwgcG9zIGluIHRhcmdldHMuaXRlbXMoKToKICAgICAgICAgICAgc2VsZi5fdGVsbChzaWQsIGludChwb3MpKQoKCmNsYXNzIFNUUzMyMTU6CiAgICAiIiJPbmUgU1RTLXNlcmllcyBzZXJ2byAoU1RTMzIxNSwgU1QzMjE1LCBTVFMzMDMyLCAuLi4pLgoKICAgIGJ1czogYSBTZXJ2b0J1cywgb3IgYSBtYWNoaW5lLlVBUlQgKGEgU2Vydm9CdXMgaXMgbWFkZSBmb3IgeW91IGF0IDEgTWJwcykuCiAgICAiIiIKCiAgICBTVEVQUyA9IDQwOTYgICMgb25lIHR1cm4KCiAgICBkZWYgX19pbml0X18oc2VsZiwgYnVzLCBzZXJ2b19pZD0xKToKICAgICAgICBpZiBub3QgaXNpbnN0YW5jZShidXMsIFNlcnZvQnVzKToKICAgICAgICAgICAgYnVzID0gU2Vydm9CdXMoYnVzKQogICAgICAgIHNlbGYuYnVzID0gYnVzCiAgICAgICAgc2VsZi5pZCA9IHNlcnZvX2lkCgogICAgZGVmIF9fcmVwcl9fKHNlbGYpOgogICAgICAgIHJldHVybiAiPFNUUzMyMTUgaWQ9JWQ+IiAlIHNlbGYuaWQKCiAgICBkZWYgcGluZyhzZWxmKToKICAgICAgICAiIiJUcnVlIHdoZW4gdGhpcyBzZXJ2byBhbnN3ZXJzLiIiIgogICAgICAgIHJldHVybiBzZWxmLmJ1cy5waW5nKHNlbGYuaWQpCgogICAgZGVmIHBvc2l0aW9uKHNlbGYpOgogICAgICAgICIiIldoZXJlIHRoZSBzZXJ2byBpczogMC00MDk1IHN0ZXBzICgyMDQ4IGlzIHRoZSBjZW50cmUpLiIiIgogICAgICAgIHJldHVybiBfc2lnbmVkKHNlbGYuYnVzLnJlYWRfd29yZChzZWxmLmlkLCBBRERSX1BPU0lUSU9OKSwgMTUpCgogICAgZGVmIGFuZ2xlKHNlbGYpOgogICAgICAgICIiIldoZXJlIHRoZSBzZXJ2byBpcywgaW4gZGVncmVlcyAoMC0zNjAsIDE4MCBhdCB0aGUgY2VudHJlKS4iIiIKICAgICAgICByZXR1cm4gc2VsZi5wb3NpdGlvbigpICogMzYwIC8gc2VsZi5TVEVQUwoKICAgIGRlZiBtb3ZlX3RvKHNlbGYsIHBvc2l0aW9uLCBzcGVlZD0xNTAwLCBhY2M9NTAsIHdhaXQ9RmFsc2UpOgogICAgICAgICIiIkdvIHRvIGEgcG9zaXRpb24sIDAtNDA5NS4gc3BlZWQgaW4gc3RlcHMvcyAoMCA9IGZhc3Rlc3QpLAogICAgICAgIGFjYyAwLTI1NCAoMCA9IG5vIHJhbXApLiB3YWl0PVRydWUgYmxvY2tzIHVudGlsIGl0IHN0b3BzLiIiIgogICAgICAgIGRhdGEgPSBieXRlcygoYWNjICYgMHhGRiwpKSArIHNlbGYuYnVzLl9ieXRlcyhfdW5zaWduZWQoaW50KHBvc2l0aW9uKSwgMTUpKSArIHNlbGYuYnVzLl9ieXRlcygwKSArIHNlbGYuYnVzLl9ieXRlcyhfdW5zaWduZWQoaW50KHNwZWVkKSwgMTUpKQogICAgICAgIHNlbGYuYnVzLndyaXRlKHNlbGYuaWQsIEFERFJfQUNDLCBkYXRhKQogICAgICAgIHNlbGYuYnVzLl90ZWxsKHNlbGYuaWQsIGludChwb3NpdGlvbiksIHNlbGYuU1RFUFMpCiAgICAgICAgaWYgd2FpdDoKICAgICAgICAgICAgc2VsZi53YWl0KCkKCiAgICBkZWYgbW92ZV90b19hbmdsZShzZWxmLCBkZWdyZWVzLCBzcGVlZD0xNTAwLCBhY2M9NTAsIHdhaXQ9RmFsc2UpOgogICAgICAgIHNlbGYubW92ZV90byhyb3VuZChkZWdyZWVzICogc2VsZi5TVEVQUyAvIDM2MCksIHNwZWVkLCBhY2MsIHdhaXQpCgogICAgZGVmIG1vdmluZyhzZWxmKToKICAgICAgICByZXR1cm4gc2VsZi5idXMucmVhZF9ieXRlKHNlbGYuaWQsIEFERFJfTU9WSU5HKSAhPSAwCgogICAgZGVmIHdhaXQoc2VsZiwgdGltZW91dF9tcz01MDAwKToKICAgICAgICAiIiJCbG9jayB1bnRpbCB0aGUgc2Vydm8gc3RvcHMgKG9yIHRpbWVvdXRfbXMgcGFzc2VzKS4iIiIKICAgICAgICBzdGFydCA9IF90aWNrc19tcygpCiAgICAgICAgX3NsZWVwX21zKDIwKQogICAgICAgIHdoaWxlIHNlbGYubW92aW5nKCkgYW5kIF90aWNrc19kaWZmKF90aWNrc19tcygpLCBzdGFydCkgPCB0aW1lb3V0X21zOgogICAgICAgICAgICBfc2xlZXBfbXMoMTApCgogICAgZGVmIHNwZWVkKHNlbGYpOgogICAgICAgICIiIkN1cnJlbnQgc3BlZWQsIHN0ZXBzL3MgKG5lZ2F0aXZlIGlzIHRoZSBvdGhlciB3YXkpLiIiIgogICAgICAgIHJldHVybiBfc2lnbmVkKHNlbGYuYnVzLnJlYWRfd29yZChzZWxmLmlkLCBBRERSX1NQRUVEKSwgMTUpCgogICAgZGVmIGxvYWQoc2VsZik6CiAgICAgICAgIiIiQ3VycmVudCBsb2FkLCAtMTAwMCB0byAxMDAwICgwLjElIG9mIG1heCB0b3JxdWUpLiIiIgogICAgICAgIHJldHVybiBfc2lnbmVkKHNlbGYuYnVzLnJlYWRfd29yZChzZWxmLmlkLCBBRERSX0xPQUQpLCAxMCkKCiAgICBkZWYgdm9sdGFnZShzZWxmKToKICAgICAgICAiIiJTdXBwbHkgdm9sdGFnZSBpbiB2b2x0cy4iIiIKICAgICAgICByZXR1cm4gc2VsZi5idXMucmVhZF9ieXRlKHNlbGYuaWQsIEFERFJfVk9MVEFHRSkgLyAxMAoKICAgIGRlZiB0ZW1wZXJhdHVyZShzZWxmKToKICAgICAgICAiIiJUZW1wZXJhdHVyZSBpbiDCsEMuIiIiCiAgICAgICAgcmV0dXJuIHNlbGYuYnVzLnJlYWRfYnl0ZShzZWxmLmlkLCBBRERSX1RFTVBFUkFUVVJFKQoKICAgIGRlZiBjdXJyZW50KHNlbGYpOgogICAgICAgICIiIkN1cnJlbnQgZHJhdyBpbiBtQSAoNi41IG1BIHBlciBzdGVwKS4iIiIKICAgICAgICByZXR1cm4gX3NpZ25lZChzZWxmLmJ1cy5yZWFkX3dvcmQoc2VsZi5pZCwgQUREUl9DVVJSRU5UKSwgMTUpICogNi41CgogICAgZGVmIHRvcnF1ZShzZWxmLCBvbj1UcnVlKToKICAgICAgICAiIiJIb2xkIHBvc2l0aW9uIChUcnVlKSBvciBnbyBsaW1wIHNvIHlvdSBjYW4gdHVybiBpdCBieSBoYW5kIChGYWxzZSkuIiIiCiAgICAgICAgc2VsZi5idXMud3JpdGVfYnl0ZShzZWxmLmlkLCBBRERSX1RPUlFVRSwgMSBpZiBvbiBlbHNlIDApCgogICAgZGVmIHNldF9pZChzZWxmLCBuZXdfaWQpOgogICAgICAgICIiIkdpdmUgdGhpcyBzZXJ2byBhIG5ldyBJRCAoY29ubmVjdCBvbmx5IHRoaXMgc2Vydm8pLiIiIgogICAgICAgIHNlbGYuYnVzLnNldF9pZChzZWxmLmlkLCBuZXdfaWQpCiAgICAgICAgc2VsZi5pZCA9IG5ld19pZAoKICAgIGRlZiBlcnJvcnMoc2VsZik6CiAgICAgICAgIiIiUGxhaW4gbmFtZXMgZm9yIHRoZSBlcnJvciBiaXRzIGluIHRoZSBzZXJ2bydzIGxhc3QgYW5zd2VyLiIiIgogICAgICAgIGVyciA9IGdldGF0dHIoc2VsZi5idXMsICJsYXN0X2Vycm9yIiwgMCkKICAgICAgICByZXR1cm4gW25hbWUgZm9yIGJpdCwgbmFtZSBpbiBfRVJST1JTIGlmIGVyciAmIGJpdF0KCgojIEZlZXRlY2gncyBTREsgbmFtZSwgc28gY29kZSB3cml0dGVuIGFnYWluc3QgaXQgcmVhZHMgbmF0dXJhbGx5IGhlcmUgdG9vLgpTTVNfU1RTID0gU1RTMzIxNQo=","waveshare-bus-servo-adapter/sts_servo.py":"IiIiRmVldGVjaCBTVFMgLyBTQ1Mgc2VyaWFsIGJ1cyBzZXJ2b3MgKFNUUzMyMTUgYW5kIGZyaWVuZHMpIGZvciBNaWNyb1B5dGhvbi4KClRhbGtzIHRvIHRoZSBzZXJ2b3MgdGhyb3VnaCBhIGhhbGYtZHVwbGV4IGJ1cyBhZGFwdGVyIHN1Y2ggYXMgdGhlIFdhdmVzaGFyZQpCdXMgU2Vydm8gQWRhcHRlciAoQSkgKGp1bXBlciBvbiBBLCBVQVJUKS4gV2lyZSB0aGUgYm9hcmQncyBUWCB0byB0aGUKYWRhcHRlcidzIFJYLCBSWCB0byBUWCwgYW5kIEdORCB0byBHTkQuIFRoZSBzZXJ2b3MgZGVmYXVsdCB0byBJRCAxIGF0CjEsMDAwLDAwMCBiYXVkLgoKICAgIGZyb20gbWFjaGluZSBpbXBvcnQgVUFSVCwgUGluCiAgICBmcm9tIHN0c19zZXJ2byBpbXBvcnQgU2Vydm9CdXMsIFNUUzMyMTUKCiAgICBidXMgPSBTZXJ2b0J1cyhVQVJUKDAsIHR4PVBpbigwKSwgcng9UGluKDEpKSkgICAjIHNldHMgMSBNYnBzIGZvciB5b3UKICAgIHByaW50KGJ1cy5zY2FuKCkpICAgICAgICAgICAgICAjIElEcyB0aGF0IGFuc3dlciwgZS5nLiBbMV0KCiAgICBzZXJ2byA9IFNUUzMyMTUoYnVzLCAxKQogICAgc2Vydm8ucGluZygpICAgICAgICAgICAgICAgICAgICMgVHJ1ZSB3aGVuIGl0IGFuc3dlcnMKICAgIHNlcnZvLm1vdmVfdG8oMjA0OCkgICAgICAgICAgICAjIGNlbnRyZSAoMC00MDk1IGlzIG9uZSB0dXJuKQogICAgcHJpbnQoc2Vydm8ucG9zaXRpb24oKSkKCiAgICBidXMuc2V0X2lkKDEsIDcpICAgICAgICAgICAgICAgIyBnaXZlIHRoZSBzZXJ2byBvbiBJRCAxIHRoZSBuZXcgSUQgNwoKU2V0IElEcyB3aXRoIE9ORSBzZXJ2byBvbiB0aGUgYnVzOiBldmVyeSBzZXJ2byBzaGlwcyBhcyBJRCAxLCBzbyB0d28gbmV3CnNlcnZvcyB3b3VsZCBib3RoIGFuc3dlciB0byBpdC4gYFNUUzMyMTUodWFydCwgaWQpYCBhbHNvIHdvcmtzIHdpdGggYSBwbGFpbgpVQVJUOiBpdCBtYWtlcyB0aGUgYnVzIGZvciB5b3UuCgpTcGVha3MgdGhlIHNhbWUgcHJvdG9jb2wgYXMgRmVldGVjaCdzIFNDU2Vydm8gU0RLIChzY3NlcnZvX3Nkaywgd2hpY2ggcnVucyBvbgphIGNvbXB1dGVyLCBub3QgYSBib2FyZCkuIFNUUyByZWdpc3RlcnMgYXJlIGxpdHRsZS1lbmRpYW47IFNDUy1zZXJpZXMgc2Vydm9zCihTQ1MwMDA5LCBTQ1MxNSkgYXJlIGJpZy1lbmRpYW46IHBhc3MgYGJpZ19lbmRpYW49VHJ1ZWAgdG8gU2Vydm9CdXMuCgpNSVQgbGljZW5jZS4gUGFydCBvZiBTbmFraWUgKGh0dHBzOi8vc25ha2llLm9yZykuCiIiIgoKaW1wb3J0IHRpbWUKCnRyeToKICAgIGZyb20gbWljcm9weXRob24gaW1wb3J0IGNvbnN0CmV4Y2VwdCBJbXBvcnRFcnJvcjogICMgQ1B5dGhvbiwgZm9yIHRlc3RzCiAgICBkZWYgY29uc3QoeCk6CiAgICAgICAgcmV0dXJuIHgKCl9fdmVyc2lvbl9fID0gIjEuMC4wIgoKQlJPQURDQVNUID0gY29uc3QoMHhGRSkKCiMgSW5zdHJ1Y3Rpb25zClBJTkcgPSBjb25zdCgweDAxKQpSRUFEID0gY29uc3QoMHgwMikKV1JJVEUgPSBjb25zdCgweDAzKQpSRUdfV1JJVEUgPSBjb25zdCgweDA0KQpBQ1RJT04gPSBjb25zdCgweDA1KQpTWU5DX1dSSVRFID0gY29uc3QoMHg4MykKCiMgU1RTIChTTVNfU1RTKSBjb250cm9sIHRhYmxlCkFERFJfSUQgPSBjb25zdCg1KQpBRERSX0JBVUQgPSBjb25zdCg2KQpBRERSX01JTl9BTkdMRSA9IGNvbnN0KDkpCkFERFJfTUFYX0FOR0xFID0gY29uc3QoMTEpCkFERFJfT0ZGU0VUID0gY29uc3QoMzEpCkFERFJfTU9ERSA9IGNvbnN0KDMzKQpBRERSX1RPUlFVRSA9IGNvbnN0KDQwKQpBRERSX0FDQyA9IGNvbnN0KDQxKQpBRERSX0dPQUxfUE9TSVRJT04gPSBjb25zdCg0MikKQUREUl9HT0FMX1RJTUUgPSBjb25zdCg0NCkKQUREUl9HT0FMX1NQRUVEID0gY29uc3QoNDYpCkFERFJfTE9DSyA9IGNvbnN0KDU1KQpBRERSX1BPU0lUSU9OID0gY29uc3QoNTYpCkFERFJfU1BFRUQgPSBjb25zdCg1OCkKQUREUl9MT0FEID0gY29uc3QoNjApCkFERFJfVk9MVEFHRSA9IGNvbnN0KDYyKQpBRERSX1RFTVBFUkFUVVJFID0gY29uc3QoNjMpCkFERFJfTU9WSU5HID0gY29uc3QoNjYpCkFERFJfQ1VSUkVOVCA9IGNvbnN0KDY5KQoKIyBTdGF0dXMgZXJyb3IgYml0cwpfRVJST1JTID0gKAogICAgKDB4MDEsICJ2b2x0YWdlIiksCiAgICAoMHgwMiwgImFuZ2xlIHNlbnNvciIpLAogICAgKDB4MDQsICJvdmVyaGVhdCIpLAogICAgKDB4MDgsICJvdmVyY3VycmVudCIpLAogICAgKDB4MjAsICJvdmVybG9hZCIpLAopCgojIEJhdWQtcmF0ZSByZWdpc3RlciB2YWx1ZXMKQkFVRF9SQVRFUyA9IHsKICAgIDEwMDAwMDA6IDAsCiAgICA1MDAwMDA6IDEsCiAgICAyNTAwMDA6IDIsCiAgICAxMjgwMDA6IDMsCiAgICAxMTUyMDA6IDQsCiAgICA3NjgwMDogNSwKICAgIDU3NjAwOiA2LAogICAgMzg0MDA6IDcsCn0KCgpjbGFzcyBTZXJ2b0Vycm9yKEV4Y2VwdGlvbik6CiAgICAiIiJBIHNlcnZvIGRpZG4ndCBhbnN3ZXIsIG9yIGFuc3dlcmVkIHdpdGggYSBiYWQgcGFja2V0LiIiIgoKCmRlZiBfY2hlY2tzdW0oYm9keSk6CiAgICByZXR1cm4gKH5zdW0oYm9keSkpICYgMHhGRgoKCmRlZiBfc2lnbmVkKHZhbHVlLCBzaWduX2JpdCk6CiAgICAiIiJGZWV0ZWNoIHNpZ24tbWFnbml0dWRlIC0+IGludCAoYml0IDE1IGZvciBwb3NpdGlvbi9zcGVlZCwgYml0IDEwIGZvciBsb2FkKS4iIiIKICAgIGlmIHZhbHVlICYgKDEgPDwgc2lnbl9iaXQpOgogICAgICAgIHJldHVybiAtKHZhbHVlICYgKCgxIDw8IHNpZ25fYml0KSAtIDEpKQogICAgcmV0dXJuIHZhbHVlCgoKZGVmIF91bnNpZ25lZCh2YWx1ZSwgc2lnbl9iaXQpOgogICAgIiIiaW50IC0+IEZlZXRlY2ggc2lnbi1tYWduaXR1ZGUuIiIiCiAgICBpZiB2YWx1ZSA8IDA6CiAgICAgICAgcmV0dXJuICgoLXZhbHVlKSAmICgoMSA8PCBzaWduX2JpdCkgLSAxKSkgfCAoMSA8PCBzaWduX2JpdCkKICAgIHJldHVybiB2YWx1ZSAmICgoMSA8PCBzaWduX2JpdCkgLSAxKQoKCmRlZiBfdGlja3NfbXMoKToKICAgIHRyeToKICAgICAgICByZXR1cm4gdGltZS50aWNrc19tcygpCiAgICBleGNlcHQgQXR0cmlidXRlRXJyb3I6ICAjIENQeXRob24KICAgICAgICByZXR1cm4gaW50KHRpbWUubW9ub3RvbmljKCkgKiAxMDAwKQoKCmRlZiBfdGlja3NfZGlmZihhLCBiKToKICAgIHRyeToKICAgICAgICByZXR1cm4gdGltZS50aWNrc19kaWZmKGEsIGIpCiAgICBleGNlcHQgQXR0cmlidXRlRXJyb3I6CiAgICAgICAgcmV0dXJuIGEgLSBiCgoKZGVmIF9zbGVlcF9tcyhtcyk6CiAgICB0cnk6CiAgICAgICAgdGltZS5zbGVlcF9tcyhtcykKICAgIGV4Y2VwdCBBdHRyaWJ1dGVFcnJvcjoKICAgICAgICB0aW1lLnNsZWVwKG1zIC8gMTAwMCkKCgpjbGFzcyBTZXJ2b0J1czoKICAgICIiIk9uZSBzZXJpYWwgYnVzIG9mIEZlZXRlY2ggc2Vydm9zLgoKICAgIHVhcnQ6ICAgICAgIGEgbWFjaGluZS5VQVJULCBvciBhIFVBUlQgbnVtYmVyICh0aGVuIHBhc3MgdHg9IGFuZCByeD0pLgogICAgYmF1ZHJhdGU6ICAgdGhlIHNlcnZvcycgYmF1ZCByYXRlIChTVFMzMjE1IGRlZmF1bHQgMSwwMDAsMDAwKS4gVGhlIFVBUlQgaXMKICAgICAgICAgICAgICAgIHN3aXRjaGVkIHRvIGl0OyBwYXNzIE5vbmUgdG8gbGVhdmUgdGhlIFVBUlQgYXMgaXQgaXMuCiAgICB0aW1lb3V0X21zOiBob3cgbG9uZyB0byB3YWl0IGZvciBhbiBhbnN3ZXIuCiAgICByZXBvcnQ6ICAgICB0ZWxsIFNuYWtpZSB3aGVyZSBlYWNoIHNlcnZvIGlzIHNlbnQsIHNvIHRoZSByb2JvdCBpbiBCdWlsZAogICAgICAgICAgICAgICAgbW92ZXMgd2l0aCB5b3VyIGNvZGUgKG9uZSBzaG9ydCBsaW5lIHBlciBtb3ZlLCBoaWRkZW4gZnJvbSB0aGUKICAgICAgICAgICAgICAgIGNvbnNvbGUpLiBQYXNzIEZhbHNlIHRvIHN3aXRjaCBpdCBvZmYuCiAgICAiIiIKCiAgICBkZWYgX19pbml0X18oc2VsZiwgdWFydCwgYmF1ZHJhdGU9MTAwMDAwMCwgdHg9Tm9uZSwgcng9Tm9uZSwgdGltZW91dF9tcz0yMCwgYmlnX2VuZGlhbj1GYWxzZSwgcmVwb3J0PVRydWUpOgogICAgICAgIGlmIGlzaW5zdGFuY2UodWFydCwgaW50KToKICAgICAgICAgICAgZnJvbSBtYWNoaW5lIGltcG9ydCBVQVJULCBQaW4KCiAgICAgICAgICAgIGt3ID0geyJiYXVkcmF0ZSI6IGJhdWRyYXRlIG9yIDEwMDAwMDB9CiAgICAgICAgICAgIGlmIHR4IGlzIG5vdCBOb25lOgogICAgICAgICAgICAgICAga3dbInR4Il0gPSBQaW4odHgpIGlmIGlzaW5zdGFuY2UodHgsIGludCkgZWxzZSB0eAogICAgICAgICAgICBpZiByeCBpcyBub3QgTm9uZToKICAgICAgICAgICAgICAgIGt3WyJyeCJdID0gUGluKHJ4KSBpZiBpc2luc3RhbmNlKHJ4LCBpbnQpIGVsc2UgcngKICAgICAgICAgICAgdWFydCA9IFVBUlQodWFydCwgKiprdykKICAgICAgICBlbGlmIGJhdWRyYXRlOgogICAgICAgICAgICB0cnk6CiAgICAgICAgICAgICAgICB1YXJ0LmluaXQoYmF1ZHJhdGU9YmF1ZHJhdGUpCiAgICAgICAgICAgIGV4Y2VwdCBFeGNlcHRpb246CiAgICAgICAgICAgICAgICBwYXNzICAjIGEgc3RhbmQtaW4gVUFSVCAodGVzdHMpIG9yIGEgcG9ydCB0aGF0IGNhbid0IGNoYW5nZQogICAgICAgIHNlbGYudWFydCA9IHVhcnQKICAgICAgICBzZWxmLnRpbWVvdXRfbXMgPSB0aW1lb3V0X21zCiAgICAgICAgc2VsZi5iaWdfZW5kaWFuID0gYmlnX2VuZGlhbgogICAgICAgIHNlbGYucmVwb3J0ID0gcmVwb3J0CiAgICAgICAgc2VsZi5fdG9sZCA9IHt9CgogICAgZGVmIF90ZWxsKHNlbGYsIHNlcnZvX2lkLCBwb3NpdGlvbiwgc3RlcHM9NDA5Nik6CiAgICAgICAgIiIiUmVwb3J0IGEgbW92ZSB0byBTbmFraWU6IFNOSyBTRVJWTyBidXM8aWQ+IDxkZWdyZWVzPi4gT25seSB3aGVuIHRoZQogICAgICAgIHdob2xlIGRlZ3JlZSBjaGFuZ2VzLCBzbyBhIHRpZ2h0IGxvb3AgZG9lc24ndCBmbG9vZCB0aGUgc2VyaWFsIGxpbmUuIiIiCiAgICAgICAgaWYgbm90IHNlbGYucmVwb3J0OgogICAgICAgICAgICByZXR1cm4KICAgICAgICBkZWcgPSByb3VuZChwb3NpdGlvbiAqIDM2MCAvIHN0ZXBzKQogICAgICAgIGlmIHNlbGYuX3RvbGQuZ2V0KHNlcnZvX2lkKSAhPSBkZWc6CiAgICAgICAgICAgIHNlbGYuX3RvbGRbc2Vydm9faWRdID0gZGVnCiAgICAgICAgICAgIHByaW50KCJTTksgU0VSVk8gYnVzJWQgJWQiICUgKHNlcnZvX2lkLCBkZWcpKQoKICAgICMgLS0tIHBhY2tldHMgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQoKICAgIGRlZiBfZHJhaW4oc2VsZik6CiAgICAgICAgdHJ5OgogICAgICAgICAgICB3aGlsZSBzZWxmLnVhcnQuYW55KCk6CiAgICAgICAgICAgICAgICBzZWxmLnVhcnQucmVhZCgpCiAgICAgICAgZXhjZXB0IEF0dHJpYnV0ZUVycm9yOgogICAgICAgICAgICBwYXNzCgogICAgZGVmIF9zZW5kKHNlbGYsIHNlcnZvX2lkLCBpbnN0cnVjdGlvbiwgcGFyYW1zPWIiIik6CiAgICAgICAgYm9keSA9IGJ5dGVzKChzZXJ2b19pZCwgbGVuKHBhcmFtcykgKyAyLCBpbnN0cnVjdGlvbikpICsgYnl0ZXMocGFyYW1zKQogICAgICAgIHBhY2tldCA9IGIiXHhmZlx4ZmYiICsgYm9keSArIGJ5dGVzKChfY2hlY2tzdW0oYm9keSksKSkKICAgICAgICBzZWxmLl9kcmFpbigpCiAgICAgICAgc2VsZi51YXJ0LndyaXRlKHBhY2tldCkKICAgICAgICB0cnk6CiAgICAgICAgICAgIHNlbGYudWFydC5mbHVzaCgpCiAgICAgICAgZXhjZXB0IEF0dHJpYnV0ZUVycm9yOgogICAgICAgICAgICBwYXNzCiAgICAgICAgcmV0dXJuIHBhY2tldAoKICAgIGRlZiBfcmVhZChzZWxmLCBuLCBkZWFkbGluZSk6CiAgICAgICAgYnVmID0gYiIiCiAgICAgICAgd2hpbGUgbGVuKGJ1ZikgPCBuOgogICAgICAgICAgICBjaHVuayA9IHNlbGYudWFydC5yZWFkKG4gLSBsZW4oYnVmKSkKICAgICAgICAgICAgaWYgY2h1bms6CiAgICAgICAgICAgICAgICBidWYgKz0gY2h1bmsKICAgICAgICAgICAgZWxpZiBfdGlja3NfZGlmZihkZWFkbGluZSwgX3RpY2tzX21zKCkpIDw9IDA6CiAgICAgICAgICAgICAgICBicmVhawogICAgICAgIHJldHVybiBidWYKCiAgICBkZWYgX3JlY2VpdmUoc2VsZiwgc2Vydm9faWQsIHNlbnQpOgogICAgICAgICIiIlJlYWQgb25lIHN0YXR1cyBwYWNrZXQgZnJvbSBzZXJ2b19pZDogKGVycm9yLCBwYXJhbXMpLiBTa2lwcyBhbiBlY2hvCiAgICAgICAgb2Ygb3VyIG93biBwYWNrZXQsIHdoaWNoIHNvbWUgYWRhcHRlcnMgc2VuZCBiYWNrLiIiIgogICAgICAgIGRlYWRsaW5lID0gX3RpY2tzX21zKCkgKyBzZWxmLnRpbWVvdXRfbXMKICAgICAgICB3aGlsZSBUcnVlOgogICAgICAgICAgICAjIEZpbmQgdGhlIEZGIEZGIGhlYWRlci4KICAgICAgICAgICAgZ290ID0gMAogICAgICAgICAgICB3aGlsZSBnb3QgPCAyOgogICAgICAgICAgICAgICAgYiA9IHNlbGYuX3JlYWQoMSwgZGVhZGxpbmUpCiAgICAgICAgICAgICAgICBpZiBub3QgYjoKICAgICAgICAgICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJObyBhbnN3ZXIgZnJvbSBzZXJ2byAlZCIgJSBzZXJ2b19pZCkKICAgICAgICAgICAgICAgIGdvdCA9IGdvdCArIDEgaWYgYlswXSA9PSAweEZGIGVsc2UgMAogICAgICAgICAgICBoZWFkID0gc2VsZi5fcmVhZCgyLCBkZWFkbGluZSkKICAgICAgICAgICAgIyBBIHRoaXJkIDB4RkYgaXMgcGFkZGluZzogc2hpZnQgYWxvbmcuCiAgICAgICAgICAgIHdoaWxlIGxlbihoZWFkKSA9PSAyIGFuZCBoZWFkWzBdID09IDB4RkY6CiAgICAgICAgICAgICAgICBoZWFkID0gaGVhZFsxOl0gKyBzZWxmLl9yZWFkKDEsIGRlYWRsaW5lKQogICAgICAgICAgICBpZiBsZW4oaGVhZCkgPCAyOgogICAgICAgICAgICAgICAgcmFpc2UgU2Vydm9FcnJvcigiTm8gYW5zd2VyIGZyb20gc2Vydm8gJWQiICUgc2Vydm9faWQpCiAgICAgICAgICAgIHNpZCwgbGVuZ3RoID0gaGVhZFswXSwgaGVhZFsxXQogICAgICAgICAgICByZXN0ID0gc2VsZi5fcmVhZChsZW5ndGgsIGRlYWRsaW5lKQogICAgICAgICAgICBpZiBsZW4ocmVzdCkgPCBsZW5ndGggb3IgbGVuZ3RoIDwgMjoKICAgICAgICAgICAgICAgIHJhaXNlIFNlcnZvRXJyb3IoIlNob3J0IGFuc3dlciBmcm9tIHNlcnZvICVkIiAlIHNlcnZvX2lkKQogICAgICAgICAgICBwYWNrZXQgPSBiIlx4ZmZceGZmIiArIGhlYWQgKyByZXN0CiAgICAgICAgICAgIGlmIHBhY2tldCA9PSBzZW50OgogICAgICAgICAgICAgICAgY29udGludWUgICMgb3VyIG93biBlY2hvCiAgICAgICAgICAgIGlmIF9jaGVja3N1bShoZWFkICsgcmVzdFs6LTFdKSAhPSByZXN0Wy0xXToKICAgICAgICAgICAgICAgIHJhaXNlIFNlcnZvRXJyb3IoIkJhZCBjaGVja3N1bSBmcm9tIHNlcnZvICVkIiAlIHNlcnZvX2lkKQogICAgICAgICAgICBpZiBzZXJ2b19pZCAhPSBCUk9BRENBU1QgYW5kIHNpZCAhPSBzZXJ2b19pZDoKICAgICAgICAgICAgICAgIGNvbnRpbnVlICAjIHNvbWVvbmUgZWxzZSdzIGFuc3dlcgogICAgICAgICAgICByZXR1cm4gc2lkLCByZXN0WzBdLCByZXN0WzE6LTFdCgogICAgZGVmIHRyYW5zYWN0KHNlbGYsIHNlcnZvX2lkLCBpbnN0cnVjdGlvbiwgcGFyYW1zPWIiIik6CiAgICAgICAgIiIiU2VuZCBvbmUgaW5zdHJ1Y3Rpb24gYW5kIHJldHVybiAoaWQsIGVycm9yX2JpdHMsIHBhcmFtcykgZnJvbSB0aGUgYW5zd2VyLiIiIgogICAgICAgIHNlbnQgPSBzZWxmLl9zZW5kKHNlcnZvX2lkLCBpbnN0cnVjdGlvbiwgcGFyYW1zKQogICAgICAgIHJldHVybiBzZWxmLl9yZWNlaXZlKHNlcnZvX2lkLCBzZW50KQoKICAgICMgLS0tIHJlZ2lzdGVycyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQoKICAgIGRlZiBfd29yZChzZWxmLCBsb19oaSk6CiAgICAgICAgaWYgc2VsZi5iaWdfZW5kaWFuOgogICAgICAgICAgICByZXR1cm4gKGxvX2hpWzBdIDw8IDgpIHwgbG9faGlbMV0KICAgICAgICByZXR1cm4gbG9faGlbMF0gfCAobG9faGlbMV0gPDwgOCkKCiAgICBkZWYgX2J5dGVzKHNlbGYsIHZhbHVlKToKICAgICAgICB2YWx1ZSAmPSAweEZGRkYKICAgICAgICBpZiBzZWxmLmJpZ19lbmRpYW46CiAgICAgICAgICAgIHJldHVybiBieXRlcygodmFsdWUgPj4gOCwgdmFsdWUgJiAweEZGKSkKICAgICAgICByZXR1cm4gYnl0ZXMoKHZhbHVlICYgMHhGRiwgdmFsdWUgPj4gOCkpCgogICAgZGVmIHJlYWQoc2VsZiwgc2Vydm9faWQsIGFkZHJlc3MsIGxlbmd0aCk6CiAgICAgICAgIiIiUmVhZCBgbGVuZ3RoYCBieXRlcyBmcm9tIGEgc2Vydm8ncyBjb250cm9sIHRhYmxlLiIiIgogICAgICAgIF8sIGVyciwgZGF0YSA9IHNlbGYudHJhbnNhY3Qoc2Vydm9faWQsIFJFQUQsIGJ5dGVzKChhZGRyZXNzLCBsZW5ndGgpKSkKICAgICAgICBpZiBsZW4oZGF0YSkgIT0gbGVuZ3RoOgogICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJTZXJ2byAlZCBzZW50ICVkIGJ5dGVzLCBub3QgJWQiICUgKHNlcnZvX2lkLCBsZW4oZGF0YSksIGxlbmd0aCkpCiAgICAgICAgc2VsZi5sYXN0X2Vycm9yID0gZXJyCiAgICAgICAgcmV0dXJuIGRhdGEKCiAgICBkZWYgcmVhZF9ieXRlKHNlbGYsIHNlcnZvX2lkLCBhZGRyZXNzKToKICAgICAgICByZXR1cm4gc2VsZi5yZWFkKHNlcnZvX2lkLCBhZGRyZXNzLCAxKVswXQoKICAgIGRlZiByZWFkX3dvcmQoc2VsZiwgc2Vydm9faWQsIGFkZHJlc3MpOgogICAgICAgIHJldHVybiBzZWxmLl93b3JkKHNlbGYucmVhZChzZXJ2b19pZCwgYWRkcmVzcywgMikpCgogICAgZGVmIHdyaXRlKHNlbGYsIHNlcnZvX2lkLCBhZGRyZXNzLCBkYXRhLCB3YWl0PVRydWUpOgogICAgICAgICIiIldyaXRlIGJ5dGVzIHRvIGEgc2Vydm8ncyBjb250cm9sIHRhYmxlLiBCcm9hZGNhc3Qgd3JpdGVzIGdldCBubyBhbnN3ZXIuIiIiCiAgICAgICAgcGFyYW1zID0gYnl0ZXMoKGFkZHJlc3MsKSkgKyBieXRlcyhkYXRhKQogICAgICAgIGlmIHNlcnZvX2lkID09IEJST0FEQ0FTVCBvciBub3Qgd2FpdDoKICAgICAgICAgICAgc2VsZi5fc2VuZChzZXJ2b19pZCwgV1JJVEUsIHBhcmFtcykKICAgICAgICAgICAgcmV0dXJuIDAKICAgICAgICBfLCBlcnIsIF8gPSBzZWxmLnRyYW5zYWN0KHNlcnZvX2lkLCBXUklURSwgcGFyYW1zKQogICAgICAgIHNlbGYubGFzdF9lcnJvciA9IGVycgogICAgICAgIHJldHVybiBlcnIKCiAgICBkZWYgd3JpdGVfYnl0ZShzZWxmLCBzZXJ2b19pZCwgYWRkcmVzcywgdmFsdWUpOgogICAgICAgIHJldHVybiBzZWxmLndyaXRlKHNlcnZvX2lkLCBhZGRyZXNzLCBieXRlcygodmFsdWUgJiAweEZGLCkpKQoKICAgIGRlZiB3cml0ZV93b3JkKHNlbGYsIHNlcnZvX2lkLCBhZGRyZXNzLCB2YWx1ZSk6CiAgICAgICAgcmV0dXJuIHNlbGYud3JpdGUoc2Vydm9faWQsIGFkZHJlc3MsIHNlbGYuX2J5dGVzKHZhbHVlKSkKCiAgICAjIC0tLSB3aG9sZS1idXMgam9icyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLQoKICAgIGRlZiBwaW5nKHNlbGYsIHNlcnZvX2lkKToKICAgICAgICAiIiJUcnVlIHdoZW4gdGhlIHNlcnZvIHdpdGggdGhpcyBJRCBhbnN3ZXJzLiIiIgogICAgICAgIHRyeToKICAgICAgICAgICAgc2VsZi50cmFuc2FjdChzZXJ2b19pZCwgUElORykKICAgICAgICAgICAgcmV0dXJuIFRydWUKICAgICAgICBleGNlcHQgU2Vydm9FcnJvcjoKICAgICAgICAgICAgcmV0dXJuIEZhbHNlCgogICAgZGVmIGZpbmRfb25lKHNlbGYpOgogICAgICAgICIiIlRoZSBJRCBvZiB0aGUgb25lIHNlcnZvIG9uIHRoZSBidXMgKGJyb2FkY2FzdCBwaW5nKSwgb3IgTm9uZS4KICAgICAgICBPbmx5IG1lYW5pbmdmdWwgd2l0aCBhIHNpbmdsZSBzZXJ2byBjb25uZWN0ZWQuIiIiCiAgICAgICAgdHJ5OgogICAgICAgICAgICBzaWQsIF8sIF8gPSBzZWxmLnRyYW5zYWN0KEJST0FEQ0FTVCwgUElORykKICAgICAgICAgICAgcmV0dXJuIHNpZAogICAgICAgIGV4Y2VwdCBTZXJ2b0Vycm9yOgogICAgICAgICAgICByZXR1cm4gTm9uZQoKICAgIGRlZiBzY2FuKHNlbGYsIGlkcz1yYW5nZSgwLCAyNTQpKToKICAgICAgICAiIiJUaGUgSURzIHRoYXQgYW5zd2VyIGEgcGluZywgaW4gb3JkZXIuIENoZWNrcyAwLTI1MyBieSBkZWZhdWx0CiAgICAgICAgKGFib3V0IGEgc2Vjb25kIGF0IDEgTWJwcykuIiIiCiAgICAgICAgcmV0dXJuIFtpIGZvciBpIGluIGlkcyBpZiBzZWxmLnBpbmcoaSldCgogICAgZGVmIHNldF9pZChzZWxmLCBvbGRfaWQsIG5ld19pZCk6CiAgICAgICAgIiIiR2l2ZSB0aGUgc2Vydm8gb24gb2xkX2lkIHRoZSBJRCBuZXdfaWQgKDAtMjUzKSwgc2F2ZWQgaW4gaXRzIEVFUFJPTS4KCiAgICAgICAgQ29ubmVjdCBvbmx5IHRoZSBzZXJ2byB5b3UncmUgY2hhbmdpbmcuIFJhaXNlcyBTZXJ2b0Vycm9yIGlmIG5vIHNlcnZvCiAgICAgICAgYW5zd2VycyBvbiBvbGRfaWQgb3IgYW5vdGhlciBzZXJ2byBhbHJlYWR5IHVzZXMgbmV3X2lkLgogICAgICAgICIiIgogICAgICAgIGlmIG5vdCAwIDw9IG5ld19pZCA8PSAyNTM6CiAgICAgICAgICAgIHJhaXNlIFZhbHVlRXJyb3IoIkEgc2Vydm8gSUQgaXMgMCB0byAyNTMsIG5vdCAlZCIgJSBuZXdfaWQpCiAgICAgICAgaWYgb2xkX2lkID09IG5ld19pZDoKICAgICAgICAgICAgcmV0dXJuCiAgICAgICAgaWYgbm90IHNlbGYucGluZyhvbGRfaWQpOgogICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJObyBzZXJ2byBhbnN3ZXJzIG9uIElEICVkLiBDaGVjayB0aGUgd2lyaW5nLCBwb3dlciBhbmQgYmF1ZCByYXRlLCBvciB0cnkgYnVzLnNjYW4oKSIgJSBvbGRfaWQpCiAgICAgICAgaWYgc2VsZi5waW5nKG5ld19pZCk6CiAgICAgICAgICAgIHJhaXNlIFNlcnZvRXJyb3IoIklEICVkIGlzIGFscmVhZHkgdGFrZW4uIENvbm5lY3Qgb25seSB0aGUgc2Vydm8geW91J3JlIGNoYW5naW5nIiAlIG5ld19pZCkKICAgICAgICBzZWxmLndyaXRlX2J5dGUob2xkX2lkLCBBRERSX0xPQ0ssIDApICAjIHVubG9jayB0aGUgRUVQUk9NCiAgICAgICAgIyBUaGUgc2Vydm8gbWF5IGFuc3dlciB0aGlzIHdyaXRlIGZyb20gZWl0aGVyIElELCBzbyBkb24ndCB3YWl0IGZvciBpdC4KICAgICAgICBzZWxmLndyaXRlKG9sZF9pZCwgQUREUl9JRCwgYnl0ZXMoKG5ld19pZCwpKSwgd2FpdD1GYWxzZSkKICAgICAgICBfc2xlZXBfbXMoMjApCiAgICAgICAgc2VsZi5fZHJhaW4oKQogICAgICAgIHNlbGYud3JpdGVfYnl0ZShuZXdfaWQsIEFERFJfTE9DSywgMSkgICMgbG9jayBpdCBhZ2Fpbiwgc28gaXQgc3RpY2tzCiAgICAgICAgaWYgbm90IHNlbGYucGluZyhuZXdfaWQpOgogICAgICAgICAgICByYWlzZSBTZXJ2b0Vycm9yKCJUaGUgc2Vydm8gZGlkbid0IGFuc3dlciBvbiBpdHMgbmV3IElEICVkIiAlIG5ld19pZCkKCiAgICBkZWYgc2V0X2JhdWRyYXRlKHNlbGYsIHNlcnZvX2lkLCBiYXVkcmF0ZSk6CiAgICAgICAgIiIiQ2hhbmdlIGEgc2Vydm8ncyBiYXVkIHJhdGUgKHNhdmVkKS4gU3dpdGNoIHRoZSBVQVJUIHRvIG1hdGNoIGFmdGVyLiIiIgogICAgICAgIGlmIGJhdWRyYXRlIG5vdCBpbiBCQVVEX1JBVEVTOgogICAgICAgICAgICByYWlzZSBWYWx1ZUVycm9yKCJVc2Ugb25lIG9mICVzIiAlIHNvcnRlZChCQVVEX1JBVEVTKSkKICAgICAgICBzZWxmLndyaXRlX2J5dGUoc2Vydm9faWQsIEFERFJfTE9DSywgMCkKICAgICAgICBzZWxmLndyaXRlKHNlcnZvX2lkLCBBRERSX0JBVUQsIGJ5dGVzKChCQVVEX1JBVEVTW2JhdWRyYXRlXSwpKSwgd2FpdD1GYWxzZSkKICAgICAgICBfc2xlZXBfbXMoMjApCiAgICAgICAgc2VsZi5fZHJhaW4oKQoKICAgIGRlZiBzeW5jX21vdmUoc2VsZiwgdGFyZ2V0cywgc3BlZWQ9MTUwMCwgYWNjPTUwKToKICAgICAgICAiIiJNb3ZlIHNldmVyYWwgc2Vydm9zIGF0IG9uY2U6IHRhcmdldHMgPSB7aWQ6IHBvc2l0aW9uLCAuLi59LiIiIgogICAgICAgIHBhcmFtcyA9IGJ5dGVhcnJheSgoQUREUl9BQ0MsIDcpKQogICAgICAgIGZvciBzaWQsIHBvcyBpbiB0YXJnZXRzLml0ZW1zKCk6CiAgICAgICAgICAgIHBhcmFtcy5hcHBlbmQoc2lkKQogICAgICAgICAgICBwYXJhbXMuYXBwZW5kKGFjYyAmIDB4RkYpCiAgICAgICAgICAgIHBhcmFtcyArPSBzZWxmLl9ieXRlcyhfdW5zaWduZWQoaW50KHBvcyksIDE1KSkKICAgICAgICAgICAgcGFyYW1zICs9IHNlbGYuX2J5dGVzKDApCiAgICAgICAgICAgIHBhcmFtcyArPSBzZWxmLl9ieXRlcyhfdW5zaWduZWQoaW50KHNwZWVkKSwgMTUpKQogICAgICAgIHNlbGYuX3NlbmQoQlJPQURDQVNULCBTWU5DX1dSSVRFLCBwYXJhbXMpCiAgICAgICAgZm9yIHNpZCwgcG9zIGluIHRhcmdldHMuaXRlbXMoKToKICAgICAgICAgICAgc2VsZi5fdGVsbChzaWQsIGludChwb3MpKQoKCmNsYXNzIFNUUzMyMTU6CiAgICAiIiJPbmUgU1RTLXNlcmllcyBzZXJ2byAoU1RTMzIxNSwgU1QzMjE1LCBTVFMzMDMyLCAuLi4pLgoKICAgIGJ1czogYSBTZXJ2b0J1cywgb3IgYSBtYWNoaW5lLlVBUlQgKGEgU2Vydm9CdXMgaXMgbWFkZSBmb3IgeW91IGF0IDEgTWJwcykuCiAgICAiIiIKCiAgICBTVEVQUyA9IDQwOTYgICMgb25lIHR1cm4KCiAgICBkZWYgX19pbml0X18oc2VsZiwgYnVzLCBzZXJ2b19pZD0xKToKICAgICAgICBpZiBub3QgaXNpbnN0YW5jZShidXMsIFNlcnZvQnVzKToKICAgICAgICAgICAgYnVzID0gU2Vydm9CdXMoYnVzKQogICAgICAgIHNlbGYuYnVzID0gYnVzCiAgICAgICAgc2VsZi5pZCA9IHNlcnZvX2lkCgogICAgZGVmIF9fcmVwcl9fKHNlbGYpOgogICAgICAgIHJldHVybiAiPFNUUzMyMTUgaWQ9JWQ+IiAlIHNlbGYuaWQKCiAgICBkZWYgcGluZyhzZWxmKToKICAgICAgICAiIiJUcnVlIHdoZW4gdGhpcyBzZXJ2byBhbnN3ZXJzLiIiIgogICAgICAgIHJldHVybiBzZWxmLmJ1cy5waW5nKHNlbGYuaWQpCgogICAgZGVmIHBvc2l0aW9uKHNlbGYpOgogICAgICAgICIiIldoZXJlIHRoZSBzZXJ2byBpczogMC00MDk1IHN0ZXBzICgyMDQ4IGlzIHRoZSBjZW50cmUpLiIiIgogICAgICAgIHJldHVybiBfc2lnbmVkKHNlbGYuYnVzLnJlYWRfd29yZChzZWxmLmlkLCBBRERSX1BPU0lUSU9OKSwgMTUpCgogICAgZGVmIGFuZ2xlKHNlbGYpOgogICAgICAgICIiIldoZXJlIHRoZSBzZXJ2byBpcywgaW4gZGVncmVlcyAoMC0zNjAsIDE4MCBhdCB0aGUgY2VudHJlKS4iIiIKICAgICAgICByZXR1cm4gc2VsZi5wb3NpdGlvbigpICogMzYwIC8gc2VsZi5TVEVQUwoKICAgIGRlZiBtb3ZlX3RvKHNlbGYsIHBvc2l0aW9uLCBzcGVlZD0xNTAwLCBhY2M9NTAsIHdhaXQ9RmFsc2UpOgogICAgICAgICIiIkdvIHRvIGEgcG9zaXRpb24sIDAtNDA5NS4gc3BlZWQgaW4gc3RlcHMvcyAoMCA9IGZhc3Rlc3QpLAogICAgICAgIGFjYyAwLTI1NCAoMCA9IG5vIHJhbXApLiB3YWl0PVRydWUgYmxvY2tzIHVudGlsIGl0IHN0b3BzLiIiIgogICAgICAgIGRhdGEgPSBieXRlcygoYWNjICYgMHhGRiwpKSArIHNlbGYuYnVzLl9ieXRlcyhfdW5zaWduZWQoaW50KHBvc2l0aW9uKSwgMTUpKSArIHNlbGYuYnVzLl9ieXRlcygwKSArIHNlbGYuYnVzLl9ieXRlcyhfdW5zaWduZWQoaW50KHNwZWVkKSwgMTUpKQogICAgICAgIHNlbGYuYnVzLndyaXRlKHNlbGYuaWQsIEFERFJfQUNDLCBkYXRhKQogICAgICAgIHNlbGYuYnVzLl90ZWxsKHNlbGYuaWQsIGludChwb3NpdGlvbiksIHNlbGYuU1RFUFMpCiAgICAgICAgaWYgd2FpdDoKICAgICAgICAgICAgc2VsZi53YWl0KCkKCiAgICBkZWYgbW92ZV90b19hbmdsZShzZWxmLCBkZWdyZWVzLCBzcGVlZD0xNTAwLCBhY2M9NTAsIHdhaXQ9RmFsc2UpOgogICAgICAgIHNlbGYubW92ZV90byhyb3VuZChkZWdyZWVzICogc2VsZi5TVEVQUyAvIDM2MCksIHNwZWVkLCBhY2MsIHdhaXQpCgogICAgZGVmIG1vdmluZyhzZWxmKToKICAgICAgICByZXR1cm4gc2VsZi5idXMucmVhZF9ieXRlKHNlbGYuaWQsIEFERFJfTU9WSU5HKSAhPSAwCgogICAgZGVmIHdhaXQoc2VsZiwgdGltZW91dF9tcz01MDAwKToKICAgICAgICAiIiJCbG9jayB1bnRpbCB0aGUgc2Vydm8gc3RvcHMgKG9yIHRpbWVvdXRfbXMgcGFzc2VzKS4iIiIKICAgICAgICBzdGFydCA9IF90aWNrc19tcygpCiAgICAgICAgX3NsZWVwX21zKDIwKQogICAgICAgIHdoaWxlIHNlbGYubW92aW5nKCkgYW5kIF90aWNrc19kaWZmKF90aWNrc19tcygpLCBzdGFydCkgPCB0aW1lb3V0X21zOgogICAgICAgICAgICBfc2xlZXBfbXMoMTApCgogICAgZGVmIHNwZWVkKHNlbGYpOgogICAgICAgICIiIkN1cnJlbnQgc3BlZWQsIHN0ZXBzL3MgKG5lZ2F0aXZlIGlzIHRoZSBvdGhlciB3YXkpLiIiIgogICAgICAgIHJldHVybiBfc2lnbmVkKHNlbGYuYnVzLnJlYWRfd29yZChzZWxmLmlkLCBBRERSX1NQRUVEKSwgMTUpCgogICAgZGVmIGxvYWQoc2VsZik6CiAgICAgICAgIiIiQ3VycmVudCBsb2FkLCAtMTAwMCB0byAxMDAwICgwLjElIG9mIG1heCB0b3JxdWUpLiIiIgogICAgICAgIHJldHVybiBfc2lnbmVkKHNlbGYuYnVzLnJlYWRfd29yZChzZWxmLmlkLCBBRERSX0xPQUQpLCAxMCkKCiAgICBkZWYgdm9sdGFnZShzZWxmKToKICAgICAgICAiIiJTdXBwbHkgdm9sdGFnZSBpbiB2b2x0cy4iIiIKICAgICAgICByZXR1cm4gc2VsZi5idXMucmVhZF9ieXRlKHNlbGYuaWQsIEFERFJfVk9MVEFHRSkgLyAxMAoKICAgIGRlZiB0ZW1wZXJhdHVyZShzZWxmKToKICAgICAgICAiIiJUZW1wZXJhdHVyZSBpbiDCsEMuIiIiCiAgICAgICAgcmV0dXJuIHNlbGYuYnVzLnJlYWRfYnl0ZShzZWxmLmlkLCBBRERSX1RFTVBFUkFUVVJFKQoKICAgIGRlZiBjdXJyZW50KHNlbGYpOgogICAgICAgICIiIkN1cnJlbnQgZHJhdyBpbiBtQSAoNi41IG1BIHBlciBzdGVwKS4iIiIKICAgICAgICByZXR1cm4gX3NpZ25lZChzZWxmLmJ1cy5yZWFkX3dvcmQoc2VsZi5pZCwgQUREUl9DVVJSRU5UKSwgMTUpICogNi41CgogICAgZGVmIHRvcnF1ZShzZWxmLCBvbj1UcnVlKToKICAgICAgICAiIiJIb2xkIHBvc2l0aW9uIChUcnVlKSBvciBnbyBsaW1wIHNvIHlvdSBjYW4gdHVybiBpdCBieSBoYW5kIChGYWxzZSkuIiIiCiAgICAgICAgc2VsZi5idXMud3JpdGVfYnl0ZShzZWxmLmlkLCBBRERSX1RPUlFVRSwgMSBpZiBvbiBlbHNlIDApCgogICAgZGVmIHNldF9pZChzZWxmLCBuZXdfaWQpOgogICAgICAgICIiIkdpdmUgdGhpcyBzZXJ2byBhIG5ldyBJRCAoY29ubmVjdCBvbmx5IHRoaXMgc2Vydm8pLiIiIgogICAgICAgIHNlbGYuYnVzLnNldF9pZChzZWxmLmlkLCBuZXdfaWQpCiAgICAgICAgc2VsZi5pZCA9IG5ld19pZAoKICAgIGRlZiBlcnJvcnMoc2VsZik6CiAgICAgICAgIiIiUGxhaW4gbmFtZXMgZm9yIHRoZSBlcnJvciBiaXRzIGluIHRoZSBzZXJ2bydzIGxhc3QgYW5zd2VyLiIiIgogICAgICAgIGVyciA9IGdldGF0dHIoc2VsZi5idXMsICJsYXN0X2Vycm9yIiwgMCkKICAgICAgICByZXR1cm4gW25hbWUgZm9yIGJpdCwgbmFtZSBpbiBfRVJST1JTIGlmIGVyciAmIGJpdF0KCgojIEZlZXRlY2gncyBTREsgbmFtZSwgc28gY29kZSB3cml0dGVuIGFnYWluc3QgaXQgcmVhZHMgbmF0dXJhbGx5IGhlcmUgdG9vLgpTTVNfU1RTID0gU1RTMzIxNQo="},di={"9v-battery":"178d5539e952fddc626766a9e345730e7f77822d74b9f5856109135d5d010b9b","adafruit-feather-esp32-v2":"01c04601f49958b740a2c2846e7af259e87debd121bbf71a4466d1b68076dffb","adafruit-feather-esp32s3":"588e0f31a22b2c02873e06fce725cb05c93447715db3f121fb1f5462e69d3f44","adafruit-feather-nrf52840":"de843c47f4d790c48b0b0a84770be9eef135398ab645ad31728895527b843315","adafruit-feather-rp2040":"18bcb639129f18cbc681fa34e70ee75403234ae345134055b817b267891ce545","adafruit-itsybitsy-rp2040":"9ea6de2bade4f822dfb4ad360c6dbfcc94f453107108d8e173b34a0ba18c9018","adafruit-qt-py-rp2040":"676b634e97fcb27138291aa42332a2ff0c7d458af775600546a439443a433647","arduino-nano-esp32":"7153d5d89bb1576062821b9c0de68ba800f308031d244971970ee9b3a9482b18","battery-18650":"db87baa4c85882061366fe0b1f219924a7b15beac51898dd974f4a323c5b9942","battery-9v":"867c5911d96de9208ca5b0d1bba07a3f9da763e433b60d9476675ff20401abd8","battery-aa-4":"8f327920a0a7696d8177130d0000c5573af6c49ca3e21fcafe25c3db65620f29","battery-coin-cr2032":"7f3b5d3e11293a0971d8c479a1ce3b56b753a4ebb09d0d24e829ca5fc2b28888","battery-holder-18650-2s":"55b2e3cc9c9464fb252180d4f685a27e5461a10d1e71597dae0bbe6077ebc834","battery-lipo-1s":"d99b266c86a52263c842491ea4cbd1733c6e623e2d561148fe182ec669468fdf","battery-lipo-2s":"08679c056e0caff045b6297dfda1b7905dc6451bdf30d48a500ec6d2a3876a70","bench-psu":"6e0941ac07983533354c875e56f85b83fa149faaca6a219761483391c0d70b4c",bme280:"3f412209e004ac9895326fee8b4c4f5e96f666a1bade0d95605cca6f57339d46","bms-2s":"7236f84ab87b1a5fed5eee076a2a7e79cafbfa93a0a6a4afc3e7039eb4b2a15e",bno055:"0110820e5ccc4e22bc3c37e66a5079d109c2558ffacb5cdd208bb74b6d1d4f8f","breadboard-400":"5ad431059ed18ca432056193426d2a947a14d4f2ec2bffd06b755b88b77b7913","buck-5v":"18869057bad28e6aa4860c0e312a9f9edd26397d1ef92464c12b967dbf53051d","cytron-maker-pi-rp2040":"ac9062e1c298e52814532d5ddb13869f98a5c9e93755f4e9805375d822d389b5","dupont-1":"63486f53327df733b0a79c7d6cc2441d766e214fe586a898e1de62c002dd0778","dupont-3":"052de515ce29a3003e5540b13c989bafcaa51f68806fa1c6f5b26753e335f74f","esp32-12f":"b19fed08cf3923d674be03c99511246177104a661c1381a1b3bc2168b90c67f1","esp32-devkit":"e6bbd4531b277e035627dca248b463c874b59d8180112f91d41b1047f29a2a67","grove-6axis-lsm6ds3":"3ebf3d31577c4b4429ae29944594dd98614854867a9fd802ebe6253c0b42db32","grove-button":"e8534d3ed4d020c3377d3bcbc2e9b712fe8b0ed7b039e31cf2930bcebf646696","grove-buzzer":"9372cac1cd48e2f4c2e9491570bb1d219ef68ac7f153c88884cb3eb00519d390","grove-i2c-motor-tb6612":"81cf16237beddda88342a8dc1e23e06c17902bb50871702c442aedf3871eb394","grove-led-bar":"6daf3a740cd92817d2d8aae38a4116c0fcfea728ab180a5226d0c62cfa41ca3f","grove-red-led":"63300e73cf08e7ea766ab516ff8c3bd2277039f845d0966cdff72f11daee582c","grove-ultrasonic-ranger":"48dc637cbe9d2939557b614b9c6accf70cfe57066c945802ee79b184aa77a9a7","hc-sr04":"cd814bb1297b665bcd474bd5f8ea5267e94035a09c25212ad8fdd2192f87fe73",icm20948:"83baba940ba5d15318d0e3aa22c81ae411c0e1efde0433d1bc9d9bf76810b59f","jst-ph-2":"cdfd3928a12538e466e05102521b76461170e9df19a137abb0369a51902cee06","jst-sh-4":"5b789a2cd87d51fcb98a663e5d110b576e9bbfbc7643ccc59bbf832ce7a93d2c","jst-xh-2":"3962c26077d15b9033d17e90d4343e95fcb23b289f1810b773114c41ed89a6a7","jst-xh-3":"3c5047a28e6cfdfd0de43e1104f858bd2bc86bb11f687f9ddd9374b7de5c54da","jst-xh-4":"2d3b4a5a1160616f17600bfdd4bf1c8fa0c87619417c7fc63507c228aeb6831b","mighty-fx":"de5d9e7d1c5b47581521e373d6d706343de7fc98351c33a3d29df7da140c1708","modulino-buttons":"bbff972a0de83d486e3f54adc4897924d92383b0ea86f1be8cf162a7bfa8815a","modulino-buzzer":"632f7576fafc6d976163afb09608dcc20f5a74d9a433814ea6b639ca0ebe6a42","modulino-distance":"24b71be6a2e5d17728365bf7fba2cec6530a8ad305d1fb954f90d64a62da15f7","modulino-joystick":"c679155d077bd3f753ab355a7b509a32f5a86e02cbbddf6d3f7c44efdb2d7e6b","modulino-knob":"b9845cbbd5897a2318892e2393f6245b1d1f3a6915506c54c41d4341702ff90a","modulino-latch-relay":"afdd03bba8c7fdfaa2da64cba19704c00b307b4f6dc400635bd6799ceed22bd4","modulino-led-matrix":"26b923601f38197b3b1099725e0ca3d133a7c7a4e01cc8d5e7e8be0727017d96","modulino-light":"2e77c35d401d59f37c270852ecd197c25429357e8400f8be93e3756ff6501af0","modulino-motors":"2ac87121ba4f386a4af60468ad8527d5307846c86ad1a2a563cb6a4b1909201d","modulino-movement":"c7ff53ea0f5873ffc141b4c27e8c78a17b3b49a19997561cf2e20f4818422bc0","modulino-pixels":"9dccf14efd56b5388f756b68fe33e011f7aa8e2ea42326b1216374b5b66bac8b","modulino-thermo":"4a506cca89776c6be075331a81a6c713fd9a8085c00806bad1651e8bd8d72c78","modulino-vibro":"4a6d97ad75f73b4557c1c1185324759df6fe8b909c21568b93bb863478c5cf16","molex-5264-3":"4f15500b36b43faadf2a625049ab5a8fb80e3a1ed4d430a3c41eb746cf5c5e17",motor2040:"62146b179e30e5106e2ab449774733b7ececfb99ab7cb8f8da99eaa93c627c5b",mx1508:"c442a9d7b653c3108a5df815dbabcd91ea99695ff30d096965e98d278af4ac17","n20-motor":"8b850d705168d24e2c10bebcb9bb44f3eb634d5fc9a61e2bcd597761fa3d6f08",pca9685:"502a4a878b32e5311a9425dbbee44c83506ec1567666d5ccd71b39df079813aa",pico:"27b106ae5c27ca4d7ace1414fb7fbc79d6df482740ee308e2f7f0f5eb92dd312","pico-carrier-base":"20857a786de398e1ad9557c3d5b47b6e7677e3f606aa3db6cda0f3c5492c7522","pico-w":"8f3aa98bf999f86184b5ae40987f460123aa6f1609b052d4ec2806ac6c46f74c",pico2w:"6e375b79e52aa22219f7831877446ebedaa5524d981f5a7bc03581a5e60abd35","pimoroni-pico-lipo-2":"8fa245d85c8547ed19e763e1e4cf596171cfc598d65431213db9c16cf9d6ddd5","pimoroni-pico-lipo-2-xl-w":"ee36793f4e070364081ffb49eb7a0873e51c743b400aedb06a665873ed2aba36",potentiometer:"483a1c87cc4408f389452765b8349dd8471a27bf5d3a82d5fb3d98a91f1f2175","power-switch":"67d96912326074f4808b39d0b494b4256a9387422d4352efc580480a16019661","raspberry-pi-zero-2w":"e38416724a1930e9b093ea312ee76dc7d712dfa9ff0ed2de72e86363428090e6","rcwl-1601":"7045566e1f18519382765a1b32f3cf022880b9a4703aa468004df66494f4644e","robot-car-chassis-2wd":"2625aa276f1b0e5ec3291162ac91fd1a2c4a2683b17c19b43054d139c22ff35d","seeed-xiao-expansion-base":"ea845f5ebe19a2f21e6bd552c93661a6a958ba2ba2722b4ec5b315f2f91fc884","seeed-xiao-rp2040":"9b4cee337633dd707da8e17b53a529585c08cd9565b9a81dc573e962e7a698d9","seeed-xiao-rp2350":"19d92fa85380763fbc10150967c12217c71853e120390477a011983d009c0791",servo2040:"9f9981eb5e77de09cc0083c35a96d65c7435defafc5ff15b8fd9810e5b696411",sg90:"2dab837bdcf51bddf260df52dd8ad8c0737c45bc7b2feb9d3986d0dba5d005c9","ss-10-microswitch":"f6567bde1081a571c763003541b2304e91280d5b0c9429cf64bc40f27604cc53","sts3215-bus-servo":"1105e2b38c0163a8fd59472eff5d3bdc129f2dba8818773da3dc33698a3cb946","tiny-fx":"fca873f347197556a4c5b696daa49c79288f6cfd2016327735e9bc6d6dd722a1",tiny2350:"016b22a42f515cb079ee6b2943e5681bedce4768426e100c24e0b67b5607199a","tt-motor":"1259747d5dc25dd1e91c6c5fbd36ddf41734f68e767e0fb6582aa56cdc2c4b02","usb-c-charger-2s":"3c973485d53ed93c0746d4a20ab82fe4ebed96a6c786d73c19e731de3124ece1","waveshare-bus-servo-adapter":"de3fa85e789076877068dd7540b6abbc78553cf8c77c409c6a3892e168d24a76"},ye=[{id:"snakie-standard",name:"Standard Parts",description:"The canonical Snakie parts — microcontrollers, sensors, ICs, power and more — kept up to date from github.com/kevinmcaleer/snakie-parts.",author:"Snakie",homepage:"https://github.com/kevinmcaleer/snakie-parts",version:"1.20.5",source:"registry",parts:cn}],Xe="snakie-standard",ci=/^[A-Za-z0-9_-][A-Za-z0-9._-]*(\/[A-Za-z0-9_-][A-Za-z0-9._-]*)?$/;function gi(e,t,n){const i=String(n??"").trim(),a=ci.test(i)&&!i.includes("..");return{bundled:e===Xe&&a,catalogueUrl:(e===Xe||e===at)&&a&&t?nn(t,i):null}}function mi(e,t){const n=String(e??"").split("/").pop()||"the driver file";return t.triedCatalogue?`Snakie's copy of this part is missing ${n}, and it couldn't download it from the parts catalogue. Check you're online, then press Retry install.`:`This part's folder doesn't have ${n}, so there's nothing to copy to the board. Press Show parts, open this part and add ${n} under Drivers, then press Retry install.`}function be(e){return e.replace(/&#(\d+);/g,(t,n)=>String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi,(t,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/&amp;/g,"&")}function M(e){return e&&be(e).replace(/\s+/g," ").trim()||void 0}function _(e,t){const n=e.match(/<meta\b[^>]*>/gi)??[];for(const i of t)for(const a of n){const s=/\b(?:property|name|itemprop)\s*=\s*["']([^"']+)["']/i.exec(a)?.[1];if(!s||s.toLowerCase()!==i)continue;const o=/\bcontent\s*=\s*"([^"]*)"|\bcontent\s*=\s*'([^']*)'/i.exec(a),p=o?.[1]??o?.[2];if(p&&p.trim())return p}}function ui(e,t){const n=/^(.*\S)\s+[|–—-]\s+([^|–—-]{2,40})$/.exec(e);if(!n)return e;const i=n[2].trim();return t&&i.toLowerCase()===t.toLowerCase()||i.split(/\s+/).length<=3?n[1]:e}function hi(e,t){if(e)try{const n=new URL(be(e.trim()),t);return n.protocol==="http:"||n.protocol==="https:"?n.toString():void 0}catch{return}}const yi=[[/adafruit/i,"Adafruit"],[/pimoroni/i,"Pimoroni"],[/sparkfun/i,"SparkFun"],[/seeed/i,"Seeed Studio"],[/raspberrypi|raspberry pi/i,"Raspberry Pi"],[/waveshare/i,"Waveshare"],[/dfrobot/i,"DFRobot"],[/arduino/i,"Arduino"],[/m5stack/i,"M5Stack"],[/cytron/i,"Cytron"]];function bi(e){const t=be(e.replace(/<[^>]+>/g," ")),n=/\b(?:pin\s*-?\s*out|pins|pin names|connections)\s*[:\-–]\s*([^\n.]{3,300})/gi;let i;for(;i=n.exec(t);){const a=i[1].split(/\s*(?:,|\/|;|\||\band\b)\s*/i).map(o=>o.trim()).filter(Boolean);if(a.every(o=>/^[A-Za-z0-9+\-_.]{1,10}$/.test(o))&&a.length>=2&&a.length<=64)return a}}function Ii(e,t){const n=M(_(e,["og:site_name","application-name"])),i=M(_(e,["og:title","twitter:title"]))??M(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(e)?.[1]),a=i?ui(i,n):void 0;let s=M(_(e,["og:description","description","twitter:description"]));if(s&&s.length>240){const c=s.slice(0,240),u=c.lastIndexOf(". ");s=u>60?c.slice(0,u+1):`${c.trimEnd()}…`}const o=hi(_(e,["og:image:secure_url","og:image","og:image:url","twitter:image","twitter:image:src","image"]),t),p=M(_(e,["product:brand","og:brand","brand"]));let l="";try{l=new URL(t).hostname}catch{l=""}const r=p??yi.find(([c])=>c.test(n??"")||c.test(l))?.[1]??void 0,h=/<body[\s\S]*$/i.exec(e)?.[0]??e,d=bi(h.replace(/<(script|style)[\s\S]*?<\/\1>/gi," ")),m={};return a&&(m.name=a),s&&(m.description=s),r&&(m.manufacturer=r),o&&(m.imageUrl=o),d&&(m.pinNames=d),m}function Ci(e){let t=(e??"").trim();if(!t)return null;/^[a-z]+:\/\//i.test(t)||(t=`https://${t}`);try{const n=new URL(t);return n.protocol!=="https:"&&n.protocol!=="http:"||!n.hostname.includes(".")?null:n.toString()}catch{return null}}const fi=3*1024*1024,Ai=8*1024*1024;async function He(e,t){if(Number(e.headers.get("content-length")??0)>t)return null;const i=new Uint8Array(await e.arrayBuffer());return i.byteLength>t?null:i}function wi(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}async function Si(e,t){const n=Ci(e);if(!n)return{ok:!1,error:"That doesn’t look like a web address. Copy it from the shop page’s address bar."};let i;try{i=await t(n,{headers:{Accept:"text/html,application/xhtml+xml"},redirect:"follow"})}catch{return{ok:!1,blocked:!0,error:"Snakie couldn’t read that page from here. The shop may block it, or you may be offline."}}if(!i.ok)return{ok:!1,error:`The shop answered ${i.status}, so Snakie couldn’t read the page.`};const a=await He(i,fi);if(!a)return{ok:!1,error:"That page is too big to read."};const s=Ii(new TextDecoder().decode(a),i.url||n);let o;if(s.imageUrl)try{const p=await t(s.imageUrl,{headers:{Accept:"image/*"}}),l=(p.headers.get("content-type")??"").split(";")[0].trim();if(p.ok&&/^image\/(png|jpeg|webp|gif)$/.test(l)){const r=await He(p,Ai);r&&(o=`data:${l};base64,${wi(r)}`)}}catch{}return!s.name&&!o&&!s.pinNames?{ok:!1,error:"Snakie read the page but found no product name or photo on it."}:{ok:!0,info:s,imageData:o}}function Ee(e,t){const n=/\.svg$/i.test(t)?"svg+xml":rt(e.subarray(0,16))??"png";let i="";for(let a=0;a<e.length;a+=32768)i+=String.fromCharCode(...e.subarray(a,a+32768));return`data:image/${n};base64,${btoa(i)}`}function ze(e){const t=s=>s&&e.files[s]?new TextDecoder().decode(e.files[s]):void 0;let n;try{n=st(t("parts.yml")??"")}catch{return null}n.id||(n.id=e.id),Array.isArray(n.headers)||(n.headers=[]),n.image&&e.files[n.image]&&(n.imageData=Ee(e.files[n.image],n.image)),n.rear?.image&&e.files[n.rear.image]&&(n.rear={...n.rear,imageData:Ee(e.files[n.rear.image],n.rear.image)});const i=t(n.help);i!==void 0&&(n.helpText=i);const a=t("blocks.yml");return a?.trim()&&(n.blocksYaml=a),n}const W="my-parts";function se(e){return String(e??"").toLowerCase().replace(/[^a-z0-9-_]+/g,"-").replace(/^-+|-+$/g,"")}const xi="snakie-web-parts",Q="parts";function Gi(){return new Promise((e,t)=>{const n=indexedDB.open(xi,1);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(Q)||n.result.createObjectStore(Q)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error),n.onblocked=()=>t(new Error("The parts store is busy in another tab."))})}function re(e,t){return Gi().then(n=>new Promise((i,a)=>{const s=n.transaction(Q,e),o=t(s.objectStore(Q));s.oncomplete=()=>{n.close(),i(o.result)},s.onerror=()=>{n.close(),a(s.error??o.error)},s.onabort=()=>{n.close(),a(s.error??new Error("The browser stopped the save."))}}))}function Bi(){return{all:()=>re("readonly",e=>e.getAll()),put:(e,t)=>re("readwrite",n=>n.put(t,e)).then(()=>{}),remove:e=>re("readwrite",t=>t.delete(e)).then(()=>{})}}function ki(e,t){let n=null,i=!0;const a=async()=>{if(n)return n;const s=new Map;try{for(const o of await e.all())o?.id&&s.set(o.id,o)}catch{i=!1}return n=s,s};return{library:async()=>{const s=await a();return s.size===0?null:{id:W,name:"My Parts",description:"Parts you made. They are kept in this browser.",source:"local",parts:[...s.values()].sort((o,p)=>o.name.localeCompare(p.name))}},save:async s=>{const o=se(s?.id)||se(s?.name);if(!o)return{ok:!1,error:"Give the part a name first, then save it."};const p=await a(),l={...s,id:o};delete l.sourceHash;let r;try{await e.put(o,l),i=!0}catch(h){i=!1,r=h?.name==="QuotaExceededError"?"This browser is out of storage, so the part is kept only until you close this tab. Free some space, then save again.":"This browser would not store the part (private browsing does this), so it is kept only until you close this tab."}return p.set(o,l),t(),{ok:!0,id:o,libraryId:W,...r?{note:r}:{}}},remove:async s=>{const o=se(s),p=await a();if(!p.has(o))return{ok:!0,id:o,libraryId:W};try{i&&await e.remove(o)}catch{return{ok:!1,error:"The browser would not delete the part. Try again."}}return p.delete(o),t(),{ok:!0,id:o,libraryId:W}}}}function vi(e){const t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}async function Ue(e,t,n){const i=String(n??"").trim(),{bundled:a,catalogueUrl:s}=gi(e,t,i),o=a?he[`${t}/${i}`]:void 0;if(o!=null)return{ok:!0,bytes:vi(o)};if(s)try{const p=await fetch(s,{signal:AbortSignal.timeout(15e3)});if(p.ok)return{ok:!0,bytes:new Uint8Array(await p.arrayBuffer())}}catch{}return{ok:!1,error:mi(i,{triedCatalogue:!!s})}}function Vi(){return{libraryId:ye[0]?.id??"snakie-standard",urls:Ie}}const Ie={...li};function Di(e,t,n){const i=ye[0];return e!==(i?.id??"snakie-standard")?null:Ie[`${t}/${n.trim()}`]??null}function Ri(){const e=ye;let t=null,n=null;const i=new Set,a=ki(Bi(),()=>{for(const d of i)d()}),s=new Map,o={};let p=null;const l=d=>!/\.(stl|glb)$/i.test(d),r=async d=>{if(!d)return!1;const m=await dt(u=>fetch(u),di,{want:l,index:d,have:o});if(!m.ok)return!1;let c=!1;for(const u of[...s.keys()])m.wanted[u]||(s.delete(u),delete o[u],c=!0);for(const u of m.parts){const C=ze(u);if(!C)continue;s.set(u.id,C),u.hash&&(o[u.id]=u.hash);const A=typeof C.mesh=="string"?C.mesh.trim():"";A&&(Ie[`${u.id}/${A}`]=`${nn(u.id,A)}?v=${u.hash??""}`),c=!0}return c},h=async()=>{const d=await ot(g=>fetch(g));if(d&&(p=d),await r(d).catch(()=>!1))for(const g of i)g();const c=await lt(g=>fetch(g),{want:l,index:d});if(!c.ok)return{ok:!1,changed:!1,count:t?.parts.length??0,error:c.error};const u=c.parts.map(ze).filter(g=>g!==null).sort((g,y)=>g.name.localeCompare(y.name)),C=JSON.stringify(t?.parts.map(g=>[g.id,g.version])??null);t={...pt,parts:u};const A=C!==JSON.stringify(u.map(g=>[g.id,g.version]));if(A)for(const g of i)g();return{ok:!0,changed:A,count:u.length}};return{listLibraries:async()=>{const d=s.size===0?e:e.map((c,u)=>u===0?{...c,parts:[...c.parts.map(C=>s.get(C.id)??C),...[...s.values()].filter(C=>!c.parts.some(A=>A.id===C.id))]}:c),m=await a.library();return[...d,...t?[t]:[],...m?[m]:[]]},savePart:(d,m)=>a.save(m),deletePart:async(d,m)=>d===W?a.remove(m):{ok:!1,error:"Only your own parts can be deleted."},catalogueIndex:async()=>p,syncCommunity:()=>(n||(n=h().finally(()=>n=null)),n),onChanged:d=>(i.add(d),()=>i.delete(d)),fetchProductPage:d=>Si(d,(m,c)=>fetch(m,c)),readDriverSource:async(d,m,c)=>{const u=await Ue(d,m,c);return u.ok?{ok:!0,contents:new TextDecoder().decode(u.bytes)}:{ok:!1,error:u.error}},readDriverSourceBytes:Ue,listPartFiles:async(d,m)=>Object.keys(he).filter(c=>c.startsWith(`${m}/`)).map(c=>c.slice(m.length+1)).sort(),checkUpdates:async()=>[],cachedUpdates:async()=>[],partsFolder:async()=>"",meshUrl:async(d,m,c)=>Di(d,m,c),bundledStatus:async()=>[],resetToBundled:async()=>({ok:!1,error:"Parts are read-only on the web."}),importMesh:async()=>({ok:!1,error:"Linking a 3-D model needs the desktop app — parts are read-only on the web."})}}const Zi=`# SPDX-License-Identifier: MIT
"""Piezo-buzzer tone + RTTTL melody helper (Snakie module #120).

This is the driver behind the dock **Buzzer** instrument. It plays single tones
and parses/plays RTTTL ringtone strings on a PWM-driven piezo buzzer.

Usage on a board::

    from buzzer import Buzzer
    bz = Buzzer(pin=15)
    bz.tone(440, 200)                    # A4 for 200 ms
    bz.play_rtttl('beep:d=4,o=5,b=120:c,e,g')

The note-name → frequency mapping (\`note_to_freq\`) and the RTTTL header/note
parser (\`parse_rtttl\`) are pure and unit-testable under CPython without PWM.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

# Equal-tempered semitone offsets from C within an octave.
_SEMITONE = {"c": 0, "d": 2, "e": 4, "f": 5, "g": 7, "a": 9, "b": 11}


def note_to_freq(name, octave):
    """Return the frequency (Hz, rounded) of a note like \`\`'c'\`\` / \`\`'a#'\`\`. Pure.

    \`octave\` is the scientific octave (A4 = 440 Hz at octave 4). A rest (\`\`'p'\`\`)
    returns \`\`0\`\` so the player just delays silently.
    """
    name = name.lower()
    if name.startswith("p"):
        return 0
    semitone = _SEMITONE[name[0]]
    if len(name) > 1 and name[1] == "#":
        semitone += 1
    # MIDI note number, with A4 (440 Hz) = MIDI 69.
    midi = (octave + 1) * 12 + semitone
    return int(round(440.0 * (2.0 ** ((midi - 69) / 12.0))))


def parse_rtttl(tune):
    """Parse an RTTTL string into a list of \`\`(freq_hz, duration_ms)\`\` notes. Pure.

    Format: \`\`name:d=<dur>,o=<octave>,b=<bpm>:<note>,<note>,…\`\` where each note is
    \`\`[duration]note[#][.][octave]\`\`. Returns the playable note list so the player
    (and the IDE) can drive it without a buzzer attached.
    """
    name_part, defaults, notes_part = tune.split(":")
    d, o, b = 4, 5, 63
    for setting in defaults.split(","):
        setting = setting.strip()
        if not setting:
            continue
        key, _, val = setting.partition("=")
        if key == "d":
            d = int(val)
        elif key == "o":
            o = int(val)
        elif key == "b":
            b = int(val)
    # Whole-note duration in ms = 4 beats * (60000 / bpm).
    whole_ms = 4 * 60000 / b
    out = []
    for token in notes_part.split(","):
        token = token.strip().lower()
        if not token:
            continue
        i = 0
        while i < len(token) and token[i].isdigit():
            i += 1
        dur = int(token[:i]) if i else d
        rest = token[i:]
        note = rest[0] if rest else "p"
        rest = rest[1:]
        if rest[:1] == "#":
            note += "#"
            rest = rest[1:]
        dotted = False
        if rest[:1] == ".":
            dotted = True
            rest = rest[1:]
        octv = int(rest) if rest.isdigit() else o
        ms = whole_ms / dur
        if dotted:
            ms *= 1.5
        out.append((note_to_freq(note, octv), int(round(ms))))
    return out


class Buzzer:
    """A piezo buzzer on a PWM-capable \`pin\`."""

    def __init__(self, pin):
        from machine import Pin, PWM

        self._pwm = PWM(pin if isinstance(pin, Pin) else Pin(pin))
        self._pwm.duty_u16(0)

    def tone(self, freq, ms):
        """Play \`freq\` Hz for \`ms\` milliseconds (a rest if \`freq\` <= 0)."""
        import time

        if freq > 0:
            self._pwm.freq(int(freq))
            self._pwm.duty_u16(32768)  # 50% duty
        time.sleep_ms(ms)
        self._pwm.duty_u16(0)

    def play_rtttl(self, tune):
        """Parse and play an RTTTL melody string."""
        for freq, ms in parse_rtttl(tune):
            self.tone(freq, ms)

    def off(self):
        """Silence the buzzer."""
        self._pwm.duty_u16(0)
`,Pi=`# SPDX-License-Identifier: MIT
"""Grove Ultrasonic Ranger driver (Snakie module #120).

A small, self-contained MIT-licensed driver for Seeed's **Grove Ultrasonic
Ranger**, another driver behind the dock **Range** instrument (#112).

Unlike the HC-SR04 (see \`hcsr04.py\`), this module has **one signal wire that is
both trigger and echo**. The pin is driven as an output to send the burst, then
immediately flipped to an input to time the return. That single-pin dance is the
whole difference, and it is why the HC-SR04 driver cannot be pointed at one:
\`HCSR04(trigger=p, echo=p)\` fights itself over the pin direction.

Usage on a board::

    from grove_ultrasonic import GroveUltrasonic
    import instruments as inst

    sensor = GroveUltrasonic(0)          # a single Grove digital pin
    while True:
        inst.distance(sensor.distance_mm())   # -> Range instrument

The conversion (\`echo_to_distance_mm\`) is pure, so it can be unit-tested under
CPython without hardware.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

# Speed of sound ~= 343 m/s = 0.343 mm/us. The echo covers the round trip (out
# and back), so distance = (pulse_us * 0.343) / 2.
_MM_PER_US = 0.343

#: ~30 ms bounds the wait at roughly 5 m, past this sensor's useful range.
DEFAULT_TIMEOUT_US = 30000


def echo_to_distance_mm(pulse_us):
    """Convert a measured echo pulse width (microseconds) to a distance in mm.

    A negative \`pulse_us\` (the timeout sentinel from \`machine.time_pulse_us\`)
    yields \`\`-1\`\` to signal "out of range / no echo" rather than a bogus value.
    Pure — no hardware needed, so the IDE can unit-test it.
    """
    if pulse_us is None or pulse_us < 0:
        return -1
    return (pulse_us * _MM_PER_US) / 2


class GroveUltrasonic:
    """Driver for a Grove Ultrasonic Ranger on a single digital pin.

    \`pin\` is a pin number (or a \`machine.Pin\` object — its direction is
    reconfigured on every reading, which is inherent to the one-wire design).
    """

    def __init__(self, pin, echo_timeout_us=DEFAULT_TIMEOUT_US):
        # Imported lazily so this module imports cleanly under CPython for tests.
        from machine import Pin

        self._timeout = echo_timeout_us
        # Keep the pin NUMBER: the direction is re-set per reading, so we
        # re-make the Pin each time rather than hold one fixed mode.
        self._pin = pin.id() if hasattr(pin, "id") else pin

    def _pulse_us(self):
        from machine import Pin, time_pulse_us
        import time

        # Trigger: a clean low, then a 10 us high burst, on the pin as OUTPUT.
        trig = Pin(self._pin, Pin.OUT)
        trig.value(0)
        time.sleep_us(2)
        trig.value(1)
        time.sleep_us(10)
        trig.value(0)
        # Now hand the SAME pin over to the echo measurement as an input.
        echo = Pin(self._pin, Pin.IN)
        try:
            return time_pulse_us(echo, 1, self._timeout)
        except OSError:
            return -1

    def distance_mm(self):
        """Measure and return the distance in millimetres (\`\`-1\`\` if no echo)."""
        return echo_to_distance_mm(self._pulse_us())

    def distance_cm(self):
        """Measure and return the distance in centimetres (\`\`-1\`\` if no echo)."""
        mm = self.distance_mm()
        return -1 if mm < 0 else mm / 10
`,Ni=`# SPDX-License-Identifier: MIT
"""HC-SR04 ultrasonic range finder driver (Snakie module #120).

A tiny, self-contained MIT-licensed driver for the HC-SR04: pulse the *trigger*
pin high for 10 us, then time the *echo* pulse and convert to a distance. This is
the driver behind the dock **Range** instrument (#112).

Usage on a board::

    from machine import Pin
    from hcsr04 import HCSR04
    import instruments as inst

    sensor = HCSR04(trigger=3, echo=2)
    while True:
        inst.distance(sensor.distance_mm())   # -> Range instrument

\`RangeFinder\` is a thin alias over the same driver with the positional
\`trigger_pin\` / \`echo_pin\` signature and a \`distance\` *property*, for scripts
written against the standalone \`range_finder.py\` doing the rounds::

    from hcsr04 import RangeFinder

    sensor = RangeFinder(trigger_pin=0, echo_pin=1)
    print(sensor.distance)     # millimetres
    print(sensor.distance_cm)  # centimetres (a property too, no parens)

The pure conversion (\`echo_to_distance_mm\`) is split out so it can be unit-tested
under CPython without any \`machine\` hardware.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.1.0"

# Speed of sound ~= 343 m/s = 0.343 mm/us. The echo pulse covers the round trip
# (out and back), so distance = (pulse_us * 0.343) / 2.
_MM_PER_US = 0.343


def echo_to_distance_mm(pulse_us):
    """Convert a measured echo pulse width (microseconds) to a distance in mm.

    A negative \`pulse_us\` (the timeout sentinel from \`machine.time_pulse_us\`)
    yields \`\`-1\`\` to signal "out of range / no echo" rather than a bogus value.
    Pure — no hardware needed, so the IDE can unit-test it.
    """
    if pulse_us is None or pulse_us < 0:
        return -1
    return (pulse_us * _MM_PER_US) / 2


class HCSR04:
    """Driver for an HC-SR04 ultrasonic range finder.

    \`trigger\` / \`echo\` are pin numbers (or \`machine.Pin\` objects). \`echo_timeout_us\`
    bounds the wait so a missing/too-far target returns \`\`-1\`\` instead of blocking.
    """

    def __init__(self, trigger, echo, echo_timeout_us=30000):
        # Imported lazily so this module imports cleanly under CPython for tests.
        from machine import Pin

        self._timeout = echo_timeout_us
        self._trigger = trigger if isinstance(trigger, Pin) else Pin(trigger, Pin.OUT)
        self._echo = echo if isinstance(echo, Pin) else Pin(echo, Pin.IN)
        self._trigger.value(0)

    def _pulse_us(self):
        from machine import time_pulse_us
        import time

        # 10 us trigger pulse (datasheet), after a short settle low.
        self._trigger.value(0)
        time.sleep_us(5)
        self._trigger.value(1)
        time.sleep_us(10)
        self._trigger.value(0)
        try:
            return time_pulse_us(self._echo, 1, self._timeout)
        except OSError:
            return -1

    def distance_mm(self):
        """Measure and return the distance in millimetres (\`\`-1\`\` if no echo)."""
        return echo_to_distance_mm(self._pulse_us())

    def distance_cm(self):
        """Measure and return the distance in centimetres (\`\`-1\`\` if no echo)."""
        mm = self.distance_mm()
        return -1 if mm < 0 else mm / 10


class RangeFinder(HCSR04):
    """\`HCSR04\` under the name (and signature) the standalone \`range_finder.py\` used.

    Same sensor, same maths — it exists so scripts written against that loose
    driver keep working once the module is installed from the Modules manager:
    pin numbers are positional (\`trigger_pin\` / \`echo_pin\`), \`distance\` is a
    PROPERTY, and each read also records \`duration\` (the echo pulse width, us)
    and \`distance_to_object\` (mm) as attributes.

    It inherits this module's timing, so an absent or out-of-range target returns
    \`\`-1\`\` after \`echo_timeout_us\` instead of busy-waiting on the echo pin
    forever (the one real bug in the standalone version).
    """

    def __init__(self, trigger_pin=0, echo_pin=1, echo_timeout_us=30000):
        super().__init__(trigger_pin, echo_pin, echo_timeout_us)
        self.duration = -1
        self.distance_to_object = -1

    @property
    def distance(self):
        """Measure and return the distance in MILLIMETRES (\`\`-1\`\` if no echo).

        Note the unit: the standalone driver's docstring said "cm" but its maths
        (0.343 mm/us) has always produced millimetres, which is why its own
        \`distance_cm\` divides by ten. Kept as-is so existing scripts read the
        same numbers; use \`distance_cm\` for centimetres.
        """
        self.duration = self._pulse_us()
        self.distance_to_object = echo_to_distance_mm(self.duration)
        return round(self.distance_to_object, 2)

    @property
    def distance_cm(self):
        """Measure and return the distance in centimetres (\`\`-1\`\` if no echo).

        A PROPERTY here, unlike \`HCSR04.distance_cm()\` which is a method — on a
        \`RangeFinder\` read it as \`sensor.distance_cm\`, with no call parens.
        """
        mm = self.distance
        return -1 if mm < 0 else round(mm / 10, 1)
`,Li=`# SPDX-License-Identifier: MIT
"""LSM6DS3 6-axis IMU driver (Snakie module #120).

A small, self-contained MIT-licensed register driver for the ST LSM6DS3 (3-axis
accelerometer + 3-axis gyroscope over I²C) — the sensor on Seeed's **Grove 6-Axis
Accelerometer & Gyroscope**. This is a driver behind the dock **IMU** instrument
(#111), alongside the MPU-6050.

Why not the existing \`lsm6ds\` catalog entry: that one installs a **LSM6DSOX**
driver, a different part whose \`\`WHO_AM_I\`\` is \`\`0x6C\`\`. An LSM6DS3 answers
\`\`0x69\`\` and would be rejected by it.

Usage on a board::

    from machine import I2C, Pin
    from lsm6ds3 import LSM6DS3
    import instruments as inst

    # The Grove I2C port is D4/D5 on every XIAO, but the GPIO NUMBERS behind
    # those silk names differ by board:
    #     XIAO RP2040 / RP2350   sda=Pin(6),  scl=Pin(7)
    #     XIAO ESP32-S3          sda=Pin(5),  scl=Pin(6)
    imu = LSM6DS3(I2C(1, sda=Pin(5), scl=Pin(6)), addr=0x6B)   # XIAO ESP32-S3
    while True:
        ax, ay, az = imu.accel()          # g
        gx, gy, gz = imu.gyro()           # degrees/second
        inst.imu(*imu.euler_estimate())   # -> IMU instrument

Mounting
--------
The tilt maths assumes the module lies flat with **Z up**. A chassis rarely
allows that, and a module on its edge reports gravity on Y — which shows up as a
permanent ~90 deg roll and sends rotations to the wrong axis. Pass \`\`axes\`\` to
say how it is mounted:

    imu = LSM6DS3(i2c, addr=0x6B, axes=('x', 'z', '-y'))   # module on its edge

\`axes_for_resting(imu.accel())\` works the map out for you from one reading of a
stationary board.

Addressing
----------
The chip's own default is \`\`0x6A\`\` (SA0 low). **Seeed's Grove module ships SA0
high, so it answers on 0x6B** — pass \`\`addr=0x6B\`\` for that board. \`b0_scan.py\`
style bus census is the reliable way to tell.

The register decode (\`raw_to_g\`, \`raw_to_dps\`) and the config-byte builders
(\`ctrl1_xl\`, \`ctrl2_g\`) are pure, so they can be unit-tested under CPython
without an I²C bus — which is where a wrong full-scale bit pattern would
otherwise hide, silently mis-scaling every reading.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

import math

# --- Register map (the subset needed for accel + gyro) -----------------------
_WHO_AM_I = 0x0F
_CTRL1_XL = 0x10  # accelerometer: ODR | full-scale | anti-alias bandwidth
_CTRL2_G = 0x11  # gyroscope: ODR | full-scale
_CTRL3_C = 0x12  # BDU / IF_INC / SW_RESET
_OUT_TEMP_L = 0x20
_OUTX_L_G = 0x22  # gyro block, 6 bytes
_OUTX_L_XL = 0x28  # accel block, 6 bytes

#: Both addresses the part can take: SA0 low, SA0 high. Seeed's Grove 6-Axis
#: ships SA0 HIGH, so it answers on 0x6B rather than the chip's 0x6A default.
ADDRESSES = (0x6A, 0x6B)

_DEFAULT_ADDR = 0x6A  # SA0 low. Seeed's Grove module is 0x6B (SA0 high).

# \`WHO_AM_I\` answers we accept: the LSM6DS3 proper, and the LSM6DS3TR-C variant
# that is register-compatible for everything this driver touches.
WHO_AM_I_VALUES = (0x69, 0x6A)

# CTRL3_C: BDU (don't tear a sample across a read) + IF_INC (auto-increment the
# register pointer, so a 6-byte block read works).
_CTRL3_BDU = 0x40
_CTRL3_IF_INC = 0x04
_CTRL3_SW_RESET = 0x01

# --- Full-scale encodings ----------------------------------------------------
# NOTE the accelerometer's ordering: ±16 g sits at 0b01, NOT at the end. Getting
# this "obviously" sequential would silently mis-scale 4/8/16 g. Verified against
# the LSM6DS3 register map.
_FS_XL = {2: 0x00, 16: 0x04, 4: 0x08, 8: 0x0C}
_FS_G = {245: 0x00, 500: 0x04, 1000: 0x08, 2000: 0x0C}
_FS_125_BIT = 0x02  # CTRL2_G: the 125 dps range is its own enable bit

# Output data rates → the ODR nibble shared by CTRL1_XL and CTRL2_G.
_ODR = {
    0: 0x00,  # power-down
    13: 0x10,
    26: 0x20,
    52: 0x30,
    104: 0x40,
    208: 0x50,
    416: 0x60,
    833: 0x70,
    1660: 0x80,
}

# Sensitivities, in mg and mdps per LSB (datasheet; they scale with full scale).
_ACCEL_MG_PER_LSB = {2: 0.061, 4: 0.122, 8: 0.244, 16: 0.488}
_GYRO_MDPS_PER_LSB = {125: 4.375, 245: 8.75, 500: 17.5, 1000: 35.0, 2000: 70.0}


def _twos16(lo, hi):
    """Combine two bytes (LITTLE-endian, as the LSM6DS3 emits them) into a
    signed 16-bit int. Pure.

    Note the byte order differs from the MPU-6050, which is big-endian — reading
    this device with that decode gives plausible-looking nonsense.
    """
    val = (hi << 8) | lo
    return val - 65536 if val >= 32768 else val


def raw_to_g(lo, hi, g_range=2):
    """Decode an accelerometer axis (two raw bytes, low first) to g. Pure."""
    return _twos16(lo, hi) * _ACCEL_MG_PER_LSB[g_range] / 1000.0


def raw_to_dps(lo, hi, dps_range=245):
    """Decode a gyroscope axis (two raw bytes, low first) to degrees/second. Pure."""
    return _twos16(lo, hi) * _GYRO_MDPS_PER_LSB[dps_range] / 1000.0


def ctrl1_xl(odr_hz=104, g_range=2):
    """Build the CTRL1_XL byte for an accelerometer rate + full scale. Pure."""
    if odr_hz not in _ODR:
        raise ValueError("unsupported accel ODR: %r" % (odr_hz,))
    if g_range not in _FS_XL:
        raise ValueError("unsupported accel range: %r g" % (g_range,))
    return _ODR[odr_hz] | _FS_XL[g_range]


def ctrl2_g(odr_hz=104, dps_range=245):
    """Build the CTRL2_G byte for a gyroscope rate + full scale. Pure.

    \`\`125\`\` dps is not part of the FS_G field — it has its own enable bit, and
    the FS_G bits must read 0 alongside it.
    """
    if odr_hz not in _ODR:
        raise ValueError("unsupported gyro ODR: %r" % (odr_hz,))
    if dps_range == 125:
        return _ODR[odr_hz] | _FS_125_BIT
    if dps_range not in _FS_G:
        raise ValueError("unsupported gyro range: %r dps" % (dps_range,))
    return _ODR[odr_hz] | _FS_G[dps_range]


# --- Axis mapping (mounting orientation) -------------------------------------
# A sensor is almost never mounted the way a driver assumes. The tilt maths here
# takes Z as "up", but a chassis usually dictates the orientation, and a module
# stood on its edge reports gravity on Y — which reads as a permanent ~90 deg roll
# and sends every rotation to the wrong axis of the display.
#
# Rather than make every sketch re-derive it, the driver remaps ONCE at the source
# so \`accel\`, \`gyro\` and \`euler_estimate\` are all in the board's frame.

_AXIS_NAMES = ("x", "y", "z")


def parse_axes(spec):
    """Parse an axis map into \`\`[(source_index, sign), ...]\`\` for output X, Y, Z.

    \`spec\` names which SENSOR axis supplies each output axis, optionally negated:
    \`\`('x', 'z', '-y')\`\` means output Z is the negated sensor Y. Accepts a string
    (\`\`"x z -y"\`\` or \`\`"x,z,-y"\`\`) or any 3-sequence. \`\`None\`\` means no remapping.

    Raises \`ValueError\` on anything that isn't a clean right-handed map — see
    :func:\`axes_determinant\` for why a mirrored one is refused rather than used.
    """
    if spec is None:
        return None
    parts = spec.replace(",", " ").split() if isinstance(spec, str) else list(spec)
    if len(parts) != 3:
        raise ValueError("axes needs three entries, e.g. ('x','z','-y')")
    out = []
    for p in parts:
        p = str(p).strip().lower()
        sign = 1
        if p[:1] == "-":
            sign, p = -1, p[1:]
        elif p[:1] == "+":
            p = p[1:]
        if p not in _AXIS_NAMES:
            raise ValueError("axis %r is not one of x/y/z" % (p,))
        out.append((_AXIS_NAMES.index(p), sign))
    if len(set(i for i, _ in out)) != 3:
        raise ValueError("axes must use x, y and z exactly once (got %r)" % (spec,))
    if axes_determinant(out) != 1:
        raise ValueError(
            "axes %r is mirrored (left-handed) — negate one entry. A mirrored map "
            "reads plausibly at rest and then turns every rotation the wrong way, "
            "which is far harder to spot than an error here." % (spec,)
        )
    return out


def axes_determinant(mapped):
    """Determinant of a parsed axis map: \`\`+1\`\` right-handed, \`\`-1\`\` mirrored. Pure.

    Worth checking explicitly. A left-handed map still puts gravity where you want
    it, so it looks correct on a stationary board — but it inverts the SENSE of
    rotation, so roll runs backwards and no amount of staring at a resting reading
    reveals it.
    """
    m = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
    for row, (i, sign) in enumerate(mapped):
        m[row][i] = sign
    return (
        m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
        - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
        + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    )


def apply_axes(mapped, v):
    """Apply a parsed axis map to an \`\`(x, y, z)\`\` reading. Pure; \`None\` = identity."""
    if not mapped:
        return v
    return tuple(v[i] * sign for i, sign in mapped)


def axes_for_resting(reading):
    """Suggest an axis map from ONE accelerometer sample of a board sitting still.

    Hold the board the way it will be mounted, take a reading, and this returns the
    \`axes\` that puts gravity back on +Z where the tilt maths expects it — turning
    "work out your axis map" into one call.

    Only the vertical axis is determined by gravity: any rotation ABOUT vertical
    leaves the reading identical, which is the same reason yaw is unobservable
    without a magnetometer. So of the several valid answers this returns the one
    that disturbs X and Y least, and it is a starting point, not a survey.

    A wrong guess at that quarter-turn is what "roll and pitch are swapped" looks
    like — tilting the nose up reads as roll. Use :func:\`axes_from_two\` to settle
    it rather than trying the other three by hand.

    Pass a reading from :meth:\`LSM6DS3.raw_accel\` (or a driver with no \`axes\` set):
    an already-mapped reading yields a map relative to the one in force.
    """
    d, up_sign = _dominant(reading)
    rest = [i for i in range(3) if i != d]
    for sign in (1, -1):
        cand = [(rest[0], 1), (rest[1], sign), (d, up_sign)]
        if axes_determinant(cand) == 1:
            return tuple(
                ("-" if s < 0 else "") + _AXIS_NAMES[i] for i, s in cand
            )
    raise ValueError("could not build a right-handed map from %r" % (reading,))


#: Cross product of two signed unit basis vectors: \`\`(a, b) -> (index, sign)\`\`.
_CROSS = {
    (0, 1): (2, 1), (1, 2): (0, 1), (2, 0): (1, 1),
    (1, 0): (2, -1), (2, 1): (0, -1), (0, 2): (1, -1),
}


def axes_from_two(level, nose_down):
    """The full axis map from TWO resting readings — the complete calibration.

    Gravity gives you the vertical direction and nothing else. That fixes roll and
    pitch, but leaves the rotation ABOUT vertical free, which is precisely the
    ambiguity :func:\`axes_for_resting\` has to guess at: get it wrong by 90 deg and
    tilting the nose up still shows as roll. A second pose collapses it.

      1. \`level\`     — the board sitting as it is mounted, still.
      2. \`nose_down\` — the same board with its FORWARD direction pointing at the
         floor.

    In pose 2 gravity lies along the robot's forward axis, so it names that axis
    the way pose 1 names the vertical one. Between them the frame is fully
    determined, and the third axis follows from the right-hand rule rather than
    from another measurement.

    Returns an \`axes\` tuple for the constructor. Raises \`ValueError\` if the two
    poses aren't distinct enough to be telling us different things.

    Both readings must come from :meth:\`LSM6DS3.raw_accel\` (or a driver with no
    \`axes\` set) — an already-mapped reading derives a map relative to the one in
    force, which looks like it worked and is wrong by exactly the correction
    already applied.
    """
    iz, sz = _dominant(level)
    ix, sx = _dominant(nose_down)
    # Pose 2 has the nose pointing DOWN, so the axis reading +1g there is the
    # nose's opposite.
    sx = -sx
    if iz == ix:
        raise ValueError(
            "both readings put gravity on the same axis — pose 2 should have the "
            "board's FORWARD direction pointing at the floor, about 90 deg from pose 1"
        )
    iy, cross_sign = _CROSS[(iz, ix)]
    sy = sz * sx * cross_sign
    out = [(ix, sx), (iy, sy), (iz, sz)]
    return tuple(("-" if s < 0 else "") + _AXIS_NAMES[i] for i, s in out)


def _dominant(reading):
    """\`\`(index, sign)\`\` of the axis carrying gravity in a resting reading. Pure."""
    mags = (abs(reading[0]), abs(reading[1]), abs(reading[2]))
    d = mags.index(max(mags))
    return d, (-1 if reading[d] < 0 else 1)


def accel_to_euler(ax, ay, az):
    """Estimate (roll, pitch) in degrees from an accelerometer vector (g).

    Yaw is unobservable from gravity alone, so it is returned as \`\`0.0\`\`. Pure —
    feeds the dock IMU instrument's 3-D attitude view without a fusion step.
    """
    roll = math.degrees(math.atan2(ay, az)) if (ay or az) else 0.0
    pitch = math.degrees(math.atan2(-ax, math.sqrt(ay * ay + az * az)))
    return roll, pitch, 0.0


class LSM6DS3:
    """Driver for an LSM6DS3 6-axis IMU on an I²C bus.

    \`g_range\` is 2/4/8/16 (g) and \`dps_range\` is 125/245/500/1000/2000 — both
    also select the conversion factor, so a reading is always in real units.

    \`axes\` describes how the module is MOUNTED — see :func:\`parse_axes\`. Leave it
    out for a board lying flat with its component face up; set it once when the
    chassis dictates otherwise, and every reading arrives in the board's frame.
    """

    def __init__(
        self, i2c, addr=_DEFAULT_ADDR, odr_hz=104, g_range=2, dps_range=245, check=True, axes=None
    ):
        self._i2c = i2c
        self._addr = addr
        self._g_range = g_range
        self._dps_range = dps_range
        # Mounting orientation. Validated HERE, at construction, so a bad map is a
        # clear error at the line that set it rather than silently wrong readings
        # for the life of the program.
        self._axes = parse_axes(axes)
        # IDENTIFY before configuring. Blind-writing the three control registers
        # turns a wrong address, the wrong bus, or a half-seated Grove lead into a
        # bare \`OSError: [Errno 5] EIO\` from whichever write happened to go first,
        # which tells you nothing about which of those it was.
        #
        # Pass \`check=False\` to skip, e.g. for a register-compatible variant whose
        # WHO_AM_I isn't one we know.
        if check:
            try:
                who = i2c.readfrom_mem(addr, _WHO_AM_I, 1)[0]
            except OSError:
                # Before blaming the wiring, look at the OTHER address this part
                # can take. The chip's default is 0x6A (SA0 low) but Seeed's Grove
                # module ships SA0 HIGH, so \`LSM6DS3(i2c)\` on that board misses by
                # one address — a confusing failure with an obvious cause.
                other = ADDRESSES[1] if addr == ADDRESSES[0] else ADDRESSES[0]
                sibling = None
                try:
                    sibling = i2c.readfrom_mem(other, _WHO_AM_I, 1)[0]
                except OSError:
                    pass
                if sibling in WHO_AM_I_VALUES:
                    raise OSError(
                        "no LSM6DS3 at 0x%02x, but one answered at 0x%02x — "
                        "pass addr=0x%02x. (Seeed's Grove 6-Axis ships SA0 high.)"
                        % (addr, other, other)
                    )
                if sibling is not None:
                    # Readable but wrong: say WHAT it read. Reporting only "nothing
                    # at 0x6a" hides the far more useful fact that the other address
                    # replied with rubbish, which is a different fault entirely.
                    raise OSError(
                        "no LSM6DS3 at 0x%02x. A device at 0x%02x replied but its "
                        "WHO_AM_I is 0x%02x, not %s — 0xff means it is ACKing without "
                        "driving data, which is a power or connection fault on that "
                        "module rather than the wrong address."
                        % (addr, other, sibling, " or ".join("0x%02x" % v for v in WHO_AM_I_VALUES))
                    )
                raise OSError(
                    "no reply from an I2C device at 0x%02x. Check the bus pins and "
                    "reseat the lead, then run i2c.scan() to see what is really there. "
                    "A device that shows up in scan() but fails here is usually a "
                    "half-seated Grove connector." % addr
                )
            if who not in WHO_AM_I_VALUES:
                raise RuntimeError(
                    "the device at 0x%02x is not an LSM6DS3: WHO_AM_I read 0x%02x, "
                    "expected %s. (0xff usually means a marginal lead rather than the "
                    "wrong chip.)"
                    % (addr, who, " or ".join("0x%02x" % v for v in WHO_AM_I_VALUES))
                )
        # Block-data-update + register auto-increment, so a 6-byte burst read is
        # coherent and actually advances.
        self._i2c.writeto_mem(addr, _CTRL3_C, bytes([_CTRL3_BDU | _CTRL3_IF_INC]))
        self._i2c.writeto_mem(addr, _CTRL1_XL, bytes([ctrl1_xl(odr_hz, g_range)]))
        self._i2c.writeto_mem(addr, _CTRL2_G, bytes([ctrl2_g(odr_hz, dps_range)]))

    def whoami(self):
        """Read \`\`WHO_AM_I\`\`. An LSM6DS3 answers \`\`0x69\`\`."""
        return self._i2c.readfrom_mem(self._addr, _WHO_AM_I, 1)[0]

    def present(self):
        """True when the device on this address identifies as an LSM6DS3."""
        try:
            return self.whoami() in WHO_AM_I_VALUES
        except OSError:
            return False

    def accel(self):
        """Return the (x, y, z) acceleration in g, in the BOARD's frame."""
        return apply_axes(self._axes, self.raw_accel())

    def raw_accel(self):
        """Acceleration in the SENSOR's own frame, ignoring any \`axes\` map.

        What the calibration helpers need. Feeding them :meth:\`accel\` from a driver
        that ALREADY has a map would derive a map relative to that one — it would
        look like it worked and be wrong by exactly the correction already applied.
        """
        b = self._i2c.readfrom_mem(self._addr, _OUTX_L_XL, 6)
        r = self._g_range
        return (
            raw_to_g(b[0], b[1], r),
            raw_to_g(b[2], b[3], r),
            raw_to_g(b[4], b[5], r),
        )

    def gyro(self):
        """Return the (x, y, z) angular rate in degrees/second, in the BOARD's frame.

        Remapped with the same \`axes\` as :meth:\`accel\` — they MUST agree, or a
        fusion step would be blending two different coordinate frames.
        """
        b = self._i2c.readfrom_mem(self._addr, _OUTX_L_G, 6)
        r = self._dps_range
        return apply_axes(
            self._axes,
            (
                raw_to_dps(b[0], b[1], r),
                raw_to_dps(b[2], b[3], r),
                raw_to_dps(b[4], b[5], r),
            ),
        )

    def temperature(self):
        """Return the die temperature in °C (25 °C at zero, 256 LSB/°C)."""
        b = self._i2c.readfrom_mem(self._addr, _OUT_TEMP_L, 2)
        return 25.0 + _twos16(b[0], b[1]) / 256.0

    def euler_estimate(self):
        """Return an accel-only (roll, pitch, yaw=0) attitude estimate in degrees."""
        return accel_to_euler(*self.accel())

    def reset(self):
        """Software-reset the device (it clears the bit when done)."""
        self._i2c.writeto_mem(self._addr, _CTRL3_C, bytes([_CTRL3_SW_RESET]))
`,Ti=`# SPDX-License-Identifier: MIT
"""MPU-6050 6-axis IMU driver (Snakie module #120).

A small, self-contained MIT-licensed register driver for the InvenSense MPU-6050
(3-axis accelerometer + 3-axis gyroscope over I²C). This is the driver behind the
dock **IMU** instrument (#111).

Usage on a board::

    from machine import I2C, Pin
    from mpu6050 import MPU6050
    import instruments as inst

    # Example pins — check your board. On a XIAO the Grove I2C port is D4/D5,
    # which is Pin(6)/Pin(7) on an RP2040/RP2350 and Pin(5)/Pin(6) on an ESP32-S3.
    imu = MPU6050(I2C(0, sda=Pin(0), scl=Pin(1)))
    while True:
        ax, ay, az = imu.accel()
        inst.imu(*imu.euler_estimate())   # -> IMU instrument

The raw register decode (\`raw_to_g\`, \`raw_to_dps\`) and the accel→euler estimate
(\`accel_to_euler\`) are split out so they can be unit-tested under CPython without
an I²C bus.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

import math

# Register map (subset needed for accel + gyro).
_PWR_MGMT_1 = 0x6B
_ACCEL_XOUT_H = 0x3B
_DEFAULT_ADDR = 0x68

# Full-scale defaults after reset: accel ±2 g, gyro ±250 °/s.
_ACCEL_LSB_PER_G = 16384.0
_GYRO_LSB_PER_DPS = 131.0


def _twos16(hi, lo):
    """Combine two bytes (big-endian) into a signed 16-bit int. Pure."""
    val = (hi << 8) | lo
    return val - 65536 if val >= 32768 else val


def raw_to_g(hi, lo, lsb_per_g=_ACCEL_LSB_PER_G):
    """Decode an accelerometer axis (two raw bytes) to g. Pure."""
    return _twos16(hi, lo) / lsb_per_g


def raw_to_dps(hi, lo, lsb_per_dps=_GYRO_LSB_PER_DPS):
    """Decode a gyroscope axis (two raw bytes) to degrees/second. Pure."""
    return _twos16(hi, lo) / lsb_per_dps


def accel_to_euler(ax, ay, az):
    """Estimate (roll, pitch) in degrees from an accelerometer vector (g).

    Yaw is unobservable from gravity alone, so it is returned as \`\`0.0\`\`. Pure —
    feeds the dock IMU instrument's 3-D attitude view without a gyro fusion step.
    """
    roll = math.degrees(math.atan2(ay, az)) if (ay or az) else 0.0
    pitch = math.degrees(math.atan2(-ax, math.sqrt(ay * ay + az * az)))
    return roll, pitch, 0.0


class MPU6050:
    """Driver for an MPU-6050 IMU on an I²C bus."""

    def __init__(self, i2c, addr=_DEFAULT_ADDR):
        self._i2c = i2c
        self._addr = addr
        # Wake the device (clear the SLEEP bit it powers up with).
        self._i2c.writeto_mem(addr, _PWR_MGMT_1, b"\\x00")

    def _read_accel_block(self):
        # 6 bytes: ax_h, ax_l, ay_h, ay_l, az_h, az_l.
        return self._i2c.readfrom_mem(self._addr, _ACCEL_XOUT_H, 6)

    def accel(self):
        """Return the (x, y, z) acceleration in g."""
        b = self._read_accel_block()
        return raw_to_g(b[0], b[1]), raw_to_g(b[2], b[3]), raw_to_g(b[4], b[5])

    def euler_estimate(self):
        """Return an accel-only (roll, pitch, yaw=0) attitude estimate in degrees."""
        return accel_to_euler(*self.accel())
`,Mi=`# SPDX-License-Identifier: MIT
"""WS2812 / NeoPixel addressable-LED helper (Snakie module #120).

This is the driver behind the dock **LED** instrument (#114) for *addressable*
RGB strips. On most MicroPython ports a frozen \`\`neopixel\`\` module already exists;
this module is a tiny, self-contained wrapper that uses it when present and falls
back to a \`machine.bitstream\` bit-bang otherwise — so the dock LED panel has a
uniform API regardless of port.

Usage on a board::

    from neopixel_ws2812 import NeoStrip
    strip = NeoStrip(pin=0, n=8)
    strip.fill((0, 40, 0)); strip.write()      # all green

The colour helpers (\`wheel\`, \`scale\`) are pure and unit-testable under CPython.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"


def scale(color, brightness):
    """Scale an \`\`(r, g, b)\`\` tuple by \`\`brightness\`\` in 0.0–1.0. Pure.

    Clamps brightness to [0, 1] and each channel to [0, 255] integers — handy for
    dimming the whole strip without losing hue.
    """
    b = 0.0 if brightness < 0 else (1.0 if brightness > 1 else brightness)
    return tuple(max(0, min(255, int(round(c * b)))) for c in color)


def wheel(pos):
    """Map a position 0–255 to an \`\`(r, g, b)\`\` colour-wheel value. Pure.

    The classic Adafruit colour wheel — useful for rainbow demos driven from the
    dock LED instrument. Wraps \`pos\` into range first.
    """
    pos = pos % 256
    if pos < 85:
        return (255 - pos * 3, pos * 3, 0)
    if pos < 170:
        pos -= 85
        return (0, 255 - pos * 3, pos * 3)
    pos -= 170
    return (pos * 3, 0, 255 - pos * 3)


class NeoStrip:
    """A WS2812 strip of \`n\` pixels on \`pin\`, with a uniform fill/set/write API."""

    def __init__(self, pin, n):
        from machine import Pin

        self._n = n
        self._pin = pin if isinstance(pin, Pin) else Pin(pin, Pin.OUT)
        self._buf = [(0, 0, 0)] * n
        try:
            import neopixel

            self._np = neopixel.NeoPixel(self._pin, n)
        except ImportError:
            # No frozen neopixel; we'll bit-bang in write().
            self._np = None

    def __len__(self):
        return self._n

    def fill(self, color):
        """Set every pixel to \`color\` (an \`\`(r, g, b)\`\` tuple)."""
        self._buf = [color] * self._n

    def set(self, i, color):
        """Set pixel \`i\` to \`color\`."""
        self._buf[i] = color

    def write(self):
        """Flush the buffer to the strip (frozen \`neopixel\` or a bitstream)."""
        if self._np is not None:
            for i, c in enumerate(self._buf):
                self._np[i] = c
            self._np.write()
            return
        # Fallback: WS2812 wants GRB order, 800 kHz (timing in ns).
        data = bytearray()
        for r, g, b in self._buf:
            data += bytes((g, r, b))
        self._pin.bitstream(1, (400, 850, 800, 450), data)
`,_i=`# SPDX-License-Identifier: MIT
"""PCF8563 real-time clock driver (Snakie module #120).

A small, self-contained MIT-licensed register driver for the NXP PCF8563 — the RTC
on Seeed's **XIAO Expansion Base** (and most cheap I²C clock breakouts), at address
\`\`0x51\`\`.

Usage on a board::

    from machine import I2C, Pin
    from pcf8563 import PCF8563

    # D4/D5 on a XIAO — the GPIOs behind those names are board-specific:
    #     RP2040 / RP2350   sda=Pin(6), scl=Pin(7)
    #     ESP32-S3          sda=Pin(5), scl=Pin(6)
    rtc = PCF8563(I2C(1, sda=Pin(5), scl=Pin(6)))   # XIAO ESP32-S3
    if rtc.unset():
        rtc.datetime((2026, 7, 30, 9, 30, 0, 3))   # Y, M, D, h, m, s, weekday
    print(rtc.datetime())

Every field is **BCD** with status bits sharing the same byte, so each one has to
be masked before decoding — the mask is not cosmetic. In particular the seconds
register's top bit is the **VL (voltage-low) flag**, not part of the seconds: read
it unmasked and you get times like ":83". :meth:\`unset\` exposes that flag, because
a PCF8563 whose backup cell has been flat is not slow — it is *lying*, and the only
honest answer is to re-set it.

The BCD conversions are pure, so they can be unit-tested under CPython without an
I²C bus.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

_DEFAULT_ADDR = 0x51

# Register map. The time block is 7 consecutive registers from 0x02.
_CTRL1 = 0x00
_CTRL2 = 0x01
_VL_SECONDS = 0x02

#: Per-register masks for the time block, in read order. Each register carries
#: status/padding bits alongside its BCD value and MUST be masked:
#:   0x02 seconds  bit 7  = VL (voltage-low) flag
#:   0x04 hours    bits 5-0 only
#:   0x05 days     bits 5-0 only
#:   0x06 weekday  bits 2-0 only
#:   0x07 months   bit 7  = century
_TIME_MASKS = (0x7F, 0x7F, 0x3F, 0x3F, 0x07, 0x1F, 0xFF)

#: The century the year register counts from (it holds 00..99).
CENTURY = 2000


def from_bcd(value):
    """Decode a packed BCD byte to an int (\`\`0x59\`\` → \`\`59\`\`). Pure."""
    return (value >> 4) * 10 + (value & 0x0F)


def to_bcd(value):
    """Encode an int 0..99 as a packed BCD byte (\`\`59\`\` → \`\`0x59\`\`). Pure."""
    v = int(value)
    if not 0 <= v <= 99:
        raise ValueError("BCD range is 0..99, got %r" % (value,))
    return ((v // 10) << 4) | (v % 10)


def decode_time(raw):
    """Decode the 7-byte time block to \`\`(year, month, day, hour, minute, second,
    weekday, unset)\`\`. Pure.

    \`raw\` is registers \`\`0x02\`\`..\`\`0x08\`\` as read. \`\`unset\`\` is the VL flag: the
    clock lost power and the time is not trustworthy.
    """
    if raw is None or len(raw) < 7:
        raise ValueError("need 7 bytes of PCF8563 time registers")
    masked = [raw[i] & _TIME_MASKS[i] for i in range(7)]
    return (
        CENTURY + from_bcd(masked[6]),
        from_bcd(masked[5]),
        from_bcd(masked[3]),
        from_bcd(masked[2]),
        from_bcd(masked[1]),
        from_bcd(masked[0]),
        masked[4],
        bool(raw[0] & 0x80),
    )


def encode_time(year, month, day, hour, minute, second, weekday=0):
    """Encode a time into the 7 bytes written to \`\`0x02\`\`..\`\`0x08\`\`. Pure.

    Writing seconds also clears the VL flag (its bit is left at 0), which is what
    marks the clock as trustworthy again.
    """
    return bytes(
        [
            to_bcd(second),  # bit 7 = 0 clears VL
            to_bcd(minute),
            to_bcd(hour),
            to_bcd(day),
            int(weekday) & 0x07,
            to_bcd(month),  # bit 7 (century) left clear
            to_bcd(int(year) - CENTURY),
        ]
    )


class PCF8563:
    """Driver for a PCF8563 real-time clock on an I²C bus."""

    def __init__(self, i2c, addr=_DEFAULT_ADDR):
        self._i2c = i2c
        self._addr = addr

    def _read_block(self):
        return self._i2c.readfrom_mem(self._addr, _VL_SECONDS, 7)

    def datetime(self, value=None):
        """Get or set the time.

        With no argument, returns \`\`(year, month, day, hour, minute, second,
        weekday)\`\`. Pass that same tuple to SET the clock (\`\`weekday\`\` optional).
        """
        if value is None:
            y, mo, d, h, mi, s, wd, _unset = decode_time(self._read_block())
            return (y, mo, d, h, mi, s, wd)
        y, mo, d, h, mi, s = value[:6]
        wd = value[6] if len(value) > 6 else 0
        self._i2c.writeto_mem(self._addr, _VL_SECONDS, encode_time(y, mo, d, h, mi, s, wd))
        return self.datetime()

    def unset(self):
        """True when the VL flag is set — the clock lost power, so the time is junk.

        Check this before trusting a reading. A flat backup cell does not make the
        clock slow, it makes it wrong.
        """
        return bool(self._read_block()[0] & 0x80)

    def start(self):
        """Start the clock (clear the STOP bit in Control_status_1)."""
        self._i2c.writeto_mem(self._addr, _CTRL1, b"\\x00")

    def stop(self):
        """Stop the clock (set the STOP bit) — the registers hold their values."""
        self._i2c.writeto_mem(self._addr, _CTRL1, b"\\x20")

    def clear_alarms(self):
        """Clear the alarm/timer interrupt flags in Control_status_2."""
        self._i2c.writeto_mem(self._addr, _CTRL2, b"\\x00")

    def isoformat(self):
        """The current time as \`\`YYYY-MM-DD HH:MM:SS\`\` — handy for a log line."""
        y, mo, d, h, mi, s = self.datetime()[:6]
        return "%04d-%02d-%02d %02d:%02d:%02d" % (y, mo, d, h, mi, s)
`,Wi=`# SPDX-License-Identifier: MIT
"""Quadrature rotary-encoder helper (Snakie module #120).

This is the driver behind the dock **Encoder** instrument (#117). It decodes the
two-bit Gray-code transitions of a quadrature rotary encoder into a running step
count + direction.

Usage on a board::

    from rotary import Rotary
    import instruments as inst

    enc = Rotary(clk=2, dt=3)
    while True:
        inst.plot(steps=enc.value())   # -> Encoder / Plotter

The pure transition decode (\`step_delta\`) is split out so it can be unit-tested
under CPython with no pins — the IDE drives it with synthetic state sequences.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

# Quadrature transition table: index by (prev_state << 2) | new_state, where each
# 2-bit state is (clk << 1) | dt. +1 = clockwise step, -1 = counter-clockwise,
# 0 = no movement / invalid (bounce) transition.
_TABLE = (
    0, -1, 1, 0,
    1, 0, 0, -1,
    -1, 0, 0, 1,
    0, 1, -1, 0,
)


def step_delta(prev_state, new_state):
    """Return the step delta (-1, 0, +1) for a quadrature transition. Pure.

    \`prev_state\` / \`new_state\` are 2-bit values \`\`(clk << 1) | dt\`\`. Invalid /
    bounce transitions yield \`\`0\`\`. This is the whole decode logic, hardware-free
    so the IDE can unit-test the direction handling.
    """
    return _TABLE[((prev_state & 0b11) << 2) | (new_state & 0b11)]


class Rotary:
    """Polled quadrature rotary encoder on the \`clk\` and \`dt\` pins."""

    def __init__(self, clk, dt):
        from machine import Pin

        self._clk = clk if isinstance(clk, Pin) else Pin(clk, Pin.IN, Pin.PULL_UP)
        self._dt = dt if isinstance(dt, Pin) else Pin(dt, Pin.IN, Pin.PULL_UP)
        self._count = 0
        self._state = (self._clk.value() << 1) | self._dt.value()

    def poll(self):
        """Sample the pins, fold in any step, and return the latest count.

        Call this often (e.g. each loop iteration); it is non-blocking.
        """
        new_state = (self._clk.value() << 1) | self._dt.value()
        self._count += step_delta(self._state, new_state)
        self._state = new_state
        return self._count

    def value(self):
        """Return the current accumulated step count (after \`poll\`)."""
        return self._count

    def reset(self):
        """Reset the step count to zero."""
        self._count = 0
`,Xi=`# SPDX-License-Identifier: MIT
"""Grove I²C Motor Driver (TB6612FNG) driver (Snakie module #120).

A small, self-contained MIT-licensed driver for Seeed's **Grove - I²C Motor
Driver (TB6612FNG)** — two DC motor channels commanded over I²C.

Careful, there are two different Grove motor drivers:

* This one (SKU 105020001) has an on-board MCU, ships on **0x14**, and takes
  single-byte *commands* (\`\`[cmd, channel, speed]\`\`).
* The older **Grove I²C Motor Driver V1.x** is a different board on **0x0F**
  with a different protocol (\`\`0x82\`\` speed-set, \`\`0xAA\`\` direction-set). This
  driver will not drive it.

Usage on a board::

    from machine import I2C, Pin
    from tb6612 import GroveMotorDriver, CH_A, CH_B

    # D4/D5 on a XIAO — the GPIOs behind those names are board-specific:
    #     RP2040 / RP2350   sda=Pin(6), scl=Pin(7)
    #     ESP32-S3          sda=Pin(5), scl=Pin(6)
    m = GroveMotorDriver(I2C(1, sda=Pin(5), scl=Pin(6)))   # XIAO ESP32-S3
    m.wake()                # leave standby before anything will turn
    m.run(CH_A, 200)        # forward, 0..255
    m.run(CH_B, -200)       # reverse
    m.brake(CH_A)           # short the windings (active stop)
    m.stop(CH_B)            # coast

Both motors off is \`stop\`/\`brake\` per channel; \`standby()\` disables the H-bridge
outputs entirely and is the safe state to leave the robot in.

The frame builders (\`run_frame\`, \`brake_frame\`, …) are pure and return the exact
bytes put on the wire, so the command encoding is unit-testable under CPython
without an I²C bus.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"

# --- Protocol ----------------------------------------------------------------
# Commands, verified against Seeed's Grove_Motor_Driver_TB6612FNG library.
# Every frame is [command, arg...] written to the device address.
_CMD_BRAKE = 0x00
_CMD_STOP = 0x01
_CMD_CW = 0x02
_CMD_CCW = 0x03
_CMD_STANDBY = 0x04
_CMD_NOT_STANDBY = 0x05
_CMD_SET_ADDR = 0x11

DEFAULT_ADDR = 0x14

#: Motor channel ids, as the board numbers them.
CH_A = 0
CH_B = 1

#: Max magnitude of a speed value (8-bit PWM).
MAX_SPEED = 255


def run_frame(channel, speed):
    """Bytes for "drive \`channel\` at \`speed\`". Pure.

    \`speed\` is -255..255; the sign picks the direction command (\`\`0x02\`\` CW /
    \`\`0x03\`\` CCW) and the magnitude is sent as the PWM value. Out-of-range
    speeds are clamped rather than rejected, matching the vendor library.
    """
    if speed > MAX_SPEED:
        speed = MAX_SPEED
    elif speed < -MAX_SPEED:
        speed = -MAX_SPEED
    cmd = _CMD_CW if speed >= 0 else _CMD_CCW
    return bytes([cmd, channel, abs(speed)])


def power_to_speed(power):
    """Map a signed power in [-1.0, 1.0] to a -255..255 speed. Pure.

    This is the seam with \`teleop.arcade_mix\`, which speaks in normalised wheel
    powers — so a gamepad can drive this board without either module knowing
    about the other's units.
    """
    if power > 1.0:
        power = 1.0
    elif power < -1.0:
        power = -1.0
    return int(round(power * MAX_SPEED))


def brake_frame(channel):
    """Bytes for "brake \`channel\`" — an active stop, windings shorted. Pure."""
    return bytes([_CMD_BRAKE, channel])


def stop_frame(channel):
    """Bytes for "stop \`channel\`" — outputs released, the motor coasts. Pure."""
    return bytes([_CMD_STOP, channel])


def standby_frame(on=True):
    """Bytes for entering (\`on\`) or leaving standby. Pure."""
    return bytes([_CMD_STANDBY if on else _CMD_NOT_STANDBY, 0x00])


def set_addr_frame(addr):
    """Bytes for permanently re-addressing the board. Pure.

    Valid addresses are \`\`0x01\`\`..\`\`0x7F\`\`; the change persists across power
    cycles, so the board will no longer answer on its old address.
    """
    if not 0x00 < addr < 0x80:
        raise ValueError("I2C address out of range: 0x%02x" % addr)
    return bytes([_CMD_SET_ADDR, addr])


class GroveMotorDriver:
    """Driver for a Grove I²C Motor Driver (TB6612FNG) on an I²C bus."""

    def __init__(self, i2c, addr=DEFAULT_ADDR):
        self._i2c = i2c
        self._addr = addr

    @property
    def addr(self):
        """The I²C address this instance is talking to."""
        return self._addr

    def _send(self, frame):
        from time import sleep_ms

        self._i2c.writeto(self._addr, frame)
        # The board's firmware needs a moment between commands; the vendor
        # library delays 1 ms after every one.
        sleep_ms(1)

    def run(self, channel, speed):
        """Drive \`channel\` (\`CH_A\`/\`CH_B\`) at \`speed\`, -255..255."""
        self._send(run_frame(channel, speed))

    def brake(self, channel):
        """Actively brake \`channel\` (shorts the windings)."""
        self._send(brake_frame(channel))

    def stop(self, channel):
        """Release \`channel\`'s outputs so the motor coasts."""
        self._send(stop_frame(channel))

    def stop_all(self):
        """Coast both motors — the usual "end of move" state."""
        self.stop(CH_A)
        self.stop(CH_B)

    def drive(self, left_power, right_power):
        """Apply signed powers in [-1, 1] to channel A (left) and B (right).

        Pairs directly with \`teleop.arcade_mix\`::

            drive.drive(*arcade_mix(lx, ly))
        """
        self.run(CH_A, power_to_speed(left_power))
        self.run(CH_B, power_to_speed(right_power))

    def standby(self):
        """Disable both H-bridges. The safe state to leave the robot in."""
        self._send(standby_frame(True))

    def wake(self):
        """Leave standby. Nothing will turn until this has been called."""
        self._send(standby_frame(False))

    def set_address(self, addr):
        """PERMANENTLY re-address the board (persists across power cycles)."""
        from time import sleep_ms

        self._i2c.writeto(self._addr, set_addr_frame(addr))
        self._addr = addr
        sleep_ms(100)
`,Hi=`# SPDX-License-Identifier: MIT
"""Teleop receiver — gamepad axes -> motor outputs (Snakie module #120).

This is the helper behind the dock **Gamepad** instrument. The IDE writes control
lines (\`\`SNKCMD teleop axes=lx:0.5,ly:-0.2 …\`\`) which the on-device
\`\`instruments.control\`\` helper parses; this module turns those normalised
\`\`lx\`\`/\`\`ly\`\` axes into per-wheel drive values for a differential-drive robot.

Usage on a board::

    from machine import Pin, PWM
    from teleop import arcade_mix, TeleopDrive
    import instruments as inst

    drive = TeleopDrive(left=PWM(Pin(16)), right=PWM(Pin(17)))
    while True:
        inst.control.poll()
        ax = inst.control.axes('teleop')          # {'lx':…, 'ly':…}
        drive.apply(ax.get('lx', 0), ax.get('ly', 0))

\`arcade_mix\` (and \`clamp\`) are pure and unit-testable under CPython with no PWM.
"""

# Driver version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers an update when they differ
# (#707; a legacy copy with no \`__version__\` reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "1.0.0"


def clamp(value, lo=-1.0, hi=1.0):
    """Clamp \`value\` to the inclusive [\`lo\`, \`hi\`] range. Pure."""
    if value < lo:
        return lo
    if value > hi:
        return hi
    return value


def arcade_mix(throttle, steering):
    """Mix a throttle + steering axis into \`\`(left, right)\`\` wheel values. Pure.

    \`throttle\` (forward/back) and \`steering\` (turn) are normalised in [-1, 1];
    the result is each wheel's signed power in [-1, 1] (arcade/single-stick
    mixing). This is the whole teleop maths, hardware-free so the IDE can test it.
    """
    throttle = clamp(throttle)
    steering = clamp(steering)
    return clamp(throttle + steering), clamp(throttle - steering)


def _duty_u16(power):
    """Map a signed power [-1, 1] to a 16-bit PWM duty magnitude. Pure helper."""
    return int(round(abs(clamp(power)) * 65535))


class TeleopDrive:
    """Differential-drive mixer that applies gamepad axes to two PWM motors.

    \`left\` / \`right\` are \`machine.PWM\` objects (or anything exposing
    \`\`duty_u16\`\`). Direction pins are optional; without them only magnitude is
    driven (suitable for a simple ESC / a single-direction test).
    """

    def __init__(self, left, right, left_dir=None, right_dir=None):
        self._left = left
        self._right = right
        self._left_dir = left_dir
        self._right_dir = right_dir

    def apply(self, throttle, steering):
        """Mix and drive both motors from a throttle + steering axis."""
        lp, rp = arcade_mix(throttle, steering)
        self._set(self._left, self._left_dir, lp)
        self._set(self._right, self._right_dir, rp)
        return lp, rp

    @staticmethod
    def _set(motor, dir_pin, power):
        if dir_pin is not None:
            dir_pin.value(1 if power >= 0 else 0)
        motor.duty_u16(_duty_u16(power))

    def stop(self):
        """Cut power to both motors."""
        self._left.duty_u16(0)
        self._right.duty_u16(0)
`,Ei=`"""Snakie Instruments — the on-device robotics telemetry + control toolkit.

Copy this file onto your MicroPython board (a Pico, etc.) and \`\`import\`\` it.
Instead of the IDE polling the board over the raw REPL (which interrupts a
running program), your program *prints* readings with these helpers and the
IDE *parses the serial stream* — so it works non-invasively, even inside a
tight \`\`while True:\`\` loop. The reverse direction (IDE → board) is the
**control channel**: the IDE writes \`\`SNKCMD …\`\` lines and the \`\`control\`\`
helper here polls stdin non-blockingly and hands you the latest values.

Quick start
-----------

::

    import time
    from machine import ADC, PWM, Pin
    import instruments as inst

    pwm = PWM(Pin(0)); pwm.freq(1000); pwm.duty_u16(32768)
    adc = ADC(26)

    while True:
        inst.read_pwm(pwm, ch="pwm")        # -> Oscilloscope
        inst.read_adc(adc, ch="adc0")       # -> Multimeter
        inst.plot(temp=21.4, light=80)      # -> Plotter
        inst.imu(0.0, 1.2, 90.0)            # -> 3-D attitude
        inst.distance(123)                  # -> range view
        inst.control.poll()                 # <- read IDE commands
        ax = inst.control.axes("teleop")    # {'lx': 0.5, 'ly': -0.2, ...}
        time.sleep(0.1)

The telemetry protocol
----------------------

Each emitter does a single \`\`print()\`\` of ONE line, prefixed with the sentinel
token \`\`SNK\`\` so the IDE can route the line to the right instrument and hide it
from the console. One reading per line, ASCII, space-delimited::

    SNK SCOPE <ch> <value>
    SNK METER <ch> <value> [<unit>]
    SNK PLOT  <tok> [<tok> ...]                 # each <tok> is name=value or a number
    SNK IMU   <ch> <roll> <pitch> <yaw>         # Euler angles, degrees
    SNK IMUQ  <ch> <w> <x> <y> <z>              # orientation quaternion
    SNK DIST  <ch> <mm> [<angle>]               # range mm, optional bearing deg
    SNK BTN   <name> <0|1>                       # button up(0)/down(1)
    SNK ENC   <ch> <count> [<0|1>]               # encoder count, optional press
    SNK SCR   <addr> text <row> [<row> ...]      # rows: spaces encoded as '_'
    SNK SCR   <addr> fb <w> <h> <enc> <data>     # framebuffer, enc in {b64,rle}
    SNK I2C   <addr> [<addr> ...]                # one bus-scan result set
    SNK WIFI  <ssid> <rssi> <ch> <sec>           # one network (SSID spaces -> '_')
    SNK BT    <name> <mac> <rssi>                # one BLE device (name spaces -> '_')

\`\`<ch>\`\`/\`\`<name>\`\` are user labels the IDE uses to match a reading to an open
instrument. The emitters are pure \`\`str\`\` formatting + one \`\`print\`\` (no
allocation-heavy work, no blocking) so they are safe to call at speed in a loop.
The **scanners** (\`\`i2c_scan\`\`/\`\`wifi_scan\`\`/\`\`bt_scan\`\`) block briefly to run
the scan, then emit the result set — call them occasionally, not every loop.

The control protocol (IDE -> board)
-----------------------------------

The IDE writes one line per command, mirroring the \`\`SNK\`\` sentinel so the
Terminal hides it::

    SNKCMD <target> <payload>

\`\`<target>\`\` names what to drive (\`\`teleop\`\`, \`\`led\`\`, \`\`buzzer\`\`, \`\`screen\`\`,
or a scan trigger like \`\`scan:i2c\`\`); \`\`<payload>\`\` is free-form for that
target. \`\`control\`\` stores the LATEST payload per target; poll it in your loop::

    inst.control.poll()                       # drain pending SNKCMD lines (non-blocking)
    inst.control.get("led")                   # latest raw payload string, or None
    inst.control.axes("teleop")               # {'lx': 0.5, ...} from axes=lx:0.5,...
    inst.control.pressed("teleop", "a")       # True if 'btn:a=1' present
"""

import sys

# WHICH PYTHON IS THIS (#1038, epic #209)?
#
# This library drives pins through MicroPython's \`machine\`, and for a long time
# it worked out whether it had hardware by trying that import and catching the
# failure: \`except ImportError\` MEANT "we are running headless under CPython in
# the Snakie simulator, so be inert". While MicroPython was the only Python on a
# board, that was true.
#
# CircuitPython has no \`machine\` either. So a real CircuitPython board landed in
# the same branch and got the simulator's no-op stubs — \`Led(15).on()\` returned
# successfully, the LED did not light, and nothing said a word. A silent wrong
# answer on real hardware is worse than a crash, and it is exactly what epic
# #209 exists to prevent.
#
# So ASK, rather than infer. \`sys.implementation.name\` is the same signal the
# IDE's own runtime probe uses (\`RUNTIME_PROBE_PY\` in \`src/shared/dialect.ts\`),
# and it is the only one that tells the three runtimes apart.
_IMPL = getattr(sys.implementation, "name", "cpython")

_NO_MACHINE = (
    "This needs MicroPython's \`machine\` module, which CircuitPython does not "
    "have. Snakie's \`snakie\`/\`instruments\` library drives pins through it. On "
    "CircuitPython, use \`board\` with \`digitalio\`, \`pwmio\` or \`analogio\`."
)


def _no_machine():
    """Called wherever \`machine\` turned out to be missing.

    Under CPython this returns, and the caller stays inert — that is the
    simulator, and being inert is the whole point of it. On CircuitPython it
    RAISES, because there the caller is standing in front of real hardware it
    cannot drive, and saying nothing would be a lie.

    Every \`except ImportError\` in this file that guards a \`machine\` import calls
    this before giving up, so the two runtimes can never be confused again.
    """
    if _IMPL == "circuitpython":
        raise NotImplementedError(_NO_MACHINE)


# Real machine.Pin / machine.PWM on a board; tiny no-op stubs under CPython (the
# Snakie simulator runs exported device code headless). Re-exported so generated
# code can fall back to \`from instruments import Pin, PWM\` and still run in the
# simulator, where the Servo emits SNK telemetry to drive the 3-D model anyway.
#
# The import stays guarded rather than keyed off \`_IMPL\`: the MicroPython WASM
# port has no \`machine\` of its own (the IDE injects a simulated one), so a build
# that reports \`micropython\` and cannot import it is a case that really happens.
try:
    from machine import Pin, PWM  # noqa: F401 - re-exported for generated code
except ImportError:  # pragma: no cover - no \`machine\` on this runtime

    class Pin:  # noqa: N801 - mirror machine.Pin's name
        OUT = 1
        IN = 0

        def __init__(self, n, *args, **kwargs):
            # On CircuitPython this raises, and it raises HERE — on the
            # \`Pin(15, Pin.OUT)\` line the learner can see in their own program,
            # rather than a hundred lines later as a value that is wrong.
            _no_machine()
            self.id = n

        def value(self, *args):
            return 0

    class PWM:  # noqa: N801 - mirror machine.PWM's name
        def __init__(self, pin, *args, **kwargs):
            _no_machine()
            self.pin = pin

        def freq(self, *args):
            return 50

        def duty_u16(self, *args):
            return 0

        def deinit(self):
            pass


# Library version. Bump this on ANY change to this file — the IDE compares it
# against the copy installed on the board and offers a one-click UPDATE when they
# differ (a legacy copy with no __version__ reads as out-of-date). Keep the
# \`__version__ = "X.Y.Z"\` literal form so the IDE can parse it without importing.
__version__ = "0.11.0"

# The sentinel that prefixes every telemetry line. Kept short + ASCII so it is
# cheap to print and easy for the IDE to detect / strip.
SENTINEL = "SNK"

# The sentinel that prefixes IDE -> board control lines (issue #115). Mirrors
# SENTINEL so the IDE's Terminal hides the echo exactly as it hides telemetry.
CONTROL_SENTINEL = "SNKCMD"


# ---------------------------------------------------------------------------
# Emitters — telemetry, board -> IDE (read). Each is a single cheap print().
# ---------------------------------------------------------------------------

def scope(value, ch="ch1"):
    """Emit one oscilloscope sample \`\`value\`\` for channel \`\`ch\`\`.

    Prints \`\`SNK SCOPE <ch> <value>\`\`. Call repeatedly in a loop to feed a live
    waveform to an open Oscilloscope whose source matches \`\`ch\`\`.
    """
    print("%s SCOPE %s %s" % (SENTINEL, ch, value))


def meter(value, ch="adc0", unit="V"):
    """Emit one multimeter reading \`\`value\`\` (with \`\`unit\`\`) for channel \`\`ch\`\`.

    Prints \`\`SNK METER <ch> <value> <unit>\`\`. The IDE shows the latest value and
    folds it into the meter's MIN/MAX/AVG.
    """
    print("%s METER %s %s %s" % (SENTINEL, ch, value, unit))


def plot(*args, **kwargs):
    """Emit one plotter row of bare numbers and/or named series.

    \`\`plot(1, 2, 3)\`\` prints \`\`SNK PLOT 1 2 3\`\`; \`\`plot(temp=21.4, light=80)\`\`
    prints \`\`SNK PLOT temp=21.4 light=80\`\`; the two styles can be mixed. Each
    token uses the Plotter's own \`\`name=value\`\` / bare-number grammar.
    """
    toks = [str(a) for a in args]
    # \`kwargs\` preserves insertion order on MicroPython + CPython 3.7+, so the
    # series appear in the order the caller named them.
    for name, val in kwargs.items():
        toks.append("%s=%s" % (name, val))
    print("%s PLOT %s" % (SENTINEL, " ".join(toks)))


def imu(roll, pitch, yaw, ch="imu"):
    """Emit one IMU orientation as Euler angles (degrees) on channel \`\`ch\`\`.

    Prints \`\`SNK IMU <ch> <roll> <pitch> <yaw>\`\` for a live 3-D attitude view.
    """
    print("%s IMU %s %s %s %s" % (SENTINEL, ch, roll, pitch, yaw))


def imu_quat(w, x, y, z, ch="imu"):
    """Emit one IMU orientation as a quaternion (drift/gimbal-lock free).

    Prints \`\`SNK IMUQ <ch> <w> <x> <y> <z>\`\`.
    """
    print("%s IMUQ %s %s %s %s %s" % (SENTINEL, ch, w, x, y, z))


def env(temp, pressure, humidity, ch="env"):
    """Emit one environmental reading — temperature (°C), barometric pressure
    (hPa) and relative humidity (%RH) — on channel \`\`ch\`\`.

    Prints \`\`SNK ENV <ch> <temp> <pressure> <humidity>\`\` for the Barometer
    instrument (#216)::

        t, p, h = bme.read()
        inst.env(t, p, h)
    """
    print("%s ENV %s %s %s %s" % (SENTINEL, ch, temp, pressure, humidity))


def distance(mm, angle=None, ch="dist"):
    """Emit one distance reading in millimetres, with an optional bearing.

    Prints \`\`SNK DIST <ch> <mm>\`\` (or \`\`… <mm> <angle>\`\` when \`\`angle\`\` is given,
    e.g. a sweeping servo's degrees) for a range / proximity view.
    """
    if angle is None:
        print("%s DIST %s %s" % (SENTINEL, ch, mm))
    else:
        print("%s DIST %s %s %s" % (SENTINEL, ch, mm, angle))


def button(name, state):
    """Emit a button event \`\`name\`\` as down(1)/up(0).

    Prints \`\`SNK BTN <name> <0|1>\`\` — \`\`state\`\` is coerced to \`\`1\`\` if truthy.
    """
    print("%s BTN %s %s" % (SENTINEL, name, 1 if state else 0))


def encoder(count, ch="enc", pressed=None):
    """Emit a rotary-encoder \`\`count\`\` for channel \`\`ch\`\`, optionally its press.

    Prints \`\`SNK ENC <ch> <count>\`\` (or \`\`… <count> <0|1>\`\` when \`\`pressed\`\` is
    not \`\`None\`\`, for an encoder with an integrated push switch).
    """
    if pressed is None:
        print("%s ENC %s %s" % (SENTINEL, ch, count))
    else:
        print("%s ENC %s %s %s" % (SENTINEL, ch, count, 1 if pressed else 0))


def _scr_token(text):
    """Encode one screen row as a single ASCII token (spaces -> '_')."""
    return str(text).replace(" ", "_")


def screen(lines, addr="0x3C"):
    """Emit a small display's TEXT contents as rows.

    \`\`lines\`\` is an iterable of strings (one per row). Prints
    \`\`SNK SCR <addr> text <row> [<row> ...]\`\` with each row's spaces encoded as
    \`\`_\`\` so a row stays a single token (the IDE decodes them back). \`\`addr\`\` is
    the bus address label (default \`\`0x3C\`\`, a common SSD1306 OLED).
    """
    rows = " ".join(_scr_token(line) for line in lines)
    print("%s SCR %s text %s" % (SENTINEL, addr, rows))


def screen_fb(data, w, h, addr="0x3C", encoding="b64"):
    """Emit a small display's FRAMEBUFFER (a compact monochrome bitmap).

    \`\`data\`\` is the already-packed payload string; \`\`encoding\`\` documents the
    packing so the IDE can unpack it: \`\`b64\`\` (base64 of the raw 1-bpp buffer,
    row-major, MSB-first within each byte) or \`\`rle\`\` (a simple run-length form
    \`\`<count>x<0|1>\`\` repeated). Prints \`\`SNK SCR <addr> fb <w> <h> <enc> <data>\`\`.
    """
    print("%s SCR %s fb %s %s %s %s" % (SENTINEL, addr, w, h, encoding, data))


# ---------------------------------------------------------------------------
# Scanners — run a scan, then emit the result set. These BLOCK briefly; call
# them occasionally (emit-on-complete), not inside a tight loop. They tolerate a
# missing radio (no network/bluetooth) by degrading to no output.
# ---------------------------------------------------------------------------

def i2c_scan(i2c):
    """Scan an I²C bus and emit the responding addresses as one result set.

    Calls \`\`i2c.scan()\`\` and prints \`\`SNK I2C <addr> <addr> …\`\` (addresses as
    \`\`0x..\`\` hex; an empty bus prints a bare \`\`SNK I2C\`\`). \`\`i2c\`\` is a
    \`\`machine.I2C\`\`/\`\`SoftI2C\`\`.
    """
    addrs = list(i2c.scan())
    toks = " ".join("0x%02X" % a for a in addrs)
    print("%s I2C %s" % (SENTINEL, toks) if toks else "%s I2C" % SENTINEL)
    return addrs


def wifi_scan():
    """Scan for Wi-Fi networks (STA mode) and emit one line per network.

    Activates \`\`network.WLAN(STA_IF)\`\`, runs \`\`.scan()\`\` and prints one
    \`\`SNK WIFI <ssid> <rssi> <ch> <sec>\`\` per network (SSID spaces -> \`\`_\`\`).
    Degrades to no output (returns \`\`[]\`\`) when \`\`network\`\` is unavailable.
    """
    try:
        import network
    except ImportError:
        return []
    sta = network.WLAN(network.STA_IF)
    sta.active(True)
    nets = sta.scan()  # (ssid, bssid, channel, rssi, security, hidden)
    out = []
    for net in nets:
        ssid = net[0]
        if isinstance(ssid, (bytes, bytearray)):
            ssid = ssid.decode("utf-8", "replace")
        ssid = ssid or "?"
        ch = net[2]
        rssi = net[3]
        sec = net[4]
        print("%s WIFI %s %s %s %s" % (SENTINEL, _scr_token(ssid), rssi, ch, sec))
        out.append((ssid, rssi, ch, sec))
    return out


def _decode_adv_name(adv_data):
    """Extract the local name from BLE advertising data, or \`\`''\`\`.

    Advertising data is a run of AD structures \`\`<len><type><payload…>\`\`; AD type
    \`\`0x09\`\` is the Complete Local Name and \`\`0x08\`\` the Shortened Local Name.
    Pure + side-effect-free so it is unit-testable under CPython.
    """
    try:
        i = 0
        n = len(adv_data)
        while i + 1 < n:
            length = adv_data[i]
            if length == 0:
                break
            ad_type = adv_data[i + 1]
            if ad_type in (0x09, 0x08):
                return bytes(adv_data[i + 2:i + 1 + length]).decode("utf-8", "replace")
            i += 1 + length
    except Exception:
        pass
    return ""


def bt_scan(ms=4000):
    """Scan for Bluetooth (BLE) devices for ~\`\`ms\`\` and emit one line per device.

    Uses the low-level \`\`bluetooth\`\` module: actives the radio, registers a scan
    IRQ that collects each advertisement's (address, rssi, payload), runs an
    ACTIVE \`\`gap_scan\`\` for \`\`ms\`\` (active so devices return their names), then
    emits one \`\`SNK BT <name> <mac> <rssi>\`\` per unique device (strongest RSSI
    kept). Blocks for ~\`\`ms\`\` — call it on demand, not in a tight loop. Degrades
    to no output (returns \`\`[]\`\`) when \`\`bluetooth\`\` / the BLE radio is absent.
    """
    try:
        import bluetooth
    except ImportError:
        return []
    import time

    _IRQ_SCAN_RESULT = 5
    _IRQ_SCAN_DONE = 6
    found = {}        # addr bytes -> (rssi, adv payload bytes)
    done = [False]

    def _irq(event, data):
        # Scheduled (soft) callback, so small allocations are OK. Copy the addr +
        # payload (they're only valid during the call); keep the strongest RSSI.
        if event == _IRQ_SCAN_RESULT:
            addr_type, addr, adv_type, rssi, adv_data = data
            key = bytes(addr)
            prev = found.get(key)
            if prev is None or rssi > prev[0]:
                found[key] = (rssi, bytes(adv_data))
        elif event == _IRQ_SCAN_DONE:
            done[0] = True

    try:
        ble = bluetooth.BLE()
        ble.active(True)
        ble.irq(_irq)
        # gap_scan(duration_ms, interval_us, window_us, active=True): active scan
        # solicits scan responses so we get device names where advertised.
        ble.gap_scan(int(ms), 30000, 30000, True)
    except Exception:
        return []

    t0 = time.ticks_ms()
    while not done[0] and time.ticks_diff(time.ticks_ms(), t0) < int(ms) + 1500:
        time.sleep_ms(50)
    try:
        ble.gap_scan(None)  # stop scanning if it's still going
    except Exception:
        pass

    out = []
    for addr, (rssi, adv) in found.items():
        mac = ":".join("%02X" % b for b in addr)
        name = _decode_adv_name(adv) or "?"
        emit_bt(name, mac, rssi)
        out.append((name, mac, rssi))
    return out


def emit_bt(name, mac, rssi):
    """Emit one Bluetooth device result (use from your own BLE scan callback).

    Prints \`\`SNK BT <name> <mac> <rssi>\`\` (name spaces -> \`\`_\`\`).
    """
    print("%s BT %s %s %s" % (SENTINEL, _scr_token(name or "?"), mac or "?", rssi))


# ---------------------------------------------------------------------------
# Convenience read helpers — the only ones that touch hardware.
# ---------------------------------------------------------------------------

def read_adc(adc, ch="adc0"):
    """Read \`\`adc\`\` (a \`\`machine.ADC\`\`), emit a meter reading, and return volts.

    Converts the 16-bit \`\`read_u16()\`\` count to volts against a 3.3 V reference,
    \`\`meter\`\`s it on channel \`\`ch\`\` (unit \`\`V\`\`), and returns the volts so the
    caller can also use the value.
    """
    volts = adc.read_u16() / 65535 * 3.3
    meter(volts, ch=ch, unit="V")
    return volts


def read_pwm(pwm, ch="pwm"):
    """Read \`\`pwm\`\` (a \`\`machine.PWM\`\`) and emit a live PWM reading.

    Reads \`\`duty_u16()\`\` as a 0..1 fraction (\`\`/ 65535\`\`) plus \`\`freq()\`\` and
    prints \`\`SNK PWM <ch> <freq> <duty>\`\`. The Oscilloscope draws the idealised
    SQUARE WAVE at this duty/freq (animating as the duty changes) — a real PWM
    picture, not a raw value trace. Passive (friendly REPL), so it never
    interrupts a running loop. Returns the duty fraction.
    """
    duty = pwm.duty_u16() / 65535
    try:
        freq = pwm.freq()
    except Exception:
        freq = 0
    print("%s PWM %s %s %s" % (SENTINEL, ch, freq, duty))
    return duty


# ---------------------------------------------------------------------------
# Control channel — IDE -> board (write). Poll non-blockingly in your loop.
# ---------------------------------------------------------------------------

def parse_control_line(line):
    """Parse one \`\`SNKCMD <target> <payload>\`\` line -> \`\`(target, payload)\`\`.

    Returns \`\`None\`\` for a non-control / malformed line. \`\`payload\`\` is the rest
    of the line after the target (may be empty). Pure + side-effect-free so it is
    unit-testable under CPython.
    """
    if not line:
        return None
    line = line.strip()
    if line == CONTROL_SENTINEL or not line.startswith(CONTROL_SENTINEL + " "):
        return None
    rest = line[len(CONTROL_SENTINEL) + 1:].strip()
    if not rest:
        return None
    sp = rest.find(" ")
    if sp == -1:
        return (rest, "")
    return (rest[:sp], rest[sp + 1:].strip())


def parse_axes(payload):
    """Parse an \`\`axes=lx:0.5,ly:-0.2 …\`\` token out of \`\`payload\`\` -> a dict.

    Returns \`\`{name: float}\`\` for each \`\`name:value\`\` in the \`\`axes=\`\` token
    (bad numbers skipped). An absent \`\`axes=\`\` token yields \`\`{}\`\`. Pure.
    """
    out = {}
    if not payload:
        return out
    for tok in payload.split(" "):
        if not tok.startswith("axes="):
            continue
        for pair in tok[len("axes="):].split(","):
            if ":" not in pair:
                continue
            name, _, val = pair.partition(":")
            try:
                out[name] = float(val)
            except (ValueError, TypeError):
                pass
    return out


def parse_pressed(payload, btn):
    """Is \`\`btn:<btn>=1\`\` present in \`\`payload\`\`? Returns a bool. Pure."""
    if not payload:
        return False
    needle = "btn:%s=1" % btn
    for tok in payload.split(" "):
        if tok == needle:
            return True
    return False


class Control:
    """Non-blocking reader for the IDE -> board control channel (issue #115).

    Call :meth:\`poll\` once per loop iteration: it drains any pending \`\`SNKCMD\`\`
    lines from stdin WITHOUT blocking and stores the LATEST payload per target.
    Then read with :meth:\`get\` / :meth:\`axes\` / :meth:\`pressed\`. Designed to be
    safe inside \`\`while True:\`\` — it never blocks, never corrupts your own
    \`\`print()\`\` output, and degrades gracefully when stdin is not pollable
    (then it is simply inert until you feed it lines yourself via :meth:\`feed\`).
    """

    def __init__(self):
        self._latest = {}        # target -> latest payload string
        self._buf = ""           # partial trailing line between polls
        self._poll = None        # uselect.poll() over stdin, when available
        self._handlers = {}      # target -> callable(payload) registry
        self._last_beat = None   # ticks of the last SNK READY heartbeat
        self._setup_poll()

    def _setup_poll(self):
        """Wire up a non-blocking stdin poller if the platform supports one."""
        try:
            import uselect
            stream = getattr(sys.stdin, "buffer", sys.stdin)
            poller = uselect.poll()
            poller.register(stream, uselect.POLLIN)
            self._poll = (uselect, poller, stream)
        except Exception:
            # No uselect / un-pollable stdin (e.g. CPython host, USB CDC quirks):
            # stay inert; feed() can still drive it for tests / custom transports.
            self._poll = None

    def _read_available(self):
        """Return any bytes/str currently waiting on stdin, or '' (never blocks).

        Reads ONE byte at a time, gated by \`\`poll(0)\`\` each iteration. This is
        the critical bit on a Pico: \`\`stream.read(64)\`\` on USB-CDC stdin BLOCKS
        until 64 bytes arrive (there's no EOF), which would wedge the polling
        loop; \`\`read(1)\`\` after \`\`poll(0)\`\` confirms a byte is ready returns at
        once, so a burst is drained byte-by-byte without ever blocking.
        """
        if self._poll is None:
            return ""
        uselect, poller, stream = self._poll
        chunks = []
        while poller.poll(0):
            try:
                data = stream.read(1)
            except Exception:
                break
            if not data:
                break
            if isinstance(data, (bytes, bytearray)):
                data = data.decode("utf-8", "replace")
            chunks.append(data)
        return "".join(chunks)

    def feed(self, text):
        """Feed raw stdin \`\`text\`\` into the parser (used by :meth:\`poll\`/tests).

        Buffers a partial trailing line across calls; for each COMPLETE line it
        parses a \`\`SNKCMD\`\` and records the latest payload per target (firing any
        registered handler). Non-control lines are ignored. Never blocks/throws.
        """
        self._buf += text
        while True:
            nl = self._buf.find("\\n")
            if nl == -1:
                break
            line = self._buf[:nl]
            self._buf = self._buf[nl + 1:]
            parsed = parse_control_line(line)
            if parsed is None:
                continue
            target, payload = parsed
            self._latest[target] = payload
            handler = self._handlers.get(target)
            if handler is not None:
                try:
                    handler(payload)
                except Exception:
                    pass

    def poll(self):
        """Service the control channel: drain pending commands + heartbeat.

        Call once per main-loop iteration. It reads any waiting \`\`SNKCMD\`\` lines
        (non-blocking) AND emits a \`\`SNK READY\`\` heartbeat ~every 2 s so the IDE
        knows this program is alive and servicing control. Safe inside a tight
        \`\`while True:\`\` — it never blocks.
        """
        text = self._read_available()
        if text:
            self.feed(text)
        self._beat()

    def _beat(self):
        """Emit a \`\`SNK READY\`\` heartbeat ~every 2 s (the IDE's presence signal).

        Caps are the registered handler targets (\`\`scan:wifi\`\`, \`\`buzzer\`\`, …).
        Hidden from the console like all \`\`SNK …\`\` lines.
        """
        try:
            import time
            now = time.ticks_ms() if hasattr(time, "ticks_ms") else int(time.time() * 1000)
            if self._last_beat is not None:
                if hasattr(time, "ticks_diff"):
                    if time.ticks_diff(now, self._last_beat) < 2000:
                        return
                elif (now - self._last_beat) < 2000:
                    return
            self._last_beat = now
            print("%s READY %s" % (SENTINEL, " ".join(self._handlers)))
        except Exception:
            pass

    def get(self, target):
        """The latest payload string for \`\`target\`\`, or \`\`None\`\` if none yet."""
        return self._latest.get(target)

    def axes(self, target):
        """The parsed \`\`axes=…\`\` dict from \`\`target\`\`'s latest payload (\`\`{}\`\`)."""
        return parse_axes(self._latest.get(target))

    def pressed(self, target, btn):
        """Is button \`\`btn\`\` currently pressed in \`\`target\`\`'s latest payload?"""
        return parse_pressed(self._latest.get(target), btn)

    def on(self, target, handler):
        """Register \`\`handler(payload)\`\` to fire when \`\`target\`\` is updated.

        Handy for scan triggers (e.g. \`\`control.on('scan:i2c', do_scan)\`\`); the
        handler runs inside :meth:\`poll\` when a matching command arrives.
        """
        self._handlers[target] = handler


# The shared singleton most programs use: \`\`inst.control.poll()\`\` each loop.
control = Control()


# ---------------------------------------------------------------------------
# Background service — run the control channel + built-in scan triggers on the
# SECOND CORE, so a robot's main loop stays responsive while the IDE drives
# scans / teleop. Built on MicroPython's \`\`_thread\`\` (RP2040 runs it on core 1).
# ---------------------------------------------------------------------------

# What the board can do, announced to the IDE as \`\`SNK READY <caps...>\`\` so a
# panel knows a Snakie program is live (and which triggers it services).
READY_CAPS = ("scan:wifi", "scan:bt", "teleop", "led", "buzzer", "range", "screen", "servo", "servos", "watch")

_service_running = False


def _sleep_ms(ms):
    """Sleep \`\`ms\`\` milliseconds on MicroPython (\`\`sleep_ms\`\`) or CPython."""
    import time
    if hasattr(time, "sleep_ms"):
        time.sleep_ms(ms)
    else:
        time.sleep(ms / 1000.0)


def ready(extra=()):
    """Announce readiness to the IDE: \`\`SNK READY <caps...>\`\`.

    The IDE listens for this to know a Snakie program is running and servicing
    the control channel — so a SCAN button can drive it instead of asking you to
    run a program. \`\`extra\`\` adds capability tokens (e.g. \`\`scan:i2c\`\`).
    """
    caps = list(READY_CAPS) + list(extra)
    print("%s READY %s" % (SENTINEL, " ".join(caps)))


def start(i2c=None, buzzer_pin=None, range_trig=None, range_echo=None,
          screen_sda=None, screen_scl=None, screen_addr=0x3C,
          screen_sck=None, screen_mosi=None, screen_dc=None, screen_rst=None,
          screen_cs=None, screen_w=240, screen_h=240,
          servo_pin=None, background=False, hz=50):
    """Register the built-in control handlers + attach the buzzer, then announce.

    Then call \`\`control.poll()\`\` in your main loop to SERVICE commands — it drains
    the control channel non-blockingly AND emits the \`\`SNK READY\`\` heartbeat the
    IDE uses to detect a running program. Registers:

      * \`\`scan:wifi\`\` / \`\`scan:bt\`\` (and \`\`scan:i2c\`\` when you pass an \`\`i2c\`\` bus),
      * the \`\`buzzer\`\` receiver when you pass \`\`buzzer_pin\`\` — attaches the shared
        :data:\`buzzer\` to \`\`PWM(Pin(n))\`\` so the IDE's Buzzer panel can drive a
        speaker (\`\`tone\`\`/\`\`seq\`\`/\`\`stop\`\`/\`\`pin\`\`),
      * the \`\`range\`\` receiver when you pass BOTH \`\`range_trig\`\` and \`\`range_echo\`\` —
        attaches the shared :data:\`ranger\` to an HC-SR04 so the IDE's Range panel
        can retarget the wiring (\`\`pins <trig> <echo>\`\`); call \`\`inst.ranger.read()\`\`
        in your loop + \`\`inst.distance(mm)\`\` to feed the radar,
      * the \`\`screen\`\` receiver when you pass BOTH \`\`screen_sda\`\` and \`\`screen_scl\`\`
        — builds the shared :data:\`display\` on an I²C SSD1306 OLED so the IDE's
        Display panel can retarget the SDA/SCL pins + address and push text
        (\`\`pins <sda> <scl>\`\` / \`\`addr <0xNN>\`\` / \`\`text <row> …\`\`),
      * \`\`ping\`\` → an immediate \`\`SNK READY\`\` reply.

    The typical loop::

        inst.start(buzzer_pin=0)
        while True:
            inst.control.poll()
            time.sleep(0.02)

    \`\`background=True\`\` is EXPERIMENTAL: it spawns a second-core thread that polls
    for you, so the main loop needn't call \`\`control.poll()\`\`. It is UNRELIABLE on
    RP2040 — the thread shares stdin with the REPL, which can wedge the board on
    Stop / soft-reset — so it is OFF by default. Prefer main-loop polling above.
    """
    extra = ()
    control.on("scan:wifi", lambda payload: wifi_scan())
    control.on("scan:bt", lambda payload: bt_scan())
    if i2c is not None:
        control.on("scan:i2c", lambda payload: i2c_scan(i2c))
        extra = ("scan:i2c",)
    if buzzer_pin is not None:
        buzzer.set_pin(buzzer_pin)
        control.on("buzzer", lambda payload: buzzer_command(payload, buzzer))
    if range_trig is not None and range_echo is not None:
        ranger.set_pins(range_trig, range_echo)
        control.on("range", lambda payload: range_command(payload, ranger))
    # The \`screen\` receiver serves both an I²C SSD1306 (screen_sda/scl) and an
    # ST7789 SPI TFT (screen_sck/mosi/dc/rst). Pre-attach whichever bus was wired;
    # the panel can still retarget either at runtime (\`pins …\` / \`spi …\`).
    if screen_sda is not None and screen_scl is not None:
        display.set_pins(screen_sda, screen_scl, screen_addr)
        control.on("screen", lambda payload: screen_command(payload, display))
    elif screen_sck is not None and screen_mosi is not None:
        display.set_spi(screen_sck, screen_mosi, screen_dc, screen_rst, screen_cs,
                        screen_w, screen_h)
        control.on("screen", lambda payload: screen_command(payload, display))
    # The Servo panel attaches on the fly via \`pin <n>\`, so register it always;
    # pre-attach only if a servo_pin was given.
    if servo_pin is not None:
        servo.set_pin(servo_pin)
    control.on("servo", lambda payload: servo_command(payload, servo))
    # A Robot-View puppet slider drives many servos at once via \`servos\` (#416).
    control.on("servos", lambda payload: servos_command(payload))
    # \`watch\` drives whatever objects the user registered with inst.watch(...).
    control.on("watch", lambda payload: watch_command(payload, _watched))
    control.on("ping", lambda payload: ready(extra))
    ready(extra)
    if background:
        _start_thread(hz)


def _start_thread(hz):
    """EXPERIMENTAL: poll the control channel on the second core (see \`\`start\`\`)."""
    global _service_running
    if _service_running:
        return
    try:
        import _thread
    except ImportError:
        return  # no second core here — call control.poll() in your own loop
    _service_running = True
    _thread.start_new_thread(_service_loop, (hz,))


def _service_loop(hz):
    """Core-1 loop: just poll() (which drains commands + heartbeats) until stop()."""
    delay = max(1, int(1000 / hz)) if hz else 20
    while _service_running:
        try:
            control.poll()
        except Exception:
            pass
        _sleep_ms(delay)
        _sleep_ms(delay)


def stop():
    """Stop the background service + silence the buzzer.

    Sets the run flag false (the core-1 thread exits on its next tick) and aborts
    any in-progress buzzer sequence. Safe to call from the main loop's
    \`\`KeyboardInterrupt\`\` handler so Snakie's Stop button leaves the board quiet
    and the REPL usable.
    """
    global _service_running
    _service_running = False
    try:
        buzzer.stop()
    except Exception:
        pass


# ---------------------------------------------------------------------------
# Receiver helpers — thin actuators driven by the control channel. The protocol
# (the SNKCMD payload grammar) is the deliverable; actuation is minimal/illustrative
# and guards its hardware import so the module still imports under CPython.
# ---------------------------------------------------------------------------

def teleop(target="teleop", ctrl=None):
    """Return \`\`(axes, buttons_payload)\`\` for \`\`target\`\` from the control channel.

    \`\`axes\`\` is the parsed \`\`{name: float}\`\` dict; the raw payload (for custom
    button checks via \`\`ctrl.pressed\`\`) is the latest string. A thin convenience
    over :meth:\`Control.axes\` so a robot loop reads its joystick in one call.
    """
    ctrl = ctrl or control
    return ctrl.axes(target), ctrl.get(target)


class Buzzer:
    """Drive a passive buzzer/speaker from \`\`buzzer\`\` control commands.

    \`\`tone(freq, ms)\`\` plays a single tone; \`\`play_seq(pairs)\`\` plays a list of
    \`\`(freq, ms)\`\` notes in order (\`\`freq\`\` 0 = a silent rest); \`\`stop()\`\`
    silences immediately; \`\`set_pin(n)\`\` (re)targets the PWM pin. Pass a
    \`\`machine.PWM\`\` as \`\`pwm\`\` to actually sound, or build one with \`\`set_pin\`\`;
    with no PWM every call is a no-op (still importable + testable under CPython).

    The IDE pre-parses melodies/RTTTL and sends a compact \`\`seq\`\` note list, so
    the board needs no RTTTL parser. \`\`play(rtttl)\`\` is kept as a thin legacy hook.
    """

    def __init__(self, pwm=None):
        self._pwm = pwm
        # Set by stop() (possibly from the OTHER core) to abort an in-progress
        # play_seq between notes — so Snakie's Stop silences a long melody at once.
        self._abort = False
        # PWM duty (0..65535) used while a note sounds — the IDE's VOLUME slider
        # sets it via the \`vol\` command (set_volume); 32768 = 50% by default.
        self._duty = 32768

    def set_volume(self, level):
        """Set the sounding duty from a 0..1 \`\`level\`\` (the IDE VOLUME slider)."""
        try:
            self._duty = max(0, min(65535, int(float(level) * 65535)))
        except (ValueError, TypeError):
            pass

    def set_pin(self, n):
        """(Re)target the PWM pin: build \`\`PWM(Pin(n))\`\` (no-op without hardware).

        Silences any current tone first. Guards the \`\`machine\`\` import so the
        module stays importable/testable under CPython — when \`\`machine\`\` is
        unavailable this is inert and \`\`_pwm\`\` is left as-is.
        """
        self.stop()
        try:
            from machine import Pin, PWM
        except ImportError:
            _no_machine()  # raises on CircuitPython; inert under CPython (#1038)
            return
        self._pwm = PWM(Pin(int(n)))

    def tone(self, freq, ms=200):
        """Sound \`\`freq\`\` Hz for \`\`ms\`\` (no-op without a PWM pin)."""
        if self._pwm is None:
            return
        import time
        self._pwm.freq(int(freq))
        self._pwm.duty_u16(self._duty)
        time.sleep_ms(int(ms)) if hasattr(time, "sleep_ms") else time.sleep(ms / 1000)
        self._pwm.duty_u16(0)

    def stop(self):
        """Silence the buzzer NOW (duty 0) and abort any running sequence.

        Safe without a PWM pin, and safe to call from the OTHER core (it only
        flips a flag + zeroes the duty), so the main loop's Ctrl-C handler can
        cut a melody that's mid-play on the service core.
        """
        self._abort = True
        if self._pwm is not None:
            self._pwm.duty_u16(0)

    def play_seq(self, pairs):
        """Play a list of \`\`(freq, ms)\`\` notes in order; \`\`freq\`\` 0 is a rest.

        Blocking (runs on core 1 in the background service): for each note it
        sets the frequency + duty and sleeps \`\`ms\`\`, then briefly silences before
        the next so adjacent same-pitch notes are distinct. A \`\`freq\`\` of 0 sleeps
        silently for \`\`ms\`\`. No-op without a PWM pin.
        """
        if self._pwm is None:
            return
        import time
        sleep_ms = time.sleep_ms if hasattr(time, "sleep_ms") else (
            lambda ms: time.sleep(ms / 1000)
        )
        self._abort = False
        for freq, ms in pairs:
            if self._abort:  # stop() was called (maybe from the other core)
                break
            freq = int(freq)
            ms = int(ms)
            if freq > 0:
                self._pwm.freq(freq)
                self._pwm.duty_u16(self._duty)
            else:
                self._pwm.duty_u16(0)
            sleep_ms(ms)
            self._pwm.duty_u16(0)
            sleep_ms(20)

    def play(self, rtttl):
        """Play an RTTTL string (legacy hook — the IDE prefers \`\`seq\`\`).

        Left minimal on purpose: the IDE pre-parses RTTTL and sends a \`\`seq\`\`
        note list, so a real RTTTL parser on-board is optional. Returns the input.
        """
        return rtttl


def parse_seq(payload):
    """Parse a \`\`seq\`\` payload (\`\`<freq:ms>,<freq:ms>,…\`\`) → \`\`[(freq, ms), …]\`\`.

    Each pair is \`\`freq:ms\`\` (\`\`freq\`\` 0 = a rest). Whitespace and malformed pairs
    are tolerated/skipped. Pure + side-effect-free so it is unit-testable under
    CPython. \`\`parse_seq("440:200,0:100")\`\` → \`\`[(440, 200), (0, 100)]\`\`.
    """
    out = []
    if not payload:
        return out
    for tok in payload.replace(" ", "").split(","):
        if not tok or ":" not in tok:
            continue
        fs, _, ds = tok.partition(":")
        try:
            out.append((int(fs), int(ds)))
        except (ValueError, TypeError):
            continue
    return out


def buzzer_command(payload, buz=None):
    """Drive \`\`buz\`\` (a :class:\`Buzzer\`) from one \`\`buzzer\`\` control payload.

    Parses the \`\`<verb> <args>\`\` grammar and actuates:

      * \`\`tone <freq> <ms>\`\` → \`\`buz.tone(freq, ms)\`\`
      * \`\`seq <freq:ms>,…\`\`  → \`\`buz.play_seq([...])\`\` (\`\`freq\`\` 0 = rest)
      * \`\`stop\`\`             → \`\`buz.stop()\`\`
      * \`\`pin <n>\`\`          → \`\`buz.set_pin(n)\`\`
      * \`\`vol <0..1>\`\`       → \`\`buz.set_volume(level)\`\` (PWM duty)

    Defaults \`\`buz\`\` to the shared :data:\`buzzer\` singleton. Never raises on a
    malformed payload (it is fed from the IDE). Returns the verb it handled (or
    \`\`None\`\`), which keeps it easy to unit-test against a fake PWM.
    """
    buz = buz if buz is not None else buzzer
    if not payload:
        return None
    payload = payload.strip()
    sp = payload.find(" ")
    if sp == -1:
        verb, args = payload, ""
    else:
        verb, args = payload[:sp], payload[sp + 1:].strip()
    try:
        if verb == "tone":
            parts = args.split()
            freq = int(parts[0]) if len(parts) >= 1 else 0
            ms = int(parts[1]) if len(parts) >= 2 else 200
            buz.tone(freq, ms)
        elif verb == "seq":
            buz.play_seq(parse_seq(args))
        elif verb == "stop":
            buz.stop()
        elif verb == "pin":
            buz.set_pin(int(args.split()[0]))
        elif verb == "vol":
            buz.set_volume(float(args.split()[0]))
        else:
            return None
    except (ValueError, IndexError, TypeError):
        return None
    return verb


def _us_to_mm(us):
    """Convert an HC-SR04 echo pulse width (µs) to a distance in mm.

    Sound travels ~343 m/s ≈ 0.343 mm/µs; the echo pulse times the round trip
    (out + back), so halve it: \`\`0.343 / 2 = 0.1715\`\` mm per µs. Pure + integer
    result so it is cheap to call in a loop and easy to unit-test under CPython.
    """
    return int(us * 0.1715)


class Rangefinder:
    """Read an HC-SR04 ultrasonic distance sensor from \`\`range\`\` control commands.

    Two pins: \`\`trig\`\` (an OUTPUT the board pulses ~10 µs high to fire a ping) and
    \`\`echo\`\` (an INPUT that goes high for the round-trip flight time). \`\`read()\`\`
    fires a ping and times the echo with \`\`machine.time_pulse_us\`\`, returning the
    distance in **mm** (or \`\`None\`\` on a timeout / no pins). \`\`set_pins(trig, echo)\`\`
    (re)targets the wiring; the IDE's Range panel sends \`\`range pins <trig> <echo>\`\`
    when its TRIG/ECHO selectors change. Guards the \`\`machine\`\` import so the module
    stays importable/testable under CPython — with no hardware \`\`read()\`\` returns
    \`\`None\`\` and every call is a safe no-op.
    """

    def __init__(self, trig=None, echo=None):
        self._trig = None
        self._echo = None
        if trig is not None and echo is not None:
            self.set_pins(trig, echo)

    def set_pins(self, trig, echo):
        """(Re)target the trig (OUT) + echo (IN) pins; idle trig low.

        Builds \`\`Pin(int(trig), Pin.OUT)\`\` + \`\`Pin(int(echo), Pin.IN)\`\` and drops
        trig low so the next \`\`read()\`\` starts from a clean state. Guards the
        \`\`machine\`\` import so the module stays importable under CPython — when
        \`\`machine\`\` is unavailable this is inert and the pins are left as-is.
        """
        try:
            from machine import Pin
        except ImportError:
            _no_machine()  # raises on CircuitPython; inert under CPython (#1038)
            return
        self._trig = Pin(int(trig), Pin.OUT)
        self._echo = Pin(int(echo), Pin.IN)
        self._trig.value(0)

    def read(self):
        """Fire one ping and return the distance in mm, or \`\`None\`\`.

        Pulses trig high ~10 µs to launch a burst, then times the echo pulse with
        \`\`machine.time_pulse_us(echo, 1, 30000)\`\` (a 30 ms ≈ 5 m timeout). Returns
        \`\`None\`\` when there are no pins, \`\`machine\`\` is unavailable, or the pulse
        times out (\`\`time_pulse_us\`\` returns a negative value); otherwise converts
        the round-trip µs to mm via :func:\`_us_to_mm\`. Safe to call in a loop.
        """
        if self._trig is None or self._echo is None:
            return None
        try:
            import machine
            import time
        except ImportError:
            _no_machine()  # raises on CircuitPython; inert under CPython (#1038)
            return None
        self._trig.value(0)
        time.sleep_us(2) if hasattr(time, "sleep_us") else time.sleep(0.000002)
        self._trig.value(1)
        time.sleep_us(10) if hasattr(time, "sleep_us") else time.sleep(0.00001)
        self._trig.value(0)
        try:
            dur = machine.time_pulse_us(self._echo, 1, 30000)
        except Exception:
            return None
        if dur < 0:
            return None
        return _us_to_mm(dur)


def range_command(payload, rf=None):
    """Drive \`\`rf\`\` (a :class:\`Rangefinder\`) from one \`\`range\`\` control payload.

    Parses the \`\`<verb> <args>\`\` grammar and actuates:

      * \`\`pins <trig> <echo>\`\` → \`\`rf.set_pins(trig, echo)\`\` (retarget the wiring)

    Defaults \`\`rf\`\` to the shared :data:\`ranger\` singleton. Never raises on a
    malformed payload (it is fed from the IDE). Returns the verb it handled (or
    \`\`None\`\`), which keeps it easy to unit-test against a fake/real Rangefinder.
    """
    rf = rf if rf is not None else ranger
    if not payload:
        return None
    payload = payload.strip()
    sp = payload.find(" ")
    if sp == -1:
        verb, args = payload, ""
    else:
        verb, args = payload[:sp], payload[sp + 1:].strip()
    try:
        if verb == "pins":
            parts = args.split()
            rf.set_pins(int(parts[0]), int(parts[1]))
        else:
            return None
    except (ValueError, IndexError, TypeError):
        return None
    return verb


class Led:
    """Drive an LED (on/off, PWM brightness, or RGB) from \`\`led\`\` commands.

    \`\`set(on)\`\` toggles a digital pin; \`\`pwm(level)\`\` sets 0..1 brightness on a
    PWM pin; \`\`rgb(r,g,b)\`\` sets three 0..255 channels. Construct with whichever
    of \`\`pin\`\` (digital), \`\`pwm\`\` (single PWM), or \`\`rgb\`\` (3-tuple of PWMs) you
    have; missing hardware -> the matching call is a no-op.
    """

    def __init__(self, pin=None, pwm=None, rgb=None):
        self._pin = pin
        self._pwm = pwm
        self._rgb = rgb

    def set(self, on):
        """Turn the digital LED on/off (no-op without a pin)."""
        if self._pin is not None:
            self._pin.value(1 if on else 0)

    def pwm(self, level):
        """Set 0..1 brightness on the PWM LED (no-op without a PWM pin)."""
        if self._pwm is not None:
            level = max(0.0, min(1.0, float(level)))
            self._pwm.duty_u16(int(level * 65535))

    def rgb(self, r, g, b):
        """Set an RGB LED's 0..255 channels (no-op without 3 PWMs)."""
        if self._rgb is not None:
            chans = (r, g, b)
            for pwm, val in zip(self._rgb, chans):
                pwm.duty_u16(int(max(0, min(255, int(val))) / 255 * 65535))


class Screen:
    """Drive a text display from \`\`screen\`\` commands + echo to the IDE.

    \`\`text(lines, addr=...)\`\` both pushes the rows to an attached \`\`display\`\`
    (anything with a \`\`.text\`\`/\`\`.show\`\` API, optional) AND emits a
    \`\`SNK SCR … text …\`\` telemetry line so the IDE mirrors it. With no display
    attached it is purely the telemetry echo.
    """

    def __init__(self, display=None, addr="0x3C"):
        self._display = display
        self._addr = addr

    def text(self, lines, addr=None):
        """Show + echo \`\`lines\`\` (an iterable of row strings)."""
        addr = addr or self._addr
        rows = list(lines)
        disp = self._display
        if disp is not None and hasattr(disp, "text") and hasattr(disp, "show"):
            try:
                disp.fill(0)
                for i, row in enumerate(rows):
                    disp.text(str(row), 0, i * 10)
                disp.show()
            except Exception:
                pass
        screen(rows, addr=addr)


# ---------------------------------------------------------------------------
# I²C display (SSD1306 OLED) — pin mux + a real driver + the \`screen\` receiver.
# ---------------------------------------------------------------------------

# The RP2040 (Pico) I²C pin mux: each block exposes SDA/SCL on a fixed set of
# GPIOs. A pair is valid iff BOTH pins belong to the SAME block (SDA from its SDA
# set AND SCL from its SCL set). These tables back :func:\`_i2c_block_for_pins\` and
# the IDE's invalid-pin warning, so keep them in lock-step with the panel's mux.
_I2C0_SDA = (0, 4, 8, 12, 16, 20)
_I2C0_SCL = (1, 5, 9, 13, 17, 21)
_I2C1_SDA = (2, 6, 10, 14, 18, 26)
_I2C1_SCL = (3, 7, 11, 15, 19, 27)


def _i2c_block_for_pins(sda, scl):
    """Return the RP2040 I²C block (0 or 1) a \`\`(sda, scl)\`\` pair selects, or None.

    A pair is valid only when both pins live in the SAME block's SDA/SCL sets
    (see the mux tables above): block 0 wants SDA∈{0,4,8,12,16,20} & SCL∈{1,5,9,
    13,17,21}; block 1 wants SDA∈{2,6,10,14,18,26} & SCL∈{3,7,11,15,19,27}. Any
    cross-block pair or an unknown pin yields \`\`None\`\` (the IDE warns and the driver
    raises a guided error). Pure + side-effect-free for unit tests.
    """
    try:
        sda = int(sda)
        scl = int(scl)
    except (TypeError, ValueError):
        return None
    if sda in _I2C0_SDA and scl in _I2C0_SCL:
        return 0
    if sda in _I2C1_SDA and scl in _I2C1_SCL:
        return 1
    return None


def _pins_str(xs):
    """\`0/4/8\` — a compact pin list for the guided pin-pair error messages."""
    return "/".join(str(x) for x in xs)


def _bad_i2c_pair_msg(sda, scl):
    """A guided error for an SDA/SCL pair that isn't on one I²C block — names the
    valid pins of each bus so the user can pick a matching pair (issue: XIAO I²C1)."""
    return (
        "SDA GP%s / SCL GP%s aren't a valid I2C pair. On the RP2040/RP2350 each pin "
        "is fixed to one bus: I2C0 = SDA(%s)+SCL(%s); I2C1 = SDA(%s)+SCL(%s). Use two "
        "pins from the same bus (the XIAO's onboard screen is SDA GP6 + SCL GP7 on I2C1)."
        % (sda, scl, _pins_str(_I2C0_SDA), _pins_str(_I2C0_SCL),
           _pins_str(_I2C1_SDA), _pins_str(_I2C1_SCL))
    )


# The RP2040 SPI pin mux: each block drives SCK/MOSI(TX) on a fixed set of GPIOs.
# A pair is valid iff both pins live in the SAME block. Backs :func:\`_spi_block_for_pins\`
# and the IDE's ST7789 invalid-pin warning (kept in lock-step with the panel's mux).
_SPI0_SCK = (2, 6, 18, 22)
_SPI0_TX = (3, 7, 19, 23)
_SPI1_SCK = (10, 14, 26)
_SPI1_TX = (11, 15, 27)


def _spi_block_for_pins(sck, mosi):
    """Return the RP2040 SPI block (0 or 1) a \`\`(sck, mosi)\`\` pair selects, or None.

    Valid only when both pins live in the SAME block's SCK/TX sets: block 0 wants
    SCK∈{2,6,18,22} & MOSI∈{3,7,19,23}; block 1 wants SCK∈{10,14,26} & MOSI∈{11,15,
    27}. Any cross-block pair or unknown pin yields \`\`None\`\` (the IDE warns and the
    driver raises a guided error). Pure + side-effect-free for unit tests.
    """
    try:
        sck = int(sck)
        mosi = int(mosi)
    except (TypeError, ValueError):
        return None
    if sck in _SPI0_SCK and mosi in _SPI0_TX:
        return 0
    if sck in _SPI1_SCK and mosi in _SPI1_TX:
        return 1
    return None


def _bad_spi_pair_msg(sck, mosi):
    """A guided error for an SCK/MOSI pair that isn't on one SPI block."""
    return (
        "SCK GP%s / MOSI GP%s aren't a valid SPI pair. On the RP2040/RP2350 each pin "
        "is fixed to one bus: SPI0 = SCK(%s)+MOSI(%s); SPI1 = SCK(%s)+MOSI(%s). Use two "
        "pins from the same bus."
        % (sck, mosi, _pins_str(_SPI0_SCK), _pins_str(_SPI0_TX),
           _pins_str(_SPI1_SCK), _pins_str(_SPI1_TX))
    )


# The standard SSD1306 init sequence (matches the canonical MicroPython driver).
_SSD1306_INIT = (
    0xAE, 0x20, 0x00, 0x40, 0xA1, 0xA8, 0x3F, 0xC8, 0xD3, 0x00,
    0xDA, 0x12, 0xD5, 0x80, 0xD9, 0xF1, 0xDB, 0x20, 0x81, 0xFF,
    0xA4, 0xA6, 0x8D, 0x14, 0xAF,
)


class _SSD1306:
    """A minimal bundled SSD1306 I²C OLED driver (fallback for no \`\`ssd1306\`\`).

    Uses \`\`framebuf\`\` (MONO_VLSB, the SSD1306 page format) for \`\`fill\`\`/\`\`text\`\`
    and pushes the buffer with \`\`i2c.writeto\`\` in the standard init + addressing
    sequence. Built ONLY when both \`\`framebuf\`\` and a working \`\`machine.I2C\`\` are
    present (guarded by the caller), so the module still imports under CPython.
    """

    def __init__(self, w, h, i2c, addr=0x3C):
        import framebuf
        self.w = w
        self.h = h
        self._i2c = i2c
        self._addr = addr
        self._buf = bytearray((h // 8) * w)
        self._fb = framebuf.FrameBuffer(self._buf, w, h, framebuf.MONO_VLSB)
        for cmd in _SSD1306_INIT:
            self._cmd(cmd)
        self.fill(0)
        self.show()

    def _cmd(self, c):
        self._i2c.writeto(self._addr, bytes((0x80, c)))

    def fill(self, c):
        self._fb.fill(c)

    def text(self, s, x, y, c=1):
        self._fb.text(s, x, y, c)

    def show(self):
        # Window the column/page address to the full panel, then stream the buffer.
        for c in (0x21, 0, self.w - 1, 0x22, 0, (self.h // 8) - 1):
            self._cmd(c)
        self._i2c.writeto(self._addr, b"\\x40" + self._buf)


# ST7789 colour TFT (SPI) — the RAM offset per common panel size, so the address
# window lands on the visible area (ST7789 RAM is 240×320; smaller/rotated panels
# sit at an offset). Keyed by (w, h); unknown sizes fall back to (0, 0).
_ST7789_OFFSETS = {
    (240, 240): (0, 0),
    (240, 320): (0, 0),
    (135, 240): (52, 40),
    (170, 320): (35, 0),
}


# Band height (rows) for the ST7789's chunked renderer. A small reusable strip
# buffer (w × this × 2 bytes ≈ 7.7 KB at 240 px wide) means we NEVER need a
# contiguous full-screen framebuffer — a 240×320 RGB565 frame is ~150 KB and fails
# to allocate on a Pico once a program + this library are loaded (issue: the panel
# looked dead because set_spi swallowed that MemoryError → telemetry-only).
_ST7789_BAND = 16


class _ST7789:
    """A minimal bundled ST7789 SPI TFT driver (no external driver needed).

    Exposes the SAME \`\`fill\`\`/\`\`text\`\`/\`\`show\`\` interface as :class:\`_SSD1306\` so
    :class:\`Display\` drives either transparently — but renders the screen in narrow
    horizontal BANDS through ONE small reusable \`\`framebuf\`\` strip (\`\`w\`\` ×
    :data:\`_ST7789_BAND\` px) instead of a full-screen buffer. The big buffer failed
    to allocate on a Pico once a user program was loaded, so the panel stayed dark;
    the band renderer is what makes it actually light up on real hardware.

    \`\`fill\`\`/\`\`text\`\` just RECORD the intent (a background colour + a list of text
    ops); \`\`show\`\` paints every band from that record. Text is the framebuf 8×8 font
    in white on black. Built ONLY when \`\`framebuf\`\` + \`\`machine\`\` are present.

    NOTE: intentionally illustrative — one text colour, one font, per-size offsets
    for the common panels; \`\`rst\`\` may be \`\`< 0\`\` for boards with NO reset GPIO
    (e.g. the Pimoroni Pico Explorer/Display, whose backlight is hard-wired on and
    whose GP20/21 are I²C). Odd variants may need a different offset/rotation —
    install a dedicated ST7789 driver for full control (mirror + push work either way).
    """

    def __init__(self, spi, dc, cs, rst, w, h):
        import framebuf
        from machine import Pin
        self.w = w
        self.h = h
        self._spi = spi
        self._dc = Pin(int(dc), Pin.OUT)
        self._cs = Pin(int(cs), Pin.OUT) if cs is not None and int(cs) >= 0 else None
        self._rst = Pin(int(rst), Pin.OUT) if rst is not None and int(rst) >= 0 else None
        self._xoff, self._yoff = _ST7789_OFFSETS.get((w, h), (0, 0))
        self._fill = 0x0000          # recorded background colour
        self._ops = []               # recorded (text, x, y, colour) draw ops
        # ONE reusable strip buffer (w × _ST7789_BAND px) — never a full frame.
        self._bandh = _ST7789_BAND
        self._buf = bytearray(w * self._bandh * 2)
        self._fb = framebuf.FrameBuffer(self._buf, w, self._bandh, framebuf.RGB565)
        self._mv = memoryview(self._buf)
        self._reset()
        self._init()
        self.fill(0)
        self.show()

    def _cs_low(self):
        if self._cs is not None:
            self._cs.value(0)

    def _cs_high(self):
        if self._cs is not None:
            self._cs.value(1)

    def _reset(self):
        import time
        if self._rst is not None:
            self._rst.value(1); time.sleep_ms(10)
            self._rst.value(0); time.sleep_ms(10)
            self._rst.value(1); time.sleep_ms(120)

    def _cmd(self, c, data=None):
        self._cs_low()
        self._dc.value(0)
        self._spi.write(bytes((c,)))
        if data is not None:
            self._dc.value(1)
            self._spi.write(bytes(data))
        self._cs_high()

    def _init(self):
        import time
        self._cmd(0x01)              # SWRESET (software — works with no reset GPIO)
        time.sleep_ms(150)
        self._cmd(0x11)              # SLPOUT
        time.sleep_ms(120)
        self._cmd(0x3A, (0x55,))     # COLMOD: 16-bit/px (RGB565)
        self._cmd(0x36, (0x00,))     # MADCTL: row/col order
        self._cmd(0x21)              # INVON — ST7789 needs inversion for true colour
        self._cmd(0x13)              # NORON
        self._cmd(0x29)              # DISPON
        time.sleep_ms(50)

    def fill(self, c):
        # Record the background (0 → black, non-zero → white) + clear text ops.
        self._fill = 0xFFFF if c else 0x0000
        self._ops = []

    def text(self, s, x, y, c=1):
        # Record a text op; show() paints it into whichever band(s) it lands in.
        self._ops.append((s, x, y, 0xFFFF if c else 0x0000))

    def _paint_band(self, top, rows):
        # Address-window this band (offset for smaller panels), then stream its strip.
        x1 = self._xoff + self.w - 1
        y0 = self._yoff + top
        y1 = self._yoff + top + rows - 1
        self._cmd(0x2A, (self._xoff >> 8, self._xoff & 0xFF, x1 >> 8, x1 & 0xFF))  # CASET
        self._cmd(0x2B, (y0 >> 8, y0 & 0xFF, y1 >> 8, y1 & 0xFF))                  # RASET
        self._cs_low()
        self._dc.value(0)
        self._spi.write(bytes((0x2C,)))  # RAMWR
        self._dc.value(1)
        self._spi.write(self._mv[: self.w * rows * 2])
        self._cs_high()

    def show(self):
        # Paint the whole panel band-by-band from the recorded fill + text ops.
        for top in range(0, self.h, self._bandh):
            rows = self._bandh if top + self._bandh <= self.h else self.h - top
            self._fb.fill(self._fill)
            for s, x, y, col in self._ops:
                self._fb.text(s, x, y - top, col)  # framebuf clips out-of-band rows
            self._paint_band(top, rows)


class Display:
    """Drive a real I²C SSD1306 OLED from \`\`screen\`\` commands + echo to the IDE.

    \`\`set_pins(sda, scl, addr=0x3C, w=128, h=64)\`\` derives the RP2040 I²C block
    from the pins (via :func:\`_i2c_block_for_pins\`; a cross-bus pair raises a guided
    error), builds \`\`I2C(block, sda=Pin(sda), scl=Pin(scl))\`\`, then a
    panel: the installed \`\`ssd1306.SSD1306_I2C\`\` if present, else the bundled
    :class:\`_SSD1306\`. \`\`text(lines)\`\` draws each row (\`\`y = i*10\`\`) on the real
    panel AND emits a \`\`SNK SCR <addr> text …\`\` line so the IDE mirrors it.

    Every hardware import is guarded so the module stays importable/testable under
    CPython — with no \`\`machine\`\`/\`\`framebuf\`\` \`\`set_pins\`\` is inert (no panel) and
    \`\`text\`\` is purely the telemetry echo (exactly like the legacy :class:\`Screen\`).
    """

    def __init__(self, addr="0x3C"):
        self._i2c = None
        self._oled = None
        self._addr = addr  # the bus-address LABEL for the SCR echo (e.g. "0x3C")

    def set_pins(self, sda, scl, addr=0x3C, w=128, h=64):
        """(Re)build the I²C bus + the SSD1306 panel on \`\`sda\`\`/\`\`scl\`\`.

        Derives the I²C block from the pins; a cross-bus pair raises a guided
        \`\`ValueError\`\` naming the valid pins (on hardware only — inert under CPython).
        Prefers an installed \`\`ssd1306\`\` driver, falling back to the bundled
        :class:\`_SSD1306\`. Guards every hardware import so it is inert under
        CPython (the panel is left unbuilt; \`\`text\`\` still echoes telemetry).
        """
        self._addr = "0x%02X" % int(addr) if isinstance(addr, int) else str(addr)
        block = _i2c_block_for_pins(sda, scl)
        try:
            from machine import Pin, I2C
        except ImportError:
            _no_machine()  # raises on CircuitPython (#1038)
            return  # no hardware (CPython) — inert; text() still echoes telemetry
        if block is None:
            # A cross-bus pair (e.g. SDA on I²C1, SCL on I²C0) — the hardware would
            # raise a cryptic "bad SDA pin". Fail with a guided message instead.
            raise ValueError(_bad_i2c_pair_msg(sda, scl))
        self._i2c = I2C(block, sda=Pin(int(sda)), scl=Pin(int(scl)))
        try:
            import ssd1306
            self._oled = ssd1306.SSD1306_I2C(w, h, self._i2c, int(addr))
            return
        except Exception:
            pass
        try:
            self._oled = _SSD1306(w, h, self._i2c, int(addr))
        except Exception:
            self._oled = None  # no framebuf / panel — telemetry-only

    def set_spi(self, sck, mosi, dc, rst, cs, w=240, h=240):
        """(Re)build an ST7789 colour TFT on an SPI bus (issue: SPI displays).

        Derives the SPI block from \`\`sck\`\`/\`\`mosi\`\` (a cross-bus pair raises a guided
        error), builds \`\`SPI(block, sck=Pin(sck), mosi=Pin(mosi))\`\` at 30 MHz, then
        the bundled :class:\`_ST7789\` on \`\`dc\`\`/\`\`rst\`\`/\`\`cs\`\` at \`\`w\`\`×\`\`h\`\`. \`\`cs\`\`
        may be \`\`None\`\` / \`\`< 0\`\` (tied low, no CS pin). The echo label becomes
        \`\`st7789\`\` so the IDE's mirror tags the source. Guards every hardware import
        (inert under CPython — the panel stays unbuilt; \`\`text\`\` still echoes
        telemetry); a buffer too big for RAM falls back to telemetry-only.
        """
        self._addr = "st7789"  # single-token label for the SNK SCR echo
        block = _spi_block_for_pins(sck, mosi)
        cs_pin = None if cs is None or int(cs) < 0 else int(cs)
        try:
            from machine import Pin, SPI
        except ImportError:
            self._oled = None
            _no_machine()  # raises on CircuitPython (#1038)
            return  # no hardware (CPython) — inert; text() still echoes telemetry
        if block is None:
            self._oled = None  # cross-bus SCK/MOSI — guide instead of a cryptic error
            raise ValueError(_bad_spi_pair_msg(sck, mosi))
        try:
            spi = SPI(block, baudrate=30_000_000, sck=Pin(int(sck)), mosi=Pin(int(mosi)))
            self._oled = _ST7789(spi, dc, cs_pin if cs_pin is not None else -1, rst, int(w), int(h))
        except Exception:
            self._oled = None  # no framebuf / not enough RAM — telemetry-only

    def set_addr(self, addr):
        """Set the bus-address label used in the \`\`SNK SCR\`\` echo (e.g. \`\`0x3D\`\`)."""
        self._addr = "0x%02X" % int(addr) if isinstance(addr, int) else str(addr)

    def text(self, lines):
        """Draw + echo \`\`lines\`\` (an iterable of row strings).

        Renders each row at \`\`y = i*10\`\` on the real SSD1306 (\`\`fill(0)\`\` →
        \`\`text\`\` per row → \`\`show\`\`) when a panel is attached, then ALWAYS emits a
        \`\`SNK SCR <addr> text …\`\` line so the IDE mirrors it. No-op on the panel
        without hardware; never raises.
        """
        rows = list(lines)
        oled = self._oled
        if oled is not None:
            try:
                oled.fill(0)
                for i, row in enumerate(rows):
                    oled.text(str(row), 0, i * 10)
                oled.show()
            except Exception:
                pass
        screen(rows, addr=self._addr)


def screen_command(payload, disp=None):
    """Drive \`\`disp\`\` (a :class:\`Display\`) from one \`\`screen\`\` control payload.

    Parses the \`\`<verb> <args>\`\` grammar and actuates:

      * \`\`pins <sda> <scl>\`\` → \`\`disp.set_pins(sda, scl)\`\` (retarget the I²C bus)
      * \`\`addr <0xNN>\`\`      → \`\`disp.set_addr(addr)\`\` (the SCR echo address)
      * \`\`text <row> [<row> …]\`\` → \`\`disp.text(rows)\`\` (each row is \`\`_\`\`-encoded ↔
        spaces, matching the \`\`SNK SCR text\`\` packing)

    Defaults \`\`disp\`\` to the shared :data:\`display\` singleton. Never raises on a
    malformed payload (it is fed from the IDE). Returns the verb it handled (or
    \`\`None\`\`), which keeps it easy to unit-test against a fake/real Display.
    """
    disp = disp if disp is not None else display
    if not payload:
        return None
    payload = payload.strip()
    sp = payload.find(" ")
    if sp == -1:
        verb, args = payload, ""
    else:
        verb, args = payload[:sp], payload[sp + 1:].strip()
    try:
        if verb == "pins":
            parts = args.split()
            disp.set_pins(int(parts[0]), int(parts[1]))
        elif verb == "spi":
            # spi <sck> <mosi> <dc> <rst> <cs> <w> <h> — retarget an ST7789 TFT.
            # cs may be -1 (tied). w/h default to 240 when omitted.
            p = args.split()
            cs = int(p[4]) if len(p) > 4 else -1
            w = int(p[5]) if len(p) > 5 else 240
            h = int(p[6]) if len(p) > 6 else 240
            disp.set_spi(int(p[0]), int(p[1]), int(p[2]), int(p[3]), cs, w, h)
        elif verb == "addr":
            if not args:
                return None
            disp.set_addr(int(args, 0) if args[:2].lower() == "0x" else int(args))
        elif verb == "text":
            rows = [tok.replace("_", " ") for tok in args.split(" ")] if args else []
            disp.text(rows)
        else:
            return None
    except (ValueError, IndexError, TypeError):
        return None
    return verb


class Servo:
    """Drive a hobby servo (SG90 etc.) from \`\`servo\`\` control commands.

    \`\`angle(deg)\`\` moves to an angle (0..180); \`\`set_pin(n)\`\` (re)attaches the PWM
    at 50 Hz; \`\`detach()\`\` releases it. Pass a \`\`machine.PWM\`\` as \`\`pwm\`\` to move
    real hardware, or build one with \`\`set_pin\`\` — with no PWM every call is a
    no-op (still importable + testable under CPython). Each \`\`angle\`\` also emits
    \`\`SNK PWM servo <freq> <duty>\`\` so the IDE Servo panel shows the position.
    """

    def __init__(self, pwm=None, freq=50, min_us=500, max_us=2500, pin=None):
        self._pwm = pwm
        self._freq = freq
        self._period_us = 1000000 // freq
        self.min_us = min_us
        self.max_us = max_us
        self.angle_deg = 90
        # The GPIO number, when known — emitted as pin-keyed SERVO telemetry so
        # Robot View can drive the mapped URDF joint (#313). Set here works even
        # with no \`\`machine\`\` (the simulator), so headless robots still animate.
        self.pin = None
        if pwm is not None:
            # A hand-built \`\`PWM(Pin(n))\`\` may not be at the servo frequency — set
            # it so \`\`Servo(PWM(Pin(n)))\`\` from generated code works electrically.
            try:
                pwm.freq(freq)
            except Exception:  # noqa: BLE001 - a fake/odd PWM without freq() is fine
                pass
            # \`\`Servo(pwm, pin=n)\`\` remembers the GPIO for SNK SERVO telemetry.
            if pin is not None:
                self.pin = int(pin)
        elif pin is not None:
            self.set_pin(pin)  # build the PWM from the pin

    def set_pin(self, n):
        """(Re)target the PWM pin: build \`\`PWM(Pin(n))\`\` at 50 Hz (no-op w/o hw)."""
        self.pin = int(n)  # remembered regardless of hardware, for SERVO telemetry
        try:
            from machine import Pin, PWM
        except ImportError:
            _no_machine()  # raises on CircuitPython; inert under CPython (#1038)
            return
        self._pwm = PWM(Pin(int(n)))
        self._pwm.freq(self._freq)

    def _us(self, deg):
        deg = 0 if deg < 0 else 180 if deg > 180 else deg
        return self.min_us + (deg / 180.0) * (self.max_us - self.min_us)

    def angle(self, deg):
        """Move to \`\`deg\`\` (0..180); drive the PWM + report the position."""
        deg = int(0 if deg < 0 else 180 if deg > 180 else deg)
        self.angle_deg = deg
        duty = self._us(deg) / self._period_us
        if self._pwm is not None:
            self._pwm.duty_u16(int(duty * 65535))
        print("%s PWM servo %s %s" % (SENTINEL, self._freq, duty))
        # Pin-keyed position for Robot View's servo->joint binding (#313).
        if self.pin is not None:
            print("%s SERVO %s %s" % (SENTINEL, self.pin, deg))
        return deg

    def detach(self):
        """Release the servo (stop holding torque)."""
        if self._pwm is not None:
            self._pwm.duty_u16(0)


def servo_command(payload, servo=None):
    """Drive \`\`servo\`\` (a :class:\`Servo\`) from one \`\`servo\`\` control payload.

      * \`\`angle <deg>\`\` → \`\`servo.angle(deg)\`\`
      * \`\`pin <n>\`\`     → \`\`servo.set_pin(n)\`\` (attach on GP<n>)
      * \`\`detach\`\`      → \`\`servo.detach()\`\`

    Defaults to the shared :data:\`servo\` singleton. Never raises on a malformed
    payload; returns the verb handled (or \`\`None\`\`), so it is easy to unit-test.
    """
    srv = servo if servo is not None else globals().get("servo")
    if srv is None or not payload:
        return None
    payload = payload.strip()
    sp = payload.find(" ")
    if sp == -1:
        verb, args = payload, ""
    else:
        verb, args = payload[:sp], payload[sp + 1:].strip()
    try:
        if verb == "angle":
            srv.angle(int(float(args.split()[0])))
        elif verb == "pin":
            srv.set_pin(int(args.split()[0]))
        elif verb == "detach":
            srv.detach()
        else:
            return None
    except (ValueError, IndexError, TypeError):
        return None
    return verb


def servos_command(payload, factory=None):
    """Drive SEVERAL servos from one \`\`servos\`\` control payload (#416).

    The payload is space-separated \`\`<pin>:<deg>\`\` (or \`\`<pin>=<deg>\`\`) pairs, so a
    Robot-View puppet slider can move a whole limb at once::

        SNKCMD servos 0:90 1:45 15:120

    Each pin is attached/reused via :func:\`servo_on\` (override with \`\`factory\`\` for
    tests) and set to its angle. Never raises on a malformed token — the bad pair
    is skipped. Returns the number of servos driven, so it is easy to unit-test.
    """
    if not payload:
        return 0
    make = factory if factory is not None else globals().get("servo_on")
    if make is None:
        return 0
    driven = 0
    for tok in payload.split():
        sep = tok.find(":")
        if sep == -1:
            sep = tok.find("=")
        if sep <= 0:
            continue
        try:
            pin = int(tok[:sep])
            deg = int(float(tok[sep + 1:]))
        except (ValueError, IndexError):
            continue
        try:
            make(pin).angle(deg)
            driven += 1
        except Exception:  # a bad pin / no PWM — skip, keep driving the rest
            continue
    return driven


# ---------------------------------------------------------------------------
# Object binding (\`watch\`) — register REAL Python objects (a \`\`machine.PWM\`\` /
# \`\`I2C\`\` / \`\`ADC\`\` / \`\`Pin\`\`, or YOUR OWN driver) so the IDE can offer the right
# instrument BY TYPE. The library only CLASSIFIES (duck-typing, so it is portable
# across ports and works on code we didn't write) and RELAYS state/commands — it
# never owns the object. \`\`watch\`\` announces each object with \`\`SNK BIND\`\`; the
# IDE maps the kind to an instrument (PWM → Oscilloscope/Servo, ADC → Multimeter,
# …); \`\`update()\`\` then streams state on the EXISTING \`\`SNK\`\` telemetry so those
# panels render it live with no new wiring.
# ---------------------------------------------------------------------------

_watched = {}  # name -> object


def _is_imu(obj):
    """True for a 6-/9-DoF IMU driver, across common method names (ours,
    Pimoroni, generic): \`\`read_accel_gyro\`\` / \`\`read_accelerometer_gyro_data\`\` /
    \`\`read_accel\`\` + \`\`read_gyro\`\`."""
    return (
        hasattr(obj, "read_accel_gyro")
        or hasattr(obj, "read_accelerometer_gyro_data")
        or (hasattr(obj, "read_accel") and hasattr(obj, "read_gyro"))
        # \`accel()\` — the naming BOTH bundled drivers use (\`lsm6ds3\`, \`mpu6050\`).
        # Without this neither could be \`watch\`ed as an IMU: they fell through
        # every branch of \`_classify\` and bound as nothing at all.
        or hasattr(obj, "accel")
    )


def _is_env(obj):
    """True for an environmental sensor driver exposing \`\`temperature\`\` +
    \`\`pressure\`\` + \`\`humidity\`\` (e.g. the bundled BME280 driver)."""
    return (
        hasattr(obj, "temperature")
        and hasattr(obj, "pressure")
        and hasattr(obj, "humidity")
    )


def _classify(obj):
    """Best-effort object KIND by duck-typing (methods, most-specific first).

    Returns \`\`env\`\`/\`\`imu\`\`/\`\`servo\`\`/\`\`pwm\`\`/\`\`i2c\`\`/\`\`adc\`\`/\`\`pin\`\` or \`\`None\`\`.
    An environmental sensor (temperature+pressure+humidity, e.g. a BME280) and an
    IMU (accel+gyro reader) are checked first; a Servo-like driver (\`\`angle\`\`)
    before a bare \`\`Pin\`\` (\`\`value\`\`); a \`\`PWM\`\` (\`\`duty_u16\`\`) before an \`\`ADC\`\`
    (\`\`read_u16\`\`). Never raises.
    """
    if _is_env(obj):
        return "env"
    if _is_imu(obj):
        return "imu"
    if hasattr(obj, "angle"):
        return "servo"
    if hasattr(obj, "duty_u16") or hasattr(obj, "duty"):
        return "pwm"
    if hasattr(obj, "scan"):  # a machine.I2C / SoftI2C bus
        return "i2c"
    if hasattr(obj, "read_u16"):
        return "adc"
    if hasattr(obj, "value"):
        return "pin"
    return None


def watch(*args, **kwargs):
    """Register real object(s) to visualise, by name — \`\`SNK BIND <name> <kind>\`\`.

    \`\`watch(pwm=pwm, pot=adc)\`\` or \`\`watch("pwm", pwm)\`\`. The IDE reads the BIND
    descriptor to offer the matching instrument; call :func:\`update\` each loop to
    stream the objects' live state. Works with your OWN objects (only the methods
    matter — see :func:\`_classify\`).
    """
    pairs = dict(kwargs)
    if len(args) == 2 and isinstance(args[0], str):
        pairs[args[0]] = args[1]
    for name, obj in pairs.items():
        _watched[name] = obj
        print("%s BIND %s %s" % (SENTINEL, name, _classify(obj) or "other"))


def unwatch(name):
    """Stop watching \`\`name\`\` (emits \`\`SNK BIND <name> none\`\`)."""
    _watched.pop(name, None)
    print("%s BIND %s none" % (SENTINEL, name))


def _pwm_freq_duty(obj):
    """\`\`(freq_hz, duty 0..1)\`\` for a PWM-like object, best-effort (never raises)."""
    try:
        freq = obj.freq()
    except Exception:
        freq = 0
    try:
        duty = obj.duty_u16() / 65535
    except Exception:
        try:
            duty = obj.duty() / 1023  # legacy 10-bit duty (ESP8266 etc.)
        except Exception:
            duty = 0.0
    return freq, duty


def _imu_euler(obj):
    """\`\`(roll, pitch, yaw)\`\` in degrees from an IMU: roll/pitch are the
    accelerometer tilt (rotation about the board's X / Y axes), yaw the
    magnetometer heading (about Z, \`\`0\`\` when there's no readable magnetometer).

    Yaw uses only a **non-blocking continuous** \`\`read_mag\`\` gated on an explicit
    \`\`mag_supported\`\` flag — single-shot magnetometer drivers (which busy-wait per
    read) are skipped so a tight \`\`update()\`\` loop never stalls. A bad/short mag
    read degrades to \`\`yaw = 0\`\` while still emitting the valid roll/pitch."""
    from math import atan2, sqrt, degrees

    if hasattr(obj, "read_accel"):
        a = obj.read_accel()
    elif hasattr(obj, "read_accel_gyro"):
        a = obj.read_accel_gyro()
    elif hasattr(obj, "read_accelerometer_gyro_data"):
        a = obj.read_accelerometer_gyro_data()
    else:
        # The bundled drivers' naming (\`lsm6ds3\`, \`mpu6050\`). Checked LAST so an
        # existing driver's behaviour is untouched.
        a = obj.accel()
    ax, ay, az = a[0], a[1], a[2]
    roll = degrees(atan2(ay, az))
    pitch = degrees(atan2(-ax, sqrt(ay * ay + az * az)))
    yaw = 0.0
    try:
        if getattr(obj, "mag_supported", False) and hasattr(obj, "read_mag"):
            m = obj.read_mag()
            if m is not None and len(m) >= 2:
                yaw = degrees(atan2(m[1], m[0]))
    except Exception:
        pass
    return roll, pitch, yaw


def update():
    """Emit the live state of every :func:\`watch\`-ed object on the \`\`SNK\`\` stream.

    Call each loop (after \`\`control.poll()\`\`). Reuses the existing telemetry so the
    dock renders watched objects with no extra code: a PWM → \`\`SNK PWM <name>
    <freq> <duty>\`\` (Oscilloscope/Servo); an ADC → \`\`SNK METER <name> <volts>\`\`
    (Multimeter); an IMU → \`\`SNK IMU <name> <roll> <pitch> <yaw>\`\` (3-D attitude),
    with roll/pitch from the accelerometer tilt and yaw from the magnetometer.
    """
    for name, obj in _watched.items():
        kind = _classify(obj)
        if kind == "pwm" or kind == "servo":
            freq, duty = _pwm_freq_duty(obj)
            print("%s PWM %s %s %s" % (SENTINEL, name, freq, duty))
        elif kind == "adc":
            try:
                print("%s METER %s %s V" % (SENTINEL, name, obj.read_u16() / 65535 * 3.3))
            except Exception:
                pass
        elif kind == "imu":
            try:
                roll, pitch, yaw = _imu_euler(obj)
                print("%s IMU %s %s %s %s" % (SENTINEL, name, roll, pitch, yaw))
            except Exception:
                pass
        elif kind == "env":
            # An environmental sensor (#216): one burst read() when available
            # (atomic + cheapest), else the three properties.
            try:
                if hasattr(obj, "read"):
                    t, p, h = obj.read()
                else:
                    t, p, h = obj.temperature, obj.pressure, obj.humidity
                print("%s ENV %s %s %s %s" % (SENTINEL, name, t, p, h))
            except Exception:
                pass


def watch_command(payload, watched=None):
    """Apply one \`\`watch\`\` control command to a bound object.

    \`\`<name> <verb> <args>\`\`: a PWM takes \`\`duty <0..1>\`\` / \`\`freq <hz>\`\`; a
    servo-like object \`\`angle <deg>\`\`; a Pin \`\`value <0|1>\`\`. Defaults to the
    shared :data:\`_watched\` registry. Never raises; returns the verb (or \`\`None\`\`).
    """
    watched = watched if watched is not None else _watched
    if not payload:
        return None
    parts = payload.split()
    if len(parts) < 2:
        return None
    name, verb = parts[0], parts[1]
    args = parts[2:]
    obj = watched.get(name)
    if obj is None:
        return None
    try:
        if verb == "angle" and hasattr(obj, "angle"):
            obj.angle(int(float(args[0])))
        elif verb == "duty" and hasattr(obj, "duty_u16"):
            obj.duty_u16(int(float(args[0]) * 65535))
        elif verb == "freq" and hasattr(obj, "freq"):
            obj.freq(int(float(args[0])))
        elif verb == "value" and hasattr(obj, "value"):
            obj.value(int(float(args[0])))
        else:
            return None
    except (ValueError, IndexError, TypeError):
        return None
    return verb


# Shared, ready-to-use (hardware-less) singletons — attach hardware as needed,
# e.g. \`\`inst.led = inst.Led(pwm=PWM(Pin(15)))\`\`. NOTE: the rangefinder singleton
# is \`\`ranger\`\` (NOT \`\`range\`\` — that would shadow the Python builtin).
buzzer = Buzzer()
led = Led()
ranger = Rangefinder()
display = Display()
servo = Servo()


class Motor:
    """Drive a two-channel DC motor driver from \`\`motor\`\` control commands.

    Deliberately knows NOTHING about a particular driver chip. Pass any object
    exposing \`\`drive(a, b)\`\` / \`\`brake(ch)\`\` / \`\`stop(ch)\`\` / \`\`standby()\`\` /
    \`\`wake()\`\` — the bundled \`\`tb6612\`\` module's \`\`GroveMotorDriver\`\` has exactly
    that shape, but a hand-rolled PWM H-bridge wrapper works just as well. With no
    driver every call is a no-op (still importable + testable under CPython), so
    the IDE panel can be exercised with nothing attached.

    Powers are signed and normalised, \`\`-1.0\`\`..\`\`1.0\`\` — the same unit
    \`\`teleop.arcade_mix\`\` emits, so a gamepad and this panel speak the same
    language and the scaling to PWM counts stays the driver's business.

    Each change emits \`\`SNK MOTOR <a> <b>\`\`, so the IDE panel shows what the board
    actually applied rather than only what it asked for.
    """

    def __init__(self, driver=None):
        self.driver = driver
        self.a = 0.0
        self.b = 0.0
        self.standby_on = False

    def _report(self):
        print("%s MOTOR %s %s" % (SENTINEL, self.a, self.b))

    def _clamp(self, v):
        v = float(v)
        return -1.0 if v < -1.0 else 1.0 if v > 1.0 else v

    def drive(self, a, b):
        """Apply signed powers to channel A and B."""
        self.a = self._clamp(a)
        self.b = self._clamp(b)
        if self.driver is not None:
            self.driver.drive(self.a, self.b)
        self._report()
        return self.a, self.b

    def channel(self, ch, power):
        """Set ONE channel (\`\`'a'\`\`/\`\`'b'\`\`), leaving the other where it is."""
        if ch == "a":
            return self.drive(power, self.b)
        if ch == "b":
            return self.drive(self.a, power)
        return None

    def stop(self):
        """Release both channels — the motors coast to a halt."""
        self.a = self.b = 0.0
        if self.driver is not None:
            self.driver.stop_all()
        self._report()

    def brake(self):
        """Actively brake both channels (windings shorted)."""
        self.a = self.b = 0.0
        if self.driver is not None:
            # \`CH_A\`/\`CH_B\` are 0/1 in every driver we ship; pass the ints so this
            # stays independent of the driver module's constants.
            self.driver.brake(0)
            self.driver.brake(1)
        self._report()

    def standby(self, on=True):
        """Disable (\`\`on\`\`) or re-enable the driver's outputs.

        Entering standby zeroes the remembered powers too: the outputs really are
        off, and reporting a stale non-zero power would make the panel lie.
        """
        self.standby_on = bool(on)
        if on:
            self.a = self.b = 0.0
        if self.driver is not None:
            if on:
                self.driver.standby()
            else:
                self.driver.wake()
        self._report()


def motor_command(payload, motor=None):
    """Drive \`\`motor\`\` (a :class:\`Motor\`) from one \`\`motor\`\` control payload.

      * \`\`run <a> <b>\`\`   → \`\`motor.drive(a, b)\`\`
      * \`\`a <power>\`\`     → \`\`motor.channel('a', power)\`\`
      * \`\`b <power>\`\`     → \`\`motor.channel('b', power)\`\`
      * \`\`stop\`\`          → \`\`motor.stop()\`\` (coast)
      * \`\`brake\`\`         → \`\`motor.brake()\`\`
      * \`\`standby <0|1>\`\` → \`\`motor.standby(bool)\`\`

    Defaults to the shared :data:\`motor\` singleton. Never raises on a malformed
    payload; returns the verb handled (or \`\`None\`\`), so it is easy to unit-test.
    """
    mot = motor if motor is not None else globals().get("motor")
    if mot is None or not payload:
        return None
    payload = payload.strip()
    sp = payload.find(" ")
    if sp == -1:
        verb, args = payload, ""
    else:
        verb, args = payload[:sp], payload[sp + 1:].strip()
    try:
        if verb == "run":
            parts = args.split()
            mot.drive(float(parts[0]), float(parts[1]))
        elif verb in ("a", "b"):
            mot.channel(verb, float(args.split()[0]))
        elif verb == "stop":
            mot.stop()
        elif verb == "brake":
            mot.brake()
        elif verb == "standby":
            mot.standby(args.split()[0] not in ("0", "off", "false"))
        else:
            return None
    except (ValueError, IndexError, TypeError):
        return None
    return verb


#: The shared motor singleton \`motor_command\` drives by default. Defined here
#: rather than with the other singletons above because :class:\`Motor\` is declared
#: after them.
motor = Motor()


def servo_on(pin, freq=50):
    """A :class:\`Servo\` attached to GPIO \`\`pin\`\` for the Robot View (#313).

    Each \`\`angle(deg)\`\` emits \`\`SNK SERVO <pin> <deg>\`\` (pin-keyed), so the IDE
    maps this servo onto its bound URDF joint and animates the 3-D robot — even
    headless in the simulator (no \`\`machine\`\` needed). On a real board it also
    drives \`\`PWM(Pin(pin))\`\`. Use one per joint::

        import instruments as inst
        shoulder = inst.servo_on(0)
        elbow = inst.servo_on(1)
        shoulder.angle(90)   # -> SNK SERVO 0 90 -> the joint bound to pin 0 moves
    """
    return Servo(pin=pin, freq=freq)
`,zi='"""snakie — the friendly hardware layer for Snakie sketches.\n\nImport the things you *drive* from here, so your code reads\n``pin -> PWM -> Servo -> joint`` and never clashes with a vendor ``servo``\nmodule (Pimoroni\'s frozen ``servo``, etc.)::\n\n    from snakie import Servo, Buzzer, Led, Pin, PWM\n\n    base = Servo(PWM(Pin(0)), pin=0)   # a servo on GP0; pin= drives the 3-D model\n    base.angle(90)\n\nThese are re-exported from Snakie\'s on-device runtime (``instruments``), which\nkeeps the *measurement* tools (scope / meter / plotter). Same classes, friendlier\nname — ``snakie.Servo`` *is* ``instruments.Servo``. Uploaded to ``/lib/snakie.py``\nalongside ``instruments.py`` by the Board View\'s library installer.\n"""\n\n# Re-export ONLY the hardware/actuator classes + raw IO — the "connect pins to\n# things" layer. Scopes/meters/plotters stay in `instruments` (they\'re not things\n# you wire up, they\'re how you observe the ones you do).\nfrom instruments import Servo, Buzzer, Led, Pin, PWM  # noqa: F401 - re-exported API\n\n__all__ = ["Servo", "Buzzer", "Led", "Pin", "PWM"]\n',Ui=`"""Snakie Turtle — Logo-style turtle graphics as plain MicroPython functions.

Copy this file onto your MicroPython board (or just use it in the Simulator)
and \`\`import\`\` it. There is no separate Logo language and no special REPL:
turtle commands are ordinary Python function calls, so everything you already
know about variables, loops and functions applies straight away::

    from turtle import forward, right

    for _ in range(4):
        forward(50)
        right(90)

Like \`\`instruments.py\`\` this is a TELEMETRY library, not a driver: each call
that changes the turtle's state prints ONE \`\`SNK TURT ...\`\` line and the IDE's
Turtle instrument parses the broadcast serial stream to draw the picture — so
it works non-invasively, even inside a running program, and identically
whether the code is executing on real hardware or in the browser simulator.

Coordinate + heading conventions (deliberately NOT the same as CPython's
\`\`turtle\`\` module — see the Snakie docs for why)::

    * heading 0 points UP (north/away from you); angles increase CLOCKWISE,
      so right(90) faces east — exactly like turning right in real life.
    * the origin (0, 0) is the CENTRE of the canvas; x increases right,
      y increases UP.

The telemetry protocol
-----------------------

One \`\`print()\`\` per state change, ASCII, space-delimited::

    SNK TURT POS  <x> <y> <heading>              # position/heading update
    SNK TURT LINE <x1> <y1> <x2> <y2> <colour> <width>  # a drawn segment
    SNK TURT PEN  <0|1>                          # pen up(0) / down(1)
    SNK TURT VIS  <0|1>                          # turtle hidden(0) / shown(1)
    SNK TURT CLEAR                               # wipe the canvas
    SNK TURT SPEED <0..10>                       # how fast the IDE animates

\`\`<colour>\`\` is whatever \`\`pencolor()\`\` was given (a CSS colour name or a
\`\`#rrggbb\`\` hex code), with any spaces replaced by \`\`_\`\` so it stays one
token on the wire.
"""

SENTINEL = "SNK"


# CPython \`turtle\`'s speed names, so \`speed("fast")\` means what a learner who
# looked it up expects. \`fastest\` is 0 there, and 0 means "no animation" — the
# same escape hatch we want for a drawing too long to watch.
_SPEED_NAMES = {"fastest": 0, "fast": 10, "normal": 6, "slow": 3, "slowest": 1}


def _speed_value(value):
    """Coerce whatever \`speed()\` was given into 0..10.

    It used to store the argument verbatim, so \`speed("fast")\` left a STRING
    where a number belonged — harmless while nothing read it, and a broken
    telemetry line the moment something did.
    """
    if isinstance(value, str):
        value = _SPEED_NAMES.get(value.strip().lower(), 6)
    try:
        value = int(value)
    except (TypeError, ValueError):
        return 6
    if value < 0:
        return 0
    if value > 10:
        return 10
    return value


# Library version. Bump this on ANY change to this file — mirrors
# \`instruments.py\`'s convention so a future "board library outdated" check can
# reuse the same comparison.
__version__ = "0.3.0"

# White, not black: the Turtle instrument draws on a dark phosphor screen (like
# every other Snakie instrument), so a "black" default pen — sensible on paper,
# which is what CPython turtle defaults to — would be invisible.
_DEFAULT_COLOUR = "white"
_DEFAULT_WIDTH = 2


def _fmt(n):
    """Format a coordinate/angle compactly: an int stays bare, a float rounds
    to 3 decimal places (plenty for a screen) so \`\`SNK TURT\`\` lines stay short.
    Pure + side-effect-free so it is unit-testable under CPython.
    """
    if isinstance(n, bool):
        return "1" if n else "0"
    if isinstance(n, int):
        return str(n)
    r = round(n, 3)
    if r == int(r):
        return str(int(r))
    return str(r)


def _colour_token(colour):
    """Encode a colour name/hex as a single ASCII token (spaces -> '_')."""
    return str(colour).replace(" ", "_")


class Turtle:
    """One turtle: tracks position/heading/pen state and emits \`\`SNK TURT\`\`
    telemetry on every change. Most programs use the module-level functions
    (below), which drive a single shared :data:\`_default\` instance; construct
    your own :class:\`Turtle\` for more than one on screen at once.
    """

    def __init__(self):
        self.x = 0.0
        self.y = 0.0
        self.heading = 0.0  # compass: 0 = north/up, clockwise positive
        self.pen = True
        self.colour = _DEFAULT_COLOUR
        self.width = _DEFAULT_WIDTH
        self.visible = True
        self._speed = 6
        self._announce_pos()

    def _announce_pos(self):
        print("%s TURT POS %s %s %s" % (SENTINEL, _fmt(self.x), _fmt(self.y), _fmt(self.heading)))

    def _move_to(self, nx, ny):
        """Move to \`\`(nx, ny)\`\`, drawing a line first if the pen is down."""
        if self.pen:
            print(
                "%s TURT LINE %s %s %s %s %s %s"
                % (
                    SENTINEL,
                    _fmt(self.x),
                    _fmt(self.y),
                    _fmt(nx),
                    _fmt(ny),
                    _colour_token(self.colour),
                    _fmt(self.width),
                )
            )
        self.x = nx
        self.y = ny
        self._announce_pos()

    # --- movement ----------------------------------------------------------

    def forward(self, distance):
        """Move \`\`distance\`\` units along the current heading, drawing if the
        pen is down."""
        import math

        rad = math.radians(self.heading)
        # Compass heading (0 = +y/north, clockwise positive):
        #   dx = sin(heading), dy = cos(heading)
        self._move_to(self.x + distance * math.sin(rad), self.y + distance * math.cos(rad))

    def backward(self, distance):
        """Move \`\`distance\`\` units opposite the current heading, without
        turning."""
        self.forward(-distance)

    def right(self, angle):
        """Rotate clockwise by \`\`angle\`\` degrees."""
        self.heading = (self.heading + angle) % 360
        self._announce_pos()

    def left(self, angle):
        """Rotate anticlockwise by \`\`angle\`\` degrees."""
        self.right(-angle)

    # --- pen -----------------------------------------------------------

    def penup(self):
        """Lift the pen — further movement leaves no trail."""
        self.pen = False
        print("%s TURT PEN 0" % SENTINEL)

    def pendown(self):
        """Lower the pen — further movement draws a line."""
        self.pen = True
        print("%s TURT PEN 1" % SENTINEL)

    def pencolor(self, colour):
        """Set the line colour (a CSS colour name or \`\`#rrggbb\`\` hex)."""
        self.colour = colour

    def pensize(self, width):
        """Set the line width in pixels."""
        self.width = width

    # --- state and positioning ------------------------------------------

    def home(self):
        """Return to the centre, at the starting (north) heading."""
        self.goto(0, 0)
        self.setheading(0)

    def goto(self, x, y):
        """Jump to the absolute coordinate \`\`(x, y)\`\`, drawing if pen is down."""
        self._move_to(float(x), float(y))

    def setheading(self, angle):
        """Point in an absolute compass direction (0 = north, clockwise)."""
        self.heading = float(angle) % 360
        self._announce_pos()

    def clear(self):
        """Wipe drawn lines, leaving the turtle's position/heading as-is."""
        print("%s TURT CLEAR" % SENTINEL)

    def reset(self):
        """Clear the canvas and return home, in one call."""
        self.clear()
        self.home()

    def speed(self, value=None):
        """Get/set the animation pace (a small int, or a CPython-turtle-style
        name like \`\`"fast"\`\`/\`\`"slow"\`\`); the IDE's Turtle instrument uses this
        to pace its draw animation. Returns the current speed when called with
        no argument.

        The speed is TELEMETRY (#1046). Before this it was stored and never
        sent, so the instrument had no idea what pace had been asked for and
        drew every segment the instant it arrived — which made \`speed()\` a call
        that did nothing at all.

        \`\`0\`\` means "no animation, draw it instantly", which is CPython
        \`\`turtle\`\`'s convention and the escape hatch for a long drawing.
        """
        if value is None:
            return self._speed
        self._speed = _speed_value(value)
        print("%s TURT SPEED %d" % (SENTINEL, self._speed))
        return None

    def hideturtle(self):
        """Hide the turtle sprite (handy for a finished drawing)."""
        self.visible = False
        print("%s TURT VIS 0" % SENTINEL)

    def showturtle(self):
        """Show the turtle sprite."""
        self.visible = True
        print("%s TURT VIS 1" % SENTINEL)

    def position(self):
        """Return the current \`\`(x, y)\`\`."""
        return (self.x, self.y)

    def xcor(self):
        """Return the current x coordinate (CPython \`\`turtle\`\`'s name for it)."""
        return self.x

    def ycor(self):
        """Return the current y coordinate."""
        return self.y

    def getheading(self):
        """Return the current compass heading in degrees (0 = north).

        \`\`heading\`\` itself is a plain attribute, so this exists for the
        module-level API below: a module-level \`\`heading()\`\` FUNCTION cannot
        read an attribute on the shared default turtle, and reaching into
        \`\`turtle._default.heading\`\` from a program is not something to teach.
        """
        return self.heading


# ---------------------------------------------------------------------------
# Module-level API — the shared default turtle most programs use directly, so
# \`forward(10)\` / \`right(90)\` just work without instantiating a Turtle.
# ---------------------------------------------------------------------------

_default = Turtle()


def forward(distance):
    _default.forward(distance)


def backward(distance):
    _default.backward(distance)


def right(angle):
    _default.right(angle)


def left(angle):
    _default.left(angle)


def penup():
    _default.penup()


def pendown():
    _default.pendown()


def pencolor(colour):
    _default.pencolor(colour)


def pensize(width):
    _default.pensize(width)


def home():
    _default.home()


def goto(x, y):
    _default.goto(x, y)


def setheading(angle):
    _default.setheading(angle)


def clear():
    _default.clear()


def reset():
    _default.reset()


def speed(value=None):
    return _default.speed(value)


def hideturtle():
    _default.hideturtle()


def showturtle():
    _default.showturtle()


def position():
    return _default.position()


def xcor():
    return _default.xcor()


def ycor():
    return _default.ycor()


def heading():
    return _default.getheading()


# Short aliases, kept for anyone porting CPython \`turtle\` code (\`fd\`/\`bk\`
# etc. are its own conventional short names, unrelated to classic Logo).
fd = forward
bk = backward
back = backward
rt = right
lt = left
pu = penup
pd = pendown
`,Yi=Ei,Ki=zi,Fi=Ui,Ji=Object.assign({"../../../../micropython/modules/buzzer.py":Zi,"../../../../micropython/modules/grove_ultrasonic.py":Pi,"../../../../micropython/modules/hcsr04.py":Ni,"../../../../micropython/modules/lsm6ds3.py":Li,"../../../../micropython/modules/mpu6050.py":Ti,"../../../../micropython/modules/neopixel_ws2812.py":Mi,"../../../../micropython/modules/pcf8563.py":_i,"../../../../micropython/modules/rotary.py":Wi,"../../../../micropython/modules/tb6612.py":Xi,"../../../../micropython/modules/teleop.py":Hi}),Ye=Object.fromEntries(Object.entries(Ji).map(([e,t])=>[e.split("/").pop()??e,t])),Oi="https://projects.kevsrobots.com/api/feedback",Qi=2e4,ji=4*1024*1024,qi=16e3;function $i(e){const t=/^data:image\/[\w.+-]+;base64,(.+)$/s.exec(e);if(!t)return null;try{const n=atob(t[1]),i=new Uint8Array(n.length);for(let a=0;a<n.length;a++)i[a]=n.charCodeAt(a);return i}catch{return null}}function ea(e){const t="ea7d6e5153feb615af27c725678ab9159ff9d9674e61d0db9b9877083b93e996";return{diagnostics:async()=>({platform:"web",arch:"",osVersion:navigator.userAgent.slice(0,200),electron:"",snakieVersion:e}),feedback:{submitBugReport:async n=>{const i=(n?.title??"").trim(),a=(n?.description??"").trim();if(!i||!a)return{ok:!1,error:"Please add a title and a description."};const s=`_SNAKIE_ ${i}

${a}`.slice(0,qi),o=new FormData;o.append("sentiment","issue"),o.append("message",s),o.append("page_url",window.location.origin||"https://app.snakie.org"),o.append("user_agent",`Snakie/${e} (web) ${navigator.userAgent}`.slice(0,320));const p=(n?.email??"").trim();if(p&&o.append("email",p.slice(0,320)),n?.screenshot){const r=$i(n.screenshot);r&&r.byteLength>0&&r.byteLength<=ji&&o.append("screenshot",new Blob([r],{type:"image/png"}),"screenshot.png")}const l={};l["X-Snakie-Key"]=t;try{const r=await fetch(Oi,{method:"POST",body:o,headers:l,signal:AbortSignal.timeout(Qi)});return r.ok?{ok:!0,status:r.status}:r.status===401||r.status===403?{ok:!1,status:r.status,error:"Couldn't send — the bug service isn't accepting reports from Snakie yet (not authorised). A maintainer needs to provision access."}:r.status===429?{ok:!1,status:429,error:"Too many reports right now — please try again in a minute."}:{ok:!1,status:r.status,error:`The bug service returned HTTP ${r.status}.`}}catch(r){return{ok:!1,error:`Couldn't reach the bug service: ${r instanceof Error?r.message:String(r)}`}}}}}}async function na(){const e=navigator.mediaDevices;if(!e?.getDisplayMedia)return[];let t=null;const n=document.createElement("video");try{t=await e.getDisplayMedia({video:!0,audio:!1,preferCurrentTab:!0,selfBrowserSurface:"include"}),n.srcObject=t,n.muted=!0,await n.play(),n.videoWidth||await new Promise((l,r)=>{n.onloadeddata=()=>l(),n.onerror=()=>r(new Error("no frame")),window.setTimeout(()=>r(new Error("capture timed out")),5e3)}),await new Promise(l=>{const r=n,h=window.setTimeout(l,1500);if(!r.requestVideoFrameCallback)return;let d=4;const m=()=>{--d<=0?(window.clearTimeout(h),l()):r.requestVideoFrameCallback?.(m)};r.requestVideoFrameCallback(m)});const i=Math.min(1,1600/Math.max(1,n.videoWidth)),a=Math.max(2,Math.round(n.videoWidth*i)),s=Math.max(2,Math.round(n.videoHeight*i)),o=document.createElement("canvas");o.width=a,o.height=s;const p=o.getContext("2d");return p?(p.drawImage(n,0,0,a,s),[{title:"Snakie (tab capture)",dataUrl:o.toDataURL("image/png")}]):[]}catch{return[]}finally{n.srcObject=null,t?.getTracks().forEach(i=>i.stop())}}const oe="snakie.kevsrobots.tokens",ta=5*6e4,ia={async load(){try{const e=localStorage.getItem(oe);return e?JSON.parse(e):null}catch{return null}},async save(e){try{e?localStorage.setItem(oe,JSON.stringify(e)):localStorage.removeItem(oe)}catch{}}};function gn(e){return new Promise(t=>{let n=null;const i=l=>{clearInterval(o),clearTimeout(p),window.removeEventListener("message",s),n?.close(),t(l)},a=l=>{const r=l;r?.type===ve&&typeof r.url=="string"&&i(r.url)},s=l=>{l.origin===window.location.origin&&a(l.data)};window.addEventListener("message",s);try{n=new BroadcastChannel(ve),n.onmessage=l=>a(l.data)}catch{n=null}const o=setInterval(()=>{e.closed&&setTimeout(()=>i(null),500)},500),p=setTimeout(()=>i(null),ta)})}const mn=(e,t)=>fetch(e,t),ce=new mt(ia,mn);function aa(){const e=ce;let t=null;const n=async({connectGithub:i})=>{const a=window.open("","kevsrobots-sign-in","popup,width=520,height=720");if(!a)return{ok:!1,error:"Your browser blocked the sign-in window. Allow pop-ups for app.snakie.org and try again."};try{const s=J(48),o=J(16);a.location.href=ut({redirectUri:ke,challenge:await an(s),state:o,github:await e.githubAvailable(),connectGithub:i});const p=await gn(a);if(!p)return{ok:!1,error:"Sign-in was cancelled."};const l=sn(p,o);if("error"in l)return{ok:!1,error:l.error};const r=await ht(mn,{code:l.code,verifier:s,redirectUri:ke});return{ok:!0,value:await e.signedIn(r)}}catch(s){try{a.close()}catch{}return{ok:!1,error:s instanceof Error?s.message:String(s)}}};return{status:()=>e.status(),signIn:(i={})=>(t??=n(i).finally(()=>{t=null}),t),signOut:()=>e.signOut(),listProjects:()=>e.listProjects(),sendWiring:i=>e.sendWiring(i),createProject:i=>e.createProject(i),sendRobot:i=>e.sendRobot(i)}}const le="snakie.github.token",sa={async load(){try{return localStorage.getItem(le)}catch{return null}},async save(e){try{e?localStorage.setItem(le,e):localStorage.removeItem(le)}catch{}}};function ra(e){const t=(s,o)=>fetch(s,o),n=new Jn(sa,t,jn().web,s=>qn(t,s),ce);let i=null;return{status:()=>n.status(),startSignIn:async()=>{const s=window.open("","github-sign-in","popup,width=520,height=720");if(!s)return{ok:!1,error:"Your browser blocked the sign-in window. Allow pop-ups for app.snakie.org and try again."};try{const o=J(48),p=J(16);s.location.href=On({state:p,challenge:await an(o)});const l=await gn(s);if(!l)return{ok:!1,error:"Sign-in was cancelled."};const r=sn(l,p);if("error"in r)return{ok:!1,error:r.error};const h=await Qn(t,{code:r.code,verifier:o});return i={ok:!0,value:await n.signedIn(h)},{ok:!0,value:null}}catch(o){try{s.close()}catch{}return{ok:!1,error:o instanceof Error?o.message:String(o)}}},finishSignIn:async()=>i??{ok:!0,value:await n.status()},signOut:()=>n.signOut(),kevsrobots:()=>ce.githubState(),connectViaKevsrobots:async()=>{const s=await e.signIn({connectGithub:!0});return s.ok?n.useKevsrobots():s},sendPartFix:s=>n.sendPartFix(s),sendNewPart:s=>n.sendNewPart(s),shareCourse:s=>n.shareCourse(s),partSends:s=>n.partSends(s),approvePartChange:s=>n.approvePartChange(s),makeVerified:s=>n.makeVerified(s),repoInfo:(s,o,p)=>n.repoInfo(s,o,p),repoSnapshot:(s,o,p)=>n.repoSnapshot(s,o,p),repoArchive:(s,o,p)=>n.repoArchive(qe($e,s,o,p),s,o,p),repoFile:(s,o,p,l)=>n.repoFile(s,o,p,l),sendRepoChanges:s=>n.sendRepoChanges(s),publishRepo:(s,o)=>n.publishRepo(s,o)}}const oa="https://micropython.org/pi/v2",un="/lib";class G extends Error{kind;url;constructor(t,n,i){super(n),this.name="MipResolveError",this.kind=t,this.url=i}}const la=64,pa=4;function hn(e){return/^(https?:\/\/|github:|gitlab:)/i.test(e.trim())}function da(e){const t=e.trim();if(!/^(github|gitlab):/i.test(t))return{spec:t};const n=t.lastIndexOf("@");if(n<=0)return{spec:t};const i=t.slice(n+1).trim();return i?{spec:t.slice(0,n),ref:i}:{spec:t.slice(0,n)}}function ge(e,t="HEAD"){const n=e.trim();if(/^https?:\/\//i.test(n))return n;const i=/^(github|gitlab):(.+)$/i.exec(n);if(!i)return null;const a=i[2].split("/").filter(r=>r!=="");if(a.length<2)return null;const[s,o,...p]=a,l=t||"HEAD";return i[1].toLowerCase()==="gitlab"?`https://gitlab.com/${s}/${o}/-/raw/${l}/${p.join("/")}`:`https://raw.githubusercontent.com/${s}/${o}/${l}/${p.join("/")}`}function ca(e,t){const n=t.trim().replace(/\\/g,"/");if(!n||n.startsWith("/"))throw new G("malformed",`package names an unusable path: ${t}`);const i=n.split("/").filter(s=>s!==""&&s!==".");if(i.length===0||i.some(s=>s===".."))throw new G("malformed",`package names an unusable path: ${t}`);return`${e.replace(/\/+$/,"")}/${i.join("/")}`}function ga(e){const n=String(e??"").trim().replace(/\\/g,"/").split("/").filter(i=>i!==""&&i!==".");if(n.some(i=>i===".."))throw new G("malformed",`unusable install directory: ${e}`);return n.length===0?"/":`/${n.join("/")}`}function ma(e){const t=[],n=new Set;for(const i of e){const a=i.split("/").filter(o=>o!=="");let s="";for(const o of a.slice(0,-1))s=`${s}/${o}`,n.has(s)||(n.add(s),t.push(s))}return t}async function me(e,t,n,i){const a=ca(e.target,n);if(e.seenPaths.has(a))return;if(e.files.length>=e.maxFiles)throw new G("too-big",`the package installs more than ${e.maxFiles} files`);if(/\.mpy$/i.test(i))throw new G("unsupported","the package ships pre-compiled .mpy bytecode, which Snakie can only install with mip on the board",i);const s=await e.fetchText(i);e.seenPaths.add(a),e.files.push({path:a,contents:s,url:i,package:t})}async function Ke(e,t,n,i,a){const s=ge(t,n||"HEAD");if(!s)throw new G("malformed",`not a resolvable package spec: ${t}`);if(e.seenPackages.has(s))return;e.seenPackages.add(s);const o=await e.fetchText(s);let p;try{p=JSON.parse(o)}catch{throw new G("malformed","the package index returned something that is not JSON",s)}if(!p||typeof p!="object")throw new G("malformed","the package description is not a JSON object",s);const l=s.slice(0,s.lastIndexOf("/"));for(const r of p.hashes??[]){if(!Array.isArray(r)||r.length<2)continue;const[h,d]=r;await me(e,a,h,`${e.index}/file/${String(d).slice(0,2)}/${d}`)}for(const r of p.urls??[]){if(!Array.isArray(r)||r.length<2)continue;const[h,d]=r,m=hn(d)?d:`${l}/${d}`,c=ge(m,n||"HEAD");if(!c)throw new G("malformed",`package names an unfetchable url: ${d}`,s);await me(e,a,h,c)}for(const r of p.deps??[]){const[h,d]=Array.isArray(r)?r:[r,void 0];h&&await yn(e,String(h),d,i+1)}}async function yn(e,t,n,i){if(i>e.maxDepth)throw new G("too-big",`its dependencies nest more than ${e.maxDepth} levels deep`);const{spec:a,ref:s}=da(t);if(!a)throw new G("malformed","empty package spec");const o=s??n;if(e.packages.push(a),hn(a)){if(/\.(py|mpy)$/i.test(a)){const r=ge(a,o||"HEAD");if(!r)throw new G("malformed",`not a resolvable spec: ${a}`);const h=a.split("/").pop()??"";await me(e,a,h,r);return}const l=/\.json$/i.test(a)?a:`${a.replace(/\/+$/,"")}/package.json`;await Ke(e,l,o,i,a);return}const p=o||"latest";await Ke(e,`${e.index}/package/py/${a}/${p}.json`,o,i,a)}async function bn(e,t){const n={fetchText:t.fetchText,index:(t.index??oa).replace(/\/+$/,""),target:ga(t.target??un),maxFiles:t.maxFiles??la,maxDepth:t.maxDepth??pa,files:[],packages:[],seenPackages:new Set,seenPaths:new Set};if(await yn(n,e,t.version,0),n.files.length===0)throw new G("malformed","the package description lists no files");return{files:n.files,packages:n.packages,target:n.target}}function ua(e,t){const n=new URL(e).host,i=n==="raw.githubusercontent.com"?"GitHub":n;return t===429?`${i} is limiting downloads from your network for now (HTTP 429)`:`${i} is having trouble right now (HTTP ${t})`}function ha(e=2e4){return async t=>{let n;try{n=await fetch(t,{signal:AbortSignal.timeout(e)})}catch(i){const a=i instanceof Error?i.message:String(i);throw new G("network",`couldn't reach ${t} (${a})`,t)}if(n.status===404)throw new G("not-found",`${t} does not exist (HTTP 404)`,t);if(n.status===429||n.status>=500)throw new G("busy",ua(t,n.status),t);if(!n.ok)throw new G("network",`${t} answered HTTP ${n.status}`,t);try{return await n.text()}catch(i){const a=i instanceof Error?i.message:String(i);throw new G("network",`the download of ${t} broke off (${a})`,t)}}}const ya="Snakie downloads a package on your computer and copies the files to the board, because the board has no internet connection of its own";function Fe(e){switch(e){case"network":return"Check your internet connection (and any proxy or firewall) and try again.";case"busy":return"Your own connection is fine. Wait a few minutes and try again.";case"not-found":return"That address does not exist, so the package has moved or been renamed upstream — please report it so the catalog can be corrected.";case"unsupported":return"Install it by copying the files into the library folder yourself with the Files panel.";case"too-big":return"Copy the files into the library folder yourself with the Files panel, or install a smaller package.";case"malformed":default:return"Snakie couldn't read the package description; copy the files into the library folder yourself with the Files panel."}}function In(e){const{name:t,spec:n,kind:i,detail:a}=e;return i==="busy"?`Couldn't install ${t}: ${a}. ${Fe(i)}`.replace(/\s+/g," "):(`Couldn't install ${t}: ${ya} — but downloading ${n} failed: ${a}. `+Fe(i)).replace(/\s+/g," ")}function ba(e){const{name:t,path:n,detail:i}=e,a=n?`writing ${n} to the board`:"writing to the board";return`Couldn't install ${t}: the files downloaded to your computer, but ${a} failed: ${i}.`.replace(/\s+/g," ")}function Cn(e){const{name:t,spec:n,fileCount:i,target:a,dependencies:s=[]}=e,o=i===1?"1 file":`${i} files`,p=s.length>0?` with ${s.length===1?"its dependency":"its dependencies"} ${s.join(", ")}`:"";return`Downloaded ${t} (${n})${p} on your computer — ${o} into ${a}.`}function Ia(e){const t=/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/([^?#]+)$/i.exec(e);return t?{owner:t[1],repo:t[2],ref:t[3],path:t[4]}:null}async function Ca(e,t){const n=await fetch(e,{signal:AbortSignal.timeout(t)});if(!n.ok)throw new Error(`HTTP ${n.status}`);if(Number(n.headers.get("Content-Length")||0)>xe)throw new Error("too big");const i=new Uint8Array(await n.arrayBuffer());if(i.length>xe)throw new Error("too big");return i}function fa(e,t){const n=Object.values(At(e,{filter:i=>i.name.slice(i.name.indexOf("/")+1)===t}));return n.length>0?new TextDecoder().decode(n[0]):null}function Aa(e,t,n=6e4){const i=new Map;return async a=>{const s=Ia(a);if(!s)return e(a);const o=t(s.owner,s.repo,s.ref),p=async()=>{let l=i.get(o);l||(l=Ca(o,n),i.set(o,l));try{return fa(await l,decodeURIComponent(s.path))}catch{return null}};if(i.has(o)){const l=await p();if(l!==null)return l}try{return await e(a)}catch(l){if(!(l instanceof G)||l.kind!=="busy")throw l;const r=await p();if(r===null)throw l;return r}}}const fn=["https://projects.kevsrobots.com","https://accounts.kevsrobots.com","https://raw.githubusercontent.com","https://micropython.org","https://pypi.org"];function wa(e){let t;try{t=new URL(e).origin}catch{return!1}return fn.includes(t)}function Sa(e){let t;try{t=new URL(e).host}catch{t=e}return`a web page may only download from ${fn.map(i=>new URL(i).host).join(", ")}, and ${t} is not one of them (the browser blocks the rest) — install this one from the Snakie desktop app`}function An(e){const t=Aa(ha(e),(n,i,a)=>qe($e,n,i,a));return async n=>{if(!wa(n))throw new G("unsupported",Sa(n),n);return t(n)}}async function wn(e,t,n,i=()=>{}){if(t.length===0)return{ok:!1,log:`Couldn't install ${e}: nothing was resolved to write.`};let a="";try{for(const o of ma(t.map(p=>p.path)))await n.mkdir(o).catch(()=>{});i(ct(t),{files:t.map(o=>({path:o.path,dependency:o.dependency}))});let s=0;for(const[o,p]of t.entries())a=p.path,i(`Writing ${++s}/${t.length} — ${p.path}…`,{fileIndex:o,fileState:"running"}),await n.writeFile(p.path,p.contents),i(`Wrote ${s}/${t.length} — ${p.path}`,{fileIndex:o,fileState:"done"});return{ok:!0,log:`Wrote ${t.map(o=>o.path).join(", ")}`}}catch(s){return{ok:!1,log:ba({name:e,path:a||void 0,detail:s instanceof Error?s.message:String(s)})}}}const Je="/lib";function Sn(e){if(Ye[e])return Ye[e];for(const[t,n]of Object.entries(he))if(t.endsWith(`/${e}`)||t===e)return n;return null}async function Oe(e){const t=tn.find(i=>i.id===e);if(!t)throw new Error(`Unknown module: ${e}`);if(t.source.kind==="bundled"){const i=Sn(t.source.file);if(i)return{id:e,importName:t.importName,files:[{path:`${Je}/${t.source.file}`,contents:i}],notes:[]};throw new Error(`${t.source.file} isn't bundled in the web build yet.`)}if(t.source.kind==="bundle")throw new Error(`Couldn't install ${t.name}: CircuitPython libraries come from the Adafruit CircuitPython Library Bundle, which is published as GitHub release downloads that a web page is not allowed to read. Install it from the Snakie desktop app, or copy the library into /lib yourself with the Files panel.`);const n=t.source.spec;try{const i=await bn(n,{fetchText:An(),target:Je});return{id:e,importName:t.importName,files:i.files.map(a=>({path:a.path,contents:a.contents,dependency:a.package===i.packages[0]?void 0:a.package})),spec:n,notes:[Cn({name:t.name,spec:n,fileCount:i.files.length,target:i.target,dependencies:i.packages.slice(1)})]}}catch(i){throw new Error(In({name:t.name,spec:n,kind:i instanceof G?i.kind:"network",detail:i instanceof Error?i.message:String(i)}))}}function xa(){return{catalog:async()=>tn,installPlan:e=>Oe(e),bundledSource:async e=>Sn(e)??"",probeInstalled:async e=>{if(e.length===0)return[];const t=[];for(const n of e){const i=n.replace(/[^A-Za-z0-9_]/g,"");t.push(gt(i).replace(z,`${z} ${i}`))}try{const n=await window.api.device.exec(t.join(`
`)),i=new Set;for(const a of`${n.stdout??""}`.split(/\r?\n/)){const s=a.trim();s.startsWith(`${z} `)&&i.add(s.slice(z.length+1).trim())}return e.filter(a=>i.has(a.replace(/[^A-Za-z0-9_]/g,"")))}catch{return[]}},discover:async()=>{try{const e=await window.api.device.exec(It());return Ct(e.stdout??"")}catch{return ft()}},moduleMembers:async e=>{const t=yt(e);if(!t)return[];try{const n=await window.api.device.exec(t);return bt(n.stdout??"")}catch{return[]}},install:async(e,t)=>{const n=s=>t?.(s);n({id:e,state:"started"}),n({id:e,state:"running",message:`Resolving ${e}…`});let i;try{i=await Oe(e)}catch(s){const o=s instanceof Error?s.message:String(s);return n({id:e,state:"error",message:`Failed to install ${e}`}),{id:e,ok:!1,log:o,notes:[]}}for(const s of i.notes)n({id:e,state:"note",message:s});const a=await wn(e,i.files,window.api.device,(s,o)=>n({id:e,state:"running",message:s,...o}));return n({id:e,state:a.ok?"done":"error",message:a.ok?`Installed ${e}`:`Failed to install ${e}`}),a.ok&&window.api.modules.notifyChanged(),{id:e,ok:a.ok,log:a.log,notes:i.notes}}}}const Ga=6e3;async function Ba(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Ga);try{const i=await fetch(`https://pypi.org/pypi/${encodeURIComponent(e)}/json`,{signal:t.signal,headers:{Accept:"application/json"}});if(!i.ok)return null;const s=(await i.json()).info;return s?.name?{name:s.name,description:s.summary??"",version:s.version,source:"pypi"}:null}catch{return null}finally{clearTimeout(n)}}function ka(e){const n=e.trim().toLowerCase(),i=new Set;return n&&(i.add(n),n.startsWith("micropython-")||i.add(`micropython-${n}`)),[...i]}async function va(e){const t=e.trim().toLowerCase();if(!t)return[];const n=[],i=new Set;for(const s of en)(s.name.toLowerCase().includes(t)||s.description.toLowerCase().includes(t))&&(n.push(s),i.add(s.name.toLowerCase()));const a=await Promise.all(ka(e).map(s=>Ba(s)));for(const s of a)s&&!i.has(s.name.toLowerCase())&&(n.push(s),i.add(s.name.toLowerCase()));return n}function Va(e={}){const t=e.target?.trim();return t&&t.length>0?t:un}function Da(e={}){const t=[];return e.mpy&&t.push(".mpy conversion is not available in this build (no bundled mpy-cross). Packages are installed as source .py; many ports compile to bytecode on import."),e.overwrite===!1&&t.push("Installing replaces files of the same name; there is no no-overwrite mode, so existing files may still be replaced."),e.index&&e.index.trim()&&t.push(`Using custom package index: ${e.index.trim()}`),t}function Ra(){return{topPackages:async()=>en,libraryIndex:()=>$n(),search:e=>va(e??""),install:async(e,t,n)=>{const i=r=>n?.(r),a=t??{},s=Va(a);i({name:e,state:"started"}),i({name:e,state:"running",message:`Downloading ${e}…`});let o;const p=Da(a);try{const r=await bn(e,{fetchText:An(),target:s,index:a.index?.trim()||void 0});o=r.files.map(h=>({path:h.path,contents:h.contents,dependency:h.package===r.packages[0]?void 0:h.package})),p.push(Cn({name:e,spec:e,fileCount:r.files.length,target:r.target,dependencies:r.packages.slice(1)}))}catch(r){return i({name:e,state:"error",message:`Failed to install ${e}`}),{name:e,ok:!1,log:In({name:e,spec:e,kind:r instanceof G?r.kind:"network",detail:r instanceof Error?r.message:String(r)}),notes:p}}for(const r of p)i({name:e,state:"note",message:r});const l=await wn(e,o,window.api.device,(r,h)=>i({name:e,state:"running",message:r,...h}));return i({name:e,state:l.ok?"done":"error",message:l.ok?`Installed ${e}`:`Failed to install ${e}`}),l.ok&&window.api.modules.notifyChanged(),{name:e,ok:l.ok,log:l.log,notes:p}}}}const K="anthropic";function pe(e){return`snakie.ai.key.${e}`}const Za=1e3;function Pa(e,t){const n=e instanceof Error?e.message:String(e);return/failed to fetch|networkerror|load failed|connection error/i.test(n)?new Error(`Couldn’t reach ${t}. A school or work network may block AI sites: try another network, or the Snakie desktop app.`):/\b401\b|invalid.?api.?key|authentication|API key not valid/i.test(n)?new Error(`${t} didn’t accept the key. Check it in Settings, AI.`):e instanceof Error?e:new Error(n)}let Qe=null;function Na(){return Qe??=La(),Qe}async function La(){const[{webAnthropicProvider:e},{openaiProvider:t},{geminiProvider:n}]=await Promise.all([te(()=>import("./web-anthropic-BXd_79Qv.js"),__vite__mapDeps([0,1,2,3])),te(()=>import("./openaiCompatible-CIil6jpL.js"),__vite__mapDeps([4,1,2,3])),te(()=>import("./gemini-Bnw8lzDg.js"),__vite__mapDeps([5,1,2,3]))]);return[e,t,n]}function Ta(e){const t=new Set,n=l=>{for(const r of t)r(l)},i=e.providers??Na;let a=0;const s=(l,r)=>{try{return l?.getItem(pe(r))?.trim()||null}catch{return null}},o=l=>s(e.session,l)??s(e.local,l),p=async l=>{const r=(await i()).find(h=>h.info.id===(l||K));if(!r)throw new Error("That AI provider works in the Snakie desktop app. In the browser, pick Anthropic, OpenAI or Gemini.");return r};return{listProviders:async()=>(await i()).map(l=>l.info),listModels:async l=>{const r=(await i()).find(h=>h.info.id===(l||K));return r?wt(r,o(r.info.id)):[]},getKeyStatus:async l=>{const r=l||K;return{hasKey:o(r)!==null,secure:!1,browser:!0,remembered:s(e.local,r)!==null}},setKey:async(l,r,h=!1)=>{const d=l||K,m=r.trim();for(const u of[e.session,e.local])try{u?.removeItem(pe(d))}catch{}if(!m)return;const c=h?e.local:e.session;try{c?.setItem(pe(d),m)}catch{throw new Error("This browser won’t store the key (private window?).")}},sendMessage:async l=>{const r=await p(l.providerId),h=o(r.info.id);if(!h)throw new Error(`No API key set for ${r.info.label}. Add your key in Settings, AI.`);const d=`web-${++a}`,m=c=>{l.silent||n(c)};m({type:"start",requestId:d});try{const c=await r.streamChat({apiKey:h,model:l.model||r.info.defaultModel,effort:l.effort,speed:l.speed,messages:l.messages,context:{activeFile:l.activeFile,consoleOutput:l.consoleOutput},onDelta:u=>m({type:"delta",requestId:d,text:u})});return m({type:"done",requestId:d}),c}catch(c){const u=Pa(c,r.info.label);throw m({type:"error",requestId:d,message:u.message}),u}},complete:async l=>{const r=await p(l.providerId),h=o(r.info.id);return h?r.complete({apiKey:h,model:l.model||r.info.defaultCompletionModel||r.info.defaultModel,prefix:(l.prefix??"").slice(-4e3),suffix:(l.suffix??"").slice(0,Za),language:l.language||"python"}):""},copilotDeviceStart:async()=>{throw new Error("GitHub Copilot sign-in works in the Snakie desktop app.")},copilotDevicePoll:async()=>{throw new Error("GitHub Copilot sign-in works in the Snakie desktop app.")},onStream:l=>(t.add(l),()=>{t.delete(l)})}}const Ma="snakie.board.v1";function xn(){const e=new BroadcastChannel(Ma),t=new Map;return e.onmessage=n=>{const i=t.get(n.data?.t);if(i)for(const a of[...i])a(n.data)},{post:n=>e.postMessage(n),on:(n,i)=>{let a=t.get(n);return a||t.set(n,a=new Set),a.add(i),()=>a.delete(i)}}}function Gn(e){const n=window.api?.robot;if(!n?.save)return;const i=new Set,a=()=>{e.post({t:"robot"});for(const o of i)try{o()}catch{}},s=n.save.bind(n);n.save=async(...o)=>{const p=await s(...o);return a(),p};for(const o of["patchModel","patchPartLinks"]){const p=n[o]?.bind(n);p&&(n[o]=async(...l)=>{const r=await p(...l);return a(),r})}n.notifyChanged=a,n.onChanged=o=>{i.add(o);const p=e.on("robot",()=>o());return()=>{i.delete(o),p()}}}function _a(){const e=window;if(!e.api)return;const t=xn();let n=null,i=null;const a=new Set,s=new Set,o=r=>{for(const h of[...r])h()};t.on("request",()=>{i&&t.post({t:"source",payload:i})}),t.on("opened",()=>o(a)),t.on("closed",()=>{n=null,o(s)});const p=e.api.board??{};p.open=async()=>{if(n&&!n.closed){n.focus(),o(a);return}if(n=window.open("board.html","snakie-board","popup=yes,width=980,height=720"),!n)throw o(s),new Error("The browser blocked the Board View popup.");o(a)},p.close=()=>{t.post({t:"close"}),n&&!n.closed?n.close():o(s),n=null},p.update=r=>{i=r,t.post({t:"source",payload:r})},p.requestSource=async()=>i,p.onOpened=r=>(a.add(r),()=>a.delete(r)),p.onClosed=r=>(s.add(r),()=>s.delete(r)),p.selectBoard=r=>t.post({t:"select",id:r}),p.onSelectBoard=r=>t.on("select",h=>r(h.id)),e.api.board=p;const l=e.api.instruments??{};l.onOpen=r=>t.on("instruments",h=>r(h.payload)),e.api.instruments=l,Gn(t)}function Wa(){const e=window;if(!e.api)return;const t=xn();t.on("close",()=>window.close()),window.addEventListener("pagehide",()=>t.post({t:"closed"}));const n=e.api.board??{};n.close=()=>window.close(),n.onSource=a=>t.on("source",s=>a(s.payload)),n.requestSource=async()=>(t.post({t:"request"}),null),n.selectBoard=a=>t.post({t:"select",id:a}),n.onSelectBoard=a=>t.on("select",s=>a(s.id)),e.api.board=n;const i=e.api.instruments??{};i.open=a=>t.post({t:"instruments",payload:a}),e.api.instruments=i,Gn(t),t.post({t:"opened"})}const Bn="invalid-syntax";function Xa(e){return/\.py$/i.test(e)}function Ha(e){return!e||e===Bn||e.startsWith("E9")||e.startsWith("F")?"error":"warning"}function Ea(e,t){if(!e.fix||e.fix.edits.length!==1)return;const n=e.fix.edits[0];return{title:e.fix.message||(t?`Fix ${t}`:"Fix"),edit:{line:n.location.row,column:n.location.column,endLine:n.end_location.row,endColumn:n.end_location.column,newText:n.content??""}}}function za(e){if(!Array.isArray(e))return[];const t=[];for(const n of e){if(!n||typeof n!="object"||!n.start_location)continue;const i=(n.code??"").trim(),a=i===Bn?`Syntax error: ${n.message}`:i?`${i}: ${n.message}`:n.message,s=Ea(n,i);t.push({line:n.start_location.row,column:n.start_location.column,endLine:n.end_location?.row,endColumn:n.end_location?.column,severity:Ha(i),message:a,source:"ruff",...s?{fixes:[s]}:{}})}return t}class Ua{worker=null;nextId=1;pending=new Map;spawn(){const t=new Worker(new URL("/assets/ruff.worker-B6kTaAjT.js",import.meta.url),{type:"module"});return t.onmessage=n=>{const i=n.data,a=this.pending.get(i.id);a&&(this.pending.delete(i.id),"error"in i?a.reject(new Error(i.error)):a.resolve(i.findings))},t.onerror=n=>{const i=new Error(n.message||"the Python linter failed to load");for(const a of this.pending.values())a.reject(i);this.pending.clear(),this.worker===t&&(this.worker=null),t.terminate()},t}check(t){this.worker??=this.spawn();const n=this.nextId++,i={id:n,source:t};return new Promise((a,s)=>{this.pending.set(n,{resolve:a,reject:s}),this.worker?.postMessage(i)})}}function Ya(){const e=new Ua;return{status:async()=>({pythonFound:!0,python:"ruff (WebAssembly)"}),lint:async t=>{const n=t?.file?.name??"";if(!Xa(n))return{diagnostics:[]};const i=await e.check(t.file?.content??"");return{diagnostics:za(i)}},runCommand:async t=>t==="python_linter.status"?{actions:[{type:"message",level:"info",text:"ruff"}]}:{actions:[]}}}function gs(e="main"){const t=window;if(!t.api)return!1;if(e==="instrument")return St(xt(window.location.hash));if(e==="console")return Bt();const n="0.94.96";t.api.appVersion=async()=>n;const i=ea(n);t.api.feedback=i.feedback,t.api.diagnostics=i.diagnostics;const a=aa();t.api.kevsrobots=a,t.api.github=ra(a);const s="snakie:modules-changed",o=t.api.modules??{};Object.assign(o,xa()),o.notifyChanged=()=>{window.dispatchEvent(new CustomEvent(s))},o.onChanged=m=>{const c=()=>m();return window.addEventListener(s,c),()=>window.removeEventListener(s,c)},t.api.modules=o;const p=t.api.packages??{};Object.assign(p,Ra()),t.api.packages=p,t.api.captureScreenshot=na,t.api.openExternal=async m=>{window.open(m,"_blank","noopener,noreferrer")},t.api.updates=ri(n),t.api.llm=Ta({session:je(()=>window.sessionStorage),local:je(()=>window.localStorage)});const l=t.api.plugins??{};Object.assign(l,Ya()),t.api.plugins=l,t.api.device=Pt();const r=t.api.instruments??{};r.librarySource=async()=>Yi,r.umbrellaSource=async()=>Ki,r.turtleSource=async()=>Fi;let h=null;r.turtleStateGet=async()=>h,r.turtleStateSet=async m=>{h=m},t.api.instruments=r;const d=t.api.parts??{};if(Object.assign(d,Ri()),t.api.parts=d,"showDirectoryPicker"in window||F()){const m=Kt();t.api.fs=m,t.api.robot=qt(m,Vi()),t.api.mpy=Qt(m)}return t.api.find=et(),e==="board"?Wa():(_a(),Gt(),kt()),console.info("[Snakie] Web backend ready — press Run, then choose a USB board or the virtual board; Open Folder to edit local files."),!0}function ms(e=400){window.setTimeout(()=>{(async()=>{try{const t=window.api.device;(await t.getStatus()).state==="disconnected"&&await t.connect(de)}catch{}})()},e)}function je(e){try{return e()}catch{return null}}export{ms as autoConnectSimulator,gs as installWebApi};

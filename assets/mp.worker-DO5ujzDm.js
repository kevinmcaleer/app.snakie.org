async function bt(i={}){var o=i;(function(){function e(y){for(var E=(y=y.split("-")[0]).split(".").slice(0,3);E.length<3;)E.push("00");return(E=E.map((P,C,I)=>P.padStart(2,"0"))).join("")}var n=y=>[y/1e4|0,(y/100|0)%100,y%100].join(".");if(typeof process<"u"&&!process.versions?.bun&&typeof Deno>"u"){var t=process.versions?.node?e(process.versions.node):2147483647;if(t<180300)throw new Error(`This emscripten-generated code requires node v${n(180300)} (detected v${n(t)})`)}var s=typeof navigator<"u"&&navigator.userAgent;if(s){var a=s.includes("Safari/")&&!s.includes("Chrome/")&&s.match(/Version\/(\d+\.?\d*\.?\d*)/)?e(s.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]):2147483647;if(a<15e4)throw new Error(`This emscripten-generated code requires Safari v${n(15e4)} (detected v${a})`);var l=s.match(/Firefox\/(\d+(?:\.\d+)?)/)?parseFloat(s.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]):2147483647;if(l<79)throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${l})`);var h=s.match(/Chrome\/(\d+(?:\.\d+)?)/)?parseFloat(s.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]):2147483647;if(h<85)throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${h})`)}})();var c=!!globalThis.window,f=!!globalThis.WorkerGlobalScope,u=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer",v=!c&&!u&&!f;if(u){const{createRequire:e}=await import("./__vite-browser-external-9wXp6ZBx.js");var d=e(import.meta.url)}var g,w,p=import.meta.url,R="";if(u){if(!(globalThis.process?.versions?.node&&globalThis.process?.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var b=d("node:fs");p.startsWith("file:")&&(R=d("node:path").dirname(d("node:url").fileURLToPath(p))+"/"),w=e=>{e=M(e)?new URL(e):e;var n=b.readFileSync(e);return m(Buffer.isBuffer(n)),n},g=async(e,n=!0)=>{e=M(e)?new URL(e):e;var t=b.readFileSync(e,n?void 0:"utf8");return m(n?Buffer.isBuffer(t):typeof t=="string"),t},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(!v){if(!c&&!f)throw new Error("environment detection error");try{R=new URL(".",p).href}catch{}if(!globalThis.window&&!globalThis.WorkerGlobalScope)throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");f&&(w=e=>{var n=new XMLHttpRequest;return n.open("GET",e,!1),n.responseType="arraybuffer",n.send(null),new Uint8Array(n.response)}),g=async e=>{if(M(e))return new Promise((t,s)=>{var a=new XMLHttpRequest;a.open("GET",e,!0),a.responseType="arraybuffer",a.onload=()=>{a.status==200||a.status==0&&a.response?t(a.response):s(a.status)},a.onerror=s,a.send(null)});var n=await fetch(e,{credentials:"same-origin"});if(n.ok)return n.arrayBuffer();throw new Error(n.status+" : "+n.url)}}var x=console.log.bind(console),_=console.error.bind(console);m(!v,"shell environment detected but not enabled at build time (add `shell` to `-sENVIRONMENT` to enable)"),globalThis.WebAssembly||_("no native wasm support detected");var S=!1;function m(e,n){e||$("Assertion failed"+(n?": "+n:""))}var M=e=>e.startsWith("file://");class B{}class pe extends B{}var ce,ae;function T(e){var n=o[e],t=`Attempt to modify \`Module.${e}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`;Array.isArray(n)&&(n=new Proxy(n,{set:(s,a,l)=>($(t),!1),defineProperty:(s,a,l)=>($(t),!1),deleteProperty:(s,a)=>($(t),!1)})),Object.defineProperty(o,e,{configurable:!0,get:()=>n,set(){$(t)}})}function D(e){return()=>m(!1,`call to '${e}' via reference taken before Wasm module initialization`)}function O(e){Object.getOwnPropertyDescriptor(o,e)&&$(`\`Module.${e}\` was supplied but \`${e}\` not included in INCOMING_MODULE_JS_API`)}function fe(e){Object.getOwnPropertyDescriptor(o,e)||Object.defineProperty(o,e,{configurable:!0,get(){var n,t=`'${e}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;((n=e)==="FS_createPath"||n==="FS_createDataFile"||n==="FS_createPreloadedFile"||n==="FS_preloadFile"||n==="FS_unlink"||n==="addRunDependency"||n==="FS_createLazyFile"||n==="FS_createDevice"||n==="removeRunDependency")&&(t+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),$(t)}})}ce=new Int16Array(1),ae=new Int8Array(ce.buffer),ce[0]=25459,ae[0]===115&&ae[1]===99||$("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");function Ce(e){return"0x"+(e>>>0).toString(16).padStart(8,"0")}function qe(){if(!S){var e=Je();e==0&&(e+=4);var n=j[e>>2],t=j[e+4>>2];n==34821223&&t==2310721022||$(`Stack overflow! Stack cookie has been overwritten at ${Ge(e)}, expected hex dwords ${Ce(2310721022)} and ${Ce(34821223)}, but received ${Ce(t)} ${Ce(n)}`),j[0]!=1668509029&&$("Runtime error: The application has corrupted its heap memory area (address zero)!")}}var hn,Se,me,V,Q,$e,He,j,Ee,Me=!1;function pn(){if(!Q?.buffer?.resizable){var e=Fe.buffer;Q=new Int8Array(e),Se=new Int16Array(e),o.HEAPU8=Ee=new Uint8Array(e),me=new Int32Array(e),j=new Uint32Array(e),$e=new Float32Array(e),He=new Float64Array(e),V=new BigInt64Array(e),new BigUint64Array(e)}}function $(e){throw o.onAbort?.(e),_(e=`Aborted(${e})`),S=!0,new WebAssembly.RuntimeError(e)}function z(e,n,t){return m(n),(...s)=>(m(Me,`native function \`${e}\` called before runtime initialization`),m(s.length<=t,`native function \`${e}\` called with ${s.length} args but expects ${t}`),n(...s))}function dt(){return o.locateFile?(e="micropython.wasm",o.locateFile?o.locateFile(e,R):R+e):new URL("/assets/micropython-DhsRbHN1.wasm",import.meta.url).href;var e}async function ct(e){try{var n=await g(e);return new Uint8Array(n)}catch{}return function(t){if(w)return w(t);throw"both async and sync fetching of the wasm failed"}(e)}async function ft(e,n,t){if(!M(n)&&!u)try{var s=fetch(n,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(s,t)}catch(a){_(`wasm streaming compile failed: ${a}`),_("falling back to ArrayBuffer instantiation")}return async function(a,l){try{var h=await ct(a);return await WebAssembly.instantiate(h,l)}catch(y){_(`failed to asynchronously prepare wasm: ${y}`),M(a)&&_(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),$(y)}}(n,t)}m(globalThis.Int32Array&&globalThis.Float64Array&&Int32Array.prototype.subarray&&Int32Array.prototype.set,"JS engine does not provide full typed array support");var mn=e=>{for(;e.length>0;)e.shift()(o)},gn=[],yn=[];function Ke(e,n="i8"){switch(n.endsWith("*")&&(n="*"),n){case"i1":case"i8":return Q[e];case"i16":return Se[e>>1];case"i32":return me[e>>2];case"i64":return V[e>>3];case"float":return $e[e>>2];case"double":return He[e>>3];case"*":return j[e>>2];default:$(`invalid type for getValue: ${n}`)}}function Ge(e){return m(typeof e=="number","ptrToString expects a number, got "+typeof e),"0x"+(e>>>=0).toString(16).padStart(8,"0")}var ee=e=>On(e),ne=()=>Ln(),ke=e=>{ke.shown||={},ke.shown[e]||(ke.shown[e]=1,u&&(e="warning: "+e),_(e))},U={isAbs:e=>e.charAt(0)==="/",splitPath:e=>/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1),normalizeArray:(e,n)=>{for(var t=0,s=e.length-1;s>=0;s--){var a=e[s];a==="."?e.splice(s,1):a===".."?(e.splice(s,1),t++):t&&(e.splice(s,1),t--)}if(n)for(;t;t--)e.unshift("..");return e},normalize:e=>{var n=U.isAbs(e),t=e.slice(-1)==="/";return(e=U.normalizeArray(e.split("/").filter(s=>!!s),!n).join("/"))||n||(e="."),e&&t&&(e+="/"),(n?"/":"")+e},dirname:e=>{var n=U.splitPath(e),t=n[0],s=n[1];return t||s?(s&&(s=s.slice(0,-1)),t+s):"."},basename:e=>e&&e.match(/([^\/]+|\/)\/*$/)[1],join:(...e)=>U.normalize(e.join("/")),join2:(e,n)=>U.normalize(e+"/"+n)},bn=e=>(bn=(()=>{if(u){var n=d("node:crypto");return t=>(n.randomFillSync(t),0)}return t=>(crypto.getRandomValues(t),0)})())(e),ge={resolve:(...e)=>{for(var n="",t=!1,s=e.length-1;s>=-1&&!t;s--){var a=s>=0?e[s]:r.cwd();if(typeof a!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!a)return"";n=a+"/"+n,t=U.isAbs(a)}return(t?"/":"")+(n=U.normalizeArray(n.split("/").filter(l=>!!l),!t).join("/"))||"."},relative:(e,n)=>{function t(P){for(var C=0;C<P.length&&P[C]==="";C++);for(var I=P.length-1;I>=0&&P[I]==="";I--);return C>I?[]:P.slice(C,I-C+1)}e=ge.resolve(e).slice(1),n=ge.resolve(n).slice(1);for(var s=t(e.split("/")),a=t(n.split("/")),l=Math.min(s.length,a.length),h=l,y=0;y<l;y++)if(s[y]!==a[y]){h=y;break}var E=[];for(y=h;y<s.length;y++)E.push("..");return(E=E.concat(a.slice(h))).join("/")}},vn=globalThis.TextDecoder&&new TextDecoder,xe=(e,n=0,t,s)=>{var a=((C,I,k,N)=>{var F=I+k;if(N)return F;for(;C[I]&&!(I>=F);)++I;return I})(e,n,t,s);if(a-n>16&&e.buffer&&vn)return vn.decode(e.subarray(n,a));for(var l="";n<a;){var h=e[n++];if(128&h){var y=63&e[n++];if((224&h)!=192){var E=63&e[n++];if((240&h)==224?h=(15&h)<<12|y<<6|E:((248&h)!=240&&ke(`Invalid UTF-8 leading byte ${Ge(h)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`),h=(7&h)<<18|y<<12|E<<6|63&e[n++]),h<65536)l+=String.fromCharCode(h);else{var P=h-65536;l+=String.fromCharCode(55296|P>>10,56320|1023&P)}}else l+=String.fromCharCode((31&h)<<6|y)}else l+=String.fromCharCode(h)}return l},Ve=[],Ae=e=>{for(var n=0,t=0;t<e.length;++t){var s=e.charCodeAt(t);s<=127?n++:s<=2047?n+=2:s>=55296&&s<=57343?(n+=4,++t):n+=3}return n},wn=(e,n,t,s)=>{if(m(typeof e=="string",`stringToUTF8Array expects a string (got ${typeof e})`),!(s>0))return 0;for(var a=t,l=t+s-1,h=0;h<e.length;++h){var y=e.codePointAt(h);if(y<=127){if(t>=l)break;n[t++]=y}else if(y<=2047){if(t+1>=l)break;n[t++]=192|y>>6,n[t++]=128|63&y}else if(y<=65535){if(t+2>=l)break;n[t++]=224|y>>12,n[t++]=128|y>>6&63,n[t++]=128|63&y}else{if(t+3>=l)break;y>1114111&&ke(`Invalid Unicode code point ${Ge(y)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`),n[t++]=240|y>>18,n[t++]=128|y>>12&63,n[t++]=128|y>>6&63,n[t++]=128|63&y,h++}}return n[t]=0,t-a},Ye=(e,n,t)=>{var s=Ae(e)+1,a=new Array(s),l=wn(e,a,0,a.length);return a.length=l,a},ye={ttys:[],init(){},shutdown(){},register(e,n){ye.ttys[e]={input:[],output:[],ops:n},r.registerDevice(e,ye.stream_ops)},stream_ops:{open(e){var n=ye.ttys[e.node.rdev];if(!n)throw new r.ErrnoError(43);e.tty=n,e.seekable=!1},close(e){e.tty.ops.fsync(e.tty)},fsync(e){e.tty.ops.fsync(e.tty)},read(e,n,t,s,a){if(!e.tty||!e.tty.ops.get_char)throw new r.ErrnoError(60);for(var l=0,h=0;h<s;h++){var y;try{y=e.tty.ops.get_char(e.tty)}catch{throw new r.ErrnoError(29)}if(y===void 0&&l===0)throw new r.ErrnoError(6);if(y==null)break;l++,n[t+h]=y}return l&&(e.node.atime=Date.now()),l},write(e,n,t,s,a){if(!e.tty||!e.tty.ops.put_char)throw new r.ErrnoError(60);try{for(var l=0;l<s;l++)e.tty.ops.put_char(e.tty,n[t+l])}catch{throw new r.ErrnoError(29)}return s&&(e.node.mtime=e.node.ctime=Date.now()),l}},default_tty_ops:{get_char:e=>(()=>{if(!Ve.length){var n=null;if(u){var t=Buffer.alloc(256),s=0,a=process.stdin.fd;try{s=b.readSync(a,t,0,256)}catch(l){if(!l.toString().includes("EOF"))throw l;s=0}s>0&&(n=t.slice(0,s).toString("utf-8"))}else globalThis.window?.prompt&&(n=window.prompt("Input: "))!==null&&(n+=`
`);if(!n)return null;Ve=Ye(n)}return Ve.shift()})(),put_char(e,n){n===null||n===10?(x(xe(e.output)),e.output=[]):n!=0&&e.output.push(n)},fsync(e){e.output?.length>0&&(x(xe(e.output)),e.output=[])},ioctl_tcgets:e=>({c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}),ioctl_tcsets:(e,n,t)=>0,ioctl_tiocgwinsz:e=>[24,80]},default_tty1_ops:{put_char(e,n){n===null||n===10?(_(xe(e.output)),e.output=[]):n!=0&&e.output.push(n)},fsync(e){e.output?.length>0&&(_(xe(e.output)),e.output=[])}}},Sn=e=>{$("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},A={ops_table:null,mount:e=>A.createNode(null,"/",16895,0),createNode(e,n,t,s){if(r.isBlkdev(t)||r.isFIFO(t))throw new r.ErrnoError(63);A.ops_table||={dir:{node:{getattr:A.node_ops.getattr,setattr:A.node_ops.setattr,lookup:A.node_ops.lookup,mknod:A.node_ops.mknod,rename:A.node_ops.rename,unlink:A.node_ops.unlink,rmdir:A.node_ops.rmdir,readdir:A.node_ops.readdir,symlink:A.node_ops.symlink},stream:{llseek:A.stream_ops.llseek}},file:{node:{getattr:A.node_ops.getattr,setattr:A.node_ops.setattr},stream:{llseek:A.stream_ops.llseek,read:A.stream_ops.read,write:A.stream_ops.write,mmap:A.stream_ops.mmap,msync:A.stream_ops.msync}},link:{node:{getattr:A.node_ops.getattr,setattr:A.node_ops.setattr,readlink:A.node_ops.readlink},stream:{}},chrdev:{node:{getattr:A.node_ops.getattr,setattr:A.node_ops.setattr},stream:r.chrdev_stream_ops}};var a=r.createNode(e,n,t,s);return r.isDir(a.mode)?(a.node_ops=A.ops_table.dir.node,a.stream_ops=A.ops_table.dir.stream,a.contents={}):r.isFile(a.mode)?(a.node_ops=A.ops_table.file.node,a.stream_ops=A.ops_table.file.stream,a.usedBytes=0,a.contents=A.emptyFileContents??=new Uint8Array(0)):r.isLink(a.mode)?(a.node_ops=A.ops_table.link.node,a.stream_ops=A.ops_table.link.stream):r.isChrdev(a.mode)&&(a.node_ops=A.ops_table.chrdev.node,a.stream_ops=A.ops_table.chrdev.stream),a.atime=a.mtime=a.ctime=Date.now(),e&&(e.contents[n]=a,e.atime=e.mtime=e.ctime=a.atime),a},getFileDataAsTypedArray:e=>(m(r.isFile(e.mode),"getFileDataAsTypedArray called on non-file"),e.contents.subarray(0,e.usedBytes)),expandFileStorage(e,n){var t=e.contents.length;if(!(t>=n)){n=Math.max(n,t*(t<1048576?2:1.125)>>>0),t&&(n=Math.max(n,256));var s=A.getFileDataAsTypedArray(e);e.contents=new Uint8Array(n),e.contents.set(s)}},resizeFileStorage(e,n){if(e.usedBytes!=n){var t=e.contents;e.contents=new Uint8Array(n),e.contents.set(t.subarray(0,Math.min(n,e.usedBytes))),e.usedBytes=n}},node_ops:{getattr(e){var n={};return n.dev=r.isChrdev(e.mode)?e.id:1,n.ino=e.id,n.mode=e.mode,n.nlink=1,n.uid=0,n.gid=0,n.rdev=e.rdev,r.isDir(e.mode)?n.size=4096:r.isFile(e.mode)?n.size=e.usedBytes:r.isLink(e.mode)?n.size=e.link.length:n.size=0,n.atime=new Date(e.atime),n.mtime=new Date(e.mtime),n.ctime=new Date(e.ctime),n.blksize=4096,n.blocks=Math.ceil(n.size/n.blksize),n},setattr(e,n){for(const t of["mode","atime","mtime","ctime"])n[t]!=null&&(e[t]=n[t]);n.size!==void 0&&A.resizeFileStorage(e,n.size)},lookup(e,n){throw new r.ErrnoError(44)},mknod:(e,n,t,s)=>A.createNode(e,n,t,s),rename(e,n,t){var s;try{s=r.lookupNode(n,t)}catch{}if(s){if(r.isDir(e.mode))for(var a in s.contents)throw new r.ErrnoError(55);r.hashRemoveNode(s)}delete e.parent.contents[e.name],n.contents[t]=e,e.name=t,n.ctime=n.mtime=e.parent.ctime=e.parent.mtime=Date.now()},unlink(e,n){delete e.contents[n],e.ctime=e.mtime=Date.now()},rmdir(e,n){var t=r.lookupNode(e,n);for(var s in t.contents)throw new r.ErrnoError(55);delete e.contents[n],e.ctime=e.mtime=Date.now()},readdir:e=>[".","..",...Object.keys(e.contents)],symlink(e,n,t){var s=A.createNode(e,n,41471,0);return s.link=t,s},readlink(e){if(!r.isLink(e.mode))throw new r.ErrnoError(28);return e.link}},stream_ops:{read(e,n,t,s,a){var l=e.node.contents;if(a>=e.node.usedBytes)return 0;var h=Math.min(e.node.usedBytes-a,s);return m(h>=0),n.set(l.subarray(a,a+h),t),h},write(e,n,t,s,a,l){if(m(n.subarray,"FS.write expects a TypedArray"),n.buffer===Q.buffer&&(l=!1),!s)return 0;var h=e.node;return h.mtime=h.ctime=Date.now(),l?(m(a===0,"canOwn must imply no weird position inside the file"),h.contents=n.subarray(t,t+s),h.usedBytes=s):h.usedBytes===0&&a===0?(h.contents=n.slice(t,t+s),h.usedBytes=s):(A.expandFileStorage(h,a+s),h.contents.set(n.subarray(t,t+s),a),h.usedBytes=Math.max(h.usedBytes,a+s)),s},llseek(e,n,t){var s=n;if(t===1?s+=e.position:t===2&&r.isFile(e.node.mode)&&(s+=e.node.usedBytes),s<0)throw new r.ErrnoError(28);return s},mmap(e,n,t,s,a){if(!r.isFile(e.node.mode))throw new r.ErrnoError(43);var l,h,y=e.node.contents;if(2&a||y.buffer!==Q.buffer){if(h=!0,!(l=Sn()))throw new r.ErrnoError(48);y&&((t>0||t+n<y.length)&&(y=y.subarray?y.subarray(t,t+n):Array.prototype.slice.call(y,t,t+n)),Q.set(y,l))}else h=!1,l=y.byteOffset;return{ptr:l,allocated:h}},msync:(e,n,t,s,a)=>(A.stream_ops.write(e,n,0,s,t,!1),0)}},En=e=>(typeof e=="string"&&(e=Ye(e)),e.subarray||(e=new Uint8Array(e)),e),Xe=(e,n)=>{var t=0;return e&&(t|=365),n&&(t|=146),t},le=(e,n,t)=>(m(typeof e=="number",`UTF8ToString expects a number (got ${typeof e})`),e?xe(Ee,e,n,t):""),kn={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},xn=null,be=0,Tn=null,Te={},ue=null,ut=[],Pn=async(e,n,t,s,a,l,h,y)=>{var E,P=n?ge.resolve(U.join2(e,n)):e,C=(k=>{for(var N=k;;){if(!Te[k])return k;k=N+Math.random()}})(`cp ${P}`);E=C,be||(xn=new Promise(k=>Tn=k)),be++,o.monitorRunDependencies?.(be),m(E,"addRunDependency requires an ID"),m(!Te[E]),Te[E]=1,ue===null&&globalThis.setInterval&&(ue=setInterval(()=>{if(S)return clearInterval(ue),void(ue=null);var k=!1;for(var N in Te)k||(k=!0,_("still waiting on run dependencies:")),_(`dependency: ${N}`);k&&_("(end of list)")},1e4),ue.unref?.());try{var I=t;typeof t=="string"&&(I=await(async k=>{var N=await g(k);return m(N,`Loading data file "${k}" failed (no arrayBuffer).`),new Uint8Array(N)})(t)),I=await(async(k,N)=>{for(var F of(typeof Browser<"u"&&Browser.init(),ut))if(F.canHandle(N))return m(F.handle.constructor.name==="AsyncFunction","Filesystem plugin handlers must be async functions (See #24914)"),F.handle(k,N);return k})(I,P),y?.(),l||((...k)=>{r.createDataFile(...k)})(e,n,I,s,a,h)}finally{(k=>{be--,o.monitorRunDependencies?.(be),m(k,"removeRunDependency requires an ID"),m(Te[k]),delete Te[k],be||(ue!==null&&(clearInterval(ue),ue=null),Tn())})(C)}},r={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,ErrnoError:class extends Error{name="ErrnoError";constructor(e){for(var n in super(Me?(t=>le(Mn(t)))(e):""),this.errno=e,kn)if(kn[n]===e){this.code=n;break}}},FSStream:class{shared={};get object(){return this.node}set object(e){this.node=e}get isRead(){return(2097155&this.flags)!=1}get isWrite(){return!!(2097155&this.flags)}get isAppend(){return 1024&this.flags}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(e,n,t,s){e||(e=this),this.parent=e,this.mount=e.mount,this.id=r.nextInode++,this.name=n,this.mode=t,this.rdev=s,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(e){e?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(e){e?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return r.isDir(this.mode)}get isDevice(){return r.isChrdev(this.mode)}addListener(e,n=!1){var t={cb:e,exclusive:n},s=this.listeners??=new Set;return s.add(t),{listeners:s,entry:t}}notifyListeners(e){if(this.listeners){var n;for(var t of this.listeners)t.exclusive?(n||=[]).push(t):t.cb(e);if(n){var s=(this.exclTurn||0)%n.length;this.exclTurn=s+1,n[s].cb(e)}}}},lookupPath(e,n={}){if(!e)throw new r.ErrnoError(44);n.follow_mount??=!0,U.isAbs(e)||(e=r.cwd()+"/"+e);e:for(var t=0;t<40;t++){for(var s=e.split("/").filter(P=>!!P),a=r.root,l="/",h=0;h<s.length;h++){var y=h===s.length-1;if(y&&n.parent)break;if(s[h]!==".")if(s[h]!==".."){l=U.join2(l,s[h]);try{a=r.lookupNode(a,s[h])}catch(P){if(P?.errno===44&&y&&n.noent_okay)return{path:l};throw P}if(!r.isMountpoint(a)||y&&!n.follow_mount||(a=a.mounted.root),r.isLink(a.mode)&&(!y||n.follow)){if(!a.node_ops.readlink)throw new r.ErrnoError(52);var E=a.node_ops.readlink(a);U.isAbs(E)||(E=U.dirname(l)+"/"+E),e=E+"/"+s.slice(h+1).join("/");continue e}}else{if(l=U.dirname(l),r.isRoot(a)){e=l+"/"+s.slice(h+1).join("/"),t--;continue e}a=a.parent}}return{path:l,node:a}}throw new r.ErrnoError(32)},getPath(e){for(var n;;){if(r.isRoot(e)){var t=e.mount.mountpoint;return n?t[t.length-1]!=="/"?`${t}/${n}`:t+n:t}n=n?`${e.name}/${n}`:e.name,e=e.parent}},hashName(e,n){for(var t=0,s=0;s<n.length;s++)t=(t<<5)-t+n.charCodeAt(s)|0;return(e+t>>>0)%r.nameTable.length},hashAddNode(e){var n=r.hashName(e.parent.id,e.name);e.name_next=r.nameTable[n],r.nameTable[n]=e},hashRemoveNode(e){var n=r.hashName(e.parent.id,e.name);if(r.nameTable[n]===e)r.nameTable[n]=e.name_next;else for(var t=r.nameTable[n];t;){if(t.name_next===e){t.name_next=e.name_next;break}t=t.name_next}},lookupNode(e,n){var t=r.mayLookup(e);if(t)throw new r.ErrnoError(t);for(var s=r.hashName(e.id,n),a=r.nameTable[s];a;a=a.name_next){var l=a.name;if(a.parent.id===e.id&&l===n)return a}return r.lookup(e,n)},createNode(e,n,t,s){m(typeof e=="object");var a=new r.FSNode(e,n,t,s);return r.hashAddNode(a),a},destroyNode(e){r.hashRemoveNode(e)},isRoot:e=>e===e.parent,isMountpoint:e=>!!e.mounted,isFile:e=>(61440&e)==32768,isDir:e=>(61440&e)==16384,isLink:e=>(61440&e)==40960,isChrdev:e=>(61440&e)==8192,isBlkdev:e=>(61440&e)==24576,isFIFO:e=>(61440&e)==4096,isSocket:e=>!(49152&~e),flagsToPermissionString(e){var n=["r","w","rw"][3&e];return 512&e&&(n+="w"),n},nodePermissions:(e,n)=>r.ignorePermissions||(!n.includes("r")||292&e.mode)&&(!n.includes("w")||146&e.mode)&&(!n.includes("x")||73&e.mode)?0:2,mayLookup(e){if(!r.isDir(e.mode))return 54;var n=r.nodePermissions(e,"x");return n||(e.node_ops.lookup?0:2)},mayCreate(e,n){if(!r.isDir(e.mode))return 54;try{return r.lookupNode(e,n),20}catch{}return r.nodePermissions(e,"wx")},mayDelete(e,n,t){var s;try{s=r.lookupNode(e,n)}catch(l){return l.errno}var a=r.nodePermissions(e,"wx");if(a)return a;if(t){if(!r.isDir(s.mode))return 54;if(r.isRoot(s)||r.getPath(s)===r.cwd())return 10}else if(r.isDir(s.mode))return 31;return 0},mayOpen(e,n){if(!e)return 44;if(r.isLink(e.mode))return 32;var t=r.flagsToPermissionString(n);return r.isDir(e.mode)&&(t!=="r"||576&n)?31:r.nodePermissions(e,t)},checkOpExists(e,n){if(!e)throw new r.ErrnoError(n);return e},MAX_OPEN_FDS:4096,nextfd(){for(var e=0;e<=r.MAX_OPEN_FDS;e++)if(!r.streams[e])return e;throw new r.ErrnoError(33)},getStreamChecked(e){var n=r.getStream(e);if(!n)throw new r.ErrnoError(8);return n},getStream:e=>r.streams[e],createStream:(e,n=-1)=>(m(n>=-1),e=Object.assign(new r.FSStream,e),n==-1&&(n=r.nextfd()),e.fd=n,r.streams[n]=e,e),closeStream(e){r.streams[e]=null},dupStream(e,n=-1){var t=r.createStream(e,n);return t.stream_ops?.dup?.(t),t},doSetAttr(e,n,t){var s=e?.stream_ops.setattr,a=s?e:n;s??=n.node_ops.setattr,r.checkOpExists(s,63);try{s(a,t)}catch(l){throw l instanceof RangeError?new r.ErrnoError(22):l}},chrdev_stream_ops:{open(e){var n=r.getDevice(e.node.rdev);e.stream_ops=n.stream_ops,e.stream_ops.open?.(e)},llseek(){throw new r.ErrnoError(70)}},major:e=>e>>8,minor:e=>255&e,makedev:(e,n)=>e<<8|n,registerDevice(e,n){r.devices[e]={stream_ops:n}},getDevice:e=>r.devices[e],getMounts(e){for(var n=[],t=[e];t.length;){var s=t.pop();n.push(s),t.push(...s.mounts)}return n},syncfs(e,n){typeof e=="function"&&(n=e,e=!1),r.syncFSRequests++,r.syncFSRequests>1&&_(`warning: ${r.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var t=r.getMounts(r.root.mount),s=0;function a(y){return m(r.syncFSRequests>0),r.syncFSRequests--,n(y)}function l(y){if(y)return l.errored?void 0:(l.errored=!0,a(y));++s>=t.length&&a(null)}for(var h of t)h.type.syncfs?h.type.syncfs(h,e,l):l(null)},mount(e,n,t){if(typeof e=="string")throw e;var s,a=t==="/",l=!t;if(a&&r.root)throw new r.ErrnoError(10);if(!a&&!l){var h=r.lookupPath(t,{follow_mount:!1});if(t=h.path,s=h.node,r.isMountpoint(s))throw new r.ErrnoError(10);if(!r.isDir(s.mode))throw new r.ErrnoError(54)}var y={type:e,opts:n,mountpoint:t,mounts:[]},E=e.mount(y);return E.mount=y,y.root=E,a?r.root=E:s&&(s.mounted=y,s.mount&&s.mount.mounts.push(y)),E},unmount(e){var n=r.lookupPath(e,{follow_mount:!1});if(!r.isMountpoint(n.node))throw new r.ErrnoError(28);var t=n.node,s=t.mounted,a=r.getMounts(s);for(var[l,h]of Object.entries(r.nameTable))for(;h;){var y=h.name_next;a.includes(h.mount)&&r.destroyNode(h),h=y}t.mounted=null;var E=t.mount.mounts.indexOf(s);m(E!==-1),t.mount.mounts.splice(E,1)},lookup:(e,n)=>e.node_ops.lookup(e,n),mknod(e,n,t){var s=r.lookupPath(e,{parent:!0}).node,a=U.basename(e);if(!a)throw new r.ErrnoError(28);if(a==="."||a==="..")throw new r.ErrnoError(20);var l=r.mayCreate(s,a);if(l)throw new r.ErrnoError(l);if(!s.node_ops.mknod)throw new r.ErrnoError(63);return s.node_ops.mknod(s,a,n,t)},statfs:e=>r.statfsNode(r.lookupPath(e,{follow:!0}).node),statfsStream:e=>r.statfsNode(e.node),statfsNode(e){var n={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:r.nextInode,ffree:r.nextInode-1,fsid:42,flags:2,namelen:255};return e.node_ops.statfs&&Object.assign(n,e.node_ops.statfs(e.mount.opts.root)),n},create:(e,n=438)=>(n&=4095,n|=32768,r.mknod(e,n,0)),mkdir:(e,n=511)=>(n&=1023,n|=16384,r.mknod(e,n,0)),mkdirTree(e,n){var t=e.split("/"),s="";for(var a of t)if(a){(s||U.isAbs(e))&&(s+="/"),s+=a;try{r.mkdir(s,n)}catch(l){if(l.errno!=20)throw l}}},mkdev:(e,n,t)=>(t===void 0&&(t=n,n=438),n|=8192,r.mknod(e,n,t)),symlink(e,n){if(!ge.resolve(e))throw new r.ErrnoError(44);var t=r.lookupPath(n,{parent:!0}).node;if(!t)throw new r.ErrnoError(44);var s=U.basename(n),a=r.mayCreate(t,s);if(a)throw new r.ErrnoError(a);if(!t.node_ops.symlink)throw new r.ErrnoError(63);return t.node_ops.symlink(t,s,e)},link(e,n,t){var s=r.lookupPath(n,{parent:!0}).node;if(!s)throw new r.ErrnoError(44);var a=U.basename(n),l=r.mayCreate(s,a);if(l)throw new r.ErrnoError(l);if(!s.node_ops.link)throw new r.ErrnoError(34);return s.node_ops.link(s,a,e,t)},rename(e,n){var t,s,a=U.dirname(e),l=U.dirname(n),h=U.basename(e),y=U.basename(n);if(t=r.lookupPath(e,{parent:!0}).node,s=r.lookupPath(n,{parent:!0}).node,!t||!s)throw new r.ErrnoError(44);if(t.mount!==s.mount)throw new r.ErrnoError(75);var E,P=r.lookupNode(t,h),C=ge.relative(e,l);if(C.charAt(0)!==".")throw new r.ErrnoError(28);if((C=ge.relative(n,a)).charAt(0)!==".")throw new r.ErrnoError(55);try{E=r.lookupNode(s,y)}catch{}if(P!==E){var I=r.isDir(P.mode),k=r.mayDelete(t,h,I);if(k)throw new r.ErrnoError(k);if(k=E?r.mayDelete(s,y,I):r.mayCreate(s,y))throw new r.ErrnoError(k);if(!t.node_ops.rename)throw new r.ErrnoError(63);if(r.isMountpoint(P)||E&&r.isMountpoint(E))throw new r.ErrnoError(10);if(s!==t&&(k=r.nodePermissions(t,"w")))throw new r.ErrnoError(k);r.hashRemoveNode(P);try{t.node_ops.rename(P,s,y),P.parent=s}catch(N){throw N}finally{r.hashAddNode(P)}}},rmdir(e){var n=r.lookupPath(e,{parent:!0}).node,t=U.basename(e),s=r.lookupNode(n,t),a=r.mayDelete(n,t,!0);if(a)throw new r.ErrnoError(a);if(!n.node_ops.rmdir)throw new r.ErrnoError(63);if(r.isMountpoint(s))throw new r.ErrnoError(10);n.node_ops.rmdir(n,t),r.destroyNode(s)},readdir(e){var n=r.lookupPath(e,{follow:!0}).node;return r.checkOpExists(n.node_ops.readdir,54)(n)},unlink(e){var n=r.lookupPath(e,{parent:!0}).node;if(!n)throw new r.ErrnoError(44);var t=U.basename(e),s=r.lookupNode(n,t),a=r.mayDelete(n,t,!1);if(a)throw new r.ErrnoError(a);if(!n.node_ops.unlink)throw new r.ErrnoError(63);if(r.isMountpoint(s))throw new r.ErrnoError(10);n.node_ops.unlink(n,t),r.destroyNode(s)},readlink(e){var n=r.lookupPath(e).node;if(!n)throw new r.ErrnoError(44);if(!n.node_ops.readlink)throw new r.ErrnoError(28);return n.node_ops.readlink(n)},stat(e,n){var t=r.lookupPath(e,{follow:!n}).node;return r.checkOpExists(t.node_ops.getattr,63)(t)},fstat(e){var n=r.getStreamChecked(e),t=n.node,s=n.stream_ops.getattr,a=s?n:t;return s??=t.node_ops.getattr,r.checkOpExists(s,63),s(a)},lstat:e=>r.stat(e,!0),doChmod(e,n,t,s){r.doSetAttr(e,n,{mode:4095&t|-4096&n.mode,ctime:Date.now(),dontFollow:s})},chmod(e,n,t){var s;typeof e=="string"?s=r.lookupPath(e,{follow:!t}).node:s=e,r.doChmod(null,s,n,t)},lchmod(e,n){r.chmod(e,n,!0)},fchmod(e,n){var t=r.getStreamChecked(e);r.doChmod(t,t.node,n,!1)},doChown(e,n,t){r.doSetAttr(e,n,{timestamp:Date.now(),dontFollow:t})},chown(e,n,t,s){var a;typeof e=="string"?a=r.lookupPath(e,{follow:!s}).node:a=e,r.doChown(null,a,s)},lchown(e,n,t){r.chown(e,n,t,!0)},fchown(e,n,t){var s=r.getStreamChecked(e);r.doChown(s,s.node,!1)},doTruncate(e,n,t){if(r.isDir(n.mode))throw new r.ErrnoError(31);if(!r.isFile(n.mode))throw new r.ErrnoError(28);var s=r.nodePermissions(n,"w");if(s)throw new r.ErrnoError(s);r.doSetAttr(e,n,{size:t,timestamp:Date.now()})},truncate(e,n){if(n<0)throw new r.ErrnoError(28);var t;typeof e=="string"?t=r.lookupPath(e,{follow:!0}).node:t=e,r.doTruncate(null,t,n)},ftruncate(e,n){var t=r.getStreamChecked(e);if(n<0||!(2097155&t.flags))throw new r.ErrnoError(28);r.doTruncate(t,t.node,n)},utime(e,n,t,s){var a=r.lookupPath(e,{follow:!s});r.doSetAttr(null,a.node,{atime:n,mtime:t,dontFollow:s})},open(e,n,t=438){if(e==="")throw new r.ErrnoError(44);var s,a;if(t=64&(n=(P=>{if(typeof P!="string")return P;var C={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[P];if(C===void 0)throw new Error(`Unknown file open mode: ${P}`);return C})(n))?4095&t|32768:0,typeof e=="object")s=e;else{a=e.endsWith("/");var l=r.lookupPath(e,{follow:!(131072&n),noent_okay:!0});s=l.node,e=l.path}var h=!1;if(64&n)if(s){if(128&n)throw new r.ErrnoError(20)}else{if(a)throw new r.ErrnoError(31);s=r.mknod(e,511|t,0),h=!0}if(!s)throw new r.ErrnoError(44);if(r.isChrdev(s.mode)&&(n&=-513),65536&n&&!r.isDir(s.mode))throw new r.ErrnoError(54);if(!h){var y=r.mayOpen(s,n);if(y)throw new r.ErrnoError(y)}512&n&&!h&&r.truncate(s,0),n&=-131713;var E=r.createStream({node:s,path:r.getPath(s),flags:n,seekable:!0,position:0,stream_ops:s.stream_ops,ungotten:[],error:!1});return E.stream_ops.open&&E.stream_ops.open(E),h&&r.chmod(s,511&t),E},close(e){if(r.isClosed(e))throw new r.ErrnoError(8);e.getdents&&(e.getdents=null),e.node?.notifyListeners(32);try{e.stream_ops.close&&e.stream_ops.close(e)}catch(n){throw n}finally{r.closeStream(e.fd)}e.fd=null},isClosed:e=>e.fd===null,llseek(e,n,t){if(r.isClosed(e))throw new r.ErrnoError(8);if(!e.seekable||!e.stream_ops.llseek)throw new r.ErrnoError(70);if(t!=0&&t!=1&&t!=2)throw new r.ErrnoError(28);return e.position=e.stream_ops.llseek(e,n,t),e.ungotten=[],e.position},read(e,n,t,s,a){if(m(t>=0),s<0||a<0)throw new r.ErrnoError(28);if(r.isClosed(e))throw new r.ErrnoError(8);if((2097155&e.flags)==1)throw new r.ErrnoError(8);if(r.isDir(e.node.mode))throw new r.ErrnoError(31);if(!e.stream_ops.read)throw new r.ErrnoError(28);var l=a!==void 0;if(l){if(!e.seekable)throw new r.ErrnoError(70)}else a=e.position;var h=e.stream_ops.read(e,n,t,s,a);return l||(e.position+=h),h},write(e,n,t,s,a,l){if(m(t>=0),m(n.subarray,"FS.write expects a TypedArray"),s<0||a<0)throw new r.ErrnoError(28);if(r.isClosed(e))throw new r.ErrnoError(8);if(!(2097155&e.flags))throw new r.ErrnoError(8);if(r.isDir(e.node.mode))throw new r.ErrnoError(31);if(!e.stream_ops.write)throw new r.ErrnoError(28);e.seekable&&1024&e.flags&&r.llseek(e,0,2);var h=a!==void 0;if(h){if(!e.seekable)throw new r.ErrnoError(70)}else a=e.position;var y=e.stream_ops.write(e,n,t,s,a,l);return h||(e.position+=y),y},mmap(e,n,t,s,a){if(2&s&&!(2&a)&&(2097155&e.flags)!=2)throw new r.ErrnoError(2);if((2097155&e.flags)==1)throw new r.ErrnoError(2);if(!e.stream_ops.mmap)throw new r.ErrnoError(43);if(!n)throw new r.ErrnoError(28);return e.stream_ops.mmap(e,n,t,s,a)},msync:(e,n,t,s,a)=>(m(t>=0),e.stream_ops.msync?e.stream_ops.msync(e,n,t,s,a):0),ioctl(e,n,t){if(!e.stream_ops.ioctl)throw new r.ErrnoError(59);return e.stream_ops.ioctl(e,n,t)},readFile(e,n={}){n.flags=n.flags??0,n.encoding=n.encoding??"binary",n.encoding!=="utf8"&&n.encoding!=="binary"&&$(`Invalid encoding type "${n.encoding}"`);var t=r.open(e,n.flags),s=r.stat(e).size,a=new Uint8Array(s);return r.read(t,a,0,s,0),n.encoding==="utf8"&&(a=xe(a)),r.close(t),a},writeFile(e,n,t={}){t.flags=t.flags??577;var s=r.open(e,t.flags,t.mode);n=En(n),r.write(s,n,0,n.byteLength,void 0,t.canOwn),r.close(s)},cwd:()=>r.currentPath,chdir(e){var n=r.lookupPath(e,{follow:!0});if(n.node===null)throw new r.ErrnoError(44);if(!r.isDir(n.node.mode))throw new r.ErrnoError(54);var t=r.nodePermissions(n.node,"x");if(t)throw new r.ErrnoError(t);r.currentPath=n.path},createDefaultDirectories(){r.mkdir("/tmp"),r.mkdir("/home"),r.mkdir("/home/web_user")},createDefaultDevices(){r.mkdir("/dev"),r.registerDevice(r.makedev(1,3),{read:()=>0,write:(s,a,l,h,y)=>h,llseek:()=>0}),r.mkdev("/dev/null",r.makedev(1,3)),ye.register(r.makedev(5,0),ye.default_tty_ops),ye.register(r.makedev(6,0),ye.default_tty1_ops),r.mkdev("/dev/tty",r.makedev(5,0)),r.mkdev("/dev/tty1",r.makedev(6,0));var e=new Uint8Array(1024),n=0,t=()=>(n===0&&(bn(e),n=e.byteLength),e[--n]);r.createDevice("/dev","random",t),r.createDevice("/dev","urandom",t),r.mkdir("/dev/shm"),r.mkdir("/dev/shm/tmp")},createSpecialDirectories(){r.mkdir("/proc");var e=r.mkdir("/proc/self");r.mkdir("/proc/self/fd"),r.mount({mount(){var n=r.createNode(e,"fd",16895,73);return n.stream_ops={llseek:A.stream_ops.llseek},n.node_ops={lookup(t,s){var a=+s,l=r.getStreamChecked(a),h={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>l.path},id:a+1};return h.parent=h,h},readdir:()=>Array.from(r.streams.entries()).filter(([t,s])=>s).map(([t,s])=>t.toString())},n}},{},"/proc/self/fd")},createStandardStreams(e,n,t){e?r.createDevice("/dev","stdin",e):r.symlink("/dev/tty","/dev/stdin"),n?r.createDevice("/dev","stdout",null,n):r.symlink("/dev/tty","/dev/stdout"),t?r.createDevice("/dev","stderr",null,t):r.symlink("/dev/tty1","/dev/stderr");var s=r.open("/dev/stdin",0),a=r.open("/dev/stdout",1),l=r.open("/dev/stderr",1);m(s.fd===0,`invalid handle for stdin (${s.fd})`),m(a.fd===1,`invalid handle for stdout (${a.fd})`),m(l.fd===2,`invalid handle for stderr (${l.fd})`)},staticInit(){r.nameTable=new Array(4096),r.mount(A,{},"/"),r.createDefaultDirectories(),r.createDefaultDevices(),r.createSpecialDirectories(),r.filesystems={MEMFS:A}},init(e,n,t){m(!r.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),r.initialized=!0,e??=o.stdin,n??=o.stdout,t??=o.stderr,r.createStandardStreams(e,n,t)},quit(){for(var e of(r.initialized=!1,Cn(0),r.streams))e&&r.close(e)},findObject(e,n){var t=r.analyzePath(e,n);return t.exists?t.object:null},analyzePath(e,n){try{e=(s=r.lookupPath(e,{follow:!n})).path}catch{}var t={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var s=r.lookupPath(e,{parent:!0});t.parentExists=!0,t.parentPath=s.path,t.parentObject=s.node,t.name=U.basename(e),s=r.lookupPath(e,{follow:!n}),t.exists=!0,t.path=s.path,t.object=s.node,t.name=s.node.name,t.isRoot=s.path==="/"}catch(a){t.error=a.errno}return t},createPath(e,n,t,s){e=typeof e=="string"?e:r.getPath(e);for(var a=n.split("/").reverse();a.length;){var l=a.pop();if(l){var h=U.join2(e,l);try{r.mkdir(h)}catch(y){if(y.errno!=20)throw y}e=h}}return h},createFile(e,n,t,s,a){var l=U.join2(typeof e=="string"?e:r.getPath(e),n),h=Xe(s,a);return r.create(l,h)},createDataFile(e,n,t,s,a,l){var h=n;e&&(e=typeof e=="string"?e:r.getPath(e),h=n?U.join2(e,n):e);var y=Xe(s,a),E=r.create(h,y);if(t){t=En(t),r.chmod(E,146|y);var P=r.open(E,577);r.write(P,t,0,t.length,0,l),r.close(P),r.chmod(E,y)}},createDevice(e,n,t,s){var a=U.join2(typeof e=="string"?e:r.getPath(e),n),l=Xe(!!t,!!s);r.createDevice.major??=64;var h=r.makedev(r.createDevice.major++,0);return r.registerDevice(h,{open(y){y.seekable=!1},close(y){s?.buffer?.length&&s(10)},read(y,E,P,C,I){for(var k=0,N=0;N<C;N++){var F;try{F=t()}catch{throw new r.ErrnoError(29)}if(F===void 0&&k===0)throw new r.ErrnoError(6);if(F==null)break;k++,E[P+N]=F}return k&&(y.node.atime=Date.now()),k},write(y,E,P,C,I){for(var k=0;k<C;k++)try{s(E[P+k])}catch{throw new r.ErrnoError(29)}return C&&(y.node.mtime=y.node.ctime=Date.now()),k}}),r.mkdev(a,l,h)},forceLoadFile(e){if(e.isDevice||e.isFolder||e.link||e.contents)return!0;if(globalThis.XMLHttpRequest)$("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{e.contents=w(e.url)}catch{throw new r.ErrnoError(29)}},createLazyFile(e,n,t,s,a){class l{lengthKnown=!1;chunks=[];get(I){if(!(I>this.length-1||I<0)){var k=I%this.chunkSize,N=I/this.chunkSize|0;return this.getter(N)[k]}}setDataGetter(I){this.getter=I}cacheLength(){var I=new XMLHttpRequest;I.open("HEAD",t,!1),I.send(null),I.status>=200&&I.status<300||I.status===304||$("Couldn't load "+t+". Status: "+I.status);var k,N=Number(I.getResponseHeader("Content-length")),F=(k=I.getResponseHeader("Accept-Ranges"))&&k==="bytes",K=(k=I.getResponseHeader("Content-Encoding"))&&k==="gzip",Y=1048576;F||(Y=N);var X=this;X.setDataGetter(Ne=>{var yt=Ne*Y,Qe=(Ne+1)*Y-1;return Qe=Math.min(Qe,N-1),X.chunks[Ne]===void 0&&(X.chunks[Ne]=((en,je)=>{en>je&&$(`invalid range (${en}, ${je}) or no bytes requested!`),je>N-1&&$(`only ${N} bytes available! programmer error!`);var J=new XMLHttpRequest;return J.open("GET",t,!1),N!==Y&&J.setRequestHeader("Range","bytes="+en+"-"+je),J.responseType="arraybuffer",J.overrideMimeType&&J.overrideMimeType("text/plain; charset=x-user-defined"),J.send(null),J.status>=200&&J.status<300||J.status===304||$("Couldn't load "+t+". Status: "+J.status),J.response!==void 0?new Uint8Array(J.response||[]):Ye(J.responseText??"")})(yt,Qe)),X.chunks[Ne]===void 0&&$("doXHR failed!"),X.chunks[Ne]}),!K&&N||(Y=N=1,N=this.getter(0).length,Y=N,x("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=N,this._chunkSize=Y,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){f||$("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var h={isDevice:!1,contents:new l}}else h={isDevice:!1,url:t};var y=r.createFile(e,n,h,s,a);h.contents?y.contents=h.contents:h.url&&(y.contents=null,y.url=h.url),Object.defineProperties(y,{usedBytes:{get:function(){return this.contents.length}}});var E={};for(const[C,I]of Object.entries(y.stream_ops))E[C]=(...k)=>(r.forceLoadFile(y),I(...k));function P(C,I,k,N,F){var K=C.node.contents;if(F>=K.length)return 0;var Y=Math.min(K.length-F,N);if(m(Y>=0),K.slice)for(var X=0;X<Y;X++)I[k+X]=K[F+X];else for(X=0;X<Y;X++)I[k+X]=K.get(F+X);return Y}return E.read=(C,I,k,N,F)=>(r.forceLoadFile(y),P(C,I,k,N,F)),E.mmap=(C,I,k,N,F)=>{r.forceLoadFile(y);var K=Sn();if(!K)throw new r.ErrnoError(48);return P(C,Q,K,I,k),{ptr:K,allocated:!0}},y.stream_ops=E,y}},L={currentUmask:18,calculateAt(e,n,t){if(U.isAbs(n))return n;var s;if(e===-100?s=r.cwd():s=L.getStreamFromFD(e).path,n.length==0){if(!t)throw new r.ErrnoError(44);return s}return s+"/"+n},writeStat(e,n){j[e>>2]=n.dev,j[e+4>>2]=n.mode,j[e+8>>2]=n.nlink,j[e+12>>2]=n.uid,j[e+16>>2]=n.gid,j[e+20>>2]=n.rdev,V[e+24>>3]=BigInt(n.size),me[e+32>>2]=4096,me[e+36>>2]=n.blocks;var t=n.atime.getTime(),s=n.mtime.getTime(),a=n.ctime.getTime();return V[e+40>>3]=BigInt(Math.floor(t/1e3)),j[e+48>>2]=t%1e3*1e3*1e3,V[e+56>>3]=BigInt(Math.floor(s/1e3)),j[e+64>>2]=s%1e3*1e3*1e3,V[e+72>>3]=BigInt(Math.floor(a/1e3)),j[e+80>>2]=a%1e3*1e3*1e3,V[e+88>>3]=BigInt(n.ino),0},writeStatFs(e,n){j[e+4>>2]=n.bsize,j[e+60>>2]=n.bsize,V[e+8>>3]=BigInt(n.blocks),V[e+16>>3]=BigInt(n.bfree),V[e+24>>3]=BigInt(n.bavail),V[e+32>>3]=BigInt(n.files),V[e+40>>3]=BigInt(n.ffree),j[e+48>>2]=n.fsid,j[e+64>>2]=n.flags,j[e+56>>2]=n.namelen},doMsync(e,n,t,s,a){if(!r.isFile(n.node.mode))throw new r.ErrnoError(43);if(2&s)return 0;var l=Ee.subarray(e,e+t);r.msync(n,l,a,t,s)},getStreamFromFD:e=>r.getStreamChecked(e),varargs:void 0,getStr:e=>le(e)},Oe=(e,n,t)=>(m(typeof t=="number","stringToUTF8 requires a third parameter that specifies the length of the output buffer"),wn(e,Ee,n,t)),_t=(e,n)=>{var t=r.getStream(e);return t?(t.stream_ops?.poll?t.stream_ops.poll(t):5)&(56|n):32},Nn=(e,n)=>{for(var t=0,s=0,a=e;s<n;s++,a+=8){var l=_t(me[a>>2],Se[a+4>>1]);l&&t++,Se[a+6>>1]=l}return t},ht=(e,n)=>(m(n,"alignment argument is required"),Math.ceil(e/n)*n),pt=e=>{var n=Fe.buffer.byteLength,t=(e-n+65535)/65536|0;try{return Fe.grow(t),pn(),1}catch(s){_(`growMemory: Attempted to grow heap from ${n} bytes to ${e} bytes, but got error: ${s}`)}},Rn=[],re=e=>{var n=Rn[e];return n||(Rn[e]=n=Ze.get(e)),m(Ze.get(e)==n,"table mirror is out of date"),n},In=e=>Fn(e),Dn=(e,n,t,s,a)=>{var l={string:k=>{var N=0;return k!=null&&k!==0&&(N=(F=>{var K=Ae(F)+1,Y=In(K);return Oe(F,Y,K),Y})(k)),N},array:k=>{var N,F,K=In(k.length);return F=K,m((N=k).length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),Q.set(N,F),K}},h=(k=>{var N=o["_"+k];return m(N,`Cannot call unknown function ${k}, make sure it is exported`),N})(e),y=[],E=0;if(m(n!=="array",'return type should not be "array"'),s)for(var P=0;P<s.length;P++){var C=l[t[P]];C?(E===0&&(E=ne()),y[P]=C(s[P])):y[P]=s[P]}var I=h(...y);return I=function(k){return E!==0&&ee(E),function(N){return n==="string"?le(N):n==="boolean"?!!N:N}(k)}(I)};r.createPreloadedFile=(e,n,t,s,a,l,h,y,E,P)=>{Pn(e,n,t,s,a,y,E,P).then(l).catch(h)},r.preloadFile=Pn,r.staticInit(),globalThis.crypto===void 0&&(globalThis.crypto=d("crypto"));var mt=Date.now();o.noExitRuntime&&o.noExitRuntime,o.print&&(x=o.print),o.printErr&&(_=o.printErr),O("fetchSettings"),O("logReadFiles"),O("loadSplitModule"),O("onMalloc"),O("onRealloc"),O("onFree"),O("onSbrkGrow"),O("onCOSCacheHit"),O("onCOSCacheMiss"),O("onCOSStore"),O("GL_MAX_TEXTURE_IMAGE_UNITS"),O("SDL_canPlayWithWebAudio"),O("SDL_numSimultaneouslyQueuedBuffers"),O("freePreloadedMediaOnUse"),O("preinitializedWebGLContext"),O("keyboardListeningElement"),O("doNotCaptureKeyboard"),O("extraStackTrace"),O("preloadPlugins"),O("preMainLoop"),O("postMainLoop"),O("forcedAspectRatio"),O("mainScriptUrlOrBlob"),O("onFullScreen"),O("INITIAL_MEMORY"),O("wasmMemory"),O("wasmBinary"),o.arguments&&o.arguments,o.thisProgram&&o.thisProgram,m(o.memoryInitializerPrefixURL===void 0,"Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),m(o.pthreadMainPrefixURL===void 0,"Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),m(o.cdInitializerPrefixURL===void 0,"Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),m(o.filePackagePrefixURL===void 0,"Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),m(o.read===void 0,"Module.read option was removed"),m(o.readAsync===void 0,"Module.readAsync option was removed (modify readAsync in JS)"),m(o.readBinary===void 0,"Module.readBinary option was removed (modify readBinary in JS)"),m(o.setWindowTitle===void 0,"Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),m(o.TOTAL_MEMORY===void 0,"Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),m(o.ENVIRONMENT===void 0,"Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),m(o.STACK_SIZE===void 0,"STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),m(o.wasmMemory===void 0,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),m(o.INITIAL_MEMORY===void 0,"Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");var Pe=o.preInit;if(Pe)for(typeof Pe=="function"&&(o.preInit=Pe=[Pe]);Pe.length>0;)Pe.shift()();T("preInit"),o.ccall=Dn,o.cwrap=(e,n,t,s)=>(...a)=>Dn(e,n,t,a),o.setValue=function(e,n,t="i8"){switch(t.endsWith("*")&&(t="*"),t){case"i1":case"i8":Q[e]=n;break;case"i16":Se[e>>1]=n;break;case"i32":me[e>>2]=n;break;case"i64":V[e>>3]=BigInt(n);break;case"float":$e[e>>2]=n;break;case"double":He[e>>3]=n;break;case"*":j[e>>2]=n;break;default:$(`invalid type for setValue: ${t}`)}},o.getValue=Ke,o.PATH=U,o.PATH_FS=ge,o.UTF8ToString=le,o.stringToUTF8=Oe,o.lengthBytesUTF8=Ae,o.FS=r,["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","setTempRet0","createNamedFunction","zeroMemory","exitJS","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","readEmAsmArgs","jstoi_q","getExecutableName","autoResumeAudioContext","getDynCaller","dynCall","handleException","keepRuntimeAlive","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","intArrayToString","AsciiToString","stringToAscii","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","callCanvasResizedCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","currentFullscreenStrategy","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","getEnvStrings","checkWasiClock","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","addPromise","idsToPromises","makePromiseCallback","ExceptionInfo","findMatchingCatch","incrementUncaughtExceptionCount","decrementUncaughtExceptionCount","Browser_asyncPrepareDataCounter","isLeapYear","ydayFromDate","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetProgramUniformLocation","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","allocateUTF8","allocateUTF8OnStack","demangle","stackTrace","getNativeTypeSize"].forEach(function(e){fe(e)}),["run","out","err","callMain","abort","wasmExports","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","HEAP8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAPF32","HEAPF64","HEAP64","HEAPU64","stackSave","stackRestore","stackAlloc","ptrToString","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","asyncLoad","alignMemory","mmapAlloc","wasmTable","wasmMemory","getUniqueRunDependency","noExitRuntime","addRunDependency","removeRunDependency","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","UTF8Decoder","UTF8ArrayToString","stringToUTF8Array","intArrayFromString","UTF16Decoder","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionCaught","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","SYSCALLS","preloadPlugins","FS_createPreloadedFile","FS_preloadFile","FS_modeStringToFlags","FS_getMode","FS_fileDataToTypedArray","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_unlink","FS_createPath","FS_createDevice","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_link","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_createDataFile","FS_forceLoadFile","FS_createLazyFile","MEMFS","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","print","printErr","jstoi_s"].forEach(fe),o._free=D("_free"),o._malloc=D("_malloc"),o._mp_sched_keyboard_interrupt=D("_mp_sched_keyboard_interrupt"),o._mp_js_init=D("_mp_js_init"),o._mp_js_register_js_module=D("_mp_js_register_js_module"),o._mp_js_do_import=D("_mp_js_do_import"),o._proxy_convert_mp_to_js_obj_cside=D("_proxy_convert_mp_to_js_obj_cside"),o._mp_js_do_exec=D("_mp_js_do_exec"),o._mp_js_do_exec_async=D("_mp_js_do_exec_async"),o._mp_js_repl_init=D("_mp_js_repl_init"),o._mp_js_repl_process_char=D("_mp_js_repl_process_char"),o._mp_js_register_romfs=D("_mp_js_register_romfs"),o._mp_hal_get_interrupt_char=D("_mp_hal_get_interrupt_char"),o._proxy_c_init=D("_proxy_c_init"),o._proxy_c_free_obj=D("_proxy_c_free_obj"),o._proxy_c_to_js_call=D("_proxy_c_to_js_call"),o._proxy_c_to_js_dir=D("_proxy_c_to_js_dir"),o._proxy_c_to_js_has_attr=D("_proxy_c_to_js_has_attr"),o._proxy_c_to_js_lookup_attr=D("_proxy_c_to_js_lookup_attr"),o._proxy_c_to_js_store_attr=D("_proxy_c_to_js_store_attr"),o._proxy_c_to_js_delete_attr=D("_proxy_c_to_js_delete_attr"),o._proxy_c_to_js_get_type_and_data=D("_proxy_c_to_js_get_type_and_data"),o._proxy_c_to_js_get_iter=D("_proxy_c_to_js_get_iter"),o._proxy_c_to_js_iternext=D("_proxy_c_to_js_iternext"),o._proxy_c_to_js_resume=D("_proxy_c_to_js_resume");var Cn=D("_fflush"),Mn=D("_strerror"),Je=D("_emscripten_stack_get_end"),te=D("_setThrew"),An=D("_emscripten_stack_init"),On=D("__emscripten_stack_restore"),Fn=D("__emscripten_stack_alloc"),Ln=D("_emscripten_stack_get_current"),Fe=D("wasmMemory"),Ze=D("wasmTable"),jn,Le,Un={__syscall_chdir:function(e){try{return e=L.getStr(e),r.chdir(e),0}catch(n){if(r===void 0||n.name!=="ErrnoError")throw n;return-n.errno}},__syscall_fstat64:function(e,n){try{return L.writeStat(n,r.fstat(e))}catch(t){if(r===void 0||t.name!=="ErrnoError")throw t;return-t.errno}},__syscall_getcwd:function(e,n){try{if(n===0)return-28;var t=r.cwd(),s=Ae(t)+1;return n<s?-68:(Oe(t,e,n),s)}catch(a){if(r===void 0||a.name!=="ErrnoError")throw a;return-a.errno}},__syscall_getdents64:function(e,n,t){try{var s=L.getStreamFromFD(e);s.getdents||=r.readdir(s.path);for(var a=0,l=r.llseek(s,0,1),h=Math.floor(l/280),y=Math.min(s.getdents.length,h+Math.floor(t/280)),E=h;E<y;E++){var P,C,I=s.getdents[E];if(I===".")P=s.node.id,C=4;else if(I==="..")P=r.lookupPath(s.path,{parent:!0}).node.id,C=4;else{var k;try{k=r.lookupNode(s.node,I)}catch(N){if(N?.errno===28)continue;throw N}P=k.id,C=r.isChrdev(k.mode)?2:r.isDir(k.mode)?4:r.isLink(k.mode)?10:8}m(P),V[n+a>>3]=BigInt(P),V[n+a+8>>3]=BigInt(280*(E+1)),Se[n+a+16>>1]=280,Q[n+a+18]=C,Oe(I,n+a+19,256),a+=280}return r.llseek(s,280*E,0),a}catch(N){if(r===void 0||N.name!=="ErrnoError")throw N;return-N.errno}},__syscall_lstat64:function(e,n){try{return e=L.getStr(e),L.writeStat(n,r.lstat(e))}catch(t){if(r===void 0||t.name!=="ErrnoError")throw t;return-t.errno}},__syscall_mkdirat:function(e,n,t){try{return n=L.getStr(n),n=L.calculateAt(e,n),t&=~L.currentUmask,r.mkdir(n,t,0),0}catch(s){if(r===void 0||s.name!=="ErrnoError")throw s;return-s.errno}},__syscall_newfstatat:function(e,n,t,s){try{n=L.getStr(n);var a=256&s,l=4096&s;return m(!(s&=-6401),`unknown flags in __syscall_newfstatat: ${s}`),n=L.calculateAt(e,n,l),L.writeStat(t,a?r.lstat(n):r.stat(n))}catch(h){if(r===void 0||h.name!=="ErrnoError")throw h;return-h.errno}},__syscall_openat:function(e,n,t,s){L.varargs=s;try{n=L.getStr(n),n=L.calculateAt(e,n);var a=s?(()=>{m(L.varargs!=null);var l=me[+L.varargs>>2];return L.varargs+=4,l})():0;return 64&t&&(a&=~L.currentUmask),r.open(n,t,a).fd}catch(l){if(r===void 0||l.name!=="ErrnoError")throw l;return-l.errno}},__syscall_poll:function(e,n,t){try{var s=Nn(e,n);return s||t==0||ke("non-zero poll() timeout not supported: "+t),s}catch(a){if(r===void 0||a.name!=="ErrnoError")throw a;return-a.errno}},__syscall_poll_nonblocking:function(e,n){try{return Nn(e,n)}catch(t){if(r===void 0||t.name!=="ErrnoError")throw t;return-t.errno}},__syscall_renameat:function(e,n,t,s){try{return n=L.getStr(n),s=L.getStr(s),n=L.calculateAt(e,n),s=L.calculateAt(t,s),r.rename(n,s),0}catch(a){if(r===void 0||a.name!=="ErrnoError")throw a;return-a.errno}},__syscall_rmdir:function(e){try{return e=L.getStr(e),r.rmdir(e),0}catch(n){if(r===void 0||n.name!=="ErrnoError")throw n;return-n.errno}},__syscall_stat64:function(e,n){try{return e=L.getStr(e),L.writeStat(n,r.stat(e))}catch(t){if(r===void 0||t.name!=="ErrnoError")throw t;return-t.errno}},__syscall_statfs64:function(e,n,t){try{return m(n===88),L.writeStatFs(t,r.statfs(L.getStr(e))),0}catch(s){if(r===void 0||s.name!=="ErrnoError")throw s;return-s.errno}},__syscall_unlinkat:function(e,n,t){try{if(n=L.getStr(n),n=L.calculateAt(e,n),t){if(t!==512)return-28;r.rmdir(n)}else r.unlink(n);return 0}catch(s){if(r===void 0||s.name!=="ErrnoError")throw s;return-s.errno}},_abort_js:()=>$("native code called abort()"),_emscripten_throw_longjmp:()=>{throw new pe},call0:function(e,n){G((0,proxy_js_ref[e])(),n)},call0_kwarg:function(e,n,t,s,a,l){const h=proxy_js_ref[e],y={};for(let P=0;P<t;++P){const C=le(Ke(s+4*P,"i32")),I=W(a+3*P*4);y[C]=I}let E;E=n?h.call(y):h(y),G(E,l)},call1:function(e,n,t,s){const a=W(t),l=proxy_js_ref[e];let h;h=n?l.call(a):l(a),G(h,s)},call2:function(e,n,t,s,a){const l=W(t),h=W(s),y=proxy_js_ref[e];let E;E=n?y.call(l,h):y(l,h),G(E,a)},calln:function(e,n,t,s,a){const l=proxy_js_ref[e],h=[];for(let E=0;E<t;++E){const P=W(s+3*E*4);h.push(P)}let y;y=n?l.call(...h):l(...h),G(y,a)},calln_kwarg:function(e,n,t,s,a,l,h,y){const E=proxy_js_ref[e],P=[];for(let k=0;k<t;++k){const N=W(s+3*k*4);P.push(N)}const C={};for(let k=0;k<a;++k){const N=le(Ke(l+4*k,"i32")),F=W(h+3*k*4);C[N]=F}let I;I=n?E.call(...P,C):E(...P,C),G(I,y)},create_promise:function(e,n){const t=W(e);G(new Promise(t),n)},emscripten_resize_heap:e=>{var n=Ee.length;if(m((e>>>=0)>n),e>2147483648)return _(`Cannot enlarge memory, requested ${e} bytes, but the limit is 2147483648 bytes!`),!1;for(var t=1;t<=4;t*=2){var s=n*(1+.2/t);s=Math.min(s,e+100663296);var a=Math.min(2147483648,ht(Math.max(e,s),65536));if(pt(a))return!0}return _(`Failed to grow the heap from ${n} bytes to ${a} bytes, not enough memory!`),!1},fd_close:function(e){try{var n=L.getStreamFromFD(e);return r.close(n),0}catch(t){if(r===void 0||t.name!=="ErrnoError")throw t;return t.errno}},fd_read:function(e,n,t,s){try{var a=((l,h,y,E)=>{for(var P=0,C=0;C<y;C++){var I=j[h>>2],k=j[h+4>>2];h+=8;try{var N=r.read(l,Q,I,k,E)}catch(F){if(P>0&&F instanceof r.ErrnoError&&(F.errno==6||F.errno==6))break;throw F}if(N<0)return-1;if(P+=N,N<k)break;E!==void 0&&(E+=N)}return P})(L.getStreamFromFD(e),n,t);return j[s>>2]=a,0}catch(l){if(r===void 0||l.name!=="ErrnoError")throw l;return l.errno}},fd_seek:function(e,n,t,s){var a;n=(a=n)<-9007199254740992||a>9007199254740992?NaN:Number(a);try{if(isNaN(n))return 22;var l=L.getStreamFromFD(e);return r.llseek(l,n,t),V[s>>3]=BigInt(l.position),l.getdents&&n===0&&t===0&&(l.getdents=null),0}catch(h){if(r===void 0||h.name!=="ErrnoError")throw h;return h.errno}},fd_sync:function(e){try{var n=L.getStreamFromFD(e),t=n.stream_ops?.fsync?.(n);return t}catch(s){if(r===void 0||s.name!=="ErrnoError")throw s;return s.errno}},fd_write:function(e,n,t,s){try{var a=((l,h,y,E)=>{if(y==1)return r.write(l,Q,j[h>>2],j[h+4>>2],E);for(var P=0,C=0,I=h;C<y;C++,I+=8)P+=j[I+4>>2];var k=new Uint8Array(P),N=0;for(C=0;C<y;C++,h+=8){var F=j[h>>2],K=j[h+4>>2];k.set(Ee.subarray(F,F+K),N),N+=K}return r.write(l,k,0,P,E)})(L.getStreamFromFD(e),n,t);return j[s>>2]=a,0}catch(l){if(r===void 0||l.name!=="ErrnoError")throw l;return l.errno}},has_attr:function(e,n){const t=proxy_js_ref[e];return le(n)in t},invoke_i:function(e){var n=ne();try{return re(e)()}catch(t){if(ee(n),!(t instanceof B))throw t;te(1,0)}},invoke_ii:function(e,n){var t=ne();try{return re(e)(n)}catch(s){if(ee(t),!(s instanceof B))throw s;te(1,0)}},invoke_iii:function(e,n,t){var s=ne();try{return re(e)(n,t)}catch(a){if(ee(s),!(a instanceof B))throw a;te(1,0)}},invoke_iiii:function(e,n,t,s){var a=ne();try{return re(e)(n,t,s)}catch(l){if(ee(a),!(l instanceof B))throw l;te(1,0)}},invoke_iiiii:function(e,n,t,s,a){var l=ne();try{return re(e)(n,t,s,a)}catch(h){if(ee(l),!(h instanceof B))throw h;te(1,0)}},invoke_iiiiii:function(e,n,t,s,a,l){var h=ne();try{return re(e)(n,t,s,a,l)}catch(y){if(ee(h),!(y instanceof B))throw y;te(1,0)}},invoke_v:function(e){var n=ne();try{re(e)()}catch(t){if(ee(n),!(t instanceof B))throw t;te(1,0)}},invoke_vi:function(e,n){var t=ne();try{re(e)(n)}catch(s){if(ee(t),!(s instanceof B))throw s;te(1,0)}},invoke_vii:function(e,n,t){var s=ne();try{re(e)(n,t)}catch(a){if(ee(s),!(a instanceof B))throw a;te(1,0)}},invoke_viii:function(e,n,t,s){var a=ne();try{re(e)(n,t,s)}catch(l){if(ee(a),!(l instanceof B))throw l;te(1,0)}},invoke_viiii:function(e,n,t,s,a){var l=ne();try{re(e)(n,t,s,a)}catch(h){if(ee(l),!(h instanceof B))throw h;te(1,0)}},js_check_existing:function(e){return function(n){const t=globalThis.proxy_js_map.get(n)?.deref();if(t===void 0)return-1;for(let s=0;s<globalThis.proxy_js_existing.length;++s)if(globalThis.proxy_js_existing[s]===void 0)return globalThis.proxy_js_existing[s]=t,s;return globalThis.proxy_js_existing.push(t),globalThis.proxy_js_existing.length-1}(e)},js_get_error_info:function(e,n,t){const s=proxy_js_ref[e];G(s.name,n),G(s.message,t)},js_get_iter:function(e,n){G(proxy_js_ref[e][Symbol.iterator](),n)},js_get_proxy_js_ref_info:function(e){let n=0;for(const t of proxy_js_ref)t!==void 0&&++n;o.setValue(e,proxy_js_ref.length,"i32"),o.setValue(e+4,n,"i32")},js_iter_next:function(e,n){const t=proxy_js_ref[e].next();return!t.done&&(G(t.value,n),!0)},js_reflect_construct:function(e,n,t,s){const a=proxy_js_ref[e],l=[];for(let h=0;h<n;++h)l.push(W(t+3*h*4));G(Reflect.construct(a,l),s)},js_subscr_load:function(e,n,t){const s=proxy_js_ref[e],a=function(l,h){let y=h;if(typeof y=="number"&&(y<0&&(y+=l.length),y<0||y>=l.length))throw new Yn("IndexError","index out of range");return y}(s,W(n));G(s[a],t)},js_subscr_store:function(e,n,t){proxy_js_ref[e][W(n)]=W(t)},js_then_continue:function(e,n,t,s,a){const l=W(n),h=W(t),y=W(s);G(proxy_js_ref[e].then(E=>{l(E,null,h,y)},E=>{l(null,E,h,y)}),a)},js_then_reject:function(e,n){let t;try{t=W(e)}catch(s){t=s}W(n)(t)},js_then_resolve:function(e,n){const t=W(e);W(n)(t)},lookup_attr:function(e,n,t){const s=proxy_js_ref[e],a=le(n);let l=s[a];return l!==void 0||a in s?(G(l,t),typeof l!="function"||"_ref"in l?1:2):0},mp_js_random_u32:()=>globalThis.crypto.getRandomValues(new Uint32Array(1))[0],mp_js_ticks_ms:()=>Date.now()-mt,mp_js_time_ms:()=>Date.now(),proxy_convert_mp_to_js_then_js_to_js_then_js_to_mp_obj_jsside:function(e){const n=W(e);G(de.toJs(n),e)},proxy_convert_mp_to_js_then_js_to_mp_obj_jsside:function(e){(function(n,t){Xn(n,t,!1)})(W(e),e)},proxy_js_free_obj:function(e){e>=Vn&&(proxy_js_ref_map.delete(proxy_js_ref[e]),proxy_js_ref[e]=void 0,e<proxy_js_ref_next&&(proxy_js_ref_next=e))},store_attr:function(e,n,t){const s=le(n),a=W(t);proxy_js_ref[e][s]=a}};function gt(){var e;An(),m(!(3&(e=Je()))),e==0&&(e+=4),j[e>>2]=34821223,j[e+4>>2]=2310721022,j[0]=1668509029}Le=await async function(){function e(a){return function(l){m(l.free!==void 0,"missing Wasm export: free"),m(l.malloc!==void 0,"missing Wasm export: malloc"),m(l.mp_sched_keyboard_interrupt!==void 0,"missing Wasm export: mp_sched_keyboard_interrupt"),m(l.mp_js_init!==void 0,"missing Wasm export: mp_js_init"),m(l.mp_js_register_js_module!==void 0,"missing Wasm export: mp_js_register_js_module"),m(l.mp_js_do_import!==void 0,"missing Wasm export: mp_js_do_import"),m(l.proxy_convert_mp_to_js_obj_cside!==void 0,"missing Wasm export: proxy_convert_mp_to_js_obj_cside"),m(l.mp_js_do_exec!==void 0,"missing Wasm export: mp_js_do_exec"),m(l.mp_js_do_exec_async!==void 0,"missing Wasm export: mp_js_do_exec_async"),m(l.mp_js_repl_init!==void 0,"missing Wasm export: mp_js_repl_init"),m(l.mp_js_repl_process_char!==void 0,"missing Wasm export: mp_js_repl_process_char"),m(l.mp_js_register_romfs!==void 0,"missing Wasm export: mp_js_register_romfs"),m(l.mp_hal_get_interrupt_char!==void 0,"missing Wasm export: mp_hal_get_interrupt_char"),m(l.proxy_c_init!==void 0,"missing Wasm export: proxy_c_init"),m(l.proxy_c_free_obj!==void 0,"missing Wasm export: proxy_c_free_obj"),m(l.proxy_c_to_js_call!==void 0,"missing Wasm export: proxy_c_to_js_call"),m(l.proxy_c_to_js_dir!==void 0,"missing Wasm export: proxy_c_to_js_dir"),m(l.proxy_c_to_js_has_attr!==void 0,"missing Wasm export: proxy_c_to_js_has_attr"),m(l.proxy_c_to_js_lookup_attr!==void 0,"missing Wasm export: proxy_c_to_js_lookup_attr"),m(l.proxy_c_to_js_store_attr!==void 0,"missing Wasm export: proxy_c_to_js_store_attr"),m(l.proxy_c_to_js_delete_attr!==void 0,"missing Wasm export: proxy_c_to_js_delete_attr"),m(l.proxy_c_to_js_get_type_and_data!==void 0,"missing Wasm export: proxy_c_to_js_get_type_and_data"),m(l.proxy_c_to_js_get_iter!==void 0,"missing Wasm export: proxy_c_to_js_get_iter"),m(l.proxy_c_to_js_iternext!==void 0,"missing Wasm export: proxy_c_to_js_iternext"),m(l.proxy_c_to_js_resume!==void 0,"missing Wasm export: proxy_c_to_js_resume"),m(l.fflush!==void 0,"missing Wasm export: fflush"),m(l.strerror!==void 0,"missing Wasm export: strerror"),m(l.emscripten_stack_get_end!==void 0,"missing Wasm export: emscripten_stack_get_end"),m(l.emscripten_stack_get_base!==void 0,"missing Wasm export: emscripten_stack_get_base"),m(l.setThrew!==void 0,"missing Wasm export: setThrew"),m(l.emscripten_stack_init!==void 0,"missing Wasm export: emscripten_stack_init"),m(l.emscripten_stack_get_free!==void 0,"missing Wasm export: emscripten_stack_get_free"),m(l._emscripten_stack_restore!==void 0,"missing Wasm export: _emscripten_stack_restore"),m(l._emscripten_stack_alloc!==void 0,"missing Wasm export: _emscripten_stack_alloc"),m(l.emscripten_stack_get_current!==void 0,"missing Wasm export: emscripten_stack_get_current"),m(l.memory!==void 0,"missing Wasm export: memory"),m(l.__indirect_function_table!==void 0,"missing Wasm export: __indirect_function_table"),o._free=z("free",l.free,1),o._malloc=z("malloc",l.malloc,1),o._mp_sched_keyboard_interrupt=z("mp_sched_keyboard_interrupt",l.mp_sched_keyboard_interrupt,0),o._mp_js_init=z("mp_js_init",l.mp_js_init,2),o._mp_js_register_js_module=z("mp_js_register_js_module",l.mp_js_register_js_module,2),o._mp_js_do_import=z("mp_js_do_import",l.mp_js_do_import,2),o._proxy_convert_mp_to_js_obj_cside=z("proxy_convert_mp_to_js_obj_cside",l.proxy_convert_mp_to_js_obj_cside,2),o._mp_js_do_exec=z("mp_js_do_exec",l.mp_js_do_exec,3),o._mp_js_do_exec_async=z("mp_js_do_exec_async",l.mp_js_do_exec_async,3),o._mp_js_repl_init=z("mp_js_repl_init",l.mp_js_repl_init,0),o._mp_js_repl_process_char=z("mp_js_repl_process_char",l.mp_js_repl_process_char,1),o._mp_js_register_romfs=z("mp_js_register_romfs",l.mp_js_register_romfs,2),o._mp_hal_get_interrupt_char=z("mp_hal_get_interrupt_char",l.mp_hal_get_interrupt_char,0),o._proxy_c_init=z("proxy_c_init",l.proxy_c_init,0),o._proxy_c_free_obj=z("proxy_c_free_obj",l.proxy_c_free_obj,1),o._proxy_c_to_js_call=z("proxy_c_to_js_call",l.proxy_c_to_js_call,4),o._proxy_c_to_js_dir=z("proxy_c_to_js_dir",l.proxy_c_to_js_dir,2),o._proxy_c_to_js_has_attr=z("proxy_c_to_js_has_attr",l.proxy_c_to_js_has_attr,2),o._proxy_c_to_js_lookup_attr=z("proxy_c_to_js_lookup_attr",l.proxy_c_to_js_lookup_attr,3),o._proxy_c_to_js_store_attr=z("proxy_c_to_js_store_attr",l.proxy_c_to_js_store_attr,3),o._proxy_c_to_js_delete_attr=z("proxy_c_to_js_delete_attr",l.proxy_c_to_js_delete_attr,2),o._proxy_c_to_js_get_type_and_data=z("proxy_c_to_js_get_type_and_data",l.proxy_c_to_js_get_type_and_data,2),o._proxy_c_to_js_get_iter=z("proxy_c_to_js_get_iter",l.proxy_c_to_js_get_iter,1),o._proxy_c_to_js_iternext=z("proxy_c_to_js_iternext",l.proxy_c_to_js_iternext,2),o._proxy_c_to_js_resume=z("proxy_c_to_js_resume",l.proxy_c_to_js_resume,2),Cn=z("fflush",l.fflush,1),Mn=z("strerror",l.strerror,1),Je=l.emscripten_stack_get_end,l.emscripten_stack_get_base,te=z("setThrew",l.setThrew,2),An=l.emscripten_stack_init,l.emscripten_stack_get_free,On=l._emscripten_stack_restore,Fn=l._emscripten_stack_alloc,Ln=l.emscripten_stack_get_current,Fe=l.memory,Ze=l.__indirect_function_table}(Le=a.exports),pn(),Le}var n=o,t={env:Un,wasi_snapshot_preview1:Un},s=o.instantiateWasm;return s?new Promise(a=>{try{s(t,l=>a(e(l)))}catch(l){throw _(`Module.instantiateWasm callback failed with error: ${l}`),l}}):(hn??=dt(),function(a){return m(o===n,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),n=null,e(a.instance)}(await ft(void 0,hn,t)))}(),await async function(){m(!jn),jn=!0,gt(),function(){var n=o.preRun;n&&(typeof n=="function"&&(n=[n]),yn.push(...n)),T("preRun"),mn(yn)}(),be&&await(async()=>xn)();var e=o.setStatus;e&&(e("Running..."),await new Promise(n=>setTimeout(n,1)),setTimeout(e,1,"")),S||(m(!Me),Me=!0,qe(),o.noFSInit||r.initialized||r.init(),Le.__wasm_call_ctors(),r.ignorePermissions=!1,qe(),o.onRuntimeInitialized?.(),T("onRuntimeInitialized"),m(!o._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),function(){qe();var n=o.postRun;n&&(typeof n=="function"&&(n=[n]),gn.push(...n)),T("postRun"),mn(gn)}())}();for(const e of Object.keys(o))e in i||Object.defineProperty(i,e,{configurable:!0,get(){$(`Access to module property ('${e}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return o}async function an(i){const{pystack:o,heapsize:c,url:f,stdin:u,stdout:v,stderr:d,linebuffer:g,romfs:w}=Object.assign({pystack:2048,heapsize:1048576,linebuffer:!0},i);let p={locateFile:(b,x)=>f||x+b};p._textDecoder=new TextDecoder,u!==void 0&&(p.stdin=u),v!==void 0&&(g?(p._stdoutBuffer=[],p.stdout=b=>{b===10?(v(p._textDecoder.decode(new Uint8Array(p._stdoutBuffer))),p._stdoutBuffer=[]):p._stdoutBuffer.push(b)}):p.stdout=b=>v(new Uint8Array([b]))),d!==void 0&&(g?(p._stderrBuffer=[],p.stderr=b=>{b===10?(d(p._textDecoder.decode(new Uint8Array(p._stderrBuffer))),p._stderrBuffer=[]):p._stderrBuffer.push(b)}):p.stderr=b=>d(new Uint8Array([b]))),p=await bt(p),globalThis.Module=p,zt();const R=b=>{const x=p._malloc(12);return p.ccall("mp_js_do_import","null",["string","pointer"],[b,x]),we(x)};if(w!==void 0){const b=p._malloc(w.length);p.HEAPU8.set(w,b),p.ccall("mp_js_register_romfs","null",["pointer","number"],[b,w.length])}return p.ccall("mp_js_init","null",["number","number"],[o,c]),p.ccall("proxy_c_init","null",[],[]),{_module:p,PyProxy:de,FS:p.FS,globals:{__dict__:R("__main__").__dict__,get(b){return this.__dict__[b]},set(b,x){this.__dict__[b]=x},delete(b){delete this.__dict__[b]}},registerJsModule(b,x){const _=p._malloc(12);G(x,_),p.ccall("mp_js_register_js_module","null",["string","pointer"],[b,_]),p._free(_)},pyimport:R,runPython(b){const x=p.lengthBytesUTF8(b),_=p._malloc(x+1);p.stringToUTF8(b,_,x+1);const S=p._malloc(12);return p.ccall("mp_js_do_exec","number",["pointer","number","pointer"],[_,x,S]),p._free(_),we(S)},runPythonAsync(b){const x=p.lengthBytesUTF8(b),_=p._malloc(x+1);p.stringToUTF8(b,_,x+1);const S=p._malloc(12);p.ccall("mp_js_do_exec_async","number",["pointer","number","pointer"],[_,x,S]),p._free(_);const m=we(S);return m instanceof We?Promise.resolve(m):m},replInit(){p.ccall("mp_js_repl_init","null",["null"])},replProcessChar:b=>p.ccall("mp_js_repl_process_char","number",["number"],[b]),replProcessCharWithAsyncify:async b=>p.ccall("mp_js_repl_process_char","number",["number"],[b],{async:!0})}}if(globalThis.loadMicroPython=an,typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&process.argv.length>1){const i=await import("./__vite-browser-external-9wXp6ZBx.js"),o=await import("./__vite-browser-external-9wXp6ZBx.js"),c=i.resolve(o.fileURLToPath(import.meta.url)),f=i.resolve(process.argv[1]);c.includes(f)&&async function(){const u=await import("./__vite-browser-external-9wXp6ZBx.js");let v=131072,d="",g=!0;for(let p=2;p<process.argv.length;p++)if(process.argv[p]==="-X"&&p<process.argv.length-1){if(process.argv[p+1].includes("heapsize=")){v=parseInt(process.argv[p+1].split("heapsize=")[1]);const R=process.argv[p+1].substr(-1).toLowerCase();R==="k"?v*=1024:R==="m"&&(v*=1048576),++p}}else d+=u.readFileSync(process.argv[p],"utf8"),g=!1;process.stdin.isTTY===!1&&(d=u.readFileSync(0,"utf8"),g=!1);const w=await an({heapsize:v,stdout:p=>process.stdout.write(p),linebuffer:!1});if(g)w.replInit(),process.stdin.setRawMode(!0),process.stdin.on("data",p=>{for(let R=0;R<p.length;R++)w.replProcessCharWithAsyncify(p[R]).then(b=>{b&&process.exit()})});else{if(d.endsWith(`asyncio.run(main())
`)){const p=w.pyimport("asyncio");p.run=async R=>{await p.create_task(R)}}try{w.runPython(d)}catch(p){if(p.name!=="PythonError")throw p;p.type==="SystemExit"||console.error(p.message)}}}()}class de{constructor(o){this._ref=o}static toJs(o){if(!(o instanceof de))return o;const c=Module._malloc(8),f=Module.ccall("proxy_c_to_js_get_type_and_data","number",["number","pointer"],[o._ref,c]);let u;if(f===1||f===2){const v=Module._malloc(12),d=Module.getValue(c,"i32"),g=Module.getValue(c+4,"i32"),w=[];for(let p=0;p<d;++p){Module.ccall("proxy_convert_mp_to_js_obj_cside","null",["pointer","pointer"],[Module.getValue(g+4*p,"i32"),v]);const R=W(v);w.push(de.toJs(R))}Module._free(v),u=w}else if(f===3){const v=Module._malloc(12),d=Module.getValue(c,"i32"),g=Module.getValue(c+4,"i32"),w={};for(let p=0;p<d;++p){const R=Module.getValue(g+8*p,"i32");if(R>8){Module.ccall("proxy_convert_mp_to_js_obj_cside","null",["pointer","pointer"],[R,v]);const b=W(v),x=Module.getValue(g+8*p+4,"i32");Module.ccall("proxy_convert_mp_to_js_obj_cside","null",["pointer","pointer"],[x,v]);const _=W(v);w[b]=de.toJs(_)}}Module._free(v),u=w}else if(f===4){const v=Module.getValue(c,"i32"),d=Module.getValue(c+4,"i32");u=Module.HEAPU8.slice(d,d+v)}else u=o;return Module._free(c),u}}const vt={isExtensible:()=>!0,ownKeys(i){const o=Module._malloc(12);Module.ccall("proxy_c_to_js_dir","null",["number","pointer"],[i._ref,o]);const c=we(o);return de.toJs(c).filter(f=>!f.startsWith("__"))},getOwnPropertyDescriptor:(i,o)=>({value:i[o],enumerable:!0,writable:!0,configurable:!0}),has:(i,o)=>typeof o!="string"?o===Symbol.iterator:Module.ccall("proxy_c_to_js_has_attr","number",["number","string"],[i._ref,o]),get(i,o){if(o==="_ref")return i._ref;if(o==="then"||typeof o!="string"){if(o===Symbol.iterator){const f=Module.ccall("proxy_c_to_js_get_iter","number",["number"],[i._ref]);return function*(){const u=Module._malloc(12);for(;Module.ccall("proxy_c_to_js_iternext","number",["number","pointer"],[f,u]);)yield W(u);Module._free(u)}}return}const c=Module._malloc(12);return Module.ccall("proxy_c_to_js_lookup_attr","null",["number","string","pointer"],[i._ref,o,c]),we(c)},set(i,o,c){const f=Module._malloc(12);G(c,f);const u=Module.ccall("proxy_c_to_js_store_attr","number",["number","string","number"],[i._ref,o,f]);return Module._free(f),u},deleteProperty:(i,o)=>Module.ccall("proxy_c_to_js_delete_attr","number",["number","string"],[i._ref,o])};class We{constructor(o){this._ref=o}then(o,c){const f=Module._malloc(36);return G(o,f+12),G(c,f+24),Module.ccall("proxy_c_to_js_resume","null",["number","pointer"],[this._ref,f]),we(f)}}const Vn=2,wt=-1,St=0,Et=1,kt=2,xt=3,Tt=4,Pt=5,Nt=6,Rt=7,It=9,Dt=10,Ct=0,Mt=1,At=2,Ot=3,Ft=4,Lt=5,jt=6,Ut=7,Bt=8;class Yn extends Error{constructor(o,c){super(c),this.name="PythonError",this.type=o}}function zt(){globalThis.proxy_js_ref=[globalThis,void 0],globalThis.proxy_js_ref_next=Vn,globalThis.proxy_js_ref_map=new Map,globalThis.proxy_js_ref_map.set(globalThis,0),globalThis.proxy_js_map=new Map,globalThis.proxy_js_existing=[void 0],globalThis.pyProxyFinalizationRegistry=new FinalizationRegistry(i=>{globalThis.proxy_js_map.delete(i),Module.ccall("proxy_c_free_obj","null",["number"],[i])})}function Xn(i,o,c){let f;if(i===void 0)f=Ct;else if(i===null)f=Mt;else if(typeof i=="boolean")f=At,Module.setValue(o+4,i,"i32");else if(typeof i=="number")if(Number.isInteger(i))f=Ot,Module.setValue(o+4,i,"i32");else{f=Ft;const u=o+4&-8;Module.setValue(u,i,"double");const v=Module.getValue(u,"i32"),d=Module.getValue(u+4,"i32");Module.setValue(o+4,v,"i32"),Module.setValue(o+8,d,"i32")}else if(typeof i=="string"){f=Lt;const u=Module.lengthBytesUTF8(i),v=Module._malloc(u+1);Module.stringToUTF8(i,v,u+1),Module.setValue(o+4,u,"i32"),Module.setValue(o+8,v,"i32")}else if(c&&(i instanceof de||typeof i=="function"&&"_ref"in i||i instanceof We))f=Bt,Module.setValue(o+4,i._ref,"i32");else{let u;const v=proxy_js_ref_map.get(i);v!==void 0?(f=jt,u=v):(f=Ut,u=function(d){for(;proxy_js_ref_next<proxy_js_ref.length;){if(proxy_js_ref[proxy_js_ref_next]===void 0){const w=proxy_js_ref_next;return++proxy_js_ref_next,proxy_js_ref[w]=d,proxy_js_ref_map.set(d,w),w}++proxy_js_ref_next}const g=proxy_js_ref.length;return proxy_js_ref[g]=d,proxy_js_ref_next=proxy_js_ref.length,proxy_js_ref_map.set(d,g),g}(i)),Module.setValue(o+4,u,"i32")}Module.setValue(o+0,f,"i32")}function G(i,o){Xn(i,o,!0)}function W(i){const o=Module.getValue(i,"i32");let c;if(o===wt){const f=Module.getValue(i+4,"i32"),u=Module.getValue(i+8,"i32"),v=Module.UTF8ToString(u,f);Module._free(u);const d=v.split("");throw new Yn(d[0],d[1])}if(o===St)throw new Error("NULL object");if(o===Et)c=null;else if(o===kt)c=!!Module.getValue(i+4,"i32");else if(o===xt)c=Module.getValue(i+4,"i32");else if(o===Tt){const f=i+4&-8,u=Module.getValue(i+4,"i32"),v=Module.getValue(i+8,"i32");Module.setValue(f,u,"i32"),Module.setValue(f+4,v,"i32"),c=Module.getValue(f,"double")}else if(o===Pt){const f=Module.getValue(i+4,"i32"),u=Module.getValue(i+8,"i32");c=Module.UTF8ToString(u,f)}else if(o===It){const f=Module.getValue(i+4,"i32");c=proxy_js_ref[f]}else if(o===Dt){const f=Module.getValue(i+4,"i32");c=globalThis.proxy_js_existing[f],globalThis.proxy_js_existing[f]=void 0}else{const f=Module.getValue(i+4,"i32");if(o===Nt)c=(...u)=>function(v,d){let g=0;for(;d.length>0&&d[d.length-1]===void 0;)d.pop();if(d.length>0){g=Module._malloc(3*d.length*4);for(const R in d)G(d[R],g+3*R*4)}const w=Module._malloc(12);Module.ccall("proxy_c_to_js_call","null",["number","number","number","pointer"],[v,d.length,g,w]),d.length>0&&Module._free(g);const p=we(w);return p instanceof We?Promise.resolve(p):p}(f,u),c._ref=f;else if(o===Rt)c=new We(f);else{const u=new de(f);c=new Proxy(u,vt)}globalThis.pyProxyFinalizationRegistry.register(c,f),globalThis.proxy_js_map.set(f,new WeakRef(c))}return c}function we(i){const o=W(i);return Module._free(i),o}var Wt="/assets/micropython-DhsRbHN1.wasm";const Jn="_snk_";function qt(i){return i.startsWith(Jn)}function $t(...i){const o=i.filter(c=>!qt(c));if(o.length>0)throw new Error(`delScratch: not scratch names (must start with ${Jn}): ${o.join(", ")}`);return i.length===0?"":[`try: del ${i.join(", ")}`,"except (NameError, KeyError): pass"].join(`
`)}const Ht=256,Kt=10,Gt=7;class Vt{constructor(o){this.post=o}pending=[];capturing=null;collect=o=>{if(this.capturing){for(const f of o)this.capturing.push(f);return}let c=!1;for(const f of o)this.pending.push(f),(f===Kt||f===Gt)&&(c=!0);(c||this.pending.length>=Ht)&&this.flush()};flush=()=>{if(this.capturing||this.pending.length===0)return;const o=Uint8Array.from(this.pending);this.pending=[],this.post(o)};beginCapture(){this.flush(),this.capturing=[]}captured(){return new TextDecoder().decode(Uint8Array.from(this.capturing??[]))}endCapture(){this.capturing=null}}const Yt=`
def __snakie_install_machine():
    import sys, math, time
    # MicroPython's minimal types module has no ModuleType, so use a class as the
    # module namespace -- sys.modules can hold any object with the right attrs.
    class _machine_ns:
        pass
    m = _machine_ns

    # Pin watching (#1318): a host that wants to draw live pin states sets
    # machine._watch to a function (kind, pin, value). None costs one lookup.
    m._watch=None
    def _tell(kind, pin, value):
        w=m._watch
        if w:
            try: w(kind, pin, value)
            except Exception: pass

    class Pin:
        IN=0; OUT=1; OPEN_DRAIN=2
        PULL_UP=1; PULL_DOWN=2; PULL_HOLD=4
        IRQ_RISING=1; IRQ_FALLING=2
        def __init__(self, id, mode=-1, pull=-1, value=None):
            self.id=id; self._mode=mode; self._pull=pull
            self._v=1 if value else 0
            if mode==1 or value is not None: _tell('p', id, self._v)
        def init(self, mode=-1, pull=-1, value=None):
            if value is not None: self._set(value)
        def _set(self, v):
            self._v=1 if v else 0
            _tell('p', self.id, self._v)
        def value(self, v=None):
            if v is None: return self._v
            self._set(v)
        def on(self): self._set(1)
        def off(self): self._set(0)
        def high(self): self._set(1)
        def low(self): self._set(0)
        def toggle(self): self._set(self._v^1)
        def irq(self, *a, **k): return None
        def __call__(self, v=None): return self.value(v)
    m.Pin=Pin

    class Signal(Pin):
        def __init__(self, pin, invert=False, **k):
            super().__init__(getattr(pin,'id',pin)); self._inv=invert

    class PWM:
        def __init__(self, dest, freq=None, duty_u16=None, duty_ns=None):
            self._pin=dest; self._id=getattr(dest,'id',dest)
            self._freq=freq or 0; self._duty=duty_u16 or 0
            if duty_ns is not None: self.duty_ns(duty_ns)
            else: _tell('w', self._id, self._duty)
        def freq(self, f=None):
            if f is None: return self._freq
            self._freq=f
        def duty_u16(self, d=None):
            if d is None: return self._duty
            self._duty=max(0, min(65535, int(d)))
            _tell('w', self._id, self._duty)
        def duty_ns(self, d=None):
            if d is None: return (self._duty*1000000000)//(65535*self._freq) if self._freq else 0
            if self._freq: self._duty=min(65535, (d*self._freq*65535)//1000000000)
            _tell('w', self._id, self._duty)
        def duty(self, d=None):
            # 10-bit duty (0..1023), as on the ESP8266 and older ports.
            if d is None: return (self._duty*1023+32767)//65535
            self._duty=max(0, min(65535, (int(d)*65535+511)//1023))
            _tell('w', self._id, self._duty)
        def init(self, *a, **k): pass
        def deinit(self):
            self._duty=0
            _tell('w', self._id, 0)
    m.PWM=PWM

    class ADC:
        CORE_TEMP=4
        def __init__(self, pin, **k): self._pin=pin
        def read_u16(self):
            # gently varying so a plotted "sensor" moves
            return int(32768 + 24000*math.sin(time.ticks_ms()/700.0)) & 0xFFFF
        def read_uv(self): return self.read_u16()*50
        def read(self): return self.read_u16()>>4
    m.ADC=ADC

    class _Bus:
        def __init__(self, *a, **k): pass
        def scan(self): return []
        def readfrom(self, addr, n, *a): return bytes(n)
        def readfrom_into(self, addr, buf, *a): return None
        def writeto(self, addr, buf, *a): return len(buf) if hasattr(buf,'__len__') else 0
        def readfrom_mem(self, addr, memaddr, n, *a): return bytes(n)
        def writeto_mem(self, addr, memaddr, buf, *a): return None
        def read(self, n=1, *a): return bytes(n)
        def write(self, buf, *a): return None
        def init(self, *a, **k): pass
        def deinit(self): pass
        def any(self): return 0
    m.I2C=_Bus; m.SoftI2C=_Bus; m.SPI=_Bus; m.SoftSPI=_Bus

    # A UART with virtual Feetech bus servos (STS3215 and family) on the end
    # of it, IDs 1 to 32: they answer ping, read and write like the real ones
    # and arrive at once wherever they are sent. Without them a bus-servo
    # program stops at its first move with "No answer from servo" and can't
    # be tried on the virtual board at all. Anything else written is dropped.
    class UART(_Bus):
        def __init__(self, *a, **k):
            self._rx=b''; self._servos={}
        def _reg(self, sid):
            r=self._servos.get(sid)
            if r is None:
                # centred (2048), 7.4 V, 25 C, not moving
                r={5:sid, 42:0, 43:8, 56:0, 57:8, 62:74, 63:25}
                self._servos[sid]=r
            return r
        def _put(self, sid, addr, data):
            r=self._reg(sid)
            for i in range(len(data)): r[addr+i]=data[i]
            if 42 in r: r[56]=r[42]; r[57]=r.get(43, 0)
        def _answer(self, sid, params=b''):
            body=bytes((sid, len(params)+2, 0))+bytes(params)
            self._rx+=b'\\xff\\xff'+body+bytes(((~sum(body))&0xFF,))
        def write(self, buf, *a):
            buf=bytes(buf); i=0
            while i+5<len(buf)+1:
                if buf[i]!=0xFF or buf[i+1]!=0xFF: i+=1; continue
                sid=buf[i+2]; n=buf[i+3]; body=buf[i+4:i+3+n]; i+=4+n
                if len(body)<1: continue
                ins=body[0]; par=body[1:]
                if ins==0x83 and len(par)>=2:
                    step=par[1]+1
                    for j in range(2, len(par)-step+1, step):
                        if 1<=par[j]<=32: self._put(par[j], par[0], par[j+1:j+step])
                    continue
                if sid==0xFE: sid=1 if ins==1 else 0
                if not 1<=sid<=32: continue
                if ins==1: self._answer(sid)
                elif ins==2 and len(par)>=2:
                    r=self._reg(sid)
                    self._answer(sid, bytes(r.get(par[0]+k, 0) for k in range(par[1])))
                elif ins in (3, 4) and len(par)>=1:
                    self._put(sid, par[0], par[1:]); self._answer(sid)
            return len(buf)
        def any(self): return len(self._rx)
        def read(self, n=None, *a):
            if not self._rx: return None
            if n is None: n=len(self._rx)
            out=self._rx[:n]; self._rx=self._rx[n:]
            return out
        def flush(self): pass
    m.UART=UART

    class Timer:
        ONE_SHOT=0; PERIODIC=1
        def __init__(self, *a, **k): pass
        def init(self, *a, **k): pass   # callbacks don't fire on the blocking sim
        def deinit(self): pass
    m.Timer=Timer

    class RTC:
        def __init__(self, *a, **k): pass
        def datetime(self, dt=None): return (2026,1,1,3,0,0,0,0)
        def init(self, *a, **k): pass
    m.RTC=RTC

    class WDT:
        def __init__(self, *a, **k): pass
        def feed(self): pass
    m.WDT=WDT

    def freq(f=None): return 125000000 if f is None else None
    def unique_id(): return b'SNAKIEsim'
    def reset(): pass
    def soft_reset(): pass
    def disable_irq(): return 0
    def enable_irq(state=0): pass
    def idle(): pass
    def lightsleep(*a): pass
    def deepsleep(*a): pass
    def bootloader(*a): pass
    for _n,_f in (('freq',freq),('unique_id',unique_id),('reset',reset),
                  ('soft_reset',soft_reset),('disable_irq',disable_irq),
                  ('enable_irq',enable_irq),('idle',idle),('lightsleep',lightsleep),
                  ('deepsleep',deepsleep),('bootloader',bootloader)):
        setattr(m,_n,_f)

    sys.modules['machine']=m

    # neopixel (#1396): built into MicroPython on a real Pico or ESP32, missing
    # from the WASM port. Same API and GRB buffer layout as the real module, so
    # code moves to a board unchanged. write() reports each pixel whose colour
    # changed as an 'x' event ('<pin>#<index>', 0xRRGGBB) for the board picture.
    class _neopixel_ns:
        pass
    class NeoPixel:
        ORDER=(1,0,2,3)
        def __init__(self, pin, n, bpp=3, timing=1):
            self.pin=pin; self.n=n; self.bpp=bpp; self.timing=timing
            self.buf=bytearray(n*bpp)
            self._id=getattr(pin,'id',pin)
            self._sent=[None]*n
        def __len__(self): return self.n
        def __setitem__(self, i, v):
            if i<0: i+=self.n
            o=i*self.bpp
            for k in range(self.bpp): self.buf[o+self.ORDER[k]]=v[k]
        def __getitem__(self, i):
            if i<0: i+=self.n
            o=i*self.bpp
            return tuple(self.buf[o+self.ORDER[k]] for k in range(self.bpp))
        def fill(self, v):
            for i in range(self.n): self[i]=v
        def write(self):
            for i in range(self.n):
                c=self[i]
                rgb=(c[0]<<16)|(c[1]<<8)|c[2]
                if self._sent[i]!=rgb:
                    self._sent[i]=rgb
                    _tell('x', '%s#%d' % (self._id, i), rgb)
    _neopixel_ns.NeoPixel=NeoPixel
    sys.modules['neopixel']=_neopixel_ns

__snakie_install_machine()
del __snakie_install_machine
`,Xt=`
def __snakie_install_circuitpython():
    import sys, time
    machine = sys.modules.get('machine')
    if machine is None:
        return
    class _ns:
        pass

    # --- microcontroller ---------------------------------------------------
    mc = _ns()
    class Pin:
        def __init__(self, id, name): self.id=id; self._name=name
        def __repr__(self): return 'board.' + self._name
        def __eq__(self, other): return isinstance(other, Pin) and other.id == self.id
        def __hash__(self): return hash(self.id)
    mc.Pin = Pin
    class _Cpu:
        frequency = 125000000
        voltage = 3.3
        uid = b'SNAKIEsim'
        @property
        def temperature(self): return 27.0
    mc.cpu = _Cpu()
    mc.cpus = (mc.cpu,)
    def _noop(*a, **k): return None
    mc.reset = _noop
    mc.on_next_reset = _noop
    mc.delay_us = lambda us: time.sleep_us(int(us))
    mc.nvm = bytearray(256)
    pins = _ns()
    mc.pin = pins

    # --- board ---------------------------------------------------------------
    board = _ns()
    board.board_id = 'raspberry_pi_pico'
    for n in range(30):
        p = Pin(n, 'GP%d' % n)
        setattr(pins, 'GPIO%d' % n, p)
        # GP29 is the VSYS monitor: CircuitPython names it A3, not GP29.
        if n < 29: setattr(board, 'GP%d' % n, p)
    board.LED = Pin('LED', 'LED')
    for i in range(4):
        setattr(board, 'A%d' % i, getattr(pins, 'GPIO%d' % (26 + i)))
    board.VOLTAGE_MONITOR = board.A3

    def _pid(pin):
        return pin.id if isinstance(pin, Pin) else pin

    # --- digitalio -----------------------------------------------------------
    dio = _ns()
    class Direction:
        INPUT = 'INPUT'
        OUTPUT = 'OUTPUT'
    class Pull:
        UP = 'UP'
        DOWN = 'DOWN'
    class DriveMode:
        PUSH_PULL = 'PUSH_PULL'
        OPEN_DRAIN = 'OPEN_DRAIN'
    class DigitalInOut:
        def __init__(self, pin):
            self._pin = machine.Pin(_pid(pin))
            self._dir = Direction.INPUT
            self._pull = None
            self.drive_mode = DriveMode.PUSH_PULL
        @property
        def direction(self): return self._dir
        @direction.setter
        def direction(self, d):
            self._dir = d
            if d == Direction.OUTPUT:
                self._pin.init(machine.Pin.OUT, value=self._pin.value())
        @property
        def value(self):
            v = self._pin.value()
            if self._dir == Direction.INPUT and self._pull == Pull.UP:
                return True   # nothing presses the button on the sim
            return bool(v)
        @value.setter
        def value(self, v): self._pin.value(1 if v else 0)
        @property
        def pull(self): return self._pull
        @pull.setter
        def pull(self, p): self._pull = p
        def switch_to_output(self, value=False, drive_mode=DriveMode.PUSH_PULL):
            self.direction = Direction.OUTPUT
            self.drive_mode = drive_mode
            self.value = value
        def switch_to_input(self, pull=None):
            self._dir = Direction.INPUT
            self._pull = pull
        def deinit(self): pass
        def __enter__(self): return self
        def __exit__(self, *a): self.deinit()
    dio.DigitalInOut = DigitalInOut
    dio.Direction = Direction
    dio.Pull = Pull
    dio.DriveMode = DriveMode

    # --- pwmio ---------------------------------------------------------------
    pwmio = _ns()
    class PWMOut:
        def __init__(self, pin, *, duty_cycle=0, frequency=500, variable_frequency=False):
            self._pwm = machine.PWM(machine.Pin(_pid(pin)), freq=frequency, duty_u16=duty_cycle)
            self._duty = duty_cycle
            self._freq = frequency
        @property
        def duty_cycle(self): return self._duty
        @duty_cycle.setter
        def duty_cycle(self, d):
            d = int(d)
            if d < 0 or d > 65535:
                raise ValueError('duty_cycle must be 0-65535')
            self._duty = d
            self._pwm.duty_u16(d)
        @property
        def frequency(self): return self._freq
        @frequency.setter
        def frequency(self, f):
            self._freq = int(f)
            self._pwm.freq(self._freq)
        def deinit(self): self._pwm.deinit()
        def __enter__(self): return self
        def __exit__(self, *a): self.deinit()
    pwmio.PWMOut = PWMOut

    # --- analogio ------------------------------------------------------------
    aio = _ns()
    class AnalogIn:
        def __init__(self, pin): self._adc = machine.ADC(machine.Pin(_pid(pin)))
        @property
        def value(self): return self._adc.read_u16()
        reference_voltage = 3.3
        def deinit(self): pass
        def __enter__(self): return self
        def __exit__(self, *a): self.deinit()
    class AnalogOut:
        def __init__(self, pin): self._v = 0; self._id = _pid(pin)
        @property
        def value(self): return self._v
        @value.setter
        def value(self, v): self._v = int(v)
        def deinit(self): pass
    aio.AnalogIn = AnalogIn
    aio.AnalogOut = AnalogOut

    # --- busio ---------------------------------------------------------------
    busio = _ns()
    class _Lockable:
        _locked = False
        def try_lock(self):
            if self._locked: return False
            self._locked = True
            return True
        def unlock(self): self._locked = False
        def deinit(self): pass
        def __enter__(self): return self
        def __exit__(self, *a): self.deinit()
    class I2C(_Lockable):
        def __init__(self, scl, sda, *, frequency=100000, timeout=255):
            self._bus = machine.I2C(0)
        def scan(self): return self._bus.scan()
        def writeto(self, address, buffer, *, start=0, end=None): pass
        def readfrom_into(self, address, buffer, *, start=0, end=None):
            for i in range(start, len(buffer) if end is None else end): buffer[i] = 0
        def writeto_then_readfrom(self, address, out_buf, in_buf, **k):
            self.readfrom_into(address, in_buf)
    class SPI(_Lockable):
        def __init__(self, clock, MOSI=None, MISO=None, **k): pass
        def configure(self, **k): pass
        def write(self, buf, **k): pass
        def readinto(self, buf, **k):
            for i in range(len(buf)): buf[i] = 0
        def write_readinto(self, out_buf, in_buf, **k): self.readinto(in_buf)
    class UART:
        def __init__(self, tx=None, rx=None, *, baudrate=9600, **k): self.baudrate = baudrate
        in_waiting = 0
        def read(self, nbytes=None): return None
        def readline(self): return None
        def write(self, buf): return len(buf)
        def reset_input_buffer(self): pass
        def deinit(self): pass
    busio.I2C = I2C
    busio.SPI = SPI
    busio.UART = UART

    # --- supervisor ----------------------------------------------------------
    sup = _ns()
    class _Runtime:
        serial_connected = True
        serial_bytes_available = False
        usb_connected = True
    sup.runtime = _Runtime()
    sup.ticks_ms = lambda: time.ticks_ms() & 0x3FFFFFFF
    sup.reload = _noop
    sup.set_next_code_file = _noop
    sup.disable_autoreload = _noop

    # --- time additions --------------------------------------------------------
    _t0 = time.ticks_ms()
    try:
        if not hasattr(time, 'monotonic'):
            time.monotonic = lambda: time.ticks_diff(time.ticks_ms(), _t0) / 1000
        if not hasattr(time, 'monotonic_ns'):
            time.monotonic_ns = lambda: time.ticks_diff(time.ticks_ms(), _t0) * 1000000
    except Exception:
        pass

    sys.modules['microcontroller'] = mc
    sys.modules['board'] = board
    sys.modules['digitalio'] = dio
    sys.modules['pwmio'] = pwmio
    sys.modules['analogio'] = aio
    sys.modules['busio'] = busio
    sys.modules['supervisor'] = sup
__snakie_install_circuitpython()
del __snakie_install_circuitpython
`,Zn={sl:10,fp:11,sp:13,lr:14,pc:15};for(let i=0;i<=15;i++)Zn[`r${i}`]=i;function Qn(i){return Zn[i]}const fn=["eq","ne","cs","cc","mi","pl","vs","vc","hi","ls","ge","lt","gt","le"],Jt={eq:"equal (Z set)",ne:"not equal (Z clear)",cs:"carry set, unsigned higher or same",cc:"carry clear, unsigned lower",mi:"negative",pl:"positive or zero",vs:"overflow",vc:"no overflow",hi:"unsigned higher",ls:"unsigned lower or same",ge:"signed greater or equal",lt:"signed less than",gt:"signed greater than",le:"signed less or equal"},se=i=>({forms:[`${i}(Rd, Rm)`],doc:""}),un={mov:{forms:["mov(Rd, imm)  imm 0-255, Rd r0-r7","mov(Rd, Rs)  any registers"],doc:"Copy a small number or another register into Rd."},movw:{forms:["movw(Rd, imm16)"],doc:"Put a 16-bit number (0-65535) in the bottom half of Rd, clearing the top half.",needs:"v7"},movt:{forms:["movt(Rd, imm16)"],doc:"Put a 16-bit number in the top half of Rd, keeping the bottom half.",needs:"v7"},movwt:{forms:["movwt(Rd, imm32)"],doc:"Put any 32-bit number in Rd (a movw then a movt).",needs:"v7"},add:{forms:["add(Rd, imm)  imm 0-255","add(Rd, Rn, imm)  imm 0-7","add(Rd, Rn, Rm)"],doc:"Add. All registers r0-r7. Two registers on their own is not allowed: write add(r0, r0, r1)."},sub:{forms:["sub(Rd, imm)  imm 0-255","sub(Rd, Rn, imm)  imm 0-7","sub(Rd, Rn, Rm)"],doc:"Subtract. All registers r0-r7."},cmp:{forms:["cmp(Rn, imm)  imm 0-255","cmp(Rn, Rm)"],doc:"Compare: work out Rn - x and set the flags for the next conditional branch, keeping no result."},cmn:{...se("cmn"),doc:"Compare negative: set the flags from Rd + Rm."},and_:{forms:["and_(Rd, Rm)"],doc:"Bitwise AND into Rd. Written and_ because and is a Python word."},orr:{...se("orr"),doc:"Bitwise OR into Rd."},eor:{...se("eor"),doc:"Bitwise exclusive OR into Rd."},bic:{...se("bic"),doc:"Bit clear: Rd = Rd AND NOT Rm."},mvn:{...se("mvn"),doc:"Rd = NOT Rm (every bit flipped)."},tst:{...se("tst"),doc:"Set the flags from Rd AND Rm, keeping no result."},neg:{...se("neg"),doc:"Rd = -Rm."},mul:{...se("mul"),doc:"Rd = Rd * Rm (the low 32 bits)."},adc:{...se("adc"),doc:"Add with carry: Rd = Rd + Rm + C."},sbc:{...se("sbc"),doc:"Subtract with carry."},ror:{...se("ror"),doc:"Rotate Rd right by the amount in Rm."},lsl:{forms:["lsl(Rd, Rm, imm)  imm 0-31","lsl(Rd, Rs)"],doc:"Shift left (multiply by a power of two)."},lsr:{forms:["lsr(Rd, Rm, imm)  imm 0-31","lsr(Rd, Rs)"],doc:"Logical shift right, filling with zeros."},asr:{forms:["asr(Rd, Rm, imm)  imm 0-31","asr(Rd, Rs)"],doc:"Arithmetic shift right, keeping the sign."},clz:{forms:["clz(Rd, Rm)"],doc:"Count the leading zero bits of Rm.",needs:"v7"},rbit:{forms:["rbit(Rd, Rm)"],doc:"Reverse the bit order of Rm.",needs:"v7"},sdiv:{forms:["sdiv(Rd, Rn, Rm)"],doc:"Signed divide: Rd = Rn / Rm.",needs:"v7"},udiv:{forms:["udiv(Rd, Rn, Rm)"],doc:"Unsigned divide: Rd = Rn / Rm.",needs:"v7"},ldr:{forms:["ldr(Rt, [Rn, off])  off 0-124, steps of 4"],doc:"Load a 32-bit word from memory at Rn + off."},ldrh:{forms:["ldrh(Rt, [Rn, off])  off 0-62, even"],doc:"Load a 16-bit half-word from memory at Rn + off."},ldrb:{forms:["ldrb(Rt, [Rn, off])  off 0-31"],doc:"Load one byte from memory at Rn + off."},str:{forms:["str(Rt, [Rn, off])  off 0-124, steps of 4"],doc:"Store the 32-bit word in Rt to memory at Rn + off."},strh:{forms:["strh(Rt, [Rn, off])  off 0-62, even"],doc:"Store the low 16 bits of Rt to memory at Rn + off."},strb:{forms:["strb(Rt, [Rn, off])  off 0-31"],doc:"Store the low byte of Rt to memory at Rn + off."},ldrex:{forms:["ldrex(Rt, [Rn, off])"],doc:"Load exclusive, for lock-free updates.",needs:"v7"},strex:{forms:["strex(Rd, Rt, [Rn, off])"],doc:"Store exclusive; Rd gets 0 when it worked.",needs:"v7"},push:{forms:["push({r4, r5, lr})"],doc:"Save registers on the stack (r4 to r7 are already saved for you). push lr before a bl."},pop:{forms:["pop({r4, r5, pc})"],doc:"Restore registers from the stack, in the same set you pushed."},b:{forms:["b(LABEL)"],doc:"Jump to a label."},bl:{forms:["bl(LABEL)"],doc:"Jump to a label, keeping the way back in lr."},bx:{forms:["bx(Rm)"],doc:"Jump to the address in a register. bx(lr) returns early."},nop:{forms:["nop()"],doc:"Do nothing for one cycle."},wfi:{forms:["wfi()"],doc:"Sleep until the next interrupt."},cpsid:{forms:["cpsid(i)"],doc:"Turn interrupts off."},cpsie:{forms:["cpsie(i)"],doc:"Turn interrupts back on."},mrs:{forms:["mrs(Rd, IPSR)","mrs(Rd, BASEPRI)"],doc:"Read a special register.",needs:"v7"},label:{forms:["label(NAME)"],doc:"Name this spot so a branch can jump to it."},align:{forms:["align(n)"],doc:"Pad with zeros until the address is a multiple of n bytes."},data:{forms:["data(size, v1, v2, …)"],doc:"Put raw numbers into the code, size bytes each (1, 2 or 4)."},vadd:{forms:["vadd(Sd, Sn, Sm)"],doc:"Float add.",needs:"fpu"},vsub:{forms:["vsub(Sd, Sn, Sm)"],doc:"Float subtract.",needs:"fpu"},vmul:{forms:["vmul(Sd, Sn, Sm)"],doc:"Float multiply.",needs:"fpu"},vdiv:{forms:["vdiv(Sd, Sn, Sm)"],doc:"Float divide.",needs:"fpu"},vneg:{forms:["vneg(Sd, Sm)"],doc:"Float negate.",needs:"fpu"},vsqrt:{forms:["vsqrt(Sd, Sm)"],doc:"Float square root.",needs:"fpu"},vcmp:{forms:["vcmp(Sd, Sm)"],doc:"Compare two floats; follow with vmrs(APSR_nzcv, FPSCR) to branch on it.",needs:"fpu"},vcvt_f32_s32:{forms:["vcvt_f32_s32(Sd, Sm)"],doc:"Integer to float.",needs:"fpu"},vcvt_s32_f32:{forms:["vcvt_s32_f32(Sd, Sm)"],doc:"Float to integer.",needs:"fpu"},vmov:{forms:["vmov(Sd, Rm)","vmov(Rd, Sm)"],doc:"Move bits between an Arm register and a float register.",needs:"fpu"},vmrs:{forms:["vmrs(APSR_nzcv, FPSCR)","vmrs(Rd, FPSCR)"],doc:"Copy the float flags so a normal branch can use them.",needs:"fpu"},vldr:{forms:["vldr(Sd, [Rn, off])  off 0-1020, steps of 4"],doc:"Load a float from memory.",needs:"fpu"},vstr:{forms:["vstr(Sd, [Rn, off])  off 0-1020, steps of 4"],doc:"Store a float to memory.",needs:"fpu"}};for(const i of fn)un[`b${i}`]={forms:[`b${i}(LABEL)`],doc:`Jump to a label if the last compare was ${Jt[i]}.`};const Zt=new Set(["and_","eor","lsl","lsr","asr","adc","sbc","ror","tst","neg","cmp","cmn","orr","mul","bic","mvn"]),Bn={ldr:{mask:124,words:"0 to 124 in steps of 4"},str:{mask:124,words:"0 to 124 in steps of 4"},ldrh:{mask:62,words:"0 to 62, even"},strh:{mask:62,words:"0 to 62, even"},ldrb:{mask:31,words:"0 to 31"},strb:{mask:31,words:"0 to 31"}},zn="the Pico (RP2040, a Cortex-M0+)",Wn="a Pico 2 or another Cortex-M3/M4/M33 board";function et(i){const c=i.replace(/_/g,"").match(/0[xX][0-9a-fA-F]+|0[bB][01]+|0[oO][0-7]+|\d+|<<|>>|\/\/|[-+*%|&^~()]|\S/g);if(!c)return null;let f=0;const u=()=>c[f],v=b=>/^0[xX]/.test(b)?parseInt(b.slice(2),16):/^0[bB]/.test(b)?parseInt(b.slice(2),2):/^0[oO]/.test(b)?parseInt(b.slice(2),8):/^\d+$/.test(b)?parseInt(b,10):null,d=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","//","%"]],g=(b,x,_)=>{switch(b){case"|":return x|_;case"^":return x^_;case"&":return x&_;case"<<":return x*2**_;case">>":return Math.floor(x/2**_);case"+":return x+_;case"-":return x-_;case"*":return x*_;case"//":return _===0?NaN:Math.floor(x/_);default:return _===0?NaN:x-_*Math.floor(x/_)}},w=()=>{const b=u();if(b==="-"||b==="+"||b==="~"){f++;const _=w();return _==null?null:b==="-"?-_:b==="~"?-_-1:_}if(b==="("){f++;const _=p(0);return u()!==")"?null:(f++,_)}if(b==null)return null;const x=v(b);return x==null?null:(f++,x)},p=b=>{if(b===d.length)return w();let x=p(b+1);for(;x!=null&&u()!=null&&d[b].includes(u());){const _=c[f++],S=p(b+1);if(S==null)return null;x=g(_,x,S)}return x},R=p(0);return R!=null&&f===c.length&&Number.isFinite(R)?R:null}function qn(i,o){return(i>>>0&~o)>>>0===0}const $n=i=>/^[ \t]*/.exec(i)[0].replace(/\t/g,"        ").length,Qt=i=>/^\s*(#.*)?$/.test(i);function nt(i){const o=i.split(/\r?\n/),c=[];for(let f=0;f<o.length;f++){if(!/^\s*@micropython\.asm_thumb\s*(#.*)?$/.test(o[f]))continue;let u=f+1;for(;u<o.length&&/^\s*@/.test(o[u]);)u++;const v=/^(\s*)def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/.exec(o[u]??"");if(!v)continue;const d=$n(o[u]);let g=u;for(let p=u+1;p<o.length;p++)if(!Qt(o[p])){if($n(o[p])<=d)break;g=p}const w=v[3].split(",").map(p=>p.trim()).filter(Boolean);c.push({name:v[2],defLine:u+1,bodyStart:u+2,bodyEnd:g+1,params:w}),f=g}return c}function ln(i,o){const c=[];let f=0,u=0;const v=d=>{const g=i.slice(u,d),w=g.length-g.trimStart().length,p=g.trim();p&&c.push({text:p,start:o+u+w,end:o+u+w+p.length})};for(let d=0;d<i.length;d++){const g=i[d];"([{".includes(g)?f++:")]}".includes(g)?f--:g===","&&f===0&&(v(d),u=d+1)}return v(i.length),c}function dn(i){const o=i.text,c=Qn(o);if(c!=null)return{...i,kind:"reg",reg:c};if(/^s\d+$/.test(o))return{...i,kind:"freg",reg:parseInt(o.slice(1),10)};if(o.startsWith("[")&&o.endsWith("]"))return{...i,kind:"addr",parts:ln(o.slice(1,-1),i.start+1).map(dn)};if(o.startsWith("{")&&o.endsWith("}"))return{...i,kind:"list",parts:ln(o.slice(1,-1),i.start+1).map(dn)};const f=et(o);return f!=null?{...i,kind:"int",value:f}:/^[A-Za-z_]\w*$/.test(o)?{...i,kind:"name"}:{...i,kind:"other"}}function er(i){let o=null;for(let c=0;c<i.length;c++){const f=i[c];if(o)f===o&&(o=null);else if(f==='"'||f==="'")o=f;else if(f==="#")return i.slice(0,c)}return i}function tt(i,o){const c=er(i),f=[];for(const u of c.split(";")){const v=u.length-u.trimStart().length,d=u.trim(),g=c.indexOf(u)+v;if(!d)continue;const w=/^([A-Za-z_]\w*)\s*\(([\s\S]*)\)$/.exec(d);if(!w){f.push({line:o,start:g,end:g+d.length,text:d,args:[]});continue}const p=g+d.indexOf("(")+1;f.push({line:o,start:g,end:g+d.length,text:d,op:{name:w[1],start:g,end:g+w[1].length},args:ln(w[2],p).map(dn)})}return f}function nr(i,o){const c=Array.from({length:i.length+1},(f,u)=>[u,...Array(o.length).fill(0)]);for(let f=1;f<=o.length;f++)c[0][f]=f;for(let f=1;f<=i.length;f++)for(let u=1;u<=o.length;u++)c[f][u]=Math.min(c[f-1][u]+1,c[f][u-1]+1,c[f-1][u-1]+(i[f-1]===o[u-1]?0:1));return c[i.length][o.length]}function tr(i){let o,c=3;for(const f of Object.keys(un)){const u=nr(i,f);u<c&&(c=u,o=f)}if(i==="and")return"and_";if(!(i==="ret"||i==="return"))return o}function rr(i,o={}){const c=o.chip??"unknown",f=i.split(/\r?\n/),u=[];for(const v of nt(i)){or(v,f[v.defLine-1],u);const d=new Map,g=[];let w=null;for(let p=v.bodyStart;p<=v.bodyEnd;p++){const R=f[p-1]??"";if(w){R.includes(w)&&(w=null);continue}const b=/^\s*[rbuRBU]?("""|''')/.exec(R);if(b){const x=R.indexOf(b[1]);u.push({severity:"error",message:"The assembler only takes instructions, so a docstring stops it. Use # comments instead.",line:p,startCol:x+1,endCol:R.trimEnd().length+1}),R.slice(x+3).includes(b[1])||(w=b[1]);continue}for(const x of tt(R,p))if(x.text!=="pass"){if(!x.op){u.push({severity:"error",message:`Only assembler instructions go in here, like mov(r0, 1). "${sr(x.text)}" is Python, and asm_thumb can't run Python.`,line:p,startCol:x.start+1,endCol:x.end+1});continue}ar(x,c,u,d,g)}}for(const p of g)d.has(p.name)||u.push({severity:"error",message:`There's no label(${p.name}) in ${v.name}() for this branch to jump to.`,line:p.line,startCol:p.arg.start+1,endCol:p.arg.end+1})}return u}function sr(i){return i.length>40?`${i.slice(0,37)}…`:i}function or(i,o,c){const f=o.indexOf("("),u=o.indexOf(")",f),v=f+2,d=u+1;if(i.params.length>4){c.push({severity:"error",message:`asm_thumb takes at most four arguments (r0 to r3); ${i.name}() has ${i.params.length}. Pass a bytearray and read the rest from memory.`,line:i.defLine,startCol:v,endCol:d});return}const g=i.params.map((p,R)=>`r${R}`);i.params.map(p=>p.replace(/\s*:.*$/,"").trim()).some((p,R)=>p!==g[R])&&c.push({severity:"error",message:"The arguments of an asm_thumb function must be named r0, r1, r2, r3 in that order: they are the registers the values arrive in.",line:i.defLine,startCol:v,endCol:d,fix:{title:`Rename to ${g.join(", ")}`,line:i.defLine,startCol:v,endCol:d,text:g.join(", ")}})}const ir=new RegExp(`^b(${fn.join("|")})(_n|_w)?$`);function ar(i,o,c,f,u){const v=i.op,d=v.name,g=i.args,w=g.length,p=(T,D,O,fe)=>{c.push({severity:D,message:O,line:i.line,startCol:T.start+1,endCol:T.end+1,fix:fe})},R={start:v.start,end:v.end},b={start:i.start,end:i.end},x=T=>{if(o==="armv7m")return!0;const D=T==="fpu"?"Float instructions need a chip with a floating-point unit":`${d}() is a Thumb-2 instruction`;return o==="armv6m"?(p(R,"error",`${D}: ${Wn}. ${lr(zn)} doesn't have it, so the board will refuse this line.`),!1):(p(R,"info",`${D}, so it only works on ${Wn}, not on ${zn}.`),!0)},_=(T,D,O="register")=>T?T.kind==="name"&&Qn(T.text)==null&&/^R\d+$/.test(T.text)?(p(T,"error",`Registers are written in lower case: ${T.text.toLowerCase()}.`,{title:`Change to ${T.text.toLowerCase()}`,line:i.line,startCol:T.start+1,endCol:T.end+1,text:T.text.toLowerCase()}),!1):T.kind!=="reg"?(p(T,"error",`${d}() wants a ${O} here (r0 to r${D}), not ${T.text}.`),!1):T.reg>D?(p(T,"error",D===7?`${d}() can only use the low registers r0 to r7. ${T.text} is a high register: copy it with mov(r0, ${T.text}) first.`:`${d}() can use r0 to r${D}, not ${T.text}.`),!1):!0:!1,S=(T,D,O)=>T?T.kind==="name"?!0:T.kind!=="int"?(p(T,"error",`${d}() wants a number here (${O}), not ${T.text}.`),!1):qn(T.value,D)?!0:(p(T,"error",`${T.text} doesn't fit: ${d}() takes ${O} here.`),!1):!1,m=T=>{if(T){if(T.kind!=="name"){p(T,"error",`${d}() jumps to a label name, like ${d}(loop), not ${T.text}.`);return}u.push({name:T.text,arg:T,line:i.line})}},M=T=>{p(b,"error",`${d}() doesn't take ${w} argument${w===1?"":"s"}. Write it as ${T}.`)},B=un[d],pe=B?B.forms.map(T=>T.split("  ")[0]).join(" or "):"";if(d==="label"){if(w!==1||g[0].kind!=="name")return M("label(NAME)");f.has(g[0].text)?p(g[0],"error",`label(${g[0].text}) is already used on line ${f.get(g[0].text)}. Each label needs its own name.`):f.set(g[0].text,i.line);return}if(d==="align")return w!==1?M("align(n)"):void 0;if(d==="data"){if(w<2)return M("data(size, v1, v2, …)");for(const T of g)T.kind!=="int"&&T.kind!=="name"&&p(T,"error",`data() only takes whole numbers, not ${T.text}.`);return}if(d.startsWith("v")&&B?.needs==="fpu"){if(!x("fpu"))return;const T=D=>{D&&(D.kind!=="freg"?p(D,"error",`${d}() wants a float register here (s0 to s31), not ${D.text}.`):D.reg>31&&p(D,"error","There are only 32 float registers, s0 to s31."))};if(["vadd","vsub","vmul","vdiv"].includes(d)){if(w!==3)return M(pe);g.forEach(T)}else if(["vneg","vsqrt","vcmp","vcvt_f32_s32","vcvt_s32_f32"].includes(d)){if(w!==2)return M(pe);g.forEach(T)}else if(d==="vmov"){if(w!==2)return M(pe);g[0].kind==="reg"?T(g[1]):T(g[0])}else if(d==="vldr"||d==="vstr"){if(w!==2)return M(pe);T(g[0]),ce(g[1],1020,"0 to 1020 in steps of 4")}return}function ce(T,D,O,fe=7){if(T){if(T.kind!=="addr"||T.parts.length!==2){p(T,"error",`${d}() wants an address like [r1, 0]: a register and an offset in square brackets.`);return}_(T.parts[0],fe,"base register"),S(T.parts[1],D,`an offset of ${O}`)}}switch(!0){case(d==="nop"||d==="wfi"):w!==0&&M(`${d}()`);return;case(d==="b"||d==="bl"):return w!==1?M(`${d}(LABEL)`):m(g[0]);case d==="bx":if(w!==1)return M("bx(Rm)");_(g[0],15);return;case ir.test(d):return w!==1?M(`${d}(LABEL)`):d.endsWith("_w")&&!x("v7")?void 0:m(g[0]);case/^it[te]{0,3}$/.test(d):{if(!x("v7"))return;(w!==1||!fn.includes(g[0].text))&&p(b,"error",`${d}() takes one condition, like ${d}(eq).`);return}case(d==="cpsid"||d==="cpsie"):w!==1&&M(`${d}(i)`);return;case(d==="push"||d==="pop"):{if(w!==1||g[0].kind!=="list")return p(b,"error",`${d}() takes a set of registers in curly brackets, like ${d}({r4, r5}).`);const T=g[0].parts;let D=!1;for(const O of T){if(!_(O,15))continue;const fe=d==="push"?14:15;O.reg>7&&O.reg!==fe&&(D=!0)}D&&x("v7");return}case(d==="mov"&&w===2):{if(g[1].kind==="reg"){_(g[0],15);return}if(!_(g[0],7))return;if(g[1].kind==="int"&&!qn(g[1].value,255)){const T=o==="armv7m"?{title:`Use movwt(${g[0].text}, ${g[1].text})`,line:i.line,startCol:v.start+1,endCol:v.end+1,text:"movwt"}:void 0;p(g[1],"error",o==="armv7m"?"mov() only takes 0 to 255. Use movwt() for a bigger number.":"mov() only takes 0 to 255. Build a bigger number in steps, e.g. mov then lsl, or keep it in memory and ldr it.",T);return}S(g[1],255,"0 to 255");return}case((d==="add"||d==="sub"||d==="cmp")&&w===2):{if(g[1].kind==="reg"){if(d==="cmp"){_(g[0],7),_(g[1],7);return}const T=`${d}(${g[0].text}, ${g[0].text}, ${g[1].text})`;p(b,"error",`${d}() with two registers isn't an instruction. Name the result too: ${T}.`,{title:`Change to ${T}`,line:i.line,startCol:i.start+1,endCol:i.end+1,text:T});return}_(g[0],7),S(g[1],255,"0 to 255");return}case((d==="add"||d==="sub")&&w===3):{_(g[0],7),_(g[1],7),g[2].kind==="reg"?_(g[2],7):S(g[2],7,"0 to 7 with three arguments (use the two-argument form for up to 255)");return}case((d==="lsl"||d==="lsr"||d==="asr")&&w===3):{_(g[0],7),_(g[1],7),S(g[2],31,"0 to 31");return}case(Zt.has(d)&&w===2):{_(g[0],7),_(g[1],7);return}case((d==="clz"||d==="rbit")&&w===2):{if(!x("v7"))return;_(g[0],15),_(g[1],15);return}case(d==="mrs"&&w===2):{if(!x("v7"))return;_(g[0],12),["IPSR","BASEPRI"].includes(g[1].text)||p(g[1],"error","mrs() reads IPSR or BASEPRI.");return}case((d==="movw"||d==="movt")&&w===2):{if(!x("v7"))return;_(g[0],15),S(g[1],65535,"0 to 65535");return}case(d==="movwt"&&w===2):{if(!x("v7"))return;_(g[0],15),S(g[1],4294967295,"any 32-bit number");return}case((d==="sdiv"||d==="udiv")&&w===3):{if(!x("v7"))return;g.forEach(T=>_(T,15));return}case(d==="ldrex"&&w===2):{if(!x("v7"))return;_(g[0],15),ce(g[1],255,"0 to 255",15);return}case(d==="strex"&&w===3):{if(!x("v7"))return;_(g[0],15),_(g[1],15),ce(g[2],255,"0 to 255",15);return}case(d in Bn&&w===2):{_(g[0],7);const T=Bn[d];ce(g[1],T.mask,T.words);return}}if(B){if(B.needs==="v7"&&!x("v7"))return;M(pe);return}const ae=tr(d);p(R,"error",ae?`${d}() isn't a Thumb instruction MicroPython knows. Did you mean ${ae}()?`:`${d}() isn't a Thumb instruction MicroPython knows.`,ae?{title:`Change to ${ae}`,line:i.line,startCol:v.start+1,endCol:v.end+1,text:ae}:void 0)}function lr(i){return i[0].toUpperCase()+i.slice(1)}const dr=536875008,cr=4096,Hn=537141120,Kn=1024,rt=268468224,st=4294967289,fr=5e6,q=i=>i>>>0,he=i=>i|0;function ur(i){return q(rt+i*2)|1}function _r(i){const o=new Array(16).fill(0),c=[];return i.slice(0,4).forEach((f,u)=>{if(typeof f=="number"){o[u]=q(f);return}const v=dr+c.length*cr;c.push({name:f.name,base:v,bytes:Uint8Array.from(f.bytes),kind:"arg",itemsize:f.itemsize??1,writable:f.writable??!0}),o[u]=v}),c.push({name:"stack",base:Hn-Kn,bytes:new Uint8Array(Kn),kind:"stack",itemsize:4,writable:!0}),o[13]=Hn,o[14]=st,{r:o,s:new Array(32).fill(0),n:!1,z:!1,c:!1,v:!1,fn:!1,fz:!1,fc:!1,fv:!1,pc:0,cycle:0,steps:0,regions:c,it:[],done:!1}}function cn(i,o,c=1){for(const f of i.regions){const u=o-f.base;if(u>=0&&u+c<=f.bytes.length)return{region:f,offset:u}}return null}function hr(i,o){const c=cn(i,o);return c?c.region.kind==="stack"?`the stack (sp${o-i.r[13]>=0?"+":""}${o-i.r[13]})`:c.offset?`${c.region.name} + ${c.offset}`:c.region.name:`0x${q(o).toString(16).padStart(8,"0")}`}function pr(i,o){let c=null;for(const f of i.regions){const u=o-f.base;u>=-64&&u<f.bytes.length+64&&(!c||Math.abs(u)<Math.abs(c.offset))&&(c={region:f,offset:u})}return c}const _n=new Float32Array(1),ot=new Uint32Array(_n.buffer);function mr(i){return ot[0]=i,_n[0]}function gr(i){return _n[0]=i,ot[0]}function it(i,o){switch(o){case"eq":return i.z;case"ne":return!i.z;case"cs":case"hs":return i.c;case"cc":case"lo":return!i.c;case"mi":return i.n;case"pl":return!i.n;case"vs":return i.v;case"vc":return!i.v;case"hi":return i.c&&!i.z;case"ls":return!i.c||i.z;case"ge":return i.n===i.v;case"lt":return i.n!==i.v;case"gt":return!i.z&&i.n===i.v;case"le":return i.z||i.n!==i.v;default:return!0}}const yr=/^b(eq|ne|cs|hs|cc|lo|mi|pl|vs|vc|hi|ls|ge|lt|gt|le)$/;function br(i){return 2}function vr(i){return i==="m0plus"?2:1}class at extends Error{constructor(o){super(o.message),this.fault=o}}function Z(i,o,c){throw new at({line:i.ins.line,message:o,fix:c?{...c,line:i.ins.line}:void 0})}function _e(i,o,c,f,u=0){const{st:v,core:d}=i;o=q(o);const g=c===4?"a 4-byte word":c===2?"a 2-byte half-word":"a byte",w=/^(ldrex|strex|vldr|vstr)$/.test(i.ins.op);if(c>1&&o%c!==0&&(d==="m0plus"||w)){const S=cn(v,o)?.region.itemsize===1&&/^(ldr|str|ldrh|strh)$/.test(i.ins.op),m=i.ins.op.startsWith("ldr")?"ldrb":"strb";Z(i,`${i.ins.op} ${f?"writes":"reads"} ${g}, so its address must be a multiple of ${c}, and it is ${hr(v,o)} (0x${o.toString(16)}). ${d==="m0plus"?"The Pico's Cortex-M0+":"This instruction"} stops here with a HardFault and the board needs a reset.${S?" You probably meant one byte.":""}`,S?{title:`Use ${m} instead`,op:m}:void 0)}const p=cn(v,o,c);if(!p){const _=pr(v,o);if(_&&_.region.kind==="stack"&&Z(i,_.offset<0?"The stack ran out: more was pushed than the workbench gives a function (1 KB). Check that every push has its pop.":`${f?"Writes":"Reads"} above the top of the stack: more was popped than was pushed.`),_){const S=_.offset<0?`${-_.offset} byte${_.offset===-1?"":"s"} before the start of ${_.region.name}`:_.offset>=_.region.bytes.length?`just past the end of ${_.region.name} (byte ${_.offset} of ${_.region.bytes.length})`:`at the end of ${_.region.name}`;Z(i,`${f?"Writes":"Reads"} ${g} ${S}. A real board ${f?"would overwrite whatever Python keeps there, and may crash later":"reads whatever sits there, so the answer comes out wrong"}. Check the count or the loop's end.`)}Z(i,`${f?"Writes":"Reads"} address 0x${o.toString(16).padStart(8,"0")}, which isn't in any buffer this function was given, or on its stack. On a real board that's a HardFault or a wrong answer.`)}const{region:R,offset:b}=p;if(i.ev.access={write:f,addr:o,size:c,value:0,region:R.name,offset:b},f){if(R.writable||Z(i,`${R.name} is a bytes object, which Python never changes. Pass a bytearray if the function should write to it.`),!i.copied.has(R)){const _={...R,bytes:R.bytes.slice()};return v.regions=v.regions.map(S=>S===R?_:S),i.copied.add(_),_e(i,o,c,f,u)}for(let _=0;_<c;_++)R.bytes[b+_]=u>>>8*_&255;return i.ev.access.value=c===4?q(u):u&(c===2?65535:255),0}let x=0;for(let _=0;_<c;_++)x+=R.bytes[b+_]*2**(8*_);return i.ev.access.value=x,x}function ve(i,o){i.n=(o&2147483648)!==0,i.z=q(o)===0}function De(i,o,c,f=0){const u=q(o),v=q(c),d=u+v+f,g=q(d);ve(i,g),i.c=d>4294967295;const w=he(u),p=he(v),R=w+p+f;return i.v=R>2147483647||R<-2147483648,g}function nn(i,o,c){return De(i,o,q(~c),1)}function H(i,o){const c=i.ins.args[o];return(!c||c.kind!=="reg")&&Z(i,`The workbench expected a register as argument ${o+1}.`),i.st.r[c.reg]}function Gn(i,o){return i.ins.args[o].reg}function tn(i,o){const c=o!=null?i.prog.labels[o]:void 0;c===void 0&&Z(i,`There's no label(${o}) to jump to.`),i.st.pc=c}function rn(i,o){const c=q(o);if(c===st){i.st.done=!0,i.ev.returned=!0;return}const f=((c&-2)-rt)/2;(!(c&1)||!Number.isInteger(f)||f<0||f>i.prog.instrs.length)&&Z(i,`Jumps to 0x${c.toString(16)}, which isn't an instruction in ${i.prog.name}(). On a real board that's a HardFault. Was lr changed without a push and pop?`),i.st.pc=f,f===i.prog.instrs.length&&(i.st.done=!0,i.ev.returned=!0)}function ie(i){i.core==="m0plus"&&Z(i,`${i.ins.op}() is a Thumb-2 instruction, and the Pico's Cortex-M0+ doesn't have it. Pick Pico 2 as the chip to step through it.`)}function wr(i){const{st:o,core:c,ins:f}=i,u=f.args,v=f.op,d=o.r,g=br(c),w=vr(c),p=_=>u[_].value??0,R=_=>u[_]?.kind==="reg",b=()=>Gn(i,0),x=yr.exec(v);if(x){const _=it(o,x[1]);return i.ev.taken=_,_?(tn(i,u[0]?.name),2):1}switch(v){case"mov":return R(1)?(d[b()]=d[Gn(i,1)],b()===15&&rn(i,d[15])):(d[b()]=q(p(1)),ve(o,d[b()])),1;case"movw":return ie(i),d[b()]=p(1)&65535,1;case"movt":return ie(i),d[b()]=q(d[b()]&65535|(p(1)&65535)<<16),1;case"movwt":return ie(i),d[b()]=q(p(1)),2;case"add":case"sub":{const _=v==="sub";let S,m;return u.length===2?(S=d[b()],m=R(1)?H(i,1):p(1)):(S=H(i,1),m=R(2)?H(i,2):p(2)),d[b()]=_?nn(o,S,m):De(o,S,m),1}case"cmp":return nn(o,H(i,0),R(1)?H(i,1):p(1)),1;case"cmn":return De(o,H(i,0),H(i,1)),1;case"tst":return ve(o,H(i,0)&H(i,1)),1;case"and_":case"orr":case"eor":case"bic":{const _=d[b()],S=H(i,1),m=v==="and_"?_&S:v==="orr"?_|S:v==="eor"?_^S:_&~S;return d[b()]=q(m),ve(o,m),1}case"mvn":return d[b()]=q(~H(i,1)),ve(o,d[b()]),1;case"neg":return d[b()]=nn(o,0,H(i,1)),1;case"mul":{const _=q(Math.imul(d[b()],H(i,1)));return d[b()]=_,ve(o,_),1}case"adc":return d[b()]=De(o,d[b()],H(i,1),o.c?1:0),1;case"sbc":return d[b()]=De(o,d[b()],q(~H(i,1)),o.c?1:0),1;case"lsl":case"lsr":case"asr":case"ror":{let _,S;u.length===3?(_=H(i,1),S=p(2)&31,S===0&&(v==="lsr"||v==="asr")&&(S=32)):(_=d[b()],S=H(i,1)&255);let m=_;if(S>0)if(v==="lsl")o.c=S<=32?(_>>>32-S&1)===1:!1,m=S>=32?0:_<<S;else if(v==="lsr")o.c=S<=32?(_>>>S-1&1)===1:!1,m=S>=32?0:_>>>S;else if(v==="asr"){const M=Math.min(S,32);o.c=(he(_)>>Math.min(M-1,31)&1)===1,m=he(_)>>Math.min(M,31)}else{const M=S&31;m=M?_>>>M|_<<32-M:_,o.c=(m&2147483648)!==0}return d[b()]=q(m),ve(o,m),1}case"clz":return ie(i),d[b()]=Math.clz32(H(i,1)),1;case"rbit":{ie(i);let _=H(i,1),S=0;for(let m=0;m<32;m++)S=S<<1|_&1,_>>>=1;return d[b()]=q(S),1}case"sdiv":case"udiv":{ie(i);const _=H(i,1),S=H(i,2);let m=0;S!==0&&(m=v==="udiv"?Math.floor(_/S):Math.trunc(he(_)/he(S))),d[b()]=q(m);const M=32-Math.clz32(Math.abs(m));return Math.min(11,2+Math.ceil(M/4))}case"ldr":case"ldrh":case"ldrb":case"ldrex":{v==="ldrex"&&ie(i);const _=v==="ldrh"?2:v==="ldrb"?1:4,S=u[1];return d[b()]=_e(i,d[S.reg]+(S.value??0),_,!1),g}case"str":case"strh":case"strb":{const _=v==="strh"?2:v==="strb"?1:4,S=u[1];return _e(i,d[S.reg]+(S.value??0),_,!0,d[b()]),w}case"strex":{ie(i);const _=u[2];return _e(i,d[_.reg]+(_.value??0),4,!0,H(i,1)),d[b()]=0,2}case"push":{const _=u[0]?.regs??[];_.some(m=>m>7&&m!==14)&&c==="m0plus"&&Z(i,"The Pico's Cortex-M0+ can only push r0 to r7 and lr. Copy a high register into a low one first.");let S=d[13]-4*_.length;d[13]=q(S);for(const m of _)_e(i,S,4,!0,d[m]),S+=4;return 1+_.length}case"pop":{const _=u[0]?.regs??[];let S=d[13],m=null;for(const M of _){const B=_e(i,S,4,!1);M===15?m=B:d[M]=B,S+=4}return d[13]=q(S),m!==null?(rn(i,m),3+_.length):1+_.length}case"b":return tn(i,u[0]?.name),2;case"bl":return d[14]=ur(o.pc),tn(i,u[0]?.name),c==="m0plus"?3:2;case"bx":return rn(i,H(i,0)),2;case"nop":case"cpsid":case"cpsie":return 1;case"wfi":return 2;case"mrs":return ie(i),d[b()]=0,1;case"it":case"ite":case"itt":case"itee":case"itet":case"itte":case"ittt":case"iteee":case"iteet":case"itete":case"itett":case"ittee":case"ittet":case"ittte":case"itttt":{ie(i);const _=u[0]?.name??"",S={eq:"ne",ne:"eq",cs:"cc",cc:"cs",hs:"lo",lo:"hs",mi:"pl",pl:"mi",vs:"vc",vc:"vs",hi:"ls",ls:"hi",ge:"lt",lt:"ge",gt:"le",le:"gt"};return o.it=v.slice(1).split("").map(m=>m==="t"?_:S[_]??_),1}case"data":Z(i,"Runs into data(): numbers kept in the code, not instructions. Put a return (bx(lr)) or a branch before it.")}if(v.startsWith("v")){c==="m0plus"&&Z(i,"Float instructions need a chip with a floating-point unit, and the Pico's Cortex-M0+ has none. Pick Pico 2 as the chip.");const _=o.s,S=M=>mr(_[u[M].reg]),m=(M,B)=>{_[u[M].reg]=gr(B)};switch(v){case"vadd":return m(0,S(1)+S(2)),1;case"vsub":return m(0,S(1)-S(2)),1;case"vmul":return m(0,S(1)*S(2)),1;case"vdiv":return m(0,S(1)/S(2)),14;case"vneg":return m(0,-S(1)),1;case"vsqrt":return m(0,Math.sqrt(S(1))),14;case"vcvt_f32_s32":return m(0,he(_[u[1].reg])),1;case"vcvt_s32_f32":{const M=S(1);return _[u[0].reg]=q(Number.isNaN(M)?0:Math.max(-2147483648,Math.min(2147483647,Math.trunc(M)))),1}case"vmov":return u[0].kind==="reg"?d[u[0].reg]=_[u[1].reg]:_[u[0].reg]=d[u[1].reg],1;case"vcmp":{const M=S(0),B=S(1);return Number.isNaN(M)||Number.isNaN(B)?Object.assign(o,{fn:!1,fz:!1,fc:!0,fv:!0}):Object.assign(o,{fn:M<B,fz:M===B,fc:M>=B,fv:!1}),1}case"vmrs":return u[0]?.name==="APSR_nzcv"?Object.assign(o,{n:o.fn,z:o.fz,c:o.fc,v:o.fv}):u[0]?.kind==="reg"&&(d[u[0].reg]=q((o.fn?1<<31:0)|(o.fz?1<<30:0)|(o.fc?1<<29:0)|(o.fv?1<<28:0))),1;case"vldr":return _[u[0].reg]=_e(i,d[u[1].reg]+(u[1].value??0),4,!1),2;case"vstr":return _e(i,d[u[1].reg]+(u[1].value??0),4,!0,_[u[0].reg]),2}}Z(i,`The workbench doesn't know how to run ${v}() yet.`)}function Sr(i,o,c,f){if(c.done||c.fault)return null;if(c.pc>=i.instrs.length)return c.done=!0,{index:i.instrs.length,cycles:0,returned:!0};const u=c.pc,v=i.instrs[u],d={index:u,cycles:0},g={prog:i,core:o,st:c,ins:v,ev:d,copied:f};if(c.pc=u+1,c.it.length){const w=c.it.shift();if(!it(c,w))return d.skipped=!0,d.cycles=1,c.cycle+=1,c.steps++,d}try{d.cycles=wr(g)}catch(w){if(!(w instanceof at))throw w;return c.pc=u,c.fault=w.fault,d.cycles=0,d}return c.cycle+=d.cycles,c.steps++,!c.done&&c.pc>=i.instrs.length&&(c.done=!0,d.returned=!0),d}function Er(i,o){const c=o.r[0];return i.returns==="uint"||i.returns==="object"?c:i.returns==="bool"?c!==0:he(c)}function kr(i,o,c,f=fr){const u=_r(c),v=new Set(u.regions);for(;!u.done&&!u.fault;)if(Sr(i,o,u,v),u.steps>=f&&!u.done&&!u.fault){const d=i.instrs[u.pc];u.fault={line:d?.line??i.defLine,message:`Still running after ${f.toLocaleString("en-GB")} instructions, so it looks like a loop that never ends. On a real board it would freeze until a reset. Check the loop's counter and its branch.`}}return{state:u,value:u.done?Er(i,u):void 0}}function xr(i){const o={};for(const c of i.matchAll(/^([A-Za-z_]\w*)\s*=\s*const\s*\((.+)\)\s*(#.*)?$/gm)){let f=c[2];for(const[v,d]of Object.entries(o))f=f.replace(new RegExp(`\\b${v}\\b`,"g"),String(d));const u=et(f);u!=null&&(o[c[1]]=u)}return o}function Tr(i,o){switch(i.kind){case"reg":return{kind:"reg",reg:i.reg};case"freg":return{kind:"freg",reg:i.reg};case"int":return{kind:"int",value:i.value};case"name":return i.text in o?{kind:"int",value:o[i.text]}:/^(APSR_nzcv|FPSCR|IPSR|BASEPRI|i|f)$/.test(i.text)?{kind:"special",name:i.text}:{kind:"label",name:i.text};case"addr":{const[c,f]=i.parts??[];if(!c||c.kind!=="reg")return`${i.text} needs a register first, like [r0, 0].`;let u=0;if(f)if(f.kind==="int")u=f.value;else if(f.kind==="name"&&f.text in o)u=o[f.text];else return`The workbench can't work out the offset ${f.text}.`;return{kind:"addr",reg:c.reg,value:u}}case"list":{const c=[];for(const f of i.parts??[]){if(f.kind!=="reg")return`${f.text} isn't a register.`;c.push(f.reg)}return{kind:"list",regs:c.sort((f,u)=>f-u)}}default:return`The workbench can't read ${i.text}.`}}function Pr(i){const c=/\)\s*->\s*([A-Za-z_]\w*)/.exec(i)?.[1];return c==="uint"||c==="bool"||c==="object"?c:"int"}function Nr(i,o,c){const f=i.split(/\r?\n/),u=xr(i),v={name:o.name,defLine:o.defLine,bodyStart:o.bodyStart,bodyEnd:o.bodyEnd,params:Math.min(4,o.params.length),returns:Pr(f[o.defLine-1]??""),instrs:[],labels:{}},d=rr(i,{chip:c}).filter(g=>g.severity==="error"&&g.line>=o.defLine&&g.line<=o.bodyEnd).sort((g,w)=>g.line-w.line)[0];if(d)return v.error={line:d.line,message:d.message},v;for(let g=o.bodyStart;g<=o.bodyEnd;g++)for(const w of tt(f[g-1]??"",g)){if(!w.op)continue;let p=w.op.name.replace(/_[nw]$/,"");if(p==="and"&&(p="and_"),p==="label"){v.labels[w.args[0]?.text??""]=v.instrs.length;continue}if(p==="align")continue;const R=[];for(const b of w.args){const x=Tr(b,u);if(typeof x=="string")return v.error={line:g,message:x},v;R.push(x)}v.instrs.push({op:p,args:R,line:g,text:w.text})}return v}function Rr(i,o){return nt(i).map(c=>Nr(i,c,o))}const lt="__snakieThumb",Ir=`def _snk_thumb_setup():
    import js, json, binascii, builtins
    told = set()

    def enc(x):
        if isinstance(x, int):
            return {'i': int(x)}
        if isinstance(x, str):
            x = x.encode()
        w = isinstance(x, (bytearray, memoryview)) or type(x).__name__ == 'array'
        b = bytes(x)
        n = len(x)
        return {'b': binascii.hexlify(b).decode(), 's': (len(b) // n) if n else 1, 'w': w}

    def back(x, h, s):
        data = binascii.unhexlify(h)
        if isinstance(x, (bytearray, memoryview)):
            x[:] = data
            return
        import struct
        n = len(data) // s
        c = {1: 'b', 2: 'h', 4: 'i'}[s]
        for i, v in enumerate(struct.unpack('<%d%s' % (n, c), data)):
            try:
                x[i] = v
            except OverflowError:
                x[i] = v & ((1 << (8 * s)) - 1)

    def call(name, src, args):
        r = json.loads(js.${lt}(src, name, json.dumps([enc(a) for a in args])))
        if not r['ok']:
            raise RuntimeError(r['error'])
        for i, h in enumerate(r['bufs']):
            if h is not None:
                back(args[i], h, r['sizes'][i])
        if name not in told:
            told.add(name)
            print("(Snakie ran %s() in its Arm emulator, as a Pico 2 would: %d cycles)" % (name, r['cycles']))
        return r['v']

    builtins._snk_thumb_call = call

_snk_thumb_setup()
del _snk_thumb_setup
`,Ie=new Map;function Dr(i){const o=new Uint8Array(i.length/2);for(let c=0;c<o.length;c++)o[c]=parseInt(i.slice(c*2,c*2+2),16);return o}function Cr(i){let o="";for(const c of i)o+=c.toString(16).padStart(2,"0");return o}function Mr(i,o,c){try{Ie.has(i)||(Ie.size>64&&Ie.clear(),Ie.set(i,Rr(i,"armv7m").find(b=>b.name===o)));const f=Ie.get(i);if(!f)return JSON.stringify({ok:!1,error:`${o}(): Snakie couldn't read this asm_thumb function.`});const u=b=>` on line ${b}`;if(f.error)return JSON.stringify({ok:!1,error:`${o}()${u(f.error.line)}: ${f.error.message}`});const v=JSON.parse(c);if(v.length!==f.params)return JSON.stringify({ok:!1,error:`${o}() takes ${f.params} argument${f.params===1?"":"s"} but ${v.length} were given`});const d=v.map((b,x)=>b.b!==void 0?{name:`argument ${x+1}`,bytes:Dr(b.b),itemsize:b.s??1,writable:b.w??!1}:b.i??0),g=kr(f,"m33",d);if(g.state.fault)return JSON.stringify({ok:!1,error:`${o}()${u(g.state.fault.line)}: ${g.state.fault.message}`});let w=0;const p=[],R=[];return v.forEach(b=>{if(b.b===void 0){p.push(null),R.push(0);return}const x=Cr(g.state.regions[w++].bytes);p.push(b.w&&x!==b.b?x:null),R.push(b.s??1)}),JSON.stringify({ok:!0,v:g.value,bufs:p,sizes:R,cycles:g.state.cycle})}catch(f){return JSON.stringify({ok:!1,error:`${o}(): ${String(f?.message??f)}`})}}function Ar(i=globalThis){i[lt]=Mr}var Or=`# SPDX-License-Identifier: MIT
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
`,Fr=`# SPDX-License-Identifier: MIT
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
`,Lr=`# SPDX-License-Identifier: MIT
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
`,jr=`# SPDX-License-Identifier: MIT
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
`,Ur=`# SPDX-License-Identifier: MIT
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
`,Br=`# SPDX-License-Identifier: MIT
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
`,zr=`# SPDX-License-Identifier: MIT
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
`,Wr=`# SPDX-License-Identifier: MIT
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
`,qr=`# SPDX-License-Identifier: MIT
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
`,$r=`# SPDX-License-Identifier: MIT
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
`,Hr=`"""Snakie Instruments — the on-device robotics telemetry + control toolkit.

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
`,Kr='"""snakie — the friendly hardware layer for Snakie sketches.\n\nImport the things you *drive* from here, so your code reads\n``pin -> PWM -> Servo -> joint`` and never clashes with a vendor ``servo``\nmodule (Pimoroni\'s frozen ``servo``, etc.)::\n\n    from snakie import Servo, Buzzer, Led, Pin, PWM\n\n    base = Servo(PWM(Pin(0)), pin=0)   # a servo on GP0; pin= drives the 3-D model\n    base.angle(90)\n\nThese are re-exported from Snakie\'s on-device runtime (``instruments``), which\nkeeps the *measurement* tools (scope / meter / plotter). Same classes, friendlier\nname — ``snakie.Servo`` *is* ``instruments.Servo``. Uploaded to ``/lib/snakie.py``\nalongside ``instruments.py`` by the Board View\'s library installer.\n"""\n\n# Re-export ONLY the hardware/actuator classes + raw IO — the "connect pins to\n# things" layer. Scopes/meters/plotters stay in `instruments` (they\'re not things\n# you wire up, they\'re how you observe the ones you do).\nfrom instruments import Servo, Buzzer, Led, Pin, PWM  # noqa: F401 - re-exported API\n\n__all__ = ["Servo", "Buzzer", "Led", "Pin", "PWM"]\n',Gr=`"""Snakie Turtle — Logo-style turtle graphics as plain MicroPython functions.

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
`;const Vr=Hr,Yr=Kr,Xr=Gr,Jr=Object.assign({"../../../../micropython/modules/buzzer.py":Or,"../../../../micropython/modules/grove_ultrasonic.py":Fr,"../../../../micropython/modules/hcsr04.py":Lr,"../../../../micropython/modules/lsm6ds3.py":jr,"../../../../micropython/modules/mpu6050.py":Ur,"../../../../micropython/modules/neopixel_ws2812.py":Br,"../../../../micropython/modules/pcf8563.py":zr,"../../../../micropython/modules/rotary.py":Wr,"../../../../micropython/modules/tb6612.py":qr,"../../../../micropython/modules/teleop.py":$r});Object.fromEntries(Object.entries(Jr).map(([i,o])=>[i.split("/").pop()??i,o]));const Be=new TextEncoder,sn=(i,o,c)=>{const f=Array.from(Be.encode(c)).map(v=>v.toString(16).padStart(2,"0")).join(""),u=o.slice(0,o.lastIndexOf("/"))||"/";i.runPython(["import os","try:",`    os.mkdir(${JSON.stringify(u)})`,"except OSError:","    pass",`_snk_d = bytes.fromhex(${JSON.stringify(f)})`,`_snk_f = open(${JSON.stringify(o)}, 'wb')`,"_snk_f.write(_snk_d)","_snk_f.close()",$t("_snk_d","_snk_f")].join(`
`))},Zr=i=>{sn(i,"/lib/instruments.py",Vr),sn(i,"/lib/snakie.py",Yr),sn(i,"/lib/turtle.py",Xr)};let oe=null;const ze=new Vt(i=>postMessage({type:"out",bytes:i})),{collect:Ue,flush:Re}=ze,on=[];self.onmessage=async i=>{if(i.data?.type!=="init"&&!oe){on.push(i.data);return}const o=i.data;if(o.type==="init"){oe=await an({url:Wt,linebuffer:!1,stdout:Ue,stderr:Ue,...o.heapBytes?{heapsize:o.heapBytes}:{}}),setInterval(Re,24);try{oe.runPython(Yt)}catch{}try{oe.runPython(Xt)}catch{}try{Ar(),oe.runPython(Ir)}catch{}try{Zr(oe)}catch{}for(oe.replInit(),Re(),postMessage({type:"ready"});on.length>0;)self.onmessage?.(new MessageEvent("message",{data:on.shift()}));return}if(oe){if(o.type==="feed"){try{for(const c of Be.encode(o.data))await oe.replProcessCharWithAsyncify(c);Re(),postMessage({type:"done",id:o.id})}catch(c){Re(),postMessage({type:"done",id:o.id,error:String(c)})}return}if(o.type==="run"){ze.beginCapture();try{oe.runPython(o.code),postMessage({type:"result",id:o.id,value:ze.captured()})}catch(c){postMessage({type:"result",id:o.id,error:String(c)})}finally{ze.endCapture()}}if(o.type==="runStream"){Re();try{oe.runPython(o.code)}catch(c){const f=String(c?.message??c);Ue(Be.encode(f.endsWith(`
`)?f:f+`
`))}finally{Ue(Be.encode(`\r
>>> `)),Re(),postMessage({type:"done",id:o.id})}}}};

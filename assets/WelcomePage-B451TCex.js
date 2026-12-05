import{j as o,r as w}from"./index-DIQsC7dK.js";import{z as g,y as _,bk as y,bl as x,bm as v,bn as j}from"./report-error-DJX2A02M.js";import{b,e as l,h as E,R as p,f as S}from"./settings-tE6L4jdY.js";import{p as R,q as A,w as N,x as C,y as L}from"./index-CRDEe4tD.js";import"./install-file-progress-CE6EvYp5.js";import"./sort-by-name-BZsGU5a2.js";import"./useFocusTrap-DUrRCoRA.js";import"./useDeviceStatus-MQ12BDBB.js";import"./monaco-Czo5b4XJ.js";import"./env-C5AMQ8CH.js";import"./workspace-B1JEC9Vf.js";import"./unsaved-work-BQ7cCpa0.js";import"./blocks-doc-CL9YQWxx.js";import"./languages-BFzLDOdv.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./InstrumentHost-DtpkUuyT.js";import"./parse-pins-DsJNYafF.js";import"./project-parts-cimQBmAk.js";import"./krf-DzS0wXqE.js";import"./kevsrobots-account-C72AwsTQ.js";import"./instruments-registry-BjiAhD2c.js";import"./simulation-B4s_9mAQ.js";import"./virtual-device-BSXwvG1d.js";import"./display-logic-B9aaBrt4.js";import"./device-scratch-Dp7y6mNu.js";import"./python-definitions-B7K_6kjp.js";import"./Terminal-DcODxi-r.js";import"./part-imports-CmENTU8T.js";import"./use-blocks-language-DBBilXpw.js";import"./command-palette-Bu1vHIL7.js";import"./robot-yaml-DuSjZHPU.js";import"./dialect-B0S6lKdg.js";import"./circuitpython-symbols-CnvH7deC.js";import"./monaco-theme-M9bXF_C-.js";import"./editor-actions-_DT_J01-.js";import"./DeviceQueueDialog-ULdQ9P0c.js";import"./700-Bm3EpaQ3.js";import"./source-YzBahtVO.js";/* empty css            *//* empty css             */function d(e){if(!e.trim())return"";const n=g.parse(e,{async:!1,gfm:!0,breaks:!0}),s=_.sanitize(n,{ALLOWED_URI_REGEXP:y}),r=document.createElement("template");r.innerHTML=s;for(const t of Array.from(r.content.querySelectorAll("a")))/^https?:\/\//i.test(t.getAttribute("href")??"")&&(t.setAttribute("target","_blank"),t.setAttribute("rel","noopener noreferrer"));return x(r.content,"bundled",{stepClass:"welcome-step"}),r.innerHTML}const M=`# Welcome to Snakie

Write MicroPython, run it on a board, and see it work.

<!-- before-first-win -->

> ### Make a light blink
>
> Your first program is already open in **main.py**. Run it and watch the LED on the board.
>
> [Run the blink program](snakie:run-starter "button") [Connect a board](snakie:connect)
>
> No board plugged in? It runs on the virtual board, right here.

<!-- after-first-win -->

> ### You made the light blink
>
> Now try changing \`0.5\` to \`0.1\` in main.py and press Run again.
>
> [Go to main.py](snakie:open-starter) [Fade the LED instead](snakie:open-example/fade) [Connect a real board](snakie:connect)

<!-- end -->

<!-- roles -->

## Then try

- [Start the first steps course](snakie:learn/beginner)
  Short lessons beside your code. No board needed.
- [Connect a board](snakie:connect)
  A Raspberry Pi Pico over USB. Snakie finds it for you.
- [Wire up a part in Electronics](snakie:workspace/board)
  Drag parts onto a breadboard and get the pin numbers right first time.
- [Browse the instruments](snakie:instruments)
  Plot a sensor, drive a motor or read a meter while your code runs.
`,W=`## For your projects

- [Connect a board](snakie:connect)
  Pico, ESP32 and more. A new board can get MicroPython from here too.
- [Get libraries](snakie:view/packages)
  Drivers for sensors, displays and motors.
- [Wire it up in Electronics](snakie:workspace/board)
  Drag parts onto a breadboard and get the pin numbers right first time.
- [Browse the instruments](snakie:instruments)
  Plot a sensor, drive a motor or read a meter while your code runs.
`,O=`## Then try

- [Start the first steps course](snakie:learn/beginner)
  Short lessons beside your code. No board needed.
- [Make the LED fade](snakie:open-example/fade)
  Instead of blinking, it glows up and down.
- [Connect a board](snakie:connect)
  Plug in your Pico, then press here.
`,P=`## For your class

- [Make a course for your class](snakie:view/learn)
  In Learn, under For teachers: copy a course or start your own, then share it with a link.
- [Try a lesson as a student](snakie:learn/beginner)
  Walk through the first steps course the way your class will see it.
- [Connect a board](snakie:connect)
  Check your class kit works before the lesson.
- [Use the virtual board](snakie:virtual-board)
  No kit, or not enough? Every lesson runs on a virtual Pico in the browser. A dashed blue Virtual badge shows when you're on it.

**A class bookmark.** Put \`app.snakie.org/?role=student\` on your class's Chromebooks. Snakie opens set up for students every time, even in a guest profile, and never asks. Add \`&board=virtual\` and every Run goes to the virtual board with no question, so thirty Chromebooks start the same way.
`,I=Object.assign({"./content/default.md":M,"./content/maker.md":W,"./content/student.md":O,"./content/teacher.md":P});function f(e=I){const n={};for(const[s,r]of Object.entries(e))n[s.replace(/^.*\//,"").replace(/\.md$/,"")]=r;return n}function T(e,n=f()){return e&&n[e]||n.default||""}const D=/^\s*<!--\s*(before-first-win|after-first-win|end)\s*-->\s*$/;function h(e,n){let s="all";const r=[];for(const t of e.replace(/\r\n/g,`
`).split(`
`)){const a=D.exec(t);if(a){s=a[1]==="before-first-win"?"before":a[1]==="after-first-win"?"after":"all";continue}(s==="all"||s==="before"&&!n||s==="after"&&n)&&r.push(t)}return r.join(`
`)}const K=/^\s*<!--\s*roles\s*-->\s*$/m;function k(e){const n=K.exec(e);return n?[e.slice(0,n.index),e.slice(n.index+n[0].length)]:[e,""]}function B(e,n,s=f()){const r=k(e)[1];return n&&s[n]||r}function H(){const{role:e,source:n,folded:s}=b(),r=t=>S(t===e?null:t);return e&&(s||n==="link")?o.jsxs("p",{className:"welcome-role__set",children:["Set up for ",l[e].plural,n==="link"?" by your link":"","."," ",o.jsx("button",{type:"button",className:"welcome-role__link",onClick:E,children:"Change"})]}):!e&&s?o.jsxs("p",{className:"welcome-role__set",children:["What brings you here?"," ",p.map((t,a)=>o.jsxs("span",{children:[a>0&&" · ",o.jsx("button",{type:"button",className:"welcome-role__link",onClick:()=>r(t),children:l[t].name})]},t))]}):o.jsxs("section",{className:"welcome-role","aria-label":"What brings you here",children:[o.jsxs("p",{className:"welcome-role__q",children:["What brings you here? ",o.jsx("span",{children:"Optional"})]}),o.jsx("div",{className:"welcome-role__opts",role:"radiogroup","aria-label":"What brings you here",children:p.map(t=>o.jsxs("button",{type:"button",role:"radio","aria-checked":e===t,className:`welcome-role__opt${e===t?" is-on":""}`,onClick:()=>r(t),children:[l[t].name,o.jsx("small",{children:l[t].blurb})]},t))}),o.jsx("p",{className:"welcome-role__hint",children:"This only changes what this page suggests and how roomy the buttons are. Every part of Snakie stays open to everyone."})]})}const F=L.replace(/snakie-mark/g,"snakie-mark-welcome");function Ne(){const{prefs:e}=R(),{role:n}=b(),[s,r]=w.useMemo(()=>{const a=h(T(null),e.won),i=h(B(a,n),e.won);return[d(k(a)[0]),d(i)]},[e.won,n]),t=a=>{const i=a.target.closest?.("a");if(!i)return;const c=i.dataset.action;if(c){a.preventDefault();const u=v(c,"bundled");u&&j(u);return}const m=i.getAttribute("href")??"";/^https?:\/\//i.test(m)&&window.api?.openExternal&&(a.preventDefault(),window.api.openExternal(m).catch(()=>{}))};return o.jsx("div",{className:`welcome${e.won?" welcome--won":""}`,role:"tabpanel","aria-label":"Welcome",children:o.jsxs("div",{className:"welcome__col",onClick:t,children:[o.jsx("svg",{className:"welcome__logo",width:"40",height:"40",viewBox:A,"aria-hidden":"true",focusable:"false",dangerouslySetInnerHTML:{__html:F}}),o.jsx("div",{className:"welcome__md",dangerouslySetInnerHTML:{__html:s}}),o.jsx(H,{}),r&&o.jsx("div",{className:"welcome__md",dangerouslySetInnerHTML:{__html:r}}),o.jsxs("div",{className:"welcome__foot",children:[o.jsxs("label",{children:[o.jsx("input",{type:"checkbox",checked:C(e),onChange:a=>N(a.target.checked)}),"Show Welcome when Snakie opens"]}),o.jsx("span",{children:"Bring it back any time from Help"})]})]})})}export{Ne as WelcomePage,Ne as default};

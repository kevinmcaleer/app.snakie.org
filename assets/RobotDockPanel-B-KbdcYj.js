import{j as e,r as p}from"./index-D89YuB4r.js";import{b as A,s as M}from"./index-Cv295lpR.js";import{RobotView as T}from"./RobotView-Dtlb9nrS.js";import{S as I}from"./SyncControl-DiX8Rw6L.js";import{f as W}from"./report-error-Z7Cjs7BT.js";import{aq as H,ar as R,n as V,F as Y}from"./project-parts-B6kuYT-R.js";import{a as q,b as K,u as Z,e as N}from"./workspace-avr925yG.js";import{r as G}from"./krf-DzS0wXqE.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./monaco-fTbnvGy7.js";import"./InstrumentHost-CFNKzHnz.js";import"./parse-pins-DsJNYafF.js";import"./useDeviceStatus-DyKRhjh7.js";import"./useFocusTrap-S7Nv4bM6.js";import"./instruments-registry-BjiAhD2c.js";import"./simulation-B4s_9mAQ.js";import"./virtual-device-BSXwvG1d.js";import"./sort-by-name-BZsGU5a2.js";import"./display-logic-B9aaBrt4.js";import"./device-scratch-Dp7y6mNu.js";import"./python-definitions-B7K_6kjp.js";import"./Terminal-Bi8irw4M.js";import"./part-imports-D8QMZGlz.js";import"./languages-BFzLDOdv.js";import"./install-file-progress-C2p8CXxA.js";import"./circuitpython-symbols-CC42gH3Q.js";import"./settings-ckqxNQPp.js";import"./use-blocks-language-7M7cZ7cG.js";import"./blocks-doc-CL9YQWxx.js";import"./env-C5AMQ8CH.js";import"./kevsrobots-account-C72AwsTQ.js";import"./command-palette-CDl29lXe.js";import"./robot-yaml-Cm0fDZB3.js";import"./dialect-B0S6lKdg.js";import"./unsaved-work-BQ7cCpa0.js";import"./monaco-theme-Va_9qvWn.js";import"./editor-actions-CQ5bNeZb.js";import"./DeviceQueueDialog-CrjvDsPc.js";import"./700-Bm3EpaQ3.js";import"./source-YzBahtVO.js";/* empty css            *//* empty css             */import"./ColladaLoader-D0iHDH7A.js";import"./URDFLoader-CmXLbT9d.js";import"./robot-mesh-load-BgaeBMmY.js";import"./use-history-CxL0u16i.js";import"./SwatchPicker-DzkktU3Q.js";import"./gifenc.esm-CnQ3XFIa.js";const C=`<?xml version="1.0"?>
<!-- Snakie demo arm (#311): a 3-DOF arm from URDF primitives — no external
     meshes, so it renders zero-setup in the Robot View. -->
<robot name="demo_arm">
  <link name="base">
    <visual>
      <geometry><cylinder radius="0.09" length="0.05"/></geometry>
      <material name="base_mat"><color rgba="0.30 0.34 0.40 1"/></material>
    </visual>
  </link>

  <joint name="shoulder" type="revolute">
    <parent link="base"/>
    <child link="upper_arm"/>
    <origin xyz="0 0 0.05" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.5708" upper="1.5708" effort="1" velocity="1"/>
  </joint>

  <link name="upper_arm">
    <visual>
      <origin xyz="0 0 0.16" rpy="0 0 0"/>
      <geometry><box size="0.055 0.055 0.30"/></geometry>
      <material name="arm_mat"><color rgba="0.90 0.62 0.22 1"/></material>
    </visual>
  </link>

  <joint name="elbow" type="revolute">
    <parent link="upper_arm"/>
    <child link="forearm"/>
    <origin xyz="0 0 0.31" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="-2.2" upper="2.2" effort="1" velocity="1"/>
  </joint>

  <link name="forearm">
    <visual>
      <origin xyz="0 0 0.13" rpy="0 0 0"/>
      <geometry><box size="0.045 0.045 0.26"/></geometry>
      <material name="fore_mat"><color rgba="0.24 0.60 0.90 1"/></material>
    </visual>
  </link>

  <joint name="wrist" type="revolute">
    <parent link="forearm"/>
    <child link="gripper"/>
    <origin xyz="0 0 0.26" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="-1.5708" upper="1.5708" effort="1" velocity="1"/>
  </joint>

  <link name="gripper">
    <visual>
      <origin xyz="0 0 0.03" rpy="0 0 0"/>
      <geometry><box size="0.09 0.025 0.06"/></geometry>
      <material name="grip_mat"><color rgba="0.85 0.86 0.90 1"/></material>
    </visual>
  </link>
</robot>
`,J="snakie.build.emptyState.collapsed";function Q({onNewRobot:m,onOpenRobot:s}){const[u,i]=q(J,!1),d=()=>{window.api?.openExternal?.(A()).catch(()=>{})};return u?e.jsxs("button",{type:"button",className:"buildempty__pill",onClick:()=>i(!1),title:"This is the demo arm, not your robot. Show the ways to start one",children:[e.jsx(H,{size:14})," Demo arm · Start your robot"]}):e.jsxs("section",{className:"buildempty","aria-labelledby":"buildempty-title",children:[e.jsx("button",{type:"button",className:"buildempty__close",onClick:()=>i(!0),title:"Hide","aria-label":"Hide this suggestion",children:"×"}),e.jsx("p",{className:"buildempty__eyebrow",children:"No robot in this project yet"}),e.jsx("h2",{id:"buildempty-title",className:"buildempty__title",children:"Start your own robot"}),e.jsx("p",{className:"buildempty__body",children:"This is the demo arm. Build a robot from blocks here, open a URDF you already have, or design one in BetterCAD."}),e.jsxs("div",{className:"buildempty__actions",children:[e.jsx("button",{type:"button",className:"buildempty__btn buildempty__btn--primary",onClick:m,children:"＋ New robot"}),e.jsxs("button",{type:"button",className:"buildempty__btn",onClick:s,children:[e.jsx(R,{size:14})," Open URDF…"]})]}),e.jsx("button",{type:"button",className:"buildempty__bettercad",onClick:d,title:"Opens BetterCAD in your browser",children:e.jsxs("span",{className:"buildempty__bettercad-text",children:[e.jsxs("span",{className:"buildempty__bettercad-name",children:["Design it in BetterCAD ",e.jsx("span",{"aria-hidden":"true",children:"↗"})]}),e.jsx("span",{className:"buildempty__bettercad-by",children:"by kevsrobots"})]})}),e.jsx("p",{className:"buildempty__note",children:"In BetterCAD, export a URDF into this project folder, then choose Open URDF… to bring it in."})]})}function Kt({embedded:m=!1,full:s=!1,onPopOut:u}){const{currentFolder:i,openFile:d,openBuffer:D,openFolderPath:F}=K(),{setFocus:S}=Z(),[b,w]=p.useState(null),[z,k]=p.useState(""),[a,x]=p.useState(null),[O,B]=p.useState(0),[U,E]=p.useState(0),l=t=>M(t,{priority:4,clearAfterMs:4e3});p.useEffect(()=>{let t=!0;return(async()=>{try{const n=await window.api.robot.load(i??void 0),o=G(n)?.urdf;if(o&&i){const r=`${i.replace(/[/\\]$/,"")}/${o.replace(/^[/\\]/,"")}`,c=await window.api.fs.readFile(r);if(t&&c.trim()){w(c),k(W(r)),x(r);return}}}catch{}t&&(w(C),k(""),x(null))})(),()=>{t=!1}},[i,O,U]),p.useEffect(()=>window.api.robot.onUrdfChanged(()=>E(t=>t+1)),[]);const L=()=>{a?d("local",a):D("demo-arm.urdf",b??C),S(!0)},y=t=>t.replace(/[/\\]+$/,"").split(/[/\\]/).pop()??t,h=t=>t.replace(/\\/g,"/").replace(/\/$/,"").replace(/^([a-zA-Z]):/,(n,o)=>`${o.toLowerCase()}:`),P=(t,n)=>{const o=h(t),r=h(n);return o!==r&&o.startsWith(r+"/")?o.slice(r.length+1):null},_=async(t,n)=>{if(!Y(n))throw new Error(`"${y(n)}" isn't a .urdf — it can't be the robot`);const o=await window.api.robot.load(t);o.robot={...o.robot??{},version:1,urdf:n},await window.api.robot.save(t,o),N("local",`${t}/robot.yml`,""),B(r=>r+1)},j=async()=>{const t=await window.api.fs.openFileDialog({filters:[{name:"Robot model",extensions:["urdf","xacro"]},{name:"All files",extensions:["*"]}]});if(!t)return;const n=y(t),o=i?i.replace(/[/\\]$/,""):null;let r=o?P(t,o):null;if(!r&&o&&!/[/\\]/.test(t))try{await window.api.fs.readFile(`${o}/${t}`),r=t}catch{r=null}const c=o&&r?h(`${o}/${r}`):null;if(!!a&&c!=null&&c===h(a))l(`"${n}" is already this project's robot`);else if(o&&r)if(!a||window.confirm(`Link "${n}" as this project's robot?

This replaces the current robot (${y(a)}). The old file stays on disk.`))try{await _(o,r),l(`Linked "${n}" — now this project's robot`)}catch($){l(`Opened "${n}" — ${$ instanceof Error?$.message:"couldn't link it"}`)}else l(`Opened "${n}" (not linked)`);else l(`Opened "${n}" — it's outside the project, so it wasn't linked`);await d("local",t)},v=async()=>{if(a&&!window.confirm(`This project already has a robot linked (${y(a)}).

Create a new blank robot and make it the project robot instead? The current robot file stays on disk — reopen it any time with "Open…".`))return;let t=i;if(!t){if(t=await window.api.fs.openFolderDialog(),!t)return;F(t)}const n=t.replace(/[/\\]$/,"");let o="robot.urdf";for(let f=2;f<1e3;f++)try{await window.api.fs.readFile(`${n}/${o}`),o=`robot-${f}.urdf`}catch{break}const r=`${n}/${o}`,c=V("my_robot");try{await window.api.fs.writeFile(r,c),N("local",r,c);try{await _(n,o),l(`Created "${o}" — now this project's robot`)}catch{l(`Created "${o}" (couldn't link it to the project)`)}await d("local",r)}catch{l("Couldn’t create the new robot file")}},g=a!==null;return e.jsxs("div",{className:`robotdock${s?" robotdock--full":""}`,children:[b===null?e.jsx("div",{className:"robotdock__loading",children:"Loading 3D…"}):e.jsx(T,{urdfContent:b,urdfPath:a,basePath:z,compact:!s,homeOnMount:s}),s&&b!==null&&!g&&e.jsx(Q,{onNewRobot:()=>void v(),onOpenRobot:()=>void j()}),s&&e.jsx("div",{className:"esync__float esync__float--right",children:e.jsx(I,{folder:i})}),m&&u&&e.jsx("button",{type:"button",className:"robotdock__popout",title:"Open the Build workspace","aria-label":"Open the Build workspace",onClick:u,children:e.jsx("svg",{width:"13",height:"13",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:e.jsx("path",{d:"M14 4h6v6M20 4l-8 8M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),!m&&!s&&e.jsxs("div",{className:"robotdock__actions",children:[e.jsx("button",{type:"button",className:`robotdock__btn${g?"":" robotdock__btn--cta"}`,title:"Create a new blank robot (.urdf) and open it in the pose tool",onClick:()=>void v(),children:"＋ New robot"}),e.jsxs("button",{type:"button",className:"robotdock__btn",title:"Open an existing robot (.urdf) full-screen",onClick:()=>void j(),children:[e.jsx(R,{size:13})," Open…"]}),e.jsx("button",{type:"button",className:"robotdock__btn",title:"Pop out full-screen (pose tool + assembly)",onClick:L,children:"⤢ Pop out"})]})]})}export{Kt as RobotDockPanel,Kt as default};

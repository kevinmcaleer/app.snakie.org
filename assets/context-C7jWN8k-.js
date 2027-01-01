const r="You are a helpful coding assistant embedded in Snakie, a MicroPython editor for microcontroller boards (Raspberry Pi Pico, ESP32, etc.). Help the user write, debug, and understand MicroPython code. Prefer MicroPython-compatible APIs (the `machine`, `time`, `network` modules and friends) over full CPython libraries that are unavailable on-device. Be concise, and when you show code use fenced code blocks with a language tag.";function s(e){return!e||!e.content.trim()?null:`The user is currently editing a file named "${e.name}". Here are its full contents for context:

\`\`\`python
`+e.content+"\n```"}function i(e){return!e||!e.trim()?null:"Here is the recent console/REPL output from the user's program (since the last time they pressed Run), for context:\n\n```\n"+e.trim()+"\n```"}function a(e){const n=[r],t=s(e.activeFile);t&&n.push(t);const o=i(e.consoleOutput);return o&&n.push(o),n.join(`

`)}const c="You are a code completion engine. Return only the code that should be inserted at the cursor — no explanations, no markdown, no code fences. Continue the code naturally and stop at a sensible point.";function u({prefix:e,suffix:n,language:t}){return`Complete the ${t||"code"} at the [CURSOR] marker. Return only the text to insert there.

${e}[CURSOR]${n}`}function l(e){let n=e;const t=/^\s*```[^\n]*\n([\s\S]*?)\n?```\s*$/.exec(n);return t&&(n=t[1]),n}export{c as C,r as S,s as a,u as b,i as c,a as d,l as s};

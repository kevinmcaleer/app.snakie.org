const r=`# The code and the board light up together

Point at a pin's name in your code and that pin glows on the mini board. Click a pin on the board and the editor jumps to the line that sets it up.
`,i=`# Animate your robot

Build has a new **Animate** mode. Drag the robot to pose it, or turn one joint with its ring.

- Mirror a pose from one side to the other as you go.
- Press **Save pose** to keep it on the pose shelf, then press a thumbnail to go back to it.
`,h=`# Get libraries and On this board

The Packages panel has two clearer tabs. **Get libraries** is everything you can add to your board. **On this board** shows what's already there and how full the board is.
`,l=`# Open in Snakie shows the code

Opening code from a kevsrobots lesson now always takes you to the code, even if you were last working in Electronics or Build.
`,d=`# Real 3-D parts in the browser

On app.snakie.org, parts you add to Build (like the SG90 servo or HC-SR04) now show their real 3-D model instead of a plain box. They download once and then work offline.
`,c=`# Side panels in Electronics and Build

Files, Packages and Inspect now open beside the Electronics and Build workspaces too. On phones and tablets they slide in as a drawer; tap outside to close it.
`,u=`# A program to try straight away

The first time you open Snakie, a short \`main.py\` is waiting that blinks the board's light. Press **Run** to see it work, on a real board or the simulated one.
`,p=`# Animate always tells you what to do next

Animate is never greyed out. If your robot can't move yet, it says why and offers a one-press fix.
`,m=`# A timeline for your robot's moves

Add poses to the Animate timeline (press **K**), drag the gaps to change the timing, and press **Space** to play. **Make walk cycle** turns two poses into a looping walk.
`,_=`# Electronics on a phone

The Electronics workspace on a phone is one tidy layout: Sync, ERC, Live and Help in a row at the top, and the board tools in a dock along the bottom.
`,b=`# Press and hold a part

In Build, press and hold a part (or right-click it) to open its menu: rename it, make it the base, delete it or set its joint.
`,w=`# Switch to the other kevsrobots apps

The grid button beside the Snakie logo lists Learn, Projects, Snakie and BetterCAD. The others open in a new tab, so nothing you're working on is lost.
`,g=`# More boards to flash

The firmware dialog now lists the Pimoroni Tiny 2040, Pico LiPo and Pico 2 W, and picks the right MicroPython download for the board you choose.
`,y=`# Pin a foot

In Animate, pin a foot to the floor and it stays planted while you pose, so the body moves over it. Walks play on the spot.
`,f=`# Render a movie

Turn your Animate timeline into a video (MP4, WebM or GIF) or a set of pictures, right on your computer. Pick the size, frame rate, camera and look.
`,v=`# Bus servo parts look the part

The Feetech STS3215 servo and the Waveshare Bus Servo Adapter (A) now show their real plugs on the breadboard: white servo ports, the UART header and the green DC terminal. In Build they have proper 3-D models instead of grey boxes.
`,k="# CircuitPython runs on the simulator\n\nCircuitPython code that uses `board`, `digitalio`, `pwmio` or `analogio` now runs on the simulated board, so you can try it without plugging anything in.\n",P=`# Drivers chip in the Code workspace

When a part in your project needs a driver, an amber **Drivers** chip now shows beside Find in the Code workspace. Tap it to install the driver onto your board. It opens over your code, so nothing gets pushed down.
`,S=`# Every file opens the same way in Code

Files you made in Blocks now open in the normal code editor in the Code workspace, just like any other MicroPython file. The block layout Snakie saves at the end of the file is tucked away, and Blocks still puts your blocks back where you left them.
`,T=`# Easier-to-read hover help

The help that pops up when you point at code now stands out from the code underneath it.
`,I=`# Install connects your board for you

In the Packages panel, Install always works. With no board connected, pressing it connects your board and installs as soon as it's ready.
`,A="# Python keywords autocomplete\n\nStart typing a keyword like `fro` or `imp` and Snakie offers `from` or `import`. Keywords only appear where they make sense, such as `elif` after an `if`.\n",O=`# More room for your code

The "MICROPYTHON" bar above the editor is gone, so your code gets that line back. The status bar still says which Python you're using.
`,x=`# One place for missing drivers and libraries

The **Drivers** chip beside your file tabs now covers everything your parts need: drivers, board libraries and missing imports. It shows for blocks programs too, so nothing pushes your code or canvas down any more.
`,D=`# Projects in the top bar

Your project's name now sits next to the logo. Click it to see where it's saved and what's in it, or to start a new project, open a recent one or close it.

- Work not saved to a folder yet says "not saved", with a button to save it as a project.
- New project sets up the folders for you, from just code to a full robot.
`,E=`# Share your project

Choose **Share project…** in the project menu to put a project on kevsrobots in one go: the wiring, the parts list, your robot model and a cover picture of it. If you don't have a kevsrobots page for it yet, Snakie makes one for you to write up. The same sheet opens BetterCAD and links your code on GitHub.
`,C="# Switch the simulator to CircuitPython\n\nTap **MicroPython** in the status bar and choose **CircuitPython**. The simulator then runs CircuitPython code (`board`, `digitalio` and friends), and the help and code suggestions switch with it. On a real board, the same menu offers to put the other Python on it.\n",B=`# What's new

After an update, a short note lists the new features. Open **What's new** from the Help panel or the Help menu to read them all again.
`,L=`# A calmer first open

The first time you open Snakie, it's just your starter code and a glowing Run button. Tips start with the basics, and extras like the Plotter appear when your program needs them.
`,R=`# See the LED blink

When you run a program that switches the board's LED on the simulated board, the board view now zooms in on the LED and lights it up in time with your code. On a phone, the floating board pops up while the program runs. Move the board view, or press Stop, to go back to the usual view.
`,M=`# Links that do things

Links in the Welcome tab and in lessons can now open an example, connect your board, open a lesson or show the instruments with one press. Look for the green links.
`,j=`# Floating board keeps clear of the console

The floating board now stays over your code and shrinks on shorter screens instead of covering the console, and the console's tabs and buttons start from the left so none of them sit under it.
`,W=`# Blinking LEDs keep time

On the virtual board, the LED in the board view now changes the moment your program switches it, so a half-second blink really blinks twice a second.
`,F=`# Big board view under your code

The floating board's open-full button now shows the whole board in a Board tab beside Console and Problems, so your code stays in view above it. Drag the console's edge to make it bigger, and pick Console to go back to the floating card.
`,z=`# Make your own course

Teachers can build a course in Learn, under For teachers: lessons with quizzes and teacher notes, and a green flag that sets how far pupils can see.

- Preview as pupil shows exactly what your class gets.
- Publish gives a class link and QR code, or a zip for a shared drive.
- Pupils open a zip from Learn with Open a course from a zip.
`,H=`# Comfortable or compact

Pick how roomy Snakie feels in Settings, Appearance, Density (or View, Density on the desktop). Comfortable gives bigger buttons, tabs and labels for touch screens and classrooms; compact fits more code on screen. Everything works the same in both.
`,N=`# Flash firmware matches your theme

The Flash firmware window now follows the light or dark skin like the rest of Snakie, instead of always being dark blue. The runtime you picked is the highlighted chip, links are green, and error and success messages are easier to read.
`,q=`# A calmer, flatter Snakie

Snakie keeps its warm look but drops the shine: buttons, tabs and instruments are flat, green now always means "you can press this", and amber only shows up for warnings. The code editor is a plain cream sheet; the ruled lines are still in Settings, Editor if you like them.
`,G=`# Floating board on phones

The floating board on a phone now has the same buttons as on a computer. You can drag it to another corner, shrink it to a small chip that still shows the LED, switch to 3D, or open the full board.
`,U=`# Floating board and instrument rail

On a wider screen the board now floats over your code, like on a phone.

- Drag it to any corner, shrink it to a chip that still shows the LED, or close it and bring it back with the Board button by Find.
- It moves out of the way when you type on a line underneath it.
- Instruments sit in a slim icon bar on the right; click one to open it.
`,V=`# Help follows dark mode

The Help library now matches the rest of Snakie in both the light and dark looks, instead of staying parchment. Find and replace, the Part editor and the instruments in the dock are flat too.
`,Y=`# Instrument catalogue

Every instrument now has its own card with a picture, what it does and what it needs. Open it from All instruments at the bottom of the instrument bar, or Browse all instruments in the dock.

- Search by name or by part, like "servo" or "BME280".
- Instruments that fit your code come first, with the reason.
- Each card says whether it works on the simulator or needs a real board.
`,$=`# The board LED fades with PWM

On the virtual board, the LED in the board view now glows as brightly as your PWM duty, so the fade example fades instead of just staying on. Plain on and off still light it fully.
`,J=`# Lessons in short steps

Lessons in Learn now show one step at a time in a wider panel, with a big Next button and a bar that shows how far you've got.

- Lessons can include quick quizzes that tell you straight away if you're right.
- Code in a lesson has Put in editor and Run this buttons.
- Teachers can show their notes from the lesson menu.
- On a phone, the lesson is the first tab of the bottom sheet.
`,Z=`# Popped-out console shows your output

Popping the console out into its own window now brings your earlier output and the prompt with it, even while instruments are streaming data, so you can carry on typing straight away.
`,K=`# Side panels match

Files, Packages, Report bug, Learn and Help now all open at the same width. Drag the edge of any of them to change it for all of them, and Snakie remembers it, in Electronics and Build too.
`,Q=`# Easier to tap on phones and tablets

Buttons, tabs and menus now answer a fingertip even where they are drawn small, the board's zoom buttons stay showing on a touch screen, and the floating board steps aside while the side drawer is open.
`,X=`# Real board or virtual board, your choice

Press Run with no board plugged in and Snakie asks: try again, search for a board, or use the virtual board. It never switches by itself.

- A dashed blue Virtual badge shows while you're on the virtual board. Click it to connect a real board.
- A class link ending in ?board=virtual opens straight onto it.
`,ee=`# Welcome tab

When you open Snakie for the first time, a Welcome tab sits beside your first program. Press Run the blink program to make the board's LED blink in one click, then pick what to try next. Close it like any tab, and bring it back from Help, Welcome.
`,oe=`# AI when you ask for it

The Chat button is gone, so AI stays out of the way until you want it:

- Press Ctrl+I (⌘I on a Mac), or open the command palette and type "ask ai".
- Ask AI now works in the browser too, with your own Claude, ChatGPT or Gemini key. Set it up in Settings, under AI.
- Teachers can switch AI help off for a course in Course settings. AI is hidden for students.
`,te=`# Ask AI moves into the console

Ask AI is now a tab beside Console, Problems and Board, so the editor keeps its full width.

- "Ask AI about this" on an error card switches straight to it.
- A suggested fix has one button, like "Change line 11", that changes just those lines in your code, with Undo.
- While you're on the Ask AI tab, the Console tab shows when your program is running or has stopped with an error.
`,ne=`# Command palette

Press Ctrl+Shift+P (⌘⇧P on a Mac) or F1, or tap Search in the toolbar, and type to find any command, panel, instrument or help page. Commands you use often come first, and anything that can't run yet tells you what to do instead.
`,se=`# Community parts

Parts other makers share through the Snakie parts catalogue now appear in the parts catalogue under Community. They passed the automatic checks, and the Community chip shows that nobody at Snakie has looked at them yet. Boards that can't run MicroPython say so, and you can still wire them up.
`,ae=`# Drag the console to any height

Drag the console's bar and it stays where you let go, settling neatly on closed, half or full when you're near one. Tap the grip to step between those three. Picking Console, Problems or Board while the console is folded opens it.
`,re=`# The console opens when your program talks

Snakie now starts with the console folded down to its bar, so your code has the screen. The first time a program you run prints something, the console slides up to show it. Pull it back down any time and it stays out of the way.
`,ie=`# The console slides up over your code

On a laptop or Chromebook the console is now a dark sheet over the code, like on a phone. Drag its bar or tap the grip to pull it up, down or out of the way, and your last line of code always stays in view. In the Board tab, the Board and 3D switch now shares a row with the board picker, so the board gets more room.
`,he="# Editor icons work offline\n\nThe little arrows beside `for` and `if` lines (click one to fold the block away) and the quick-fix bulb now always draw properly in the web app, even when your classroom loses its internet connection.\n",le=`# Errors in plain words

When your program stops with an error, a card under the console now says what went wrong and what to try. For a typo, one button fixes it, and the line is marked in the editor until you run again. Right-click the console to bring the card back.
`,de=`# Instruments that follow your code

The LED and Servo instruments now show what your program is doing: the bulb lights and the servo arm moves as your code runs on the virtual board.

- Press On or Off, or drag the servo arm, to take over by hand.
- Press Follow code to hand it back to your program.
- Both cards are about half their old size, so they fit beside the console.
`,ce=`# A friendlier Part editor

Making a part now starts from what you have: a photo of the board, a similar part to copy, or a shop's product page.

- Click each pin on the photo, or type the pin names in one line, and Snakie guesses what each pin does.
- Tap any pin to rename it or change what it does.
- A "Make it better" checklist shows what to add next. Layers and sizes are under Shape and layers.
`,ue=`# Help you can search

Help is simpler and quicker to use:

- Search finds words inside every page, your parts and the lessons. Press / to start typing.
- Pages read straight in the panel, with a Next link, the lesson that teaches the same thing, and a button to open long pages in a tab.
- "In this project" says whether each part is on the board, in your code, or both, and what to do next.
`,pe=`# Fix a hint in one click

Code hints now come with a button. Hover a hint in the editor and choose Quick Fix, or press Fix in the Problems panel, to see the change and apply it. For example, a print in your main loop can be put behind a DEBUG flag for you.

When a change needs your judgement, the button says Show me how and opens the steps with a small before and after example.
`,me=`# Instruments in the console bar

Instruments no longer take a column on the right, so your code gets the full width. The ones your program uses show as chips in the console bar, and the LED chip lights up with the board's LED. Press a chip to open that instrument beside the console, and press it again to close it. The + chip lists every instrument.
`,_e=`# Instruments keep their data when undocked

Pop any instrument out into its own window, or dock it again, and it carries on where it left off. Readings, scan results, a recording in the Data logger, a tune in the Buzzer and the settings you chose all come with it.
`,be=`# Library updates stay out of your way

When your board needs a newer instrument or turtle library, a small chip appears at the right of the top bar instead of banners that pushed your code down. Press it to see what's new and update in one click.
`,we=`# Instruments only show real readings

The virtual board no longer feeds made-up numbers to the Multimeter, Oscilloscope, IMU and the other instruments. With no program sending data, each one waits and tells you how to feed it, so a reading on screen is always one your program sent.
`,ge=`# See which parts are checked

Every part in the parts catalogue now shows where it came from: Verified parts are checked by Snakie, Community parts are shared by other makers, and parts you made say On this computer. Use the Verified, Community and Mine buttons at the top of the catalogue to narrow the list. Parts that are still missing details show a row of dots and the next thing to add.
`,ye=`# Pick up where you left off

Snakie now reopens everything you had open last time, including files you never saved. If there is nothing to bring back, or you close your last tab, Welcome is there with the blink program and your recent projects, never an empty editor.
`,fe=`# A calmer Plotter

The Plotter only draws what your program prints. On the virtual board it no longer plays a demo after you press Stop: it says Idle and keeps your last numbers on screen.

It also shows as a chip in the console bar as soon as your code calls \`inst.plot\`.
`,ve=`# A Plotter that scrolls

The Plotter now shows the last ten seconds and scrolls as new numbers arrive, so the trace no longer squeezes up as it grows.

- It is the same height as the LED card, so it fits in the console as it opens.
- Undock an instrument, or dock it again, and it keeps its data.
- Chips in the console bar stay the same width as their state changes.
`,ke=`# Readable Problems panel

The Problems list under the editor now uses light text on the dark console in both the light and dark skins, so messages, file locations and the "Why?" link are easy to read.
`,Pe=`# Record this

The Plotter, Multimeter and Oscilloscope each have a Record this button. Press it and the Data logger opens and starts saving that reading to a spreadsheet.

- Press Record this too on another instrument to add it as a column.
- Stop on any card ends the recording. Save spreadsheet is in the Data logger.
- The Data logger has a What to record list if you would rather choose there.
`,Se=`# Set up for students, makers or teachers

Tell Snakie what brings you here on the Welcome tab or in Settings, and Welcome suggests the right next steps. Teachers can bookmark app.snakie.org/?role=student on class Chromebooks so Snakie opens set up for students every time.
`,Te=`# Every Run opens the console

Press Run and the console slides open every time, even if your program never prints anything. Before, a program that only sent numbers to the Plotter or Oscilloscope left the console folded with its instruments hidden.
`,Ie=`# Sign in only when you share

Snakie no longer shows an account button until you are signed in. It asks for a kevsrobots account only when you choose to share, and the sign-in says what will be shared and who will see it. Not now leaves everything as it was.

Run also lights up as the next step the first time you connect a board.
`,Ae=`# Square waves on the Oscilloscope and Plotter

Values that switch between a few fixed levels, like an LED going on and off, now draw as a square wave on the Oscilloscope and the Plotter. Each level is held until the next reading arrives. Smooth signals such as a sensor reading keep their joined-up line.
`,Oe=`# Stop always stops the virtual board

Pressing Run again while a program is running now restarts it, and Stop halts it every time. Before, Run then Stop could leave the program running on the virtual board.
`,xe=`# The virtual board, on purpose

For a class without kit, the virtual board is now a choice you make on purpose:

- **Use the Virtual Board** in the Device menu and on the teacher's Welcome page.
- Add \`board=virtual\` to a class link, and every Run goes there with no question.
- Help explains what it can and can't do.
- \`neopixel\` works on the virtual board, and onboard RGB LEDs glow in your code's colour.
`,De=`# Virtual board on MicroPython 1.29

The virtual board now runs MicroPython 1.29, the latest release, so programs you try without a board behave like a freshly flashed one.
`,Ee=`# Add part button

In Electronics, the green Add part button at the top of the Library opens the parts catalogue, where you can pick parts and add them to your project. New part, for making a part that isn't in the library yet, sits beside the library tools.
`,Ce=`# Board and 3D toggle stays put

In the console's Board tab, the Board / 3D switch now sits top-left in both views, so flipping between them never moves it. In 3D, the Home and 3D glasses buttons sit top-right beside the pop-out.
`,Be=`# Browse parts like a shop window

In the Parts catalogue, rest on a part for a moment (or tap it) to see a preview with the pins you'll wire. Press + Add to collect parts in Your picks at the top, then add them all at once. The chevron opens a new part page with the board, its headline facts and code to get started. Esc steps back one stage.
`,Le=`# Robot build checklist lives in Build

The eight-step "Build a robot" checklist now sits in the Build panel, where you add shapes, joints and servos, so Learn stays focused on lessons.
`,Re=`# Part fixes show up within minutes

When someone adds a photo, a 3-D model or a correction to a part and the parts catalogue accepts it, everyone sees it within a few minutes, for Verified parts too. On the web, part pages now show the back photo and the 3-D model.
`,Me=`# A roomier course builder

Make a course now opens full screen: lessons on the left, the lesson in the middle and a live view of what pupils see on the right.

- Name your course and start from a copy of a Snakie course, a blank one or a zip.
- Write formatted text in place, and add text, code, a quiz or a teacher note with the + between cards.
- Press Try it on a code card to run it, even with no board plugged in.
`,je=`# Finish a part in one go

Pressing Add under "Help finish this part" now opens the answer right there. Pick a model or photo, or paste a link (a GitHub link works), see a preview, then press Send. It works on app.snakie.org as well as the desktop app.
`,We=`# Help finish a part

Some parts are still missing a photo, pin names or a 3-D model, and now you can add them.

- A part's page shows what it still needs, with an Add button for each.
- The Parts catalogue has a "Parts that need you" shelf and a Needs help filter.
- Add a 3-D model from a file, by pointing to one you've found, or by drawing it in BetterCAD.
`,Fe=`# Latest AI models in Ask AI

Ask AI now offers the newest Claude models, with Claude Sonnet 5.5 as the default, plus the current OpenAI and Gemini models. Once you add your key, the model list fills in from the provider, so new models show up as soon as they're released.
`,ze=`# Learn opens full screen

Learn now has room to breathe: pick what you want to learn with the goal chips or search, and carry on where you left off. Teachers see their courses and Make a course first. Start a lesson and it moves to the side, beside your code.
`,He=`# Errors first in Problems

When a Run stops with an error, Problems now lists it at the top, so you can jump straight to the line. If Snakie is set up for students, tips about tidier MicroPython wait until you press Show tips.
`,Ne=`# Send part fixes with GitHub

Under "Help finish this part", Send now signs you in with GitHub the first time and sends what you added straight to the parts catalogue, file and all. No trip to GitHub's website, on app.snakie.org or the desktop app.
`,qe=`# Share a course with your class

Press Share with class in the course builder and sign in with GitHub. Snakie puts the course in a snakie-courses repository on your account and gives you one link for pupils. Share again after changes and the link stays the same.
`,Ge=`# Both header rows labelled

On boards with a two-row header, like the Raspberry Pi Zero 2 W, the outer row stays labelled at the edge. Point at the header to see the inner row's labels too, on a dark band over the board.
`,Ue=`# Zoom into a part's pinout

A part's board view now has zoom out, zoom in and zoom to fit buttons, so you can get close enough to read every pin label. Drag to move around, Ctrl or ⌘ and scroll to zoom, or pinch on a trackpad or touch screen.
`,Ve=`# A calmer lesson list in the course builder

The course builder's lesson list is quieter. A lesson's drag handle, eye and ⋯ menu appear when you point at it, tab to it, or select it. On a tablet or phone, tap a lesson to bring them up.
`,Ye=`# Write lessons by just typing

In the course builder, a lesson is now one page you type straight into. On a new line, type / to add code, a quiz, a teacher note, a challenge or a new step, or press Add in the bar at the top. The formatting bar stays pinned while you scroll, and Show the markdown is in the ⋯ menu.
`,$e=`# Steps are headings in your lesson

In the course builder, a step is now just a heading in the lesson text, so you edit it like any other line. Type / then New step to start one. The step number shows beside it in the margin.
`,Je=`# Libraries

Packages and drivers are now one place called Libraries. It shows what's on your board first, with updates, and Browse all opens a full catalogue like Parts.

- Install onto your board, then Run again. With no board, Snakie installs your picks when you connect.
- A missing import gets an Install and run again fix.
`,Ze=`# More room in the phone top bar

On a phone, the kevsrobots apps button now lives in the ☰ menu, just above Report bug. Run, Reset and the workspace dropdown sit side by side in the top bar without overlapping.
`,Ke=`# Smooth zoom on a part's board view

The zoom in, zoom out and zoom to fit buttons on a part's board view now glide to the new view instead of jumping, so you keep your place on the pinout.
`,Qe=`# Boards in A to Z order

Every board list, in the mini board card, Electronics, the firmware flasher and the part editor, now lists boards alphabetically, so the Pimoroni boards sit together and "Pico 2" comes before "Pico 10".
`,Xe=`# Room for Disconnect on narrow windows

On a narrow window, like a Raspberry Pi's, the board name in the console bar now shortens with … so Disconnect and the instrument buttons always have room. Hover the board name to see it in full.
`,eo=`# Snakie's code editor in lessons

Code cards, starter code and answer code in the course builder now use the same editor as Code: MicroPython colours, autocomplete from your board, hovers, and mistakes underlined as you type, with the same quick fixes.
`,oo=`# Steps come only from headings

In the course builder, pressing Enter after a step's heading now starts an ordinary line instead of an empty new step, and the "Type / for blocks" hint sits on the line you are typing on.
`,to=`# Lesson text reads as paragraphs

Lessons no longer break lines in the middle of a sentence, so the text in the lesson panel flows like normal paragraphs.
`,no=`# Lessons fit small screens

On a small laptop, tablet or phone, a lesson now has more room in the sheet, and pressing Run shows your output in the console with a Back to lesson button to carry on. The status bar makes way too: board status, the MicroPython or CircuitPython switch and Flash firmware are under the new Board button in the side bar.
`,so=`# Blink the onboard LED from blocks

The LED blocks now list **Onboard LED** at the top of their pin menu, so you can blink the light on the board itself with no wiring. Snakie writes the right pin for your board, and the Make a light blink lesson starts on it.
`,ao=`# Part drivers install again

The Drivers button in the code editor can put a part's driver on your board again, like the SG90 servo's servo.py. The desktop app also ships each built-in part's 3-D model again. If a driver file is ever missing, Snakie fetches it from the parts catalogue, and the card tells you what to do instead of showing a file path.
`,ro=`# Parts you can trust and improve

Every part page now shows who made it and who added to it, which boards it works with, and an Improve this part button that lists what you could add. When a part in your project is improved in the catalogue, Snakie asks before updating it when you open the project, and keeps your wiring until you say yes.
`,io=`# About this firmware

The Firmware button in the status bar (Board on small screens) now opens About this firmware:

- Your board's version, build, memory and what it can do.
- Every module and function on it, with one-click imports.
- What differs from a standard MicroPython build, and Copy report.
`,ho=`# Help writing assembler

Inside an asm_thumb function, instructions and registers now have their own colours, hovering one explains it, and mistakes the board would refuse are underlined in plain words, often with a one-click fix.
`,lo=`# Assembler workbench

Press Step through it beside an asm_thumb function to step through it one instruction at a time, in the Asm tab of the console: the registers, the flags, the bytes it reads and how many cycles it takes on a Pico or a Pico 2. Assembler functions now run on the virtual board too.
`,co=`# Flashing a Pico, step by step

- Flash new firmware walks you through five steps for a Pico or Pico 2.
- A connected board is restarted into flashing mode for you: no BOOTSEL to hold.
- On the web, Snakie downloads the right build, checks you picked the board's drive, and reads the new version back at the end.
- Board Finder now fills in the flash dialog.
`,uo=`# Make faster and Time this function

Right-click any function and choose Make faster to see native, viper and assembler side by side, with what each costs and whether your board can run it. Time this function measures it on your board, and the new Timing tab shows before and after.
`,po=`# PIO words explained

The PIO lessons now say what PIO stands for at the start, and words like FIFO, ISR and OSR have a dotted underline: hover over one, or tap it on a phone, to see what it means.
`,mo=`# Every PIO command in one place

The PIO tab has a new Commands view. It lists all 16 PIO commands, grouped by what they do, each with a plain explanation, its arguments and an example. Insert puts the command into your program where your cursor is. You can also find it in the command palette as "PIO commands".
`,_o=`# Learn PIO from zero

Two new courses in Learn, under Exact timing with PIO. PIO from zero goes from blinking an LED to building your own LED strip driver, and LED strips with PIO carries on with colours, DotStars and animation. Challenges check your program's timing for you, say how far off it is, and can show one way to do it.
`,bo="# Help for PIO instructions\n\nInside an `@rp2.asm_pio` function, hover over `wrap_target()`, `set`, `pull` or any other PIO instruction to see what it does, with an example. The editor also suggests instructions and their options as you type, and shows hints for each argument.\n",wo=`# Start from a PIO template

The PIO Commands view now opens with seven programs that already work: blink, square wave, dimming an LED, measuring a pulse, WS2812 and DotStar strips, and serial out. Each one says which lines to change for your pins, speed or colours, and jumps you straight to them.
`,go=`# PIO workbench

Press Step through it beside any PIO program to watch it run one clock cycle at a time, no board needed:

- Your code lights up the line about to run, and a PIO tab in the console shows the FIFOs, registers and pins.
- Every step is explained in a sentence, with a timing diagram you can rewind and measure.
- Try the PIO examples in the command palette.
`,yo=`# Send your project as compiled .mpy

Send project to board (in the command palette, or the Files send arrow) now shows what goes where, and one tick box sends your modules as compiled .mpy: they load faster and use less memory, while main.py and boot.py stay as source.
`,fo=`# Feetech bus servos on a Pico

The STS3215 servo part now comes with a MicroPython library, sts_servo, that Snakie puts on the board for you. Find your servos, move them, read where they are and give each one its own ID through a Waveshare Bus Servo Adapter. Code that imports the computer-only scservo_sdk now gets an offer to install sts_servo instead of a dead end.
`,vo=`# UART pins checked properly

The Code editor no longer underlines UART pins that work, such as \`UART(0, tx=Pin(0), rx=Pin(1))\` on a Raspberry Pi Pico. The pin check now knows what every pin on RP2040 and RP2350 boards can do, and the Pico board views show UART TX and RX beside the pins that have them.
`,ko=`# A calmer Build workspace

Build now shows one next step for your robot instead of a long checklist, with a button that takes you straight there. Open **All steps** to see the whole list. The Build workspace also looks like the rest of Snakie now, with a tool row along the top and the Build panel down the left.
`,Po=Object.assign({"./notes/2026-11-18-code-and-board-light-up.md":r,"./notes/2026-11-19-animate-mode.md":i,"./notes/2026-11-19-get-libraries.md":h,"./notes/2026-11-19-open-in-snakie-shows-code.md":l,"./notes/2026-11-19-part-models-on-the-web.md":d,"./notes/2026-11-19-side-panels-everywhere.md":c,"./notes/2026-11-19-starter-program.md":u,"./notes/2026-11-20-animate-always-ready.md":p,"./notes/2026-11-20-animate-timeline.md":m,"./notes/2026-11-20-electronics-on-a-phone.md":_,"./notes/2026-11-20-hold-a-part.md":b,"./notes/2026-11-20-kevsrobots-apps.md":w,"./notes/2026-11-20-more-boards-to-flash.md":g,"./notes/2026-11-20-pin-a-foot.md":y,"./notes/2026-11-20-render-movie.md":f,"./notes/2026-11-21-bus-servo-models.md":v,"./notes/2026-11-21-circuitpython-simulator.md":k,"./notes/2026-11-21-drivers-in-code.md":P,"./notes/2026-11-21-every-file-in-code.md":S,"./notes/2026-11-21-hover-help-stands-out.md":T,"./notes/2026-11-21-install-connects-your-board.md":I,"./notes/2026-11-21-keyword-completions.md":A,"./notes/2026-11-21-more-room-for-code.md":O,"./notes/2026-11-21-one-drivers-chip.md":x,"./notes/2026-11-21-project-switcher.md":D,"./notes/2026-11-21-share-project.md":E,"./notes/2026-11-21-switch-simulator-language.md":C,"./notes/2026-11-21-whats-new.md":B,"./notes/2026-11-29-quiet-first-minute.md":L,"./notes/2026-11-29-see-the-led-blink.md":R,"./notes/2026-12-01-action-links.md":M,"./notes/2026-12-01-board-above-console.md":j,"./notes/2026-12-01-board-led-timing.md":W,"./notes/2026-12-01-board-sheet.md":F,"./notes/2026-12-01-course-builder.md":z,"./notes/2026-12-01-density.md":H,"./notes/2026-12-01-flash-dialog-matches-theme.md":N,"./notes/2026-12-01-flat-design.md":q,"./notes/2026-12-01-floating-board-phone.md":G,"./notes/2026-12-01-floating-board.md":U,"./notes/2026-12-01-help-follows-dark-mode.md":V,"./notes/2026-12-01-instrument-catalogue.md":Y,"./notes/2026-12-01-led-fade.md":$,"./notes/2026-12-01-lessons-panel.md":J,"./notes/2026-12-01-popped-out-console.md":Z,"./notes/2026-12-01-side-panel-width.md":K,"./notes/2026-12-01-touch-targets.md":Q,"./notes/2026-12-01-virtual-board.md":X,"./notes/2026-12-01-welcome-tab.md":ee,"./notes/2026-12-02-ai-out-of-the-way.md":oe,"./notes/2026-12-02-ask-ai-console-tab.md":te,"./notes/2026-12-02-command-palette.md":ne,"./notes/2026-12-02-community-parts.md":se,"./notes/2026-12-02-console-any-height.md":ae,"./notes/2026-12-02-console-opens-on-output.md":re,"./notes/2026-12-02-console-sheet.md":ie,"./notes/2026-12-02-editor-icons-offline.md":he,"./notes/2026-12-02-errors-in-plain-words.md":le,"./notes/2026-12-02-follow-code.md":de,"./notes/2026-12-02-guided-part-editor.md":ce,"./notes/2026-12-02-help-search.md":ue,"./notes/2026-12-02-hint-quick-fixes.md":pe,"./notes/2026-12-02-instrument-chips.md":me,"./notes/2026-12-02-instruments-keep-data.md":_e,"./notes/2026-12-02-library-updates-chip.md":be,"./notes/2026-12-02-no-demo-readings.md":we,"./notes/2026-12-02-part-tiers.md":ge,"./notes/2026-12-02-pick-up-where-you-left-off.md":ye,"./notes/2026-12-02-plotter-idle.md":fe,"./notes/2026-12-02-plotter-scrolls.md":ve,"./notes/2026-12-02-problems-panel-readable.md":ke,"./notes/2026-12-02-record-this.md":Pe,"./notes/2026-12-02-roles.md":Se,"./notes/2026-12-02-run-opens-instruments.md":Te,"./notes/2026-12-02-sign-in-only-when-sharing.md":Ie,"./notes/2026-12-02-square-wave.md":Ae,"./notes/2026-12-02-stop-virtual-board.md":Oe,"./notes/2026-12-02-virtual-board-for-classes.md":xe,"./notes/2026-12-02-virtual-board-micropython-1-29.md":De,"./notes/2026-12-03-add-part-button.md":Ee,"./notes/2026-12-03-board-3d-toggle-stays-put.md":Ce,"./notes/2026-12-03-browse-parts-like-a-shop.md":Be,"./notes/2026-12-03-build-checklist-in-build.md":Le,"./notes/2026-12-03-catalogue-fixes-live.md":Re,"./notes/2026-12-03-course-builder-full-screen.md":Me,"./notes/2026-12-03-finish-parts-on-the-web.md":je,"./notes/2026-12-03-help-finish-a-part.md":We,"./notes/2026-12-03-latest-ai-models.md":Fe,"./notes/2026-12-03-learn-full-screen.md":ze,"./notes/2026-12-03-problems-errors-first.md":He,"./notes/2026-12-03-send-part-fixes-with-github.md":Ne,"./notes/2026-12-03-share-with-class.md":qe,"./notes/2026-12-03-two-row-header-labels.md":Ge,"./notes/2026-12-03-zoom-part-board.md":Ue,"./notes/2026-12-04-calmer-course-builder.md":Ve,"./notes/2026-12-04-lesson-slash-menu.md":Ye,"./notes/2026-12-04-lesson-steps-headings.md":$e,"./notes/2026-12-04-libraries.md":Je,"./notes/2026-12-04-phone-top-bar-room.md":Ze,"./notes/2026-12-04-smooth-part-zoom.md":Ke,"./notes/2026-12-05-boards-in-abc-order.md":Qe,"./notes/2026-12-05-console-bar-narrow.md":Xe,"./notes/2026-12-05-lesson-code-editor.md":eo,"./notes/2026-12-05-lesson-steps-from-headings.md":oo,"./notes/2026-12-05-lesson-text-flows.md":to,"./notes/2026-12-05-lessons-small-screens.md":no,"./notes/2026-12-05-onboard-led-blocks.md":so,"./notes/2026-12-05-part-drivers-install-again.md":ao,"./notes/2026-12-05-shared-parts-catalogue.md":ro,"./notes/2026-12-09-about-this-firmware.md":io,"./notes/2026-12-09-assembler-help.md":ho,"./notes/2026-12-09-assembler-workbench.md":lo,"./notes/2026-12-09-flash-fetches-firmware.md":co,"./notes/2026-12-09-make-faster.md":uo,"./notes/2026-12-09-pio-abbreviations.md":po,"./notes/2026-12-09-pio-commands.md":mo,"./notes/2026-12-09-pio-courses.md":_o,"./notes/2026-12-09-pio-help.md":bo,"./notes/2026-12-09-pio-templates.md":wo,"./notes/2026-12-09-pio-workbench.md":go,"./notes/2026-12-09-send-compiled.md":yo,"./notes/2026-12-12-bus-servo-library.md":fo,"./notes/2026-12-12-uart-pin-check.md":vo,"./notes/2026-12-13-build-next-step.md":ko}),So=/^(\d{4}-\d{2}-\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*$/;function To(s,e){const o=So.exec(s)?.[1],t=/^#\s+(.+?)\s*\n([\s\S]*)$/.exec(e.replace(/\r\n/g,`
`).trimStart()+`
`);return!o||!t?null:{id:s,date:o,title:t[1],body:t[2].trim()}}function Io(s){return Object.entries(s).map(([e,o])=>To(e.replace(/^.*\//,"").replace(/\.md$/,""),o)).filter(e=>e!==null).sort((e,o)=>e.id<o.id?1:e.id>o.id?-1:0)}const Oo=Io(Po);function xo(s){const e=[];for(const o of s){const t=e[e.length-1];t?.date===o.date?t.notes.push(o):e.push({date:o.date,notes:[o]})}return e}const Ao=["January","February","March","April","May","June","July","August","September","October","November","December"];function Do(s){const[e,o,t]=s.split("-").map(Number);return`${t} ${Ao[(o||1)-1]} ${e}`}function Eo(s){const e=[];for(const o of s.split(/\n\s*\n/)){const t=o.split(`
`).map(n=>n.trim()).filter(Boolean);if(t.length)if(t[0].startsWith("- ")){const n=[];for(const a of t)a.startsWith("- ")?n.push(a.slice(2).trim()):n.length&&(n[n.length-1]+=" "+a);e.push({kind:"ul",items:n})}else e.push({kind:"p",text:t.join(" ")})}return e}function Co(s){const e=[],o=/\*\*(.+?)\*\*|`([^`]+)`/g;let t=0;for(let n=o.exec(s);n;n=o.exec(s))n.index>t&&e.push({kind:"text",text:s.slice(t,n.index)}),e.push(n[1]!==void 0?{kind:"strong",text:n[1]}:{kind:"code",text:n[2]}),t=n.index+n[0].length;return t<s.length&&e.push({kind:"text",text:s.slice(t)}),e}export{Oo as N,Eo as a,xo as b,Do as d,Co as s};

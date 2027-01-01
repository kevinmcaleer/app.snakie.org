const i=`# The code and the board light up together

Point at a pin's name in your code and that pin glows on the mini board. Click a pin on the board and the editor jumps to the line that sets it up.
`,r=`# Animate your robot

Build has a new **Animate** mode. Drag the robot to pose it, or turn one joint with its ring.

- Mirror a pose from one side to the other as you go.
- Press **Save pose** to keep it on the pose shelf, then press a thumbnail to go back to it.
`,h=`# Get libraries and On this board

The Packages panel has two clearer tabs. **Get libraries** is everything you can add to your board. **On this board** shows what's already there and how full the board is.
`,d=`# Open in Snakie shows the code

Opening code from a kevsrobots lesson now always takes you to the code, even if you were last working in Electronics or Build.
`,l=`# Real 3-D parts in the browser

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
`,B="# Python keywords autocomplete\n\nStart typing a keyword like `fro` or `imp` and Snakie offers `from` or `import`. Keywords only appear where they make sense, such as `elif` after an `if`.\n",A=`# More room for your code

The "MICROPYTHON" bar above the editor is gone, so your code gets that line back. The status bar still says which Python you're using.
`,D=`# One place for missing drivers and libraries

The **Drivers** chip beside your file tabs now covers everything your parts need: drivers, board libraries and missing imports. It shows for blocks programs too, so nothing pushes your code or canvas down any more.
`,x=`# Projects in the top bar

Your project's name now sits next to the logo. Click it to see where it's saved and what's in it, or to start a new project, open a recent one or close it.

- Work not saved to a folder yet says "not saved", with a button to save it as a project.
- New project sets up the folders for you, from just code to a full robot.
`,C=`# Share your project

Choose **Share project…** in the project menu to put a project on kevsrobots in one go: the wiring, the parts list, your robot model and a cover picture of it. If you don't have a kevsrobots page for it yet, Snakie makes one for you to write up. The same sheet opens BetterCAD and links your code on GitHub.
`,E="# Switch the simulator to CircuitPython\n\nTap **MicroPython** in the status bar and choose **CircuitPython**. The simulator then runs CircuitPython code (`board`, `digitalio` and friends), and the help and code suggestions switch with it. On a real board, the same menu offers to put the other Python on it.\n",j=`# What's new

After an update, a short note lists the new features. Open **What's new** from the Help panel or the Help menu to read them all again.
`,O=`# A calmer first open

The first time you open Snakie, it's just your starter code and a glowing Run button. Tips start with the basics, and extras like the Plotter appear when your program needs them.
`,R=`# See the LED blink

When you run a program that switches the board's LED on the simulated board, the board view now zooms in on the LED and lights it up in time with your code. On a phone, the floating board pops up while the program runs. Move the board view, or press Stop, to go back to the usual view.
`,F=`# Links that do things

Links in the Welcome tab and in lessons can now open an example, connect your board, open a lesson or show the instruments with one press. Look for the green links.
`,L=`# Floating board keeps clear of the console

The floating board now stays over your code and shrinks on shorter screens instead of covering the console, and the console's tabs and buttons start from the left so none of them sit under it.
`,M=`# Blinking LEDs keep time

On the virtual board, the LED in the board view now changes the moment your program switches it, so a half-second blink really blinks twice a second.
`,z=`# Big board view under your code

The floating board's open-full button now shows the whole board in a Board tab beside Console and Problems, so your code stays in view above it. Drag the console's edge to make it bigger, and pick Console to go back to the floating card.
`,H=`# Make your own course

Teachers can build a course in Learn, under For teachers: lessons with quizzes and teacher notes, and a green flag that sets how far pupils can see.

- Preview as pupil shows exactly what your class gets.
- Publish gives a class link and QR code, or a zip for a shared drive.
- Pupils open a zip from Learn with Open a course from a zip.
`,W=`# Comfortable or compact

Pick how roomy Snakie feels in Settings, Appearance, Density (or View, Density on the desktop). Comfortable gives bigger buttons, tabs and labels for touch screens and classrooms; compact fits more code on screen. Everything works the same in both.
`,G=`# Flash firmware matches your theme

The Flash firmware window now follows the light or dark skin like the rest of Snakie, instead of always being dark blue. The runtime you picked is the highlighted chip, links are green, and error and success messages are easier to read.
`,N=`# A calmer, flatter Snakie

Snakie keeps its warm look but drops the shine: buttons, tabs and instruments are flat, green now always means "you can press this", and amber only shows up for warnings. The code editor is a plain cream sheet; the ruled lines are still in Settings, Editor if you like them.
`,q=`# Floating board on phones

The floating board on a phone now has the same buttons as on a computer. You can drag it to another corner, shrink it to a small chip that still shows the LED, switch to 3D, or open the full board.
`,U=`# Floating board and instrument rail

On a wider screen the board now floats over your code, like on a phone.

- Drag it to any corner, shrink it to a chip that still shows the LED, or close it and bring it back with the Board button by Find.
- It moves out of the way when you type on a line underneath it.
- Instruments sit in a slim icon bar on the right; click one to open it.
`,Y=`# Help follows dark mode

The Help library now matches the rest of Snakie in both the light and dark looks, instead of staying parchment. Find and replace, the Part editor and the instruments in the dock are flat too.
`,J=`# Instrument catalogue

Every instrument now has its own card with a picture, what it does and what it needs. Open it from All instruments at the bottom of the instrument bar, or Browse all instruments in the dock.

- Search by name or by part, like "servo" or "BME280".
- Instruments that fit your code come first, with the reason.
- Each card says whether it works on the simulator or needs a real board.
`,V=`# The board LED fades with PWM

On the virtual board, the LED in the board view now glows as brightly as your PWM duty, so the fade example fades instead of just staying on. Plain on and off still light it fully.
`,$=`# Lessons in short steps

Lessons in Learn now show one step at a time in a wider panel, with a big Next button and a bar that shows how far you've got.

- Lessons can include quick quizzes that tell you straight away if you're right.
- Code in a lesson has Put in editor and Run this buttons.
- Teachers can show their notes from the lesson menu.
- On a phone, the lesson is the first tab of the bottom sheet.
`,X=`# Popped-out console shows your output

Popping the console out into its own window now brings your earlier output and the prompt with it, even while instruments are streaming data, so you can carry on typing straight away.
`,Q=`# Side panels match

Files, Packages, Report bug, Learn and Help now all open at the same width. Drag the edge of any of them to change it for all of them, and Snakie remembers it, in Electronics and Build too.
`,Z=`# Easier to tap on phones and tablets

Buttons, tabs and menus now answer a fingertip even where they are drawn small, the board's zoom buttons stay showing on a touch screen, and the floating board steps aside while the side drawer is open.
`,K=`# Real board or virtual board, your choice

Press Run with no board plugged in and Snakie asks: try again, search for a board, or use the virtual board. It never switches by itself.

- A dashed blue Virtual badge shows while you're on the virtual board. Click it to connect a real board.
- A class link ending in ?board=virtual opens straight onto it.
`,ee=`# Welcome tab

When you open Snakie for the first time, a Welcome tab sits beside your first program. Press Run the blink program to make the board's LED blink in one click, then pick what to try next. Close it like any tab, and bring it back from Help, Welcome.
`,te=`# AI when you ask for it

The Chat button is gone, so AI stays out of the way until you want it:

- Press Ctrl+I (⌘I on a Mac), or open the command palette and type "ask ai".
- Ask AI now works in the browser too, with your own Claude, ChatGPT or Gemini key. Set it up in Settings, under AI.
- Teachers can switch AI help off for a course in Course settings. AI is hidden for students.
`,oe=`# Ask AI moves into the console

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
`,ie=`# The console opens when your program talks

Snakie now starts with the console folded down to its bar, so your code has the screen. The first time a program you run prints something, the console slides up to show it. Pull it back down any time and it stays out of the way.
`,re=`# The console slides up over your code

On a laptop or Chromebook the console is now a dark sheet over the code, like on a phone. Drag its bar or tap the grip to pull it up, down or out of the way, and your last line of code always stays in view. In the Board tab, the Board and 3D switch now shares a row with the board picker, so the board gets more room.
`,he="# Editor icons work offline\n\nThe little arrows beside `for` and `if` lines (click one to fold the block away) and the quick-fix bulb now always draw properly in the web app, even when your classroom loses its internet connection.\n",de=`# Errors in plain words

When your program stops with an error, a card under the console now says what went wrong and what to try. For a typo, one button fixes it, and the line is marked in the editor until you run again. Right-click the console to bring the card back.
`,le=`# Instruments that follow your code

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
`,Be=`# Square waves on the Oscilloscope and Plotter

Values that switch between a few fixed levels, like an LED going on and off, now draw as a square wave on the Oscilloscope and the Plotter. Each level is held until the next reading arrives. Smooth signals such as a sensor reading keep their joined-up line.
`,Ae=`# Stop always stops the virtual board

Pressing Run again while a program is running now restarts it, and Stop halts it every time. Before, Run then Stop could leave the program running on the virtual board.
`,De=`# The virtual board, on purpose

For a class without kit, the virtual board is now a choice you make on purpose:

- **Use the Virtual Board** in the Device menu and on the teacher's Welcome page.
- Add \`board=virtual\` to a class link, and every Run goes there with no question.
- Help explains what it can and can't do.
- \`neopixel\` works on the virtual board, and onboard RGB LEDs glow in your code's colour.
`,xe=`# Virtual board on MicroPython 1.29

The virtual board now runs MicroPython 1.29, the latest release, so programs you try without a board behave like a freshly flashed one.
`,Ce=`# Add part button

In Electronics, the green Add part button at the top of the Library opens the parts catalogue, where you can pick parts and add them to your project. New part, for making a part that isn't in the library yet, sits beside the library tools.
`,Ee=`# Board and 3D toggle stays put

In the console's Board tab, the Board / 3D switch now sits top-left in both views, so flipping between them never moves it. In 3D, the Home and 3D glasses buttons sit top-right beside the pop-out.
`,je=`# Browse parts like a shop window

In the Parts catalogue, rest on a part for a moment (or tap it) to see a preview with the pins you'll wire. Press + Add to collect parts in Your picks at the top, then add them all at once. The chevron opens a new part page with the board, its headline facts and code to get started. Esc steps back one stage.
`,Oe=`# Robot build checklist lives in Build

The eight-step "Build a robot" checklist now sits in the Build panel, where you add shapes, joints and servos, so Learn stays focused on lessons.
`,Re=`# Part fixes show up within minutes

When someone adds a photo, a 3-D model or a correction to a part and the parts catalogue accepts it, everyone sees it within a few minutes, for Verified parts too. On the web, part pages now show the back photo and the 3-D model.
`,Fe=`# A roomier course builder

Make a course now opens full screen: lessons on the left, the lesson in the middle and a live view of what pupils see on the right.

- Name your course and start from a copy of a Snakie course, a blank one or a zip.
- Write formatted text in place, and add text, code, a quiz or a teacher note with the + between cards.
- Press Try it on a code card to run it, even with no board plugged in.
`,Le=`# Finish a part in one go

Pressing Add under "Help finish this part" now opens the answer right there. Pick a model or photo, or paste a link (a GitHub link works), see a preview, then press Send. It works on app.snakie.org as well as the desktop app.
`,Me=`# Help finish a part

Some parts are still missing a photo, pin names or a 3-D model, and now you can add them.

- A part's page shows what it still needs, with an Add button for each.
- The Parts catalogue has a "Parts that need you" shelf and a Needs help filter.
- Add a 3-D model from a file, by pointing to one you've found, or by drawing it in BetterCAD.
`,ze=`# Latest AI models in Ask AI

Ask AI now offers the newest Claude models, with Claude Sonnet 5.5 as the default, plus the current OpenAI and Gemini models. Once you add your key, the model list fills in from the provider, so new models show up as soon as they're released.
`,He=`# Learn opens full screen

Learn now has room to breathe: pick what you want to learn with the goal chips or search, and carry on where you left off. Teachers see their courses and Make a course first. Start a lesson and it moves to the side, beside your code.
`,We=`# Errors first in Problems

When a Run stops with an error, Problems now lists it at the top, so you can jump straight to the line. If Snakie is set up for students, tips about tidier MicroPython wait until you press Show tips.
`,Ge=`# Send part fixes with GitHub

Under "Help finish this part", Send now signs you in with GitHub the first time and sends what you added straight to the parts catalogue, file and all. No trip to GitHub's website, on app.snakie.org or the desktop app.
`,Ne=`# Share a course with your class

Press Share with class in the course builder and sign in with GitHub. Snakie puts the course in a snakie-courses repository on your account and gives you one link for pupils. Share again after changes and the link stays the same.
`,qe=`# Both header rows labelled

On boards with a two-row header, like the Raspberry Pi Zero 2 W, the outer row stays labelled at the edge. Point at the header to see the inner row's labels too, on a dark band over the board.
`,Ue=`# Zoom into a part's pinout

A part's board view now has zoom out, zoom in and zoom to fit buttons, so you can get close enough to read every pin label. Drag to move around, Ctrl or ⌘ and scroll to zoom, or pinch on a trackpad or touch screen.
`,Ye=`# A calmer lesson list in the course builder

The course builder's lesson list is quieter. A lesson's drag handle, eye and ⋯ menu appear when you point at it, tab to it, or select it. On a tablet or phone, tap a lesson to bring them up.
`,Je=`# Write lessons by just typing

In the course builder, a lesson is now one page you type straight into. On a new line, type / to add code, a quiz, a teacher note, a challenge or a new step, or press Add in the bar at the top. The formatting bar stays pinned while you scroll, and Show the markdown is in the ⋯ menu.
`,Ve=`# Steps are headings in your lesson

In the course builder, a step is now just a heading in the lesson text, so you edit it like any other line. Type / then New step to start one. The step number shows beside it in the margin.
`,$e=`# Libraries

Packages and drivers are now one place called Libraries. It shows what's on your board first, with updates, and Browse all opens a full catalogue like Parts.

- Install onto your board, then Run again. With no board, Snakie installs your picks when you connect.
- A missing import gets an Install and run again fix.
`,Xe=`# More room in the phone top bar

On a phone, the kevsrobots apps button now lives in the ☰ menu, just above Report bug. Run, Reset and the workspace dropdown sit side by side in the top bar without overlapping.
`,Qe=`# Smooth zoom on a part's board view

The zoom in, zoom out and zoom to fit buttons on a part's board view now glide to the new view instead of jumping, so you keep your place on the pinout.
`,Ze=`# Boards in A to Z order

Every board list, in the mini board card, Electronics, the firmware flasher and the part editor, now lists boards alphabetically, so the Pimoroni boards sit together and "Pico 2" comes before "Pico 10".
`,Ke=`# Room for Disconnect on narrow windows

On a narrow window, like a Raspberry Pi's, the board name in the console bar now shortens with … so Disconnect and the instrument buttons always have room. Hover the board name to see it in full.
`,et=`# Snakie's code editor in lessons

Code cards, starter code and answer code in the course builder now use the same editor as Code: MicroPython colours, autocomplete from your board, hovers, and mistakes underlined as you type, with the same quick fixes.
`,tt=`# Steps come only from headings

In the course builder, pressing Enter after a step's heading now starts an ordinary line instead of an empty new step, and the "Type / for blocks" hint sits on the line you are typing on.
`,ot=`# Lesson text reads as paragraphs

Lessons no longer break lines in the middle of a sentence, so the text in the lesson panel flows like normal paragraphs.
`,nt=`# Lessons fit small screens

On a small laptop, tablet or phone, a lesson now has more room in the sheet, and pressing Run shows your output in the console with a Back to lesson button to carry on. The status bar makes way too: board status, the MicroPython or CircuitPython switch and Flash firmware are under the new Board button in the side bar.
`,st=`# Blink the onboard LED from blocks

The LED blocks now list **Onboard LED** at the top of their pin menu, so you can blink the light on the board itself with no wiring. Snakie writes the right pin for your board, and the Make a light blink lesson starts on it.
`,at=`# Part drivers install again

The Drivers button in the code editor can put a part's driver on your board again, like the SG90 servo's servo.py. The desktop app also ships each built-in part's 3-D model again. If a driver file is ever missing, Snakie fetches it from the parts catalogue, and the card tells you what to do instead of showing a file path.
`,it=`# Parts you can trust and improve

Every part page now shows who made it and who added to it, which boards it works with, and an Improve this part button that lists what you could add. When a part in your project is improved in the catalogue, Snakie asks before updating it when you open the project, and keeps your wiring until you say yes.
`,rt=`# About this firmware

The Firmware button in the status bar (Board on small screens) now opens About this firmware:

- Your board's version, build, memory and what it can do.
- Every module and function on it, with one-click imports.
- What differs from a standard MicroPython build, and Copy report.
`,ht=`# Help writing assembler

Inside an asm_thumb function, instructions and registers now have their own colours, hovering one explains it, and mistakes the board would refuse are underlined in plain words, often with a one-click fix.
`,dt=`# Assembler workbench

Press Step through it beside an asm_thumb function to step through it one instruction at a time, in the Asm tab of the console: the registers, the flags, the bytes it reads and how many cycles it takes on a Pico or a Pico 2. Assembler functions now run on the virtual board too.
`,lt=`# Flashing a Pico, step by step

- Flash new firmware walks you through five steps for a Pico or Pico 2.
- A connected board is restarted into flashing mode for you: no BOOTSEL to hold.
- On the web, Snakie downloads the right build, checks you picked the board's drive, and reads the new version back at the end.
- Board Finder now fills in the flash dialog.
`,ct=`# Make faster and Time this function

Right-click any function and choose Make faster to see native, viper and assembler side by side, with what each costs and whether your board can run it. Time this function measures it on your board, and the new Timing tab shows before and after.
`,ut=`# PIO words explained

The PIO lessons now say what PIO stands for at the start, and words like FIFO, ISR and OSR have a dotted underline: hover over one, or tap it on a phone, to see what it means.
`,pt=`# Every PIO command in one place

The PIO tab has a new Commands view. It lists all 16 PIO commands, grouped by what they do, each with a plain explanation, its arguments and an example. Insert puts the command into your program where your cursor is. You can also find it in the command palette as "PIO commands".
`,mt=`# Learn PIO from zero

Two new courses in Learn, under Exact timing with PIO. PIO from zero goes from blinking an LED to building your own LED strip driver, and LED strips with PIO carries on with colours, DotStars and animation. Challenges check your program's timing for you, say how far off it is, and can show one way to do it.
`,_t="# Help for PIO instructions\n\nInside an `@rp2.asm_pio` function, hover over `wrap_target()`, `set`, `pull` or any other PIO instruction to see what it does, with an example. The editor also suggests instructions and their options as you type, and shows hints for each argument.\n",bt=`# Start from a PIO template

The PIO Commands view now opens with seven programs that already work: blink, square wave, dimming an LED, measuring a pulse, WS2812 and DotStar strips, and serial out. Each one says which lines to change for your pins, speed or colours, and jumps you straight to them.
`,wt=`# PIO workbench

Press Step through it beside any PIO program to watch it run one clock cycle at a time, no board needed:

- Your code lights up the line about to run, and a PIO tab in the console shows the FIFOs, registers and pins.
- Every step is explained in a sentence, with a timing diagram you can rewind and measure.
- Try the PIO examples in the command palette.
`,gt=`# Send your project as compiled .mpy

Send project to board (in the command palette, or the Files send arrow) now shows what goes where, and one tick box sends your modules as compiled .mpy: they load faster and use less memory, while main.py and boot.py stay as source.
`,yt=`# Feetech bus servos on a Pico

The STS3215 servo part now comes with a MicroPython library, sts_servo, that Snakie puts on the board for you. Find your servos, move them, read where they are and give each one its own ID through a Waveshare Bus Servo Adapter. Code that imports the computer-only scservo_sdk now gets an offer to install sts_servo instead of a dead end.
`,ft=`# UART pins checked properly

The Code editor no longer underlines UART pins that work, such as \`UART(0, tx=Pin(0), rx=Pin(1))\` on a Raspberry Pi Pico. The pin check now knows what every pin on RP2040 and RP2350 boards can do, and the Pico board views show UART TX and RX beside the pins that have them.
`,vt=`# A calmer Build workspace

Build now shows one next step for your robot instead of a long checklist, with a button that takes you straight there. Open **All steps** to see the whole list. The Build workspace also looks like the rest of Snakie now, with a tool row along the top and the Build panel down the left.
`,kt=`# Flash CircuitPython from the Board Finder

Boards that also run CircuitPython now have a **Flash CircuitPython** button beside Flash MicroPython in the Board Finder. It opens the flasher on CircuitPython with that board's own build already chosen, in the web app too.
`,Pt=`# Open a project from GitHub

Choose **Open from GitHub…** in the project menu and paste a link. You get your own copy to change and run.

- **Get latest** brings in new changes without touching yours.
- **Send changes** puts yours back on GitHub, or suggests them to the owner.
- **Share a link** opens the whole project in Snakie for anyone.
`,St=`# Desktop app updates as often as the web

The desktop app now gets a new version every time Snakie changes, just like app.snakie.org. When one is ready, Snakie offers it in the status bar: press Download, then Restart.
`,Tt=`# Find and replace on the web

Find (the Find button above the editor, or Ctrl+F / Cmd+F) now works in the browser too. It opens a small panel over the top right of the editor where you can find, step through and replace text.
`,It=`# Clearer LED labels on the Arduino Nano ESP32

The names of the board's RGB, built-in and power LEDs now sit above the board instead of on top of its photo, so you can read which pins they use. You'll see it in the board view and in Electronics.
`,Bt=`# One sign-in for GitHub

Connect GitHub to your kevsrobots account once, from the account menu or the first time you send something. After that, signing in to kevsrobots is all you need to send code, part fixes and courses, on any computer.
`,At=`# Mistakes underlined as you type, on the web

The web app now checks your Python as you type, like the desktop app. Mistakes such as a misspelled name or an unused import get a wavy underline and show in the Problems tab, and many have a one-click fix in the lightbulb.
`,Dt="# Blocks understand more of your Python\n\nIn Blocks, `sleep(1)` now shows as a wait block when your program starts with `from time import sleep`. Programs that use button interrupts and timers also keep their function names when you edit them with blocks, and text that runs over several lines stays exactly as you wrote it.\n",xt=`# Sign in from the top bar

The person icon at the top right signs you in with your kevsrobots account, on the desktop and on the web. Once you're in, its menu connects GitHub too. Snakie still works without an account, and the icon stays hidden when Snakie is set up for students.
`,Ct=`# Pin circles that don't overlap

In Electronics, the circles on a board's pins are now sized to fit the space between them, so each pin stands on its own and it's easier to see which one you're wiring.
`,Et=`# Add a missing import in one press

When your code needs an import for one of your parts, the chip beside Find shows the exact line and an Add import button. If you write \`import Servo\` by mistake, Snakie spots it and puts in the right line for you. Libraries also keep installing when GitHub limits downloads.
`,jt=`# Adjust the crop on a part photo

Cropping a part photo now works like other photo tools. Drag the handles on the sides and corners to frame the board, with the rest of the photo faded, then press Use this crop. Press Crop to the board again any time to change it: the whole photo comes back with your frame on it, and any pins you have placed stay on their pads.
`,Ot=`# Let AI draft a part

If you have set up Ask AI with your own key, the Photo step of the part editor now offers Let AI draft it. It reads the labels on your photo and suggests the pins, sockets, name and description. Each step it filled in is marked Check until you say it looks right.
`,Rt=`# A 3D board from your drawing

Give a part a size and Snakie makes a basic 3D board for it, with its rounded corners, mounting holes, pins, sockets and photo. See it and change the thickness in the part editor's 3D tab, then use it in Build. Your own model takes over whenever you add one.
`,Ft=`# Blocks leaves your functions alone

Opening a program in Blocks no longer adds "Describe this function..." to functions that don't have a description. Function blocks you drag in from the drawer still start with it, ready for you to fill in.
`,Lt=`# Bring 3MF files into Build

Printed part in Build now takes 3MF files as well as STL. Each object in the file gets its own card on the parts shelf, under the name it has in the file.
`,Mt=`# Bus servos move the robot in Build

Bus servos such as the STS3215 now connect to a joint in Build by their ID, with no wire to the board needed. Run code that moves them, on your board or the virtual board, and the robot in Build follows. Set each servo's ID in the Servos list.
`,zt=`# Drop a part on to another part

In Build, drag a part from the shelf on to a part that is already on the robot and it joins on right there. A panel then asks how it moves: Fixed, Hinge, Wheel or Slider. Drop it on the ground to leave it beside the robot.
`,Ht=`# Named tools and a shorter guide in Build

Build's tools now say what they are: Select, Resize, Move, Pose, Join and Measure. Add part gathers parts from Electronics, printed parts and simple shapes in one menu. The guide is down to seven steps and follows the parts shelf.
`,Wt=`# Parts shelf in Build

Your project's parts now wait on a shelf along the bottom of Build, each with a picture. Drag one into the space to put it where you let go, or press it to place it beside the base. The first part you place becomes the base, and parts keep the names you gave them in Electronics.
`,Gt=`# Rename a part where it sits in Build

In Build, double-click a part's name in the Components list and type a new one. Press Enter to keep it or Escape to leave it as it was. Rename in the right-click menu does the same.
`,Nt=`# Select several parts in Build and delete them together

In Build, hold Ctrl (Cmd on a Mac) or Shift and press parts on the shelf or in the Components list to select several, then press Delete. Right-click a shelf card for a menu to place it, take it off the robot, select all printed parts or delete.
`,qt=`# Drop a part on a servo to make it move

In Build, drag a part on to a servo and it goes on the servo's shaft as a hinge with the right range, and the servo is connected to it, ready to pose or run code. Printed parts now wait on the parts shelf too: press + Printed part to bring in an STL, then drag it into place.
`,Ut=`# Build tools float beside your robot

In Build, Select, Resize, Move, Pose, Join, Measure, undo and redo now float over the top left of the 3D space.

- The parts shelf is a dark sheet: drag its bar to resize or fold it.
- + Add part is the one place to add a part, printed parts included.
- Open a robot, Export URDF and Send to BetterCAD share an Import / Export menu.
`,Yt=`# Parts snap to holes

In Build, drag a part from the parts shelf over a hole in another part and it snaps to the hole. It also sits flat on whichever face you drop it on. A printed part dropped on a servo is lined up by its own hole, so the shaft goes through the hole.
`,Jt=`# A plate of printed parts comes in as separate parts

Bring a 3D file into Build that holds several parts laid out side by side, and each part gets its own card on the parts shelf, with a picture of its shape. Drag them in one at a time and join them like any other part. A printed part now lands where you drop it, wherever its file had it.
`,Vt=`# Build starts with your parts

The demo arm and the grey starter block are gone from Build. A new robot is an empty space, and the first part you add, such as your board, becomes the base that everything else joins on to.
`,$t=`# Choose your home view

In **Build**, turn the robot how you like it, open the menu under the navigation cube and pick **Set as home view**. The Home button, and opening the project again, now go there. **Reset home view** brings back the standard corner view.

Point at the cube and there's a **Zoom to fit** button at its bottom left. Perspective, Orthographic and 3-D glasses are in the cube's menu too.
`,Xt=`# Change a joint after you make it

Open a joint in Build and you can now change the part that moves, the part it is joined to, and the point on each one. The panel sits at the side at full size, so nothing covers the robot.

- **Swap round** makes the other part the one that moves
- **Try it** runs the joint through its travel
- **Held with** notes the screws, saved with the robot
`,Qt=`# Rename a part where it sits in Electronics

In Electronics, double-click a part's name in the Browser's Components list and type a new one. Press Enter to keep it or Escape to leave it as it was, the same as in Build.
`,Zt=`# A bigger eraser for part photos

Erase a leftover patch now has an Eraser size slider. Slide it up for a round eraser, then tap a mounting hole to clear it in one go or drag around a rounded corner. Each stroke is one Undo.
`,Kt=`# Exploded view follows your joints

In Build, the exploded view now takes your robot apart the way it goes together. Each part slides straight off the face it's joined to, and brings along whatever is joined to it.
`,eo=`# The first run moves your robot

The first time you ran a program after connecting a board, its first servo move or sensor reading could be missed, so the robot in Build stayed still until you ran it again. The first run now counts.
`,to=`# Make a part in five steps

Making a part now walks you through Photo, Pins, Sockets, Details and Share.

- Say what the pins look like, such as round hole or flat pad.
- Add a row of pins by tapping the first and last one.
- Add sockets such as Qwiic or Grove by tapping where they are.
- On a touch screen, a magnifier follows a pin you drag, and two fingers zoom.
`,oo=`# Hide parts in Build

Each part in Build's Components list has an eye. Click it to hide that part so you can see and click what is behind it, and click again to bring it back. Shift+click hides the part and everything beneath it. The same choices are in the right-click menu, with Show all. Hiding only changes the view, never the robot.
`,no=`# Join parts at the middle of an open face

When you join two parts in Build, you can now pick the middle, sides and corners of a face even where there is nothing there, such as the bottom middle of a hollow head. Point at the face's edge, then move to the point you want; its name shows beside the cursor. On a touch screen, tap the face, then tap the point.
`,so=`# Joined parts stay together in Build

Parts you connect with Join now move as one when you drag them with Move. The Components list shows an open link beside any part that isn't joined yet: press it to join the part to another.
`,ao=`# Part names on a line

Open a joint in Build and each part's name now sits beside the robot, with a thin line to the part it names. The names keep clear of the robot and each other as you zoom and turn, so you can still see a small robot when you zoom out.
`,io=`# Joints take their part's new name

Rename a part in Build and the joint that moves it is renamed to match, so the servo's joint list, the joint panel and your poses all show the new name. Servo connections and poses keep working. A joint name you typed yourself is left alone, and robots renamed earlier are brought up to date when you open them.
`,ro=`# Joints land where you put them

In **Build**, a new joint now goes exactly where you picked, even when two parts have nearly the same name, such as a servo called **right foot** and a printed **Right_Foot**. Joining one no longer moves the other.
`,ho=`# Libraries for more parts

Six more catalogue parts now come with a library Snakie can install for you: the PCA9685 servo board, MX1508 motor driver, RCWL-1601 distance sensor, Grove buzzer, BNO055 motion sensor and Waveshare bus servo adapter. Put one in your project and press **Install libraries**. In the browser, Community parts can now install their own libraries too.
`,lo=`# Sockets at their real size

Cropping a part photo no longer shrinks the board's size, so Qwiic, Grove and other sockets are drawn life-size against the photo again. For a part you cropped earlier today, type the board's real width under Size in millimetres on the Photo step.
`,co=`# Part colours change as you pick them

In **Build**, a part now takes its new colour while you drag around the colour picker, without the view flickering. The blue selection tint steps aside so you can see the real colour.
`,uo=`# Rulers in the part editor

The part editor now shows millimetre rulers along the left and bottom edges of the board, with the board's full width and height at the ends. If the numbers don't match your real board, type its width under Size in millimetres on the Photo step.
`,po=`# Millimetres in the part editor

When you select the photo, a shape, a label or an outline point in the part editor, its position and size now show in millimetres to one decimal place, measured from the top left of the board, instead of long fractions. The board's corner radius is one slider in millimetres too.
`,mo=`# Publish to GitHub from the web

Put your whole project on GitHub without leaving the browser. Open the project menu, choose Publish to GitHub and pick a name. Snakie leaves out files that hold passwords, gives you a link that opens the project in Snakie, and lets you send later changes from the Files panel.
`,_o=`# Save your own parts on the web

Parts you make in the part editor on app.snakie.org now save. They are kept in your browser under My Parts, ready to place in Electronics next time you visit.
`,bo=`# Send your robot to BetterCAD
Press Send to BetterCAD in Build, or in Share project, and your robot opens in BetterCAD with every part as its own component, in place and with its joints. Your board and servos come in see-through, so you can design the printed parts around them. When you're done, export a URDF there, unzip it and open it in Build.
`,wo=`# Share a part with the community

Made a part others could use? In the part editor, under the checklist, tick that the photo can be shared and press Share. Snakie sends it to the parts catalogue under your GitHub name and tells you when it is in.
`,go=`# Check on a shared part, and edit the back properly

After you share a part you can close the editor: the check runs on GitHub. Open the part again and its Share step shows how it went, and a part that is already in the catalogue can share an update.

On the back view, mounting holes now land where you tap and drag the way your finger moves.
`,yo=`# Shortcuts in tooltips

Hover over a button to see its keyboard shortcut, such as Save or Undo. The search box at the top now says what it searches instead of showing its keys.
`,fo=`# GitHub has its own panel

**Send changes**, **Get latest** and **View on GitHub** now live in **Source control**, a new icon in the side bar, so the Files panel is just your files. The number on the icon is how many files you've changed, and the panel lists them.

The buttons for local files and device files now sit beside their titles, which leaves more room for the files themselves.
`,vo=`# Tidy a part photo first

After you choose a photo for a new part, the Photo step now lets you crop it to the board, remove the background, erase leftover patches, or start again. The board takes the shape of the tidied photo before you add any pins.
`,ko=`# Virtual board settings in one place

Press the **Virtual board** button in the console to change how much memory it starts with, right beside what it can and can't do. The separate cog button has gone.
`,Po=`# Back in after a crash

If Snakie closes unexpectedly while opening a project in your browser, it now starts without that project and offers to open it again, so you always get back in. Projects opened from GitHub on an iPhone or iPad also come back when you reload.
`,So=`# Discard updates what you see

In the desktop app, discarding a file's changes in **Source control** now puts the earlier version back on screen straight away, in Build, Electronics and any open tab.
`,To=`# Get latest shows the new version straight away

When you press **Get latest** in **Source control**, Build, Electronics and your open files now reload with what came in from GitHub. Pulling and switching branch in the desktop app do the same.

Anything you hadn't saved is saved first, so your own changes stay safe.
`,Io=`# Your home view in the mini 3D viewer

The small **3D** viewer beside your code now opens at the home view you set in **Build**, and its Home button goes there too. Change it in Build and the small viewer follows.
`,Bo=`# Source control looks the same on the desktop

The desktop app's **Source control** panel has lost its green felt and now matches app.snakie.org: the GitHub card on top, then your branch, **Get latest**, **Send commits**, the commit box and your changes in one list. **Commit** is always ready to press and tells you what to do next.
`,Ao=`# See what your board is

Press the new **i** button in Device files to see the board you have connected: its photo, chip, speed, memory, what's on it, and its pins where Snakie has a drawing. It's also the new Board tab in About this firmware.
`,Do=`# Build menus stay in front

In Build, the Add part and Import / Export menus now open on top of the floating tools, so you can read and press everything in them.
`,xo=`# Flash an ESP32 board while it's connected

No need to disconnect first: Snakie lets go of the board, flashes it and reconnects, even if the board had stopped answering.

- If another tab or app has the board, the flash window says so instead of hanging.
- ESP32-P4 boards now get the build their chip needs, and the Waveshare ESP32-P4-Pico is in the Board list.
`,Co=`# Generate a 3D board for a part

No 3D model for a part in **Parts that need you**? Open it, press **Add** next to **3D model**, then **Generate**. Snakie makes a basic board from the part's drawing, with its pins, holes and sockets. Check it, then press **Send** to add it to the parts catalogue for everyone.
`,Eo=`# Put a board in Build straight away

Build now shows your parts shelf before you have saved the project. Press a board or part to place it, and Snakie asks where to save your project, then puts it in the 3D view.
`,jo=`# Schematics you can read

Pin names on a board or part's Schematic view are now light text on the dark background, and the board's name no longer runs into them.
`,Oo=`# Clearer pin names on sockets

Pins inside a board's sockets now say which GPIO they are, such as GP3, in larger type. Hover over the board in the mini board view, or turn on its pinout button, to see them.
`,Ro=`# Board labels that don't clash

Names on boards now arrange themselves so they never sit on top of each other. Pins come first, then connectors, then LEDs and NeoPixels. If a name doesn't fit, hover over the part to see it.
`,Fo=`# Pimoroni Tiny FX and Mighty FX

Both boards are now in the parts catalogue and the Board Finder, with every socket on its real pins, so you can wire up lights, screens, strips, servos and sensors and see which GPIO each one uses.
`,Lo=`# Build follows your board

Pick a different microcontroller in Electronics and its 3D model in Build changes to match. It stays where you put it, with everything still joined on.
`,Mo=`# Tidier parts shelf

Deleting a part in Build no longer leaves an extra card with an odd name on the parts shelf. Parts still in Electronics wait on the shelf, ready to put back, and go when you remove them there.
`,zo=`# Tidier 3-D part view

The notes and the Add a 3-D model button now sit in a neat row under the board in a part's 3-D tab, so nothing overlaps.
`,Ho=`# MicroPython 1.30.0

The Board Finder now offers MicroPython 1.30.0. Snakie will tell you when your board can be updated, and code compiled to .mpy files now uses the 1.30.0 compiler.

The PIO workbench also understands the new \`origin\` option, for programs that must load at a set place in PIO memory.
`,Wo=Object.assign({"./notes/2026-11-18-code-and-board-light-up.md":i,"./notes/2026-11-19-animate-mode.md":r,"./notes/2026-11-19-get-libraries.md":h,"./notes/2026-11-19-open-in-snakie-shows-code.md":d,"./notes/2026-11-19-part-models-on-the-web.md":l,"./notes/2026-11-19-side-panels-everywhere.md":c,"./notes/2026-11-19-starter-program.md":u,"./notes/2026-11-20-animate-always-ready.md":p,"./notes/2026-11-20-animate-timeline.md":m,"./notes/2026-11-20-electronics-on-a-phone.md":_,"./notes/2026-11-20-hold-a-part.md":b,"./notes/2026-11-20-kevsrobots-apps.md":w,"./notes/2026-11-20-more-boards-to-flash.md":g,"./notes/2026-11-20-pin-a-foot.md":y,"./notes/2026-11-20-render-movie.md":f,"./notes/2026-11-21-bus-servo-models.md":v,"./notes/2026-11-21-circuitpython-simulator.md":k,"./notes/2026-11-21-drivers-in-code.md":P,"./notes/2026-11-21-every-file-in-code.md":S,"./notes/2026-11-21-hover-help-stands-out.md":T,"./notes/2026-11-21-install-connects-your-board.md":I,"./notes/2026-11-21-keyword-completions.md":B,"./notes/2026-11-21-more-room-for-code.md":A,"./notes/2026-11-21-one-drivers-chip.md":D,"./notes/2026-11-21-project-switcher.md":x,"./notes/2026-11-21-share-project.md":C,"./notes/2026-11-21-switch-simulator-language.md":E,"./notes/2026-11-21-whats-new.md":j,"./notes/2026-11-29-quiet-first-minute.md":O,"./notes/2026-11-29-see-the-led-blink.md":R,"./notes/2026-12-01-action-links.md":F,"./notes/2026-12-01-board-above-console.md":L,"./notes/2026-12-01-board-led-timing.md":M,"./notes/2026-12-01-board-sheet.md":z,"./notes/2026-12-01-course-builder.md":H,"./notes/2026-12-01-density.md":W,"./notes/2026-12-01-flash-dialog-matches-theme.md":G,"./notes/2026-12-01-flat-design.md":N,"./notes/2026-12-01-floating-board-phone.md":q,"./notes/2026-12-01-floating-board.md":U,"./notes/2026-12-01-help-follows-dark-mode.md":Y,"./notes/2026-12-01-instrument-catalogue.md":J,"./notes/2026-12-01-led-fade.md":V,"./notes/2026-12-01-lessons-panel.md":$,"./notes/2026-12-01-popped-out-console.md":X,"./notes/2026-12-01-side-panel-width.md":Q,"./notes/2026-12-01-touch-targets.md":Z,"./notes/2026-12-01-virtual-board.md":K,"./notes/2026-12-01-welcome-tab.md":ee,"./notes/2026-12-02-ai-out-of-the-way.md":te,"./notes/2026-12-02-ask-ai-console-tab.md":oe,"./notes/2026-12-02-command-palette.md":ne,"./notes/2026-12-02-community-parts.md":se,"./notes/2026-12-02-console-any-height.md":ae,"./notes/2026-12-02-console-opens-on-output.md":ie,"./notes/2026-12-02-console-sheet.md":re,"./notes/2026-12-02-editor-icons-offline.md":he,"./notes/2026-12-02-errors-in-plain-words.md":de,"./notes/2026-12-02-follow-code.md":le,"./notes/2026-12-02-guided-part-editor.md":ce,"./notes/2026-12-02-help-search.md":ue,"./notes/2026-12-02-hint-quick-fixes.md":pe,"./notes/2026-12-02-instrument-chips.md":me,"./notes/2026-12-02-instruments-keep-data.md":_e,"./notes/2026-12-02-library-updates-chip.md":be,"./notes/2026-12-02-no-demo-readings.md":we,"./notes/2026-12-02-part-tiers.md":ge,"./notes/2026-12-02-pick-up-where-you-left-off.md":ye,"./notes/2026-12-02-plotter-idle.md":fe,"./notes/2026-12-02-plotter-scrolls.md":ve,"./notes/2026-12-02-problems-panel-readable.md":ke,"./notes/2026-12-02-record-this.md":Pe,"./notes/2026-12-02-roles.md":Se,"./notes/2026-12-02-run-opens-instruments.md":Te,"./notes/2026-12-02-sign-in-only-when-sharing.md":Ie,"./notes/2026-12-02-square-wave.md":Be,"./notes/2026-12-02-stop-virtual-board.md":Ae,"./notes/2026-12-02-virtual-board-for-classes.md":De,"./notes/2026-12-02-virtual-board-micropython-1-29.md":xe,"./notes/2026-12-03-add-part-button.md":Ce,"./notes/2026-12-03-board-3d-toggle-stays-put.md":Ee,"./notes/2026-12-03-browse-parts-like-a-shop.md":je,"./notes/2026-12-03-build-checklist-in-build.md":Oe,"./notes/2026-12-03-catalogue-fixes-live.md":Re,"./notes/2026-12-03-course-builder-full-screen.md":Fe,"./notes/2026-12-03-finish-parts-on-the-web.md":Le,"./notes/2026-12-03-help-finish-a-part.md":Me,"./notes/2026-12-03-latest-ai-models.md":ze,"./notes/2026-12-03-learn-full-screen.md":He,"./notes/2026-12-03-problems-errors-first.md":We,"./notes/2026-12-03-send-part-fixes-with-github.md":Ge,"./notes/2026-12-03-share-with-class.md":Ne,"./notes/2026-12-03-two-row-header-labels.md":qe,"./notes/2026-12-03-zoom-part-board.md":Ue,"./notes/2026-12-04-calmer-course-builder.md":Ye,"./notes/2026-12-04-lesson-slash-menu.md":Je,"./notes/2026-12-04-lesson-steps-headings.md":Ve,"./notes/2026-12-04-libraries.md":$e,"./notes/2026-12-04-phone-top-bar-room.md":Xe,"./notes/2026-12-04-smooth-part-zoom.md":Qe,"./notes/2026-12-05-boards-in-abc-order.md":Ze,"./notes/2026-12-05-console-bar-narrow.md":Ke,"./notes/2026-12-05-lesson-code-editor.md":et,"./notes/2026-12-05-lesson-steps-from-headings.md":tt,"./notes/2026-12-05-lesson-text-flows.md":ot,"./notes/2026-12-05-lessons-small-screens.md":nt,"./notes/2026-12-05-onboard-led-blocks.md":st,"./notes/2026-12-05-part-drivers-install-again.md":at,"./notes/2026-12-05-shared-parts-catalogue.md":it,"./notes/2026-12-09-about-this-firmware.md":rt,"./notes/2026-12-09-assembler-help.md":ht,"./notes/2026-12-09-assembler-workbench.md":dt,"./notes/2026-12-09-flash-fetches-firmware.md":lt,"./notes/2026-12-09-make-faster.md":ct,"./notes/2026-12-09-pio-abbreviations.md":ut,"./notes/2026-12-09-pio-commands.md":pt,"./notes/2026-12-09-pio-courses.md":mt,"./notes/2026-12-09-pio-help.md":_t,"./notes/2026-12-09-pio-templates.md":bt,"./notes/2026-12-09-pio-workbench.md":wt,"./notes/2026-12-09-send-compiled.md":gt,"./notes/2026-12-12-bus-servo-library.md":yt,"./notes/2026-12-12-uart-pin-check.md":ft,"./notes/2026-12-13-build-next-step.md":vt,"./notes/2026-12-19-flash-circuitpython-from-board-finder.md":kt,"./notes/2026-12-19-open-from-github.md":Pt,"./notes/2026-12-20-desktop-updates-every-change.md":St,"./notes/2026-12-21-find-on-the-web.md":Tt,"./notes/2026-12-21-nano-esp32-led-labels.md":It,"./notes/2026-12-22-one-sign-in-for-github.md":Bt,"./notes/2026-12-22-python-linting-on-the-web.md":At,"./notes/2026-12-23-blocks-callbacks-and-sleep.md":Dt,"./notes/2026-12-23-sign-in-button.md":xt,"./notes/2026-12-23-smaller-pin-circles.md":Ct,"./notes/2026-12-24-add-the-import.md":Et,"./notes/2026-12-24-adjustable-photo-crop.md":jt,"./notes/2026-12-24-ai-drafts-a-part.md":Ot,"./notes/2026-12-24-basic-3d-board.md":Rt,"./notes/2026-12-24-blocks-leaves-functions-alone.md":Ft,"./notes/2026-12-24-build-3mf.md":Lt,"./notes/2026-12-24-build-bus-servos.md":Mt,"./notes/2026-12-24-build-drop-to-attach.md":zt,"./notes/2026-12-24-build-named-tools.md":Ht,"./notes/2026-12-24-build-parts-shelf.md":Wt,"./notes/2026-12-24-build-rename-in-place.md":Gt,"./notes/2026-12-24-build-select-delete.md":Nt,"./notes/2026-12-24-build-servo-shaft.md":qt,"./notes/2026-12-24-build-shelf-sheet.md":Ut,"./notes/2026-12-24-build-snap-to-holes.md":Yt,"./notes/2026-12-24-build-split-printed-parts.md":Jt,"./notes/2026-12-24-build-starts-empty.md":Vt,"./notes/2026-12-24-choose-your-home-view.md":$t,"./notes/2026-12-24-edit-a-joint.md":Xt,"./notes/2026-12-24-electronics-rename-in-place.md":Qt,"./notes/2026-12-24-eraser-size.md":Zt,"./notes/2026-12-24-explode-along-joints.md":Kt,"./notes/2026-12-24-first-run-moves-the-robot.md":eo,"./notes/2026-12-24-guided-part-steps.md":to,"./notes/2026-12-24-hide-parts-in-build.md":oo,"./notes/2026-12-24-join-in-empty-space.md":no,"./notes/2026-12-24-joined-parts-stay-together.md":so,"./notes/2026-12-24-joint-callouts.md":ao,"./notes/2026-12-24-joint-names-follow-parts.md":io,"./notes/2026-12-24-joints-stay-put.md":ro,"./notes/2026-12-24-libraries-for-more-parts.md":ho,"./notes/2026-12-24-life-size-sockets.md":lo,"./notes/2026-12-24-part-colours-as-you-pick.md":co,"./notes/2026-12-24-part-editor-rulers.md":uo,"./notes/2026-12-24-part-layer-millimetres.md":po,"./notes/2026-12-24-publish-to-github.md":mo,"./notes/2026-12-24-save-parts-on-the-web.md":_o,"./notes/2026-12-24-send-to-bettercad.md":bo,"./notes/2026-12-24-share-a-part.md":wo,"./notes/2026-12-24-share-status-and-back-view.md":go,"./notes/2026-12-24-shortcuts-in-tooltips.md":yo,"./notes/2026-12-24-source-control-panel.md":fo,"./notes/2026-12-24-tidy-the-part-photo.md":vo,"./notes/2026-12-24-virtual-board-settings.md":ko,"./notes/2026-12-25-back-in-after-a-crash.md":Po,"./notes/2026-12-25-discard-updates-the-screen.md":So,"./notes/2026-12-25-get-latest-reloads.md":To,"./notes/2026-12-25-home-view-in-the-mini-3d-viewer.md":Io,"./notes/2026-12-25-source-control-desktop.md":Bo,"./notes/2026-12-29-about-your-board.md":Ao,"./notes/2026-12-29-build-menus-in-front.md":Do,"./notes/2026-12-29-esp32-flashing.md":xo,"./notes/2026-12-29-generate-a-board-model.md":Co,"./notes/2026-12-29-place-parts-before-saving.md":Eo,"./notes/2026-12-29-readable-schematics.md":jo,"./notes/2026-12-29-socket-pin-names.md":Oo,"./notes/2026-12-29-tidy-board-labels.md":Ro,"./notes/2026-12-29-tiny-fx-and-mighty-fx.md":Fo,"./notes/2026-12-30-build-follows-your-board.md":Lo,"./notes/2026-12-30-build-shelf-removed-parts.md":Mo,"./notes/2026-12-30-tidy-3d-part-view.md":zo,"./notes/2027-01-01-micropython-1-30.md":Ho}),Go=/^(\d{4}-\d{2}-\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*$/;function No(s,e){const t=Go.exec(s)?.[1],o=/^#\s+(.+?)\s*\n([\s\S]*)$/.exec(e.replace(/\r\n/g,`
`).trimStart()+`
`);return!t||!o?null:{id:s,date:t,title:o[1],body:o[2].trim()}}function qo(s){return Object.entries(s).map(([e,t])=>No(e.replace(/^.*\//,"").replace(/\.md$/,""),t)).filter(e=>e!==null).sort((e,t)=>e.id<t.id?1:e.id>t.id?-1:0)}const Yo=qo(Wo);function Jo(s){const e=[];for(const t of s){const o=e[e.length-1];o?.date===t.date?o.notes.push(t):e.push({date:t.date,notes:[t]})}return e}const Uo=["January","February","March","April","May","June","July","August","September","October","November","December"];function Vo(s){const[e,t,o]=s.split("-").map(Number);return`${o} ${Uo[(t||1)-1]} ${e}`}function $o(s){const e=[];for(const t of s.split(/\n\s*\n/)){const o=t.split(`
`).map(n=>n.trim()).filter(Boolean);if(o.length)if(o[0].startsWith("- ")){const n=[];for(const a of o)a.startsWith("- ")?n.push(a.slice(2).trim()):n.length&&(n[n.length-1]+=" "+a);e.push({kind:"ul",items:n})}else e.push({kind:"p",text:o.join(" ")})}return e}function Xo(s){const e=[],t=/\*\*(.+?)\*\*|`([^`]+)`/g;let o=0;for(let n=t.exec(s);n;n=t.exec(s))n.index>o&&e.push({kind:"text",text:s.slice(o,n.index)}),e.push(n[1]!==void 0?{kind:"strong",text:n[1]}:{kind:"code",text:n[2]}),o=n.index+n[0].length;return o<s.length&&e.push({kind:"text",text:s.slice(o)}),e}export{Yo as N,$o as a,Jo as b,Vo as d,Xo as s};

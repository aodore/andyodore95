# Design Portfolio - Windows 95 Edition

A design portfolio website styled as Windows 95, complete with draggable windows, Start menu, taskbar, and retro apps.

## Features

- **Windows 95 UI**: Authentic Win95 look with teal desktop, taskbar, Start menu
- **Draggable Windows**: Click and drag title bars to reposition windows
- **Draggable Desktop Icons**: Drag icons to new positions (snaps to grid)
- **Taskbar**: Start button, window buttons, system tray with clock
- **Start Menu**: Cascading menus with Programs, Settings, Shut Down
- **Portfolio**: Case studies from Markdown files
- **Andy Online**: AOL-style dial-up connection simulator with "Welcome" audio
- **Retro Apps**: Minesweeper, Solitaire, Notepad, Paint, Calculator, MS-DOS Prompt, My Computer, Recycle Bin

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the dev server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Andy Online Welcome Sound

The Andy Online app plays a "Welcome" sound when connecting. To enable audio:

1. Find or create an "aol-welcome.mp3" audio file (the classic AOL "Welcome" voice)
2. Place it at `public/audio/aol-welcome.mp3`

If no audio file is present, Andy Online will still work without sound.

## Adding Case Studies

See the main README for instructions on adding case studies to `content/case-studies/`.

## Customization

- **Desktop Icons**: Edit the `icons` array in `src/components/win95/Desktop.tsx`
- **Start Menu**: Edit `src/components/win95/StartMenu.tsx`
- **About Page**: Edit `aboutData` in `src/app/about/page.tsx`

Enjoy your retro portfolio!

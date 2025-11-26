# Geminal Web - Implementation Progress

## Goal
Convert Geminal (Electron desktop terminal) to a mobile web app for accessing VPS via SSH from phone browser.

## Architecture
- **Backend**: Node.js + Express + WebSocket + ssh2 (SSH proxy)
- **Frontend**: HTML/CSS/JS + xterm.js
- **Mobile-first**: Touch controls, simple UI

## ✅ COMPLETED - ALL FILES CREATED!
1. ✅ Backend SSH proxy server (`server/index.js`)
   - WebSocket server for real-time communication
   - SSH connection handling with ssh2
   - Terminal I/O proxying

2. ✅ Backend package.json (`server/package.json`)
   - Dependencies: express, ws, ssh2
   - Start scripts

3. ✅ Frontend HTML (`public/index.html`)
   - Mobile-optimized viewport
   - Connection modal for SSH credentials
   - Header with star icon + menu button
   - Settings menu
   - Loads xterm.js from CDN

4. ✅ CSS styling (`public/styles.css`)
   - Mobile-first responsive design
   - Header, terminal, modal, menu styles
   - Bloom overlay with mix-blend-mode: screen
   - Z-index layering fixed

5. ✅ Screensaver (`public/screensaver.js`)
   - Ported from Electron version
   - Removed all Electron/IPC dependencies
   - Rain, cherry, starfield modes
   - Slow-mo effect after 3 seconds
   - Touch-friendly stop handlers

6. ✅ Main app logic (`public/app.js`)
   - WebSocket connection to backend
   - xterm.js initialization with FitAddon
   - Terminal input/output handling
   - Color cycling on star tap (5 colors)
   - Menu interactions
   - Screensaver triggers
   - Disconnect functionality

## 🚀 NEXT STEPS - TO TEST

### Step 1: Install Dependencies
```bash
cd /home/lab/projects/geminal/geminal-web/server
npm install
```

### Step 2: Start the Server
```bash
npm start
# Server will run on http://localhost:3000
```

### Step 3: Test on Desktop Browser First
Open http://localhost:3000
- Should see connection modal
- Enter SSH credentials for your VPS
- Click Connect
- Terminal should appear

### Step 4: Test on Mobile
Get your local IP address:
```bash
ip addr show | grep "inet "
```

On mobile browser, visit: `http://YOUR_IP:3000`

### Step 5: Test Features
- [ ] SSH connection works
- [ ] Terminal input/output works
- [ ] Star tap cycles colors (yellow → pink → cyan → green → purple)
- [ ] Menu opens/closes
- [ ] Screensavers work (rain, cherry, starfield)
- [ ] Tap to stop screensaver works
- [ ] Bloom overlay visible behind text
- [ ] Disconnect button works

## 🐛 POTENTIAL ISSUES TO CHECK

1. **WebSocket URL**: Make sure ws:// protocol matches server
2. **Touch events**: May need to adjust touch handling for virtual keyboard
3. **Terminal sizing**: FitAddon may need tweaking on mobile
4. **SSH authentication**: Currently only supports password auth (no keys)
5. **Screensaver performance**: May need optimization on older phones

## 📱 DEPLOYMENT OPTIONS

### Option 1: Run on VPS
Copy entire `geminal-web` folder to VPS, run server there, access from anywhere

### Option 2: Local network only
Run on local machine, access from phone when on same WiFi

### Option 3: Reverse tunnel
Run locally but use ngrok/cloudflare tunnel for remote access

## 🎨 COLOR PALETTE
Star tap cycles through:
1. Yellow (#FFBF00) - default
2. Pink (#ff69b4)
3. Cyan (#00ffff)
4. Green (#00ff00)
5. Purple (#bb88ff)

## 🌟 SCREENSAVER MODES
1. **Rain**: Blue/white stars falling from top (5% yellow accent)
2. **Cherry**: Pink stars drifting left to right with sway
3. **Starfield**: Stars expanding from center (Windows-style)

All modes slow down to 30% speed after 3 seconds (smooth slow-mo)

## Key Features to Keep
- ✨ Bloom effect (radial gradient following activity)
- ✨ 3 screensaver modes (rain, cherry, starfield)
- ✨ Color cycling (tap star: yellow → pink → cyan → green → purple)
- ✨ Terminal with xterm.js

## Key Changes from Desktop
- ❌ No draggable stars (mobile doesn't need window controls)
- ❌ No transparent background
- ❌ No Electron/IPC
- ✅ Simple header bar with star + menu
- ✅ WebSocket for SSH instead of node-pty
- ✅ Touch-optimized UI

## How to Run (when complete)
```bash
cd server
npm install
npm start
# Visit http://localhost:3000 on mobile browser
```

## Bloom Fix Notes
The bloom should use:
- `mix-blend-mode: screen` or `lighten`
- Lower z-index than terminal
- OR apply blur filter directly to terminal viewport
- Reference: Original used radial gradient with rgba falloff

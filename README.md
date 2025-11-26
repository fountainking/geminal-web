# Geminal Web 🌟

A mobile-first web terminal for SSH access with beautiful screensavers and bloom effects.

## Quick Start

```bash
# Install dependencies
cd server
npm install

# Start the server
npm start

# Server runs on http://localhost:3000
```

## Access on Mobile

1. **Find your local IP**:
   ```bash
   ip addr show | grep "inet "
   # Look for something like 192.168.x.x
   ```

2. **On your phone's browser**: Visit `http://YOUR_IP:3000`

3. **Connect to SSH**: Enter your VPS credentials and connect!

## Features

### 🎨 Color Cycling
Tap the star in the header to cycle through colors:
- Yellow (default)
- Pink
- Cyan
- Green
- Purple

### ✨ Screensavers
Open the menu (☰) to select:
- **Falling Stars**: Blue/white rain with occasional yellow stars
- **Cherry Blossoms**: Pink stars drifting across
- **Starfield**: Windows-style star expansion

All screensavers slow down to 30% speed after 3 seconds for a dreamy effect.

### 🌸 Bloom Overlay
Subtle radial gradient glow behind terminal text that matches your color theme.

## Files

```
geminal-web/
├── server/
│   ├── index.js          # WebSocket SSH proxy
│   └── package.json      # Dependencies
├── public/
│   ├── index.html        # Mobile UI
│   ├── styles.css        # Styling
│   ├── app.js            # Main app logic
│   └── screensaver.js    # Screensaver system
├── TODO.md              # Implementation notes
└── README.md            # This file
```

## Deploy to VPS

```bash
# On your VPS
cd ~
git clone YOUR_REPO geminal-web
cd geminal-web/server
npm install
npm start

# Access from anywhere: http://YOUR_VPS_IP:3000
```

## Tech Stack

- **Backend**: Node.js + Express + WebSocket + ssh2
- **Frontend**: Vanilla JS + xterm.js
- **No build step**: Pure HTML/CSS/JS
- **CDN**: xterm.js loaded from jsdelivr

## Mobile Optimizations

- Touch-friendly UI
- Virtual keyboard support
- Viewport optimized for portrait mode
- No accidental zooming
- Tap targets sized for fingers

## Limitations

- Password auth only (no SSH keys yet)
- No multi-session support
- Requires modern browser with WebSocket support
- Best on WiFi (SSH can be chatty)

## Usage

1. **Enter SSH details** when the modal appears
2. **Tap star** in header to change colors
3. **Open menu (☰)** for screensavers and settings
4. **Type in terminal** as normal
5. **Tap to stop** screensaver
6. **Use disconnect** to end session

## Why Geminal Web?

Access your VPS's Claude AI (or any terminal) from your phone with style. Perfect for:
- Quick server checks on mobile
- Running Claude commands from anywhere
- Beautiful terminal sessions
- Showing off your aesthetic terminal to friends

---

Made with ⭐ for mobile terminal enthusiasts

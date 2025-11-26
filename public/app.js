// Geminal Web - Main Application
// Mobile terminal with SSH via WebSocket

// Color palette for cycling
const COLOR_PALETTE = [
  { color: '#FFBF00', name: 'yellow' },   // Yellow (default)
  { color: '#ff69b4', name: 'pink' },     // Pink
  { color: '#00ffff', name: 'cyan' },     // Cyan
  { color: '#00ff00', name: 'green' },    // Green
  { color: '#bb88ff', name: 'purple' }    // Purple
];

let currentColorIndex = 0;
let ws = null;
let term = null;
let fitAddon = null;

// DOM elements
const connectModal = document.getElementById('connect-modal');
const sshForm = document.getElementById('ssh-form');
const connectionStatus = document.getElementById('connection-status');
const colorStar = document.getElementById('color-star');
const starColorPath = document.getElementById('star-color');
const menuBtn = document.getElementById('menu-btn');
const settingsMenu = document.getElementById('settings-menu');

// Initialize terminal
function initTerminal() {
  term = new Terminal({
    cursorBlink: true,
    cursorStyle: 'underline',
    fontSize: 14,
    fontFamily: 'Menlo, Monaco, "Courier New", monospace',
    theme: {
      background: 'transparent',
      foreground: '#FFBF00',
      cursor: '#FFBF00',
      cursorAccent: '#FFBF00',
      selectionBackground: 'rgba(255, 191, 0, 0.3)',
    },
    allowTransparency: true,
    scrollback: 1000,
  });

  fitAddon = new FitAddon.FitAddon();
  term.loadAddon(fitAddon);

  const terminalContainer = document.getElementById('terminal-container');
  term.open(terminalContainer);

  fitTerminal();

  // Handle terminal input
  term.onData((data) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'input', data: data }));
    }
  });

  // Fit terminal on window resize
  window.addEventListener('resize', () => {
    fitTerminal();
  });

  // Handle mobile keyboard (visual viewport API)
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      const terminalContainer = document.getElementById('terminal-container');
      const header = document.getElementById('header');
      const vpHeight = window.visualViewport.height;
      const headerHeight = header.offsetHeight;

      // Adjust terminal height to account for keyboard
      terminalContainer.style.height = `${vpHeight - headerHeight}px`;
      fitTerminal();
    });

    window.visualViewport.addEventListener('scroll', () => {
      // Keep terminal in view when keyboard appears
      const terminalContainer = document.getElementById('terminal-container');
      terminalContainer.style.transform = `translateY(${window.visualViewport.offsetTop}px)`;
    });
  }
}

function fitTerminal() {
  if (fitAddon && term) {
    fitAddon.fit();
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'resize',
        cols: term.cols,
        rows: term.rows
      }));
    }
  }
}

// Connect to SSH via WebSocket
function connectSSH(host, port, username, password) {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${protocol}//${window.location.host}${window.location.pathname}`;

  connectionStatus.textContent = 'Connecting...';

  ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    console.log('WebSocket connected');
    ws.send(JSON.stringify({
      type: 'connect',
      host: host,
      port: parseInt(port),
      username: username,
      password: password
    }));
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);

    if (msg.type === 'data') {
      term.write(msg.data);
    } else if (msg.type === 'status') {
      connectionStatus.textContent = msg.message;
      if (msg.message.includes('Connected')) {
        // Hide modal after successful connection
        setTimeout(() => {
          connectModal.classList.add('hidden');
        }, 1000);
      }
    } else if (msg.type === 'error') {
      connectionStatus.textContent = 'Error: ' + msg.message;
    }
  };

  ws.onerror = (error) => {
    console.error('WebSocket error:', error);
    connectionStatus.textContent = 'Connection error';
  };

  ws.onclose = () => {
    console.log('WebSocket closed');
    connectionStatus.textContent = 'Disconnected';
  };
}

// Demo mode - local terminal without SSH
function startDemoMode() {
  connectModal.classList.add('hidden');

  term.writeln('\x1b[1;33mWelcome to Geminal Demo Mode!\x1b[0m');
  term.writeln('');
  term.writeln('This is a local terminal emulator for demonstration.');
  term.writeln('Try typing commands like:');
  term.writeln('  help - Show available commands');
  term.writeln('  colors - See color palette');
  term.writeln('  clear - Clear the screen');
  term.writeln('');
  term.write('demo> ');

  let currentLine = '';

  term.onData((data) => {
    if (data === '\r') { // Enter key
      term.write('\r\n');
      handleDemoCommand(currentLine.trim());
      currentLine = '';
      term.write('demo> ');
    } else if (data === '\x7F') { // Backspace
      if (currentLine.length > 0) {
        currentLine = currentLine.slice(0, -1);
        term.write('\b \b');
      }
    } else if (data === '\x03') { // Ctrl+C
      term.write('^C\r\n');
      currentLine = '';
      term.write('demo> ');
    } else if (data === '\t') { // Tab
      term.write('  ');
    } else {
      currentLine += data;
      term.write(data);
    }
  });
}

function handleDemoCommand(cmd) {
  const commands = {
    'help': () => {
      term.writeln('Available commands:');
      term.writeln('  help    - Show this help message');
      term.writeln('  colors  - Display color palette');
      term.writeln('  clear   - Clear the screen');
      term.writeln('  echo    - Echo text back');
      term.writeln('  about   - About Geminal');
    },
    'colors': () => {
      term.writeln('Color Palette:');
      term.writeln('\x1b[33m█ Yellow\x1b[0m');
      term.writeln('\x1b[35m█ Pink\x1b[0m');
      term.writeln('\x1b[36m█ Cyan\x1b[0m');
      term.writeln('\x1b[32m█ Green\x1b[0m');
      term.writeln('\x1b[35m█ Purple\x1b[0m');
      term.writeln('');
      term.writeln('Tap the star icon to cycle colors!');
    },
    'clear': () => {
      term.clear();
    },
    'about': () => {
      term.writeln('Geminal Web - Mobile SSH Terminal');
      term.writeln('Version 1.0');
      term.writeln('');
      term.writeln('Features:');
      term.writeln('  • SSH from any mobile browser');
      term.writeln('  • Color cycling themes');
      term.writeln('  • Beautiful screensavers');
      term.writeln('  • Text bloom effects');
    }
  };

  if (cmd === '') return;

  if (cmd.startsWith('echo ')) {
    term.writeln(cmd.substring(5));
  } else if (commands[cmd]) {
    commands[cmd]();
  } else {
    term.writeln(`Command not found: ${cmd}`);
    term.writeln('Type "help" for available commands');
  }
}

// SSH form submission
sshForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const host = document.getElementById('ssh-host').value;
  const port = document.getElementById('ssh-port').value || 22;
  const username = document.getElementById('ssh-username').value;
  const password = document.getElementById('ssh-password').value;

  connectSSH(host, port, username, password);
});

// Demo mode button
document.getElementById('demo-mode-btn').addEventListener('click', () => {
  startDemoMode();
});

// Color cycling on star tap
colorStar.addEventListener('click', () => {
  currentColorIndex = (currentColorIndex + 1) % COLOR_PALETTE.length;
  const newColor = COLOR_PALETTE[currentColorIndex];

  setTerminalColor(newColor.color);
});

function setTerminalColor(color) {
  // Update star color
  starColorPath.setAttribute('fill', color);

  // Update terminal theme
  term.options.theme.foreground = color;
  term.options.theme.cursor = color;
  term.options.theme.cursorAccent = color;

  // Convert hex to rgba for selection background
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  term.options.theme.selectionBackground = `rgba(${r}, ${g}, ${b}, 0.3)`;

  // Update cursor underline color
  const existingStyle = document.getElementById('cursor-color-style');
  if (existingStyle) {
    existingStyle.remove();
  }
  const style = document.createElement('style');
  style.id = 'cursor-color-style';
  style.textContent = `.xterm-cursor-outline { border-bottom: 2px solid ${color} !important; }`;
  document.head.appendChild(style);

  term.refresh(0, term.rows - 1);
}

// Menu toggle
menuBtn.addEventListener('click', () => {
  settingsMenu.classList.toggle('hidden');
});

// Close menu when clicking close button
document.getElementById('close-menu').addEventListener('click', () => {
  settingsMenu.classList.add('hidden');
});

// Screensaver controls
document.getElementById('screensaver-rain').addEventListener('click', () => {
  screenSaver.start('rain');
  settingsMenu.classList.add('hidden');
});

document.getElementById('screensaver-cherry').addEventListener('click', () => {
  screenSaver.start('cherry');
  settingsMenu.classList.add('hidden');
});

document.getElementById('screensaver-starfield').addEventListener('click', () => {
  screenSaver.start('starfield');
  settingsMenu.classList.add('hidden');
});

document.getElementById('screensaver-stop').addEventListener('click', () => {
  screenSaver.stop();
  settingsMenu.classList.add('hidden');
});

// Disconnect button
document.getElementById('disconnect-btn').addEventListener('click', () => {
  if (ws) {
    ws.close();
  }
  connectModal.classList.remove('hidden');
  settingsMenu.classList.add('hidden');
});

// Special key buttons
document.getElementById('esc-btn').addEventListener('click', () => {
  if (term) {
    term.write('\x1b');
  }
});

document.getElementById('tab-btn').addEventListener('click', () => {
  if (term) {
    term.write('\t');
  }
});

document.getElementById('ctrl-c-btn').addEventListener('click', () => {
  if (term) {
    term.write('\x03');
  }
});

// Arrow key buttons
document.getElementById('up-btn').addEventListener('click', () => {
  if (term) {
    term.write('\x1b[A');
  }
});

document.getElementById('down-btn').addEventListener('click', () => {
  if (term) {
    term.write('\x1b[B');
  }
});

document.getElementById('left-btn').addEventListener('click', () => {
  if (term) {
    term.write('\x1b[D');
  }
});

document.getElementById('right-btn').addEventListener('click', () => {
  if (term) {
    term.write('\x1b[C');
  }
});

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
  initTerminal();
  screenSaver.init();

  // Focus on first input
  document.getElementById('ssh-host').focus();
});

// Prevent default touch behaviors on terminal
document.getElementById('terminal-container').addEventListener('touchstart', (e) => {
  e.preventDefault();
  term.focus();
}, { passive: false });

const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const { Client } = require('ssh2');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({
  server,
  perMessageDeflate: false  // Disable compression for lower latency
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// WebSocket connection handler
wss.on('connection', (ws, req) => {
  console.log('Client connected');

  // Enable TCP_NODELAY for lower latency
  if (req.socket) {
    req.socket.setNoDelay(true);
  }

  let sshClient = null;
  let sshStream = null;

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      // Handle SSH connection request
      if (data.type === 'connect') {
        const { host, port, username, password } = data;

        sshClient = new Client();

        sshClient.on('ready', () => {
          console.log('SSH connection established');
          ws.send(JSON.stringify({ type: 'status', message: 'Connected to SSH server' }));

          // Request a shell
          sshClient.shell({ term: 'xterm-256color' }, (err, stream) => {
            if (err) {
              ws.send(JSON.stringify({ type: 'error', message: err.message }));
              return;
            }

            sshStream = stream;

            // Send SSH output to WebSocket
            stream.on('data', (data) => {
              ws.send(JSON.stringify({ type: 'data', data: data.toString('utf-8') }));
            });

            stream.on('close', () => {
              console.log('SSH stream closed');
              ws.send(JSON.stringify({ type: 'status', message: 'SSH connection closed' }));
              sshClient.end();
            });

            stream.stderr.on('data', (data) => {
              ws.send(JSON.stringify({ type: 'data', data: data.toString('utf-8') }));
            });
          });
        });

        sshClient.on('error', (err) => {
          console.error('SSH error:', err);
          ws.send(JSON.stringify({ type: 'error', message: err.message }));
        });

        sshClient.on('close', () => {
          console.log('SSH connection closed');
          ws.send(JSON.stringify({ type: 'status', message: 'Disconnected' }));
        });

        // Connect to SSH server
        sshClient.connect({
          host: host,
          port: port || 22,
          username: username,
          password: password,
          readyTimeout: 20000,
          keepaliveInterval: 10000,
          keepaliveCountMax: 3,
          algorithms: {
            compress: ['none']
          }
        });
      }

      // Handle terminal input (user typing)
      if (data.type === 'input' && sshStream) {
        sshStream.write(data.data);
      }

      // Handle terminal resize
      if (data.type === 'resize' && sshStream) {
        sshStream.setWindow(data.rows, data.cols);
      }

    } catch (err) {
      console.error('Error parsing message:', err);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    if (sshStream) sshStream.end();
    if (sshClient) sshClient.end();
  });

  ws.on('error', (err) => {
    console.error('WebSocket error:', err);
  });
});

const PORT = process.env.PORT || 80;
server.listen(PORT, () => {
  console.log(`Geminal Web server running on http://localhost:${PORT}`);
});

import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { fork, spawn, ChildProcess } from 'child_process';
import * as fs from 'fs/promises';


let mainWindow: BrowserWindow | null = null;
let serverProcess: ChildProcess | null = null;

const isDev = !app.isPackaged;

function killPort5000() {
  try {
    // Windows: use netstat to find PID listening on 5000 and kill it
    const result = require('child_process').execSync('netstat -ano | findstr :5000', { stdio: 'pipe' }).toString();
    const lines = result.trim().split(/\r?\n/);
    for (const line of lines) {
      const match = line.match(/\s+(\d+)\s*$/);
      if (match) {
        const pid = match[1];
        try {
          require('child_process').execSync(`taskkill /PID ${pid} /F`);
          console.log(`Killed process ${pid} listening on port 5000`);
        } catch (e) {
          // ignore if already dead
        }
      }
    }
  } catch (_) {
    // No process found or command failed – safe to ignore
  }
}

function startServer() {
  killPort5000();
  const serverPath = path.join(__dirname, '../../server/dist/index.js');
    
  console.log(`Starting local server from ${serverPath}`);
  
  serverProcess = fork(serverPath, [], {
    env: { ...process.env, PORT: '5000' }
  });

  serverProcess.on('error', (err) => console.error('Server failed to start:', err));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'MERN Studio AI',
    webPreferences: {
      preload: path.join(__dirname, '../../preload/dist/index.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173'); // Vite dev server
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../renderer/dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  startServer();
  createWindow();

  // File System IPC
  ipcMain.handle('fs:readDir', async (_, dirPath) => {
    try {
      const files = await fs.readdir(dirPath, { withFileTypes: true });
      return files.map(f => ({ name: f.name, isDirectory: f.isDirectory() }));
    } catch (e) {
      return [];
    }
  });

  ipcMain.handle('fs:readFile', async (_, filePath) => {
    return await fs.readFile(filePath, 'utf-8');
  });

  ipcMain.handle('fs:writeFile', async (_, filePath, content) => {
    await fs.writeFile(filePath, content, 'utf-8');
  });

  // Terminal IPC using simple spawn
  let ptyProcess: ChildProcess | null = null;

  ipcMain.on('terminal:start', (event) => {
    if (!ptyProcess) {
      // Use cmd.exe on Windows; '/K' keeps the shell open after commands
      ptyProcess = spawn('cmd.exe', ['/K'], {
        cwd: process.cwd(),
        env: process.env,
      });

      ptyProcess.stdout?.on('data', (data) => {
        event.sender.send('terminal:data', data.toString());
      });

      ptyProcess.stderr?.on('data', (data) => {
        event.sender.send('terminal:data', data.toString());
      });
    }
  });

  ipcMain.on('terminal:write', (_, data) => {
    if (ptyProcess && ptyProcess.stdin) {
      ptyProcess.stdin.write(data);
    }
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (serverProcess) {
    serverProcess.kill();
  }
});

// Example IPC handler
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

import { app, BrowserWindow } from "electron";
import path from "path";
import { spawn, exec } from "child_process";
import fs from "fs";

let backendProcess = null;

function startBackend() {
  const exePath = app.isPackaged
    ? path.join(process.resourcesPath, "backend", "backend.exe")
    : path.join(process.cwd(), "backend", "backend.exe");

  if (!fs.existsSync(exePath)) {
    console.error("backend.exe NO encontrado:", exePath);
    return;
  }

  backendProcess = spawn(exePath, [], {
    windowsHide: true,
    stdio: "ignore",
  });

  console.log("Backend iniciado PID:", backendProcess.pid);
}

function killBackend() {
  if (process.platform === "win32") {
    exec(`taskkill /IM backend.exe /F /T`, () => {
      console.log("backend.exe cerrado");
    });
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    show: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (app.isPackaged) {
    const indexPath = path.join(app.getAppPath(), "dist", "index.html");
    win.loadURL(`file://${indexPath}`);

  } else {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  startBackend();
  createWindow();
});


app.on("before-quit", () => {
  killBackend();
});

app.on("window-all-closed", () => {
  killBackend();
  if (process.platform !== "darwin") app.quit();
});

process.on("exit", () => {
  killBackend();
});

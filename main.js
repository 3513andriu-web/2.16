const { app, BrowserWindow } = require("electron");
const path = require("path");
const { exec } = require("child_process");

let pyProc = null;

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true
    }
  });

  win.loadFile(path.join(__dirname, "renderer", "index.html"));
}

function startPython() {
  const backendPath = path.join(__dirname, "backend", "app.py");

  pyProc = exec(
    `py "${backendPath}"`,
    {
      cwd: path.join(__dirname),
      windowsHide: true,
      shell: true
    },
    (error, stdout, stderr) => {
      if (error) console.error(error);
      if (stdout) console.log(stdout);
      if (stderr) console.error(stderr);
    }
  );
}

app.whenReady().then(() => {
  startPython();
  createWindow();
});

app.on("window-all-closed", () => {
  if (pyProc) pyProc.kill();
  if (process.platform !== "darwin") app.quit();
});

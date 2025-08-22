const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const createWindow = () => {
	const mainWindow = new BrowserWindow({
		width: 1000,
		height: 700,
		minWidth: 720,
		minHeight: 480,
		frame: false,
		titleBarStyle: 'hidden',
		backgroundColor: '#1f1f1f',
		webPreferences: {
			preload: path.join(__dirname, 'preload.js'),
			contextIsolation: true,
			nodeIntegration: false
		}
	});

	mainWindow.loadFile('index.html');

	mainWindow.on('maximize', () => {
		mainWindow.webContents.send('window:maximized');
	});
	mainWindow.on('unmaximize', () => {
		mainWindow.webContents.send('window:restored');
	});

	ipcMain.handle('window:minimize', (event) => {
		const win = BrowserWindow.fromWebContents(event.sender);
		if (win) win.minimize();
	});

	ipcMain.handle('window:toggle-maximize', (event) => {
		const win = BrowserWindow.fromWebContents(event.sender);
		if (!win) return false;
		if (win.isMaximized()) {
			win.unmaximize();
			return false;
		} else {
			win.maximize();
			return true;
		}
	});

	ipcMain.handle('window:is-maximized', (event) => {
		const win = BrowserWindow.fromWebContents(event.sender);
		return win ? win.isMaximized() : false;
	});

	ipcMain.handle('window:close', (event) => {
		const win = BrowserWindow.fromWebContents(event.sender);
		if (win) win.close();
	});
}

app.whenReady().then(() => {
	createWindow();
});

app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
	if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
	minimize: () => ipcRenderer.invoke('window:minimize'),
	toggleMaximize: () => ipcRenderer.invoke('window:toggle-maximize'),
	isMaximized: () => ipcRenderer.invoke('window:is-maximized'),
	close: () => ipcRenderer.invoke('window:close'),
	onWindowMaximized: (callback) => ipcRenderer.on('window:maximized', callback),
	onWindowRestored: (callback) => ipcRenderer.on('window:restored', callback)
});



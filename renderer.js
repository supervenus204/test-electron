(() => {
	const api = window.electronAPI;
	const minimizeBtn = document.getElementById('min-btn');
	const maximizeBtn = document.getElementById('max-btn');
	const closeBtn = document.getElementById('close-btn');
	const macMin = document.getElementById('mac-min');
	const macMax = document.getElementById('mac-max');
	const macClose = document.getElementById('mac-close');
	const notifyBtn = document.getElementById('notify');

	if (minimizeBtn) minimizeBtn.addEventListener('click', () => api.minimize());
	if (maximizeBtn) maximizeBtn.addEventListener('click', async () => {
		await api.toggleMaximize();
		updateMaximizeIcon();
	});
	if (closeBtn) closeBtn.addEventListener('click', () => api.close());

	if (notifyBtn) notifyBtn.addEventListener('click', () => {
		api.notify({ title: 'Hello from Electron', body: 'This is a system notification.' });
	});

	function updateMaximizeIcon() {
		api.isMaximized().then((isMax) => {
			maximizeBtn.title = isMax ? 'Restore' : 'Maximize';
		});
	}

	api.onWindowMaximized(updateMaximizeIcon);
	api.onWindowRestored(updateMaximizeIcon);
	updateMaximizeIcon();

	// Platform-specific UI
	if (api.platform === 'darwin') {
		// Show mac traffic lights and hide Windows-style controls
		const macControls = document.querySelector('.mac-controls');
		if (macControls) macControls.style.display = 'flex';
		const winControls = document.querySelector('.window-controls');
		if (winControls) winControls.style.display = 'none';

		if (macMin) macMin.addEventListener('click', () => api.minimize());
		if (macMax) macMax.addEventListener('click', async () => {
			await api.toggleMaximize();
		});
		if (macClose) macClose.addEventListener('click', () => api.close());
	}
})();



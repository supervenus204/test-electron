(() => {
	const api = window.electronAPI;
	const minimizeBtn = document.getElementById('min-btn');
	const maximizeBtn = document.getElementById('max-btn');
	const closeBtn = document.getElementById('close-btn');

	if (minimizeBtn) minimizeBtn.addEventListener('click', () => api.minimize());
	if (maximizeBtn) maximizeBtn.addEventListener('click', async () => {
		await api.toggleMaximize();
		updateMaximizeIcon();
	});
	if (closeBtn) closeBtn.addEventListener('click', () => api.close());

	function updateMaximizeIcon() {
		api.isMaximized().then((isMax) => {
			maximizeBtn.title = isMax ? 'Restore' : 'Maximize';
		});
	}

	api.onWindowMaximized(updateMaximizeIcon);
	api.onWindowRestored(updateMaximizeIcon);
	updateMaximizeIcon();
})();



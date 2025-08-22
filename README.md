### Electron App with Custom Titlebar

Custom frameless Electron window with a draggable top bar and working minimize, maximize/restore, and close buttons.

### Features
- **Frameless window** with draggable area
- **Window controls** (minimize, toggle maximize, close)
- **Secure bridge** via `preload.js` with `contextIsolation`
- **Simple styling** you can tweak in `index.html`
- **macOS traffic lights** on left (auto-shown on macOS)
- **System notification** helper

### Requirements
- Node.js 16+

### Install
```bash
npm install
```

### Run
```bash
npm start
```

### Project structure
```text
index.js       # Main process (creates frameless window, IPC handlers)
preload.js     # Exposes safe window-control APIs to renderer
index.html     # UI with draggable top bar and control buttons
renderer.js    # Wires buttons to window controls
package.json   # Scripts and Electron dependency
```

### How it works
- `index.js` creates a `BrowserWindow` with `frame: false` and loads `index.html`.
- IPC handlers manage `minimize`, `toggle-maximize`, `close`, and state checks.
- `index.js` also handles `app:notify` to show native notifications.
- `preload.js` exposes `window.electronAPI` for the renderer.
- The titlebar uses `-webkit-app-region: drag`; the buttons use `no-drag`.
- On macOS (`process.platform === 'darwin'`), the renderer shows the left-side traffic-light controls and hides Windows-style buttons.

### Customize
- Edit colors, spacing, and icons in the `<style>` section of `index.html`.
- To remove the right gap completely, keep titlebar padding like: `padding: 0 0 0 8px;`.

### Notifications
Use the exposed API from the renderer:
```js
window.electronAPI.notify({ title: 'Title', body: 'Message' });
```
Notes:
- On macOS, notifications are managed by the OS. Ensure the app has permission in System Settings.
- On Windows, notification center will display the message.

### Troubleshooting
- If buttons don’t respond, ensure `contextIsolation: true` and `preload.js` path is correct.
- If drag doesn’t work, confirm the buttons are wrapped by an element with `-webkit-app-region: no-drag`.

### License
ISC



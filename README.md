### Electron App with Custom Titlebar

Custom frameless Electron window with a draggable top bar and working minimize, maximize/restore, and close buttons.

### Features
- **Frameless window** with draggable area
- **Window controls** (minimize, toggle maximize, close)
- **Secure bridge** via `preload.js` with `contextIsolation`
- **Simple styling** you can tweak in `index.html`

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
- `preload.js` exposes `window.electronAPI` for the renderer.
- The titlebar uses `-webkit-app-region: drag`; the buttons use `no-drag`.

### Customize
- Edit colors, spacing, and icons in the `<style>` section of `index.html`.
- To remove the right gap completely, keep titlebar padding like: `padding: 0 0 0 8px;`.

### Troubleshooting
- If buttons don’t respond, ensure `contextIsolation: true` and `preload.js` path is correct.
- If drag doesn’t work, confirm the buttons are wrapped by an element with `-webkit-app-region: no-drag`.

### License
ISC



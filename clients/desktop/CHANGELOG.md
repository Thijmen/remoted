# rd-desktop

## 1.7.5

### Patch Changes

- e3fd105: Update Gradle to v9.9.0
- 9eaf1ef: Text you copy in Claude Code, tmux or Neovim in the terminal now reaches your clipboard.

## 1.7.4

### Patch Changes

- a96a046: Update dependency androidx.appcompat:appcompat to v1.8.0
- 678e905: Update dependency androidx.lifecycle:lifecycle-process to v2.11.0
- 573f6ed: Update dependency androidx.test.espresso:espresso-core to v3.7.0
- 99b7ae9: Update dependency androidx.webkit:webkit to v1.18.0
- 28de9cf: Update dependency com.android.tools.build:gradle to v9.5.0
- bc800dc: Update dependency com.google.android.material:material to v1.14.0
- 8d98690: Update dependency org.jetbrains.kotlin:kotlin-gradle-plugin to v2.4.21
- 425888f: Update Gradle to v9.8.2

## 1.7.3

### Patch Changes

- 3d594ec: Update dependency androidx.test.ext:junit to v1.3.0
- fb6547c: Update Rust crate log to v0.4.35
- d229752: macOS: when a page's web process keeps crashing, rd Desktop no longer reloads it in an endless loop (which froze the app with a spinning cursor and flooded the gateway with requests). It reloads at most twice a minute, then shows a page with Try again, and notes each crash in its log.

## 1.7.2

### Patch Changes

- 941449d: Update Rust dependencies (non-major)
- 88523f9: Update JS dependencies (non-major)
- 34062ce: Update dependency androidx.activity:activity-ktx to v1.13.0

## 1.7.1

### Patch Changes

- b5f2e0f: The update window no longer opens over a terminal page (rd's new browser terminal).

## 1.7.0

### Minor Changes

- ec33946: File transfer works in the app: drop files onto the window to upload them, and downloads are saved to your Downloads folder.

## 1.6.1

### Patch Changes

- e809652: Update JS dependencies (non-major)

## 1.6.0

### Minor Changes

- 37dff9a: The session menu has a new Settings › Troubleshoot screen. On a Mac it shows whether rd Desktop has the Accessibility permission it needs to send Cmd+Tab and other shortcuts, and opens System Settings to switch it on. A banner points to it when shortcuts stay on your Mac because the permission is missing.

## 1.5.0

### Minor Changes

- c374fa2: rd Desktop now updates itself. It checks for a new version at launch and every few hours, downloads it in the background and, when you're not in a session, shows what's new since your version with a **Restart & update** button. A new tray (menu bar) icon, the macOS app menu and the Windows title-bar menu have **Check for Updates…**; automatic checks can be turned off in the tray menu. On macOS the app is now signed with a stable certificate, so the Accessibility permission survives updates (grant it once more after installing this version).

## 1.4.2

### Patch Changes

- 2b1bbb7: The Windows agent installer builds again when Chocolatey is unavailable, so releases that include it are no longer held up.

## 1.4.1

### Patch Changes

- 461e19b: Fix the rd Desktop builds for macOS and Windows, which failed because the app's dependency lockfile was out of date.

## 1.4.0

### Minor Changes

- 275865c: Switch between the host's screens from the viewer: the session menu now has a display picker (and Ctrl+Alt+Shift+M
  jumps to the next display), and the chosen screen is remembered for the next connect. The portal, connect screen and
  session menu also got a cleaner look.

## 1.3.0

### Minor Changes

- 4f1cc49: Add devices from the portal: **Add device** creates the device's token and shows a one-time setup code to paste into `rd-agent setup` (also on the Windows installer's last page). **New token** and **Remove** on a device's card replace its token or remove it, and disconnect its agent right away. The gateway needs `RD_STATE_DIR` (a persistent volume) and `RD_AGENT_PUBLIC_URL` for this; tokens provisioned in `RD_AGENT_TOKENS_DIR` keep working.

## 1.2.0

### Minor Changes

- 385b13d: Windows agent installer: the release now includes `rd-agent-<version>-windows-x64-setup.exe`, a per-user installer (no admin rights) with Start menu shortcuts and an entry in Settings → Apps. It offers the setup at the end, updates a running agent in place, and its uninstaller removes the autostart.

## 1.1.0

### Minor Changes

- 2bf4fa4: Connect to Windows PCs: rd-agent now runs on Windows too, and the release includes it (`rd-agent-<version>-windows-x64.zip`; setup in docs/setup-windows.md). From a Mac, the new default "Automatic" modifier mapping makes Cmd act as Ctrl and Ctrl as the Windows key, and Cmd+Tab switches apps on the PC.

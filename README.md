# Gallery Excluder

Keep media in your Obsidian vault out of Android gallery apps.

Gallery Excluder creates Android `.nomedia` files in selected vault folders. Your images remain ordinary files, so they still appear in Obsidian, work in embeds, and can be synchronized normally.

> [!NOTE]
> You can configure the plugin on any platform, but it creates and removes `.nomedia` files only in Obsidian for Android.

## Features

- Protect the entire vault, the configured attachment folder, every folder with images or videos, or selected custom folders.
- Apply protection when the vault opens on Android, when a configured folder is created later, and when new media arrives.
- Follow configured folders when you rename or move them in Obsidian.
- Show the status of each protected folder, and take over `.nomedia` files that came from somewhere else.
- Hide or show a folder from its context menu or with a command.
- Leave any `.nomedia` file that already exists at a target location untouched.
- Track the paths it creates so they can be removed when automatic protection is turned off.
- Remove outdated `.nomedia` files it created when you change the protection mode or remove a custom folder.
- Show a notice whenever protection files are created or a removal is attempted.
- Follow the language of Obsidian: English, German, Japanese, Korean, Simplified Chinese, or Traditional Chinese.

## How it works

Android media scanners recognize a file named `.nomedia` as a request not to index media in that folder or its subfolders. Gallery Excluder places an empty `.nomedia` file at each location covered by the selected protection mode.

This affects compatible Android gallery and media apps only. It does not delete, move, encrypt, or hide files inside Obsidian.

## Installation

### Manual installation

1. Download `main.js`, `manifest.json`, and `styles.css` from the latest release.
2. Create `YourVault/.obsidian/plugins/gallery-excluder/`.
3. Copy the three files into that folder.
4. Restart Obsidian or reload the app.
5. Open **Settings → Community plugins** and enable **Gallery Excluder**.

### Build from source

Building from source generates `main.js`. The other two required plugin files, `manifest.json` and `styles.css`, are already included in the repository.

1. Install [Node.js](https://nodejs.org/), which includes npm.
2. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/Calmtea5209/Gallery-Excluder.git
   cd Gallery-Excluder
   ```

3. Install the exact dependencies recorded in `package-lock.json`, then create a production build:

   ```bash
   npm ci
   npm run build
   ```

4. After the build finishes, find the generated `main.js` in the project root.
5. Create `YourVault/.obsidian/plugins/gallery-excluder/`.
6. Copy `main.js`, `manifest.json`, and `styles.css` into that folder.
7. Restart Obsidian or reload the app.
8. Open **Settings → Community plugins** and enable **Gallery Excluder**.

The `.obsidian` folder and `.nomedia` files are hidden by many file managers. Enable hidden-file display if you need to inspect them.

## Usage

Protection is enabled by default for the entire vault. On Android, Gallery Excluder applies the selected mode after the vault is ready. You can change its behavior under **Settings → Gallery Excluder**.

| Setting | What it does |
| --- | --- |
| **Automatic protection** | Creates and maintains `.nomedia` files when enabled. Turning it off removes files created by Gallery Excluder. |
| **Protection mode** | Chooses the folders that Gallery Excluder protects. Changing it on Android also removes outdated files created by Gallery Excluder. |
| **Apply protection now** | Immediately applies the current configuration on Android when protection is enabled, and removes outdated files created by Gallery Excluder. |
| **Protection status** | Lists the protected folders and anything that needs attention. Shown on Android while protection is enabled. |

### Protection modes

| Mode | Protected location |
| --- | --- |
| **Entire vault** | The vault root, covering media throughout the vault. |
| **Attachment folder only** | The attachment folder configured under Obsidian's **Files and links** settings. |
| **Folders with images or videos** | Every folder that directly contains an image or a video. Folders that receive media later are added automatically. |
| **Custom folders** | One or more vault-relative folders, such as `attachments`, `assets`, or `images/screenshots`. A configured folder can be created later. |

If Obsidian stores attachments relative to the current note, such as `./` or `./assets`, there is no single vault-wide attachment folder. Use **Folders with images or videos** instead. In **Attachment folder only** mode, the settings page explains this and offers a button that switches the mode. A fallback folder that you set in version 0.1.3 or earlier stays protected until you switch.

### Protection status

The status section groups folders by what their `.nomedia` file means for the current settings:

| Status | Meaning |
| --- | --- |
| **Protected** | The folder has a `.nomedia` file that Gallery Excluder manages. |
| **Not protected yet** | The folder has no `.nomedia` file. Select **Apply protection now**. |
| **Folder not found** | The folder does not exist. Protection starts when it is created. |
| **Protected by another .nomedia file** | Something else created the file. Select **Take over** to let Gallery Excluder manage it. |
| **No longer selected** | Gallery Excluder still manages a file here. **Apply protection now** removes it once every selected folder is protected. |
| **Also hidden by another .nomedia file** | A file in a parent folder hides more than you selected. Select **Delete other .nomedia files** to delete that file once every selected folder is protected. Your folders and images are not deleted. |

### Folder menu and commands

In **Custom folders** mode, open the context menu of a folder and select **Hide from gallery apps** or **Show in gallery apps**. On other platforms, this changes only the settings.

The command palette contains two commands:

- **Apply protection now** is available on Android.
- **Hide or show the current file's folder in gallery apps** is available in **Custom folders** mode.

## Old images still appear in your gallery

Creating `.nomedia` stops compatible media scanners from indexing the protected folders, but a gallery app may keep images that it indexed earlier. On Android:

1. Open **Settings → Apps**, then select your gallery app.
2. Tap **Force stop**.
3. Open **Storage**, then tap **Clear cache**.
4. Do not tap **Clear data**; that can reset the gallery app's settings.
5. Restart the phone, then open the gallery app again.

Menu names may vary between devices and gallery apps. These instructions are also available in a collapsible help card at the bottom of the plugin settings page on Android.

## Safety and limitations

- If `.nomedia` already exists when Gallery Excluder checks a target, the plugin does not overwrite or track it.
- Turning automatic protection off deletes `.nomedia` files at paths recorded as plugin-created. If a different `.nomedia` file later replaces one at the same path, Gallery Excluder cannot distinguish it and will remove it too.
- Changing the protection mode or removing a custom folder deletes the tracked `.nomedia` files that the new settings no longer need. Images in those folders can appear in gallery apps again.
- Gallery Excluder protects the new folders first. If a new folder is missing or cannot be protected, or if no folder is selected, the files from the previous mode stay in place. Create the folder, then select **Apply protection now**.
- Startup, synchronized settings, and renames never delete `.nomedia` files. If you change the settings on another device, or change Obsidian's attachment folder, select **Apply protection now** on Android to remove outdated files.
- A `.nomedia` file that Gallery Excluder did not create stays in place unless you take it over or remove it under **Protection status**. A file in the vault root hides the entire vault in every protection mode.
- Each device keeps its own record of the files that Gallery Excluder created. The record is not synchronized. If you reinstall Obsidian or clear its data, the existing files appear as created by something else, and you can take them over again.
- Turning automatic protection off on one Android device does not delete files on another. On the other device, turn it on and off again.
- Gallery Excluder follows renames made in Obsidian. If you rename a configured folder with another app, update the settings yourself.
- Restarting Obsidian does not recreate managed files while automatic protection is off. Turn it on when you want the files created again.
- Some third-party gallery apps may ignore `.nomedia`.
- A `.nomedia` file may sync to other devices. Windows, macOS, and iOS do not use it for Android media scanning, so it normally has no effect there.
- Obsidian does not expose a reliable per-file API that lets this plugin exclude `.nomedia` from Obsidian Sync.
- Absolute paths and paths containing `..` are rejected. Missing or unwritable folders are reported without modifying other locations.

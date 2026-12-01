# Theater Control

Control screens for a home theater in Home Assistant. One card file gives you four tabs:

- **Theater**: now playing, scenes, volume, lights and power.
- **Lighting**: room plan, looks, groups and color for the theater lights.
- **Basement**: audio rooms, TVs and music.
- **Settings**: devices, scenes, lights, rooms and options. Nothing is typed into a file.

## Install with HACS

1. In Home Assistant, open **HACS**.
2. Click the three dots at the top right, then **Custom repositories**.
3. Paste this repository's address, choose **Dashboard** as the type, and click **Add**.
4. Search HACS for **Theater Control**, open it, and click **Download**.
5. Refresh the browser.

## First-time setup

1. Go to **Settings**, **Dashboards**, **Add dashboard**, **New dashboard from scratch**. Name it Theater.
2. Open it, click the pencil, the three dots, then **Raw configuration editor**.
3. Replace everything with the contents of [`dashboard.yaml`](dashboard.yaml) and click **Save**.
4. Open the **Settings** tab of the new dashboard, go to **System**, and tap **Set up**. This creates the script, rule and helper the screens need. It needs an admin login.
5. Under **Devices**, choose the projector, receiver, Apple TV and music player.
6. Under **Lighting**, choose the lights for each group, then tap **Place lights**.
7. Under **Basement**, set up the rooms.

## Updating

1. HACS shows **Update available**. Tap **Update**, then refresh.
2. If the Settings tab shows a dot next to **System**, open it and tap **Update**.

Your devices, scenes, rooms and looks are stored in Home Assistant, so updates never reset them.

## What Set up creates

| Item | Where to find it | Purpose |
| --- | --- | --- |
| Theater Control: run a scene | Settings, Automations and scenes, Scripts | Runs any scene from the Settings tab |
| Theater Control: lights follow the movie | Settings, Automations and scenes, Automations | Dims on play, raises on pause |
| Theater scene | Settings, Devices and services, Helpers | Remembers which scene is on |

These are managed by the card. Changes made to them by hand are replaced at the next update.

## Working on the code

The file HACS installs is `dist/theater-control-card.js`, built from `src/`.

```bash
npm install
npm run build      # rebuilds dist/theater-control-card.js
npm run preview    # also writes preview/index.html, a demo that runs without Home Assistant
```

Open `preview/index.html` in a browser to try changes against demo devices.

| File | What it holds |
| --- | --- |
| `src/theater-control-card.js` | Theater tab |
| `src/lighting-card.js` | Lighting tab |
| `src/basement-card.js` | Basement tab |
| `src/settings-card.js` | Settings tab |
| `src/settings-model.js` | Every setting and its starting value |
| `src/parts.js` | The script and rule that Set up installs |
| `src/styles.js`, `src/extra.js` | Colors, type and layout |
| `preview/mock.js` | The demo devices |

Commit `dist/theater-control-card.js` along with source changes, since that is the file HACS serves.

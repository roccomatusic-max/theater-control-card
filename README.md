# Theater Control

Control screens for a home theater in Home Assistant. One card file gives you five tabs:

- **Theater**: now playing, scenes, volume, lights and power.
  - **Screen glow** (optional): light strips behind the screen get their own brightness bar, effects, a color target and a level in every scene. They go dark on play, come back on pause and fade up at the end. Choose the strips under **Settings**, **Lighting**, **Groups**, **Screen glow**. With **Match the movie** on, the glow takes the two main colors of the artwork, left and right, and the **Colors** button on the Lighting tab sets your own pair for a movie.
  - **Movie mode** (optional): a stripped-down playback screen with only the cover art, play/pause and power. Turn it on under **Settings**, **Movie mode**.
- **Lighting**: room plan, looks, groups and color for the theater lights.
- **Basement**: audio rooms, TVs and music.
- **Settings**: devices, scenes, lights, rooms, messages, shortcuts and health. Nothing is typed into a file.
- **Message**: a phone-sized page anyone in the house can open to send the theater a note.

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
| Theater: Movie Night, and one per scene | Scripts | Lets Siri, widgets, the Apple Watch and tags run a scene |
| Theater: Play or pause, Volume up, Volume down, Lights up | Scripts | Buttons for widgets and notifications |
| Theater Control: messages, shortcuts and alerts | Automations | Notes, phone buttons, tap tags, the wall button and alerts |
| Theater message, Theater reply, Theater messages | Helpers | Carry notes between the house and the theater |

These are managed by the card. Changes made to them by hand are replaced at the next update.

## Adding your own devices

Settings, Devices, **Add a device** takes anything Home Assistant knows about: lights, plugs, TVs, media players, shades, fans, thermostats, sensors, door sensors, locks, cameras, scripts and vacuums. Each gets controls that suit its type. You choose where it shows: behind a **Devices** button on the Theater, Lighting or Basement tab, on a tab of your own, or nowhere (scenes only).

A tab of your own is a real dashboard tab using `custom:theater-more-card`. An admin's save adds it to the dashboard automatically.

**Add a player** adds a Blu-ray player, console or second streamer. With more than one, the Theater tab shows a player switch that also changes the receiver input.

## Messages

Anyone signed in to Home Assistant can open the **Message** tab and send the theater a note. It appears on whichever theater tab is open, with reply buttons. A message can also pause the movie and raise the lights, or be said out loud.

From the **Basement** tab, **Message the house** sends a notification to the phones chosen under Settings, Messages, Goes to. Phones need the Home Assistant app.

## Shortcuts

Settings, Shortcuts covers Siri phrases, phone widgets, a now-playing notification with buttons, a prompt when someone leaves with the projector on, NFC tap tags and a wireless wall button. Each has a "Show me how" where a step happens on the phone.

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
| `src/settings-card.js`, `src/settings-more.js` | Settings tab |
| `src/message-card.js` | Message tab |
| `src/more-card.js`, `src/tiles.js`, `src/devices.js` | Your own tabs and the tiles for added devices |
| `src/settings-devices.js` | Players, added devices and tabs in Settings |
| `src/notes.js` | Notes between the house and the theater |
| `src/settings-model.js` | Every setting and its starting value |
| `src/parts.js` | The scripts, rules and helpers that Set up installs |
| `src/styles.js`, `src/extra.js` | Colors, type and layout |
| `preview/mock.js` | The demo devices |

Commit `dist/theater-control-card.js` along with source changes, since that is the file HACS serves.

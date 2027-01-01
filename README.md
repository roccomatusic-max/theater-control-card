# Theater Control

Control screens for a home theater in Home Assistant. One card file gives you five tabs:

- **Theater**: now playing, scenes, volume, lights and power.
  - **Screen glow** (optional): light strips behind the screen get their own brightness bar, effects, a color target and a level in every scene. They go dark on play, come back on pause and fade up at the end. Choose the strips under **Settings**, **Lighting**, **Groups**, **Screen glow**. With **Match the movie** on, the glow takes the two main colors of the artwork, left and right, and the **Colors** button on the Lighting tab sets your own pair for a movie.
  - **Movie mode** (optional): a stripped-down playback screen with only the cover art, play/pause and power. Turn it on under **Settings**, **Movie mode**.
- **Watch**: one wall of movies from Apple TV+, Disney+, Hulu, Peacock and Netflix. Each poster says which of your services includes it, or what it costs to rent on Apple TV. Tap Watch and it opens on the Apple TV, and the screen becomes the remote.
- **Lighting**: room plan, looks, levels and color for the theater lights. Tap a light on the plan, or drag across several, to set them together.
- **Basement**: audio rooms, TVs and music.
- **Settings**: devices, scenes, lights, rooms, phones, shortcuts and health. Nothing is typed into a file.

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
7. Under **Basement**, set up the rooms, then name the audio controller's inputs under **Audio inputs** so every room can switch between them.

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
| Theater Control: shortcuts and alerts | Automations | Phone buttons, tap tags, the wall button and alerts |

These are managed by the card. Changes made to them by hand are replaced at the next update.

## Adding your own devices

Settings, Devices, **Add a device** takes anything Home Assistant knows about: lights, plugs, TVs, media players, shades, fans, thermostats, sensors, door sensors, locks, cameras, scripts and vacuums. Each gets controls that suit its type. You choose where it shows: behind a **Devices** button on the Theater, Lighting or Basement tab, on a tab of your own, or nowhere (scenes only).

A tab of your own is a real dashboard tab using `custom:theater-more-card`. An admin's save adds it to the dashboard automatically.

**Add a player** adds a Blu-ray player, console or second streamer. With more than one, the Theater tab shows a player switch that also changes the receiver input.

## Phones and the doorbell

Under **Settings**, **Phones**, choose which phones get notifications (playback controls, the Live Activity, reminders and alerts) and, if you like, a doorbell that puts a note on the theater screens when it rings. Phones need the Home Assistant app.

Messaging between phones and the theater was removed in 1.19. An older dashboard's Message tab now shows a button that removes it.

## The Watch tab

The Watch tab is a wall of movies and a remote for the Apple TV. It needs three things.

1. **The tab.** New installs get it from `dashboard.yaml`. On a dashboard you already have, open Settings, Watch and tap **Add the tab**.
2. **A catalog key.** Posters, which service has each movie, and Apple's rent and buy prices come from the Streaming Availability API by Movie of the Night. Make a free account at developers.movieofthenight.com, copy the key, and paste it on the Watch tab or under Settings, Watch. The key is kept with your settings in Home Assistant and is sent only to that service. A key from RapidAPI works too.
3. **The Apple TV integration** in Home Assistant, with the Apple TV and its remote chosen under Settings, Devices.

How it picks: if a movie is included with a service you have, Watch opens it there. If several have it, the order under Settings, Watch decides. Renting and buying sit behind their own buttons and are never picked for you. Those buttons only open the movie in the Apple TV app; you confirm the purchase on the TV. The panel cannot pay for anything.

Apps differ in how they take a link, and they change. Some start the movie, some stop on its page, some only open. Under Settings, Watch, each service has a **Try it** button and a choice of link style, so you can find the one that works on your Apple TV. When an app lands on the wrong screen, the remote offers to press Play, open the movie in the Apple TV app instead, or type the title into the app's search.

Search answers as you type. Movies the panel has already loaded show at once, and the catalog's own answer follows about a quarter of a second after the last key. Titles are matched loosely, so "godfahter" still finds The Godfather, and among movies with the same name the best liked comes first. Words that describe a movie work too: a kind ("scary", "funny"), a decade or year ("80s", "2019"), and words from the story ("heist", "space station"). Those results come under their own heading.

Search by actor or director is optional and needs a second, free key, from [TMDB](https://www.themoviedb.org/): make an account, open Settings, then API, and copy the API Read Access Token (the shorter API Key works too). Paste it under Settings, Watch, Search by actor. A name in the search box, even one not quite finished or slightly misspelled, then brings that person's twelve best-known movies under "With ..." or "Directed by ...", and the movie catalog says where each plays. The same key makes a studio's name (Marvel, Pixar, Disney, DC, DreamWorks, Studio Ghibli, Illumination, A24, Blumhouse, Lucasfilm) bring that studio's twenty best-known movies, and the name of a series ("star wars") bring the series in order. One word alone is taken as a person only when no movie has that word in its title, so "hanks" finds Tom Hanks while "marvel" or "stone" stay titles; the full name always works. Each movie is one catalog lookup the first time; after that the list is remembered. This product uses the TMDB API but is not endorsed or certified by TMDB.

Home Assistant can name the Apple TV's current app only while that app is playing something. A movie waiting on its page looks the same as nothing at all, so once the Apple TV has accepted a movie the remote says it was sent, keeps Press Play, Send again and Type the title on screen, and confirms only when the movie is playing.

An Apple TV that has only just been woken refuses links for a few seconds (Home Assistant reports "Command failed: Open URL failed"). Watch waits after waking it, offers the link again a few times, and as a last resort opens the app by name and tries once more. If the movie still does not open, the remote says which step failed: the Apple TV did not wake, the app is not in its list of apps, the link was refused, or the app would not open.

Netflix is off until you switch it on under Settings, Watch. Netflix stopped opening a movie from a link in 2025 and stays out of the Apple TV app, so Watch opens the Netflix app instead, and the remote can type the title into its search once you have moved to the search box.

The wall keeps what it loaded for half a day, so ordinary browsing uses few of the key's lookups. Prices and availability are for the United States.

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
| `src/watch-card.js`, `src/watch-css.js` | Watch tab: the movie wall, one movie, and the remote |
| `src/catalog.js` | The movie catalog: lookups, the pick of an included service, prices and links |
| `src/people.js` | Search by actor or director, through TMDB |
| `src/settings-watch.js` | Watch page in Settings |
| `src/message-card.js` | Leftover page for the removed Message tab |
| `src/more-card.js`, `src/tiles.js`, `src/devices.js` | Your own tabs and the tiles for added devices |
| `src/settings-devices.js` | Players, added devices and tabs in Settings |
| `src/notes.js` | Notes between the house and the theater |
| `src/settings-model.js` | Every setting and its starting value |
| `src/parts.js` | The scripts, rules and helpers that Set up installs |
| `src/styles.js`, `src/extra.js` | Colors, type and layout |
| `preview/mock.js` | The demo devices |

Commit `dist/theater-control-card.js` along with source changes, since that is the file HACS serves.

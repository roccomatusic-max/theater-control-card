import { html, nothing } from 'lit';
import { phones, phoneName, notesHere, setNotesHere } from './notes.js';
import { DO_OPTIONS, personPhone, isAdmin, PARTS_VERSION, SHOW } from './parts.js';
import { syncWatch, hours } from './watch.js';

export const CHANGELOG = [
  ['1.26', 'Basement: every room can now switch to any input on the audio controller. Before, each room had fixed Music, TV and Theater buttons that sent made-up input names, so on most systems they switched nothing. The panel now reads the real inputs from the controller. Settings, Basement has a new Audio inputs list where you say what is plugged into each one, such as Sonos on Source 1, put them in order, and pick which one is the music player. Edit a room to leave out inputs it never uses. A room with up to three or four inputs shows them side by side; with more, it shows the one it is on and opens a list. Until you name any, each room offers everything the controller reports.'],
  ['1.25.1', 'Every tab: after a reload, a tab no longer shows a first-time message for a moment, such as "Set up the movie wall" on Watch, "still to choose" on Theater or "No lights chosen yet" on Lighting. Each tab drew before your saved settings had arrived from Home Assistant and took that to mean nothing was set up. Now a tab waits until the settings are known, and each device keeps a copy of them so the tab can draw at once and correct itself when Home Assistant answers.'],
  ['1.25', 'Theater: the Projector and Receiver switches answer your tap at once. The switch moves straight away and the row says "Turning on" or "Turning off", with the switch shown as an outline, until the device itself reports the change. Only then does it read On or Off, so the panel never claims a state the device has not reported. If Home Assistant refuses the command, or the device has not changed after 90 seconds (projector) or 30 seconds (receiver), the switch goes back to what the device reports and the row says "Did not turn on" or "Did not turn off". While it waits, the panel asks Home Assistant to read the device again every few seconds, so a slow status check no longer holds the answer up. Tapping an offline device says it is offline instead of doing nothing.'],
  ['1.24.3', 'Watch: the remote no longer says an app "did not open" when the Apple TV accepted the movie. Home Assistant can only tell which app is up while something is playing, so a movie waiting on its page looked like nothing had happened. The remote now says the movie was sent, and keeps Press Play, Send again, Open the app and Type the title on screen until it is playing. Settings, About shows the full version number.'],
  ['1.24.2', 'Watch: an Apple TV that has only just been woken turns a movie link down ("Open URL failed"). The panel now waits longer after waking it and offers the link again a few times, then opens the app by name and tries once more. When a movie still will not open, the remote says which step failed: the Apple TV did not wake, the app is not installed on it, it refused the link, or the app would not open. Settings, Watch marks a service whose app is missing from the Apple TV.'],
  ['1.24.1', 'Watch: search tells a studio, a series and a person apart. "marvel", "pixar", "disney" or "dc" bring that studio\'s movies, and "star wars" the whole series, each under its own heading (these need the TMDB key). One word counts as a person only when it is a name and nothing else, so "hanks" still finds Tom Hanks and "marvel" no longer finds Elizabeth Marvel; her full name does. Titles that only look like the search are gone when real matches exist.'],
  ['1.24', 'Watch: search by actor or director. Type a name such as "tom hanks" and their best-known movies come up under their name, each with the service that has it or its price. It needs a free key from themoviedb.org, added under Settings, Watch, Search by actor.'],
  ['1.23', 'Watch: a quicker, more forgiving search. Movies the panel has already loaded show as you type, and the catalog answers a moment later. A misspelled title still finds the movie, the best-known match comes first, and you can describe what you want instead of naming it: "scary 80s", "funny christmas", "heist". Also: marking a movie you own is now a small icon at the top of the movie page.'],
  ['1.22', 'Watch: Netflix joins the wall. Switch it on under Settings, Watch. Netflix does not open a movie from a link any more, so Watch opens the Netflix app and the remote types the title into its search for you. Also new: mark movies you own on Apple TV, one at a time on the movie or as a pasted list in Settings. They show as Owned with no price, and Watch opens your copy.'],
  ['1.21.2', 'Watch: the key box in Settings cut a catalog key off at 40 characters, so a longer key was turned down. It takes the whole key now, and when a key is turned down the Watch tab offers a box to paste it again.'],
  ['1.21.1', 'Watch: a catalog key pasted with a stray space, line break, quote or hidden character now works, where before the wall said the catalog could not be reached. When a lookup does fail, the message says why.'],
  ['1.21', 'A Watch tab: one wall of movies from Apple TV+, Disney+, Hulu and Peacock, with a tag on each poster for the service that includes it, or the price to rent it on Apple TV. Watch opens the movie on the Apple TV in a service you already pay for, and the iPad becomes the remote. Nothing is ever rented or bought from the panel. Set it up under Settings, Watch.'],
  ['1.20', 'A clearer look on every tab. Theater: the running scene says On now, a starting scene shows each step as it finishes, the poster is bigger with the controls beside it, and the small room plan is crisp. Lighting: Looks, Levels and Color are three sections, you can tap or drag across lights on the plan and set them together, and phones get the plan as a slim strip. Basement: bigger music artwork, and rooms that are off fold to one line. Small text is larger and brighter throughout.'],
  ['1.19', 'Messaging is gone: the Message tab, notes on the theater screens and Message the house. The phone list and the doorbell note stay, under Settings, Phones.'],
  ['1.18', 'Match the movie gives the screen glow the two main colors of the artwork, left and right, and a Colors button lets you set your own pair for any movie.'],
  ['1.17', 'Screen glow: light strips behind the screen get their own group, effects, a color target, a place in every scene, and follow the movie by going dark on play and returning on pause.'],
  ['1.16', 'Movie mode: a stripped-down screen for playback with only the cover art, play/pause and power. It is off until you turn it on under Settings, Movie mode, where you choose when it shows up, how it looks and what the power button does.'],
  ['1.15', 'Source buttons pick their input from the receiver itself, flag any that do not match, and opening an app switches the receiver to that player.'],
  ['1.14', 'App tiles grow to fill the space: the fewer apps you choose, the bigger each one is.'],
  ['1.13', 'Pictures for apps are now picked straight from your device and saved with your settings. No folder or file names needed.'],
  ['1.12', 'Find my pictures accepts many more file names and types, and shows which apps it could not match.'],
  ['1.11', 'App tiles have a symbol for the kind of app, can show your own pictures, and no longer stretch.'],
  ['1.10', 'An Apps view on the Theater tab that opens any app on the player. Showtime: set when the movie starts and the scene runs by itself. A watch log of what played and for how long.'],
  ['1.9', 'Add any device, with controls that suit its type, on any tab or a tab of your own. Several players with a switch on the Theater tab. Scenes can set added devices. TVs that cannot be switched on over the network no longer show an error.'],
  ['1.8', 'Custom color reaches deep colors: a brightness slider, seven deep presets, and full strength that is easy to hit on the wheel.'],
  ['1.7', 'Saving is safer: a screen left open can no longer undo newer settings, and every save is checked. No more example device names; every slot starts empty until you choose.'],
  ['1.6', 'A Live Activity on the iPhone lock screen while a movie plays.'],
  ['1.5', 'Notes between the house and the theater, with answers. Shortcuts for Siri, the lock screen, tap tags and a wall button. Search in Settings, with undo for recent changes. A health page, a support snapshot and phone alerts.'],
  ['1.4', 'One-tap Set up with no files to upload. Artwork now retries until it loads.'],
  ['1.3', 'The Settings tab: devices, scenes, lighting, rooms, backup and guest lock.'],
  ['1.2', 'Lighting and Basement tabs.'],
  ['1.1', 'Scrubbing, scene previews, the usual-volume marker, the sound format badge and dark-room mode.'],
];

const LABELS = {
  'theater.apps': 'Apps on the Theater tab', 'theater.appArt': 'Pictures for apps', 'theater.showLead': 'Warm-up before showtime',
  'theater.maxVolume': 'Maximum volume', 'theater.usualVolume': 'Usual volume', 'theater.step': 'Volume step', 'theater.hold': 'Power button hold time', 'theater.art': 'Show artwork', 'theater.ends': 'Show the end time', 'theater.badge': 'Sound format badge', 'theater.sources': 'Source buttons',
  'display.title': 'Home screen title', 'display.dark': 'Dark-room mode', 'display.darkDelay': 'Dark-room start', 'display.darkWake': 'Dark-room controls time', 'display.clock': 'Clock', 'display.dim': 'Dim after sunset', 'display.plan': 'Room plan style', 'display.haptics': 'Vibrate on tap', 'display.movie': 'Movie mode',
  'entities.projector': 'Projector', 'entities.receiver': 'Receiver', 'entities.player': 'Apple TV', 'entities.remote': 'Apple TV remote', 'entities.music': 'Music player',
  'lighting.columns': 'Ceiling lights', 'lighting.wall': 'Wall sconces', 'lighting.glow': 'Screen glow strips', 'lighting.glowPlay': 'Glow during the movie', 'lighting.glowBias': 'Glow dim white level', 'lighting.glowPause': 'Glow when paused', 'lighting.glowEnd': 'Glow fade up at the end', 'lighting.glowSeg': 'Glow segments', 'lighting.glowFlip': 'Glow left and right swapped', 'lighting.matchGlow': 'Glow colors from the artwork', 'lighting.entry': 'Entry sconces', 'lighting.custom': 'Light groups', 'lighting.screenSide': 'Screen side off', 'lighting.matchStrength': 'Match the movie strength', 'lighting.follow': 'Follow the movie levels', 'lighting.colors': 'Preset colors',
  'basement.rooms': 'Rooms', 'basement.muteSkip': 'Mute all rooms', 'basement.inputs': 'Audio inputs', 'basement.musicInput': 'Music player input', 'lock.settings': 'Guest lock',
  'messages.toTheater': 'Quick messages', 'messages.replies': 'Reply buttons', 'messages.house': 'Messages to the house', 'messages.houseReplies': 'Answers from the house', 'messages.phones': 'Phones', 'messages.notifyAnswers': 'Answers as notifications', 'messages.sayHouse': 'Say house messages out loud', 'messages.houseSpeakers': 'House speakers', 'messages.theaterSpeaker': 'Theater speaker', 'messages.tts': 'Voice', 'messages.dnd': 'Hold notes during a movie', 'messages.allow': 'Always let through', 'messages.doorbell': 'Doorbell',
  'shortcuts.nowPlaying': 'Controls in a notification', 'shortcuts.live': 'Live Activity', 'shortcuts.liveUrl': 'Live Activity link', 'shortcuts.leave': 'Ask before I leave it on', 'shortcuts.people': 'People to ask', 'shortcuts.tags': 'Tap tags', 'shortcuts.button': 'Wall button',
  'devices.mainName': 'Main player name', 'devices.mainSource': 'Main player input', 'devices.players': 'Players', 'devices.extra': 'Added devices', 'devices.tabs': 'Your tabs',
  'health.alert': 'Alert my phone', 'health.wait': 'Wait before alerting',
  'watch.key': 'Movie catalog key', 'watch.tmdb': 'TMDB key for search by actor', 'watch.services': 'Your services', 'watch.prices': 'Apple TV prices', 'watch.scene': 'Start a scene with Watch', 'watch.sceneId': 'Scene started with Watch', 'watch.links': 'How apps are handed a movie', 'watch.owned': 'Movies you own',
};
const SEC_NAME = { movie: 'Movie mode', devices: 'Devices', entities: 'Devices', theater: 'Theater', scenes: 'Scenes', lighting: 'Lighting', basement: 'Basement', messages: 'Phones', shortcuts: 'Shortcuts', display: 'Display', system: 'System', lock: 'System', health: 'Health', watch: 'Watch' };
const SEC_PAGE = { entities: 'devices', lock: 'system' };
/* Things search can find that are not named after something you made yourself. */
const INDEX = [
  ['Add a device', 'Plugs, shades, fans, TVs, sensors, locks, cameras', 'devices'], ['Add a player', 'Blu-ray, console, second streamer', 'devices'],
  ['Projector', 'Which device is the projector', 'devices'], ['Receiver', 'Which device sets theater volume', 'devices'], ['Apple TV', 'Which device plays the movie', 'devices'], ['Music player', '', 'devices'],
  ['Maximum level', 'Maximum volume. The slider stops here', 'theater'], ['Usual level', 'Usual volume. The small marker on the volume bar', 'theater'], ['Plus and minus step', 'Volume step', 'theater'], ['Hold time', 'Power button', 'theater'], ['Source buttons', 'Inputs on the home screen', 'theater'], ['Show artwork', 'Poster on the home screen', 'theater'], ['Show the end time', '', 'theater'], ['Show the sound format badge', 'Dolby Atmos, DTS', 'theater'],
  ['Apps on the Theater tab', 'App launcher, Netflix, Disney+', 'theater'], ['Warm-up before showtime', 'Showtime', 'theater'], ['Watch log', 'What played and for how long', 'system'],
  ['Scenes', 'Movie Night, Gaming, Intermission, All Off', 'scenes'],
  ['Ceiling', 'Ceiling lights and their layout', 'lighting'], ['Screen glow', 'Light strips behind the screen, effects, bias light', 'lighting'], ['Follow the movie', 'Light levels when playing and paused', 'lighting'], ['Match the movie', 'Color strength from the artwork', 'lighting'], ['Preset colors', '', 'lighting'], ['Saved looks', '', 'lighting'], ['Screen side off', 'Lights nearest the screen', 'lighting'],
  ['Rooms', 'Audio zones, TVs and volume limits', 'basement'], ['Rooms included', 'Mute all', 'basement'], ['Audio inputs', 'Name the inputs on the audio controller: Sonos, TVs, the theater', 'basement'], ['Music player input', 'Which input the Sonos is plugged into', 'basement'],
  ['Notifications go to', 'Phones that get notifications', 'messages'], ['Doorbell', '', 'messages'],
  ['Siri', 'Voice shortcuts', 'shortcuts'], ['Lock-screen buttons', 'Widgets on your phone', 'shortcuts'], ['Controls in a notification', '', 'shortcuts'], ['Live Activity on the lock screen', 'Dynamic Island, now playing on your iPhone', 'shortcuts'], ['Ask before I leave it on', 'Leaving home', 'shortcuts'], ['Tap tags', 'NFC stickers', 'shortcuts'], ['Wall button', '', 'shortcuts'],
  ['Movie mode', 'Cover art, play/pause and power only', 'movie'], ['Movie mode background', 'Black, soft color, blurred art', 'movie'], ['Movie mode power button', 'Tap or hold, and which scene it runs', 'movie'],
  ['Fade to dim red during a movie', 'Dark-room mode', 'display'], ['Title on the home screen', 'Name', 'display'], ['Clock', '12 or 24 hour', 'display'], ['Dim the screens after sunset', '', 'display'], ['Room plan style', 'Rings or dots', 'display'], ['Vibrate on tap', '', 'display'],
  ['Save all settings', 'Backup', 'system'], ['Restore', 'Bring a backup back', 'system'], ['Hold to open Settings', 'Guest lock', 'system'], ['Home Assistant parts', 'Set up, update, repair', 'system'], ['Reset', '', 'system'],
  ['Movie catalog key', 'Needed for the movie wall on the Watch tab', 'watch'], ['Search by actor', 'A TMDB key, so a name in the search brings that person\'s movies', 'watch'], ['Your services', 'Apple TV+, Disney+, Hulu, Peacock, Netflix, and which to prefer', 'watch'], ['Apple TV prices', 'Rent and buy cost on a poster', 'watch'], ['Start a scene with Watch', 'Movie Night when you pick a movie', 'watch'], ['How each app is handed a movie', 'Links, when an app will not open the movie', 'watch'], ['Movies you own', 'Owned on Apple TV, paste a list', 'watch'], ['Watch tab', 'Add it to the dashboard', 'watch'],
  ['Copy a support snapshot', 'Text to paste when something breaks', 'health'], ['Alert my phone', 'If a part stops answering', 'health'],
];
const clone = (v) => JSON.parse(JSON.stringify(v));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fmt = (v) => (v === true ? 'On' : v === false ? 'Off' : v === '' || v == null ? 'none' : String(v));
const simple = (v) => v == null || typeof v !== 'object';
const hasIds = (a) => Array.isArray(a) && a.length > 0 && a.every((x) => x && typeof x === 'object' && x.id);
const when = (t) => {
  const d = new Date(t);
  const days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5);
  const clock = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return days <= 0 ? `Today, ${clock}` : days === 1 ? 'Yesterday' : d.toLocaleDateString([], { weekday: 'long' });
};
const ago = (iso) => {
  if (!iso) return '';
  const s = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  return s < 90 ? `${s} seconds ago` : s < 5400 ? `${Math.round(s / 60)} minutes ago` : s < 129600 ? `${Math.round(s / 3600)} hours ago` : `${Math.round(s / 86400)} days ago`;
};

const HOWTO = {
  siri: ['Teach Siri a phrase', [
    html`On your iPhone, open the <b>Shortcuts</b> app.`,
    html`Tap <b>+</b> in the top right corner to start a new shortcut.`,
    html`Tap <b>Add Action</b>, then type <b>Home Assistant</b> in the search box.`,
    html`Tap <b>Run Script</b>, then choose the script named <b>Theater: Movie Night</b>.`,
    html`Tap the name at the top of the screen, choose <b>Rename</b>, and type the words you want to say, such as <b>Movie night</b>.`,
    html`Tap <b>Done</b>. Now say "Hey Siri, movie night".`,
    html`Repeat for <b>Theater: All Off</b>, <b>Theater: Play or pause</b> and any other scene.`,
  ]],
  widget: ['Put buttons on your phone', [
    html`On your iPhone, open the <b>Home Assistant</b> app.`,
    html`Go to <b>Settings</b>, then <b>Companion app</b>, then <b>Widgets</b>, and tap <b>Create widget</b>.`,
    html`Add <b>Theater: Play or pause</b>, <b>Theater: Volume down</b>, <b>Theater: Volume up</b> and <b>Theater: Lights up</b>, then save.`,
    html`Press and hold an empty spot on your Home Screen or Lock Screen, then tap <b>Edit</b> or <b>Customize</b>.`,
    html`Add a widget, choose <b>Home Assistant</b>, and pick the widget you just made.`,
    html`Tap <b>Done</b>. The exact wording changes a little between iPhone versions.`,
  ]],
  live: ['Allow Live Activities on your iPhone', [
    html`This needs iOS 17.2 or later and Home Assistant 2026.7 or later.`,
    html`On your iPhone, open the <b>Settings</b> app (the grey gear, not Home Assistant).`,
    html`Scroll down and tap <b>Apps</b>, then tap <b>Home Assistant</b>.`,
    html`Tap <b>Live Activities</b> and switch on <b>Allow Live Activities</b>.`,
    html`Open the <b>Home Assistant</b> app once and accept the privacy notice if it appears.`,
    html`Back here, switch on <b>Live Activity on the lock screen</b> and tap <b>Save</b>. Start a movie and lock your phone.`,
  ]],
  tag: ['Make a tap tag', [
    html`Buy blank NFC stickers (often sold as "NTAG215"). They cost very little.`,
    html`On your iPhone, open the <b>Home Assistant</b> app.`,
    html`Go to <b>Settings</b>, then <b>Tags</b>, then tap <b>Add tag</b>.`,
    html`Type a name such as <b>Theater door</b> and tap <b>Create and write</b>.`,
    html`Hold the top of your phone against the sticker until it confirms.`,
    html`Come back to this page and tap <b>Add</b> under Tap tags. The new tag will be in the list.`,
  ]],
};

export function installMore(C) {
  const P = C.prototype;

  /* ---------- recently changed ---------- */
  P._diff = function (before, after) {
    const out = [];
    const t = Date.now();
    const items = (sec, key, a, b) => {
      const ids = new Set([...a.map((x) => x.id), ...b.map((x) => x.id)]);
      ids.forEach((id) => {
        const o = a.find((x) => x.id === id);
        const n = b.find((x) => x.id === id);
        if (same(o, n)) return;
        let text = !o ? 'Added' : !n ? 'Removed' : 'Edited';
        if (o && n && o.levels && n.levels) {
          const names = { ceiling: 'Ceiling', wall: 'Wall sconces', entry: 'Entry sconces' };
          const k = Object.keys(names).find((x) => o.levels[x] !== n.levels[x]);
          if (k) text = `${names[k]} ${n.levels[k]}%, was ${o.levels[k]}%`;
        }
        if (o && n && o.limit !== n.limit) text = `Limit ${n.limit}, was ${o.limit}`;
        out.push({ t, sec, key, id, label: (n || o).name || 'Item', text, old: o || null });
      });
    };
    this._changed.forEach((sec) => {
      const a = before[sec];
      const b = after[sec];
      if (a === undefined || same(a, b)) return;
      if (Array.isArray(b)) return items(sec, null, a, b);
      Object.keys(b).forEach((key) => {
        if (same(a[key], b[key])) return;
        if (key === 'appArt') return;
        if (sec === 'watch' && key === 'owned') return out.push({ t, sec, key, label: LABELS['watch.owned'], text: `${(b[key] || []).length} marked, was ${(a[key] || []).length}`, old: clone(a[key] ?? []) });
        if (hasIds(a[key]) || hasIds(b[key])) return items(sec, key, a[key] || [], b[key] || []);
        /* The keys are secrets of a sort, so the log never spells them out. */
        const quiet = sec === 'watch' && (key === 'key' || key === 'tmdb');
        out.push({ t, sec, key, label: LABELS[`${sec}.${key}`] || key, text: !quiet && simple(b[key]) && simple(a[key]) ? `${fmt(b[key])}, was ${fmt(a[key])}` : 'Edited', old: clone(a[key] ?? null) });
      });
    });
    return out;
  };
  P._undo = async function (ch) {
    if (this._dirty) return this._say('Save or cancel your other changes first');
    const d = this.d;
    if (ch.id) {
      const list = ch.key == null ? d[ch.sec] : d[ch.sec][ch.key] || [];
      const next = ch.old ? (list.some((x) => x.id === ch.id) ? list.map((x) => (x.id === ch.id ? ch.old : x)) : [...list, ch.old]) : list.filter((x) => x.id !== ch.id);
      this._put(ch.sec, ch.key, next);
    } else this._put(ch.sec, ch.key, ch.old);
    await this._save({ undo: ch });
    this._say(`${ch.label} put back`);
  };

  /* ---------- search ---------- */
  P._hits = function () {
    const q = (this._q || '').trim().toLowerCase();
    if (q.length < 2) return [];
    const d = this.d;
    const own = [
      ...d.scenes.map((s) => [s.name, 'Scene', 'scenes', () => (this._scene = s.id)]),
      ...d.basement.rooms.map((r) => [r.name, `Room, limit ${r.limit}`, 'basement']),
      ...d.lighting.custom.map((g) => [g.name, 'Light group', 'lighting']),
      ...(Array.isArray(this._data.looks) ? this._data.looks.map((l) => [l.name, 'Saved look', 'lighting']) : []),
      ...d.lighting.colors.map((c) => [c.name, 'Preset color', 'lighting']),
      ...d.devices.extra.map((x) => [x.name, 'Added device', 'devices']),
      ...d.devices.players.map((x) => [x.name, 'Player', 'devices']),
      ...d.devices.tabs.map((x) => [x.name, 'Your tab', 'devices']),
      ...Object.entries(d.entities).map(([k, id]) => [this._name(id), `Linked as ${LABELS[`entities.${k}`] || k}`, 'devices']),
    ];
    const match = ([a, b]) => `${a} ${b}`.toLowerCase().includes(q);
    return { fixed: INDEX.filter(match), own: own.filter(match) };
  };
  P._go = function (sec, label, pre) {
    this._q = '';
    this._sec = sec;
    this._sheet = null;
    pre && pre();
    if (sec === 'system' || sec === 'health') this._refreshParts();
    this.updateComplete.then(() =>
      requestAnimationFrame(() => {
        const row = [...this.renderRoot.querySelectorAll('.sr')].find((r) => r.querySelector('.t b') && r.querySelector('.t b').textContent.trim() === label) || [...this.renderRoot.querySelectorAll('.ct')].find((r) => r.textContent.trim() === label);
        if (!row) return;
        row.scrollIntoView({ block: 'center' });
        row.classList.remove('hit');
        void row.offsetWidth;
        row.classList.add('hit');
      })
    );
  };
  P._mark = function (text) {
    const q = (this._q || '').trim();
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    return i < 0 || !q ? text : html`${text.slice(0, i)}<mark>${text.slice(i, i + q.length)}</mark>${text.slice(i + q.length)}`;
  };
  P._p_search = function () {
    const h = this._hits();
    const res = ([label, desc, sec, pre]) => this._row(this._mark(label), desc, html`<span class="where">${SEC_NAME[sec]}</span><button class="val" @click=${() => this._go(sec, label, pre)}>Go</button>`);
    const changes = this._data.changes || [];
    const none = !Array.isArray(h) && !h.fixed.length && !h.own.length;
    return html`<div class="cols">
      <div class="stack">
        ${Array.isArray(h)
          ? this._card('', this._row('Type in the search box', 'It finds any option, and any scene, room, look, color or device by name'))
          : none
          ? this._card('', this._row('Nothing matches', 'Try a shorter word, such as "vol" or "sconce"'))
          : html`${h.fixed.length ? this._card('Settings', ...h.fixed.map(res)) : nothing}${h.own.length ? this._card('Yours', ...h.own.map(res)) : nothing}`}
      </div>
      <div class="stack">
        ${this._card(
          'Recently changed',
          ...(changes.length
            ? changes.slice(0, 6).map((ch) => this._row(ch.label, `${ch.text}. ${when(ch.t)}`, html`<span class="where">${SEC_NAME[ch.sec]}</span><button class="val" @click=${() => this._undo(ch)}>Undo</button>`))
            : [this._row('Nothing yet', 'Each change you save appears here, with a way to put it back')])
        )}
      </div>
    </div>`;
  };

  /* ---------- generic sheets ---------- */
  P._opts = function (o) {
    this._sheet = { type: 'opts', ...o, sel: new Set(o.selected || []) };
  };
  P._list = function (title, items, done, hint = '', max = 6) {
    this._sheet = { type: 'list', title, items: [...items], done, hint, max };
  };
  P._renderSheetMore = function (sh, wrap, close) {
    if (sh.type === 'opts') {
      const tap = (id) => {
        if (!sh.multi) {
          this._sheet = null;
          return sh.done(id);
        }
        const sel = new Set(sh.sel);
        sel.has(id) ? sel.delete(id) : sel.add(id);
        this._sheet = { ...sh, sel };
      };
      return wrap(sh.title, html`<p class="sheet-title">${sh.title}</p>${sh.hint ? html`<p class="sub" style="margin-bottom:8px">${sh.hint}</p>` : nothing}
        <div class="scroll">${sh.options.length ? sh.options.map(([id, name, desc]) => html`<div class="setrow"><span>${name}${desc ? html`<br /><small class="sub">${desc}</small>` : nothing}</span>
          <button class="val ${sh.sel.has(id) ? 'go' : ''}" aria-pressed=${sh.sel.has(id)} @click=${() => tap(id)}>${sh.multi ? (sh.sel.has(id) ? 'Chosen' : 'Choose') : sh.sel.has(id) ? 'Current' : 'Choose'}</button></div>`) : html`<p class="sub">${sh.empty || 'Nothing to choose from yet.'}</p>`}</div>
        <div class="btnrow"><button class="key" @click=${close}>Cancel</button>${sh.multi ? html`<button class="key go" @click=${() => { this._sheet = null; sh.done([...sh.sel]); }}>Use ${sh.sel.size || 'none'}</button>` : nothing}</div>`);
    }
    if (sh.type === 'list') {
      const set = (items) => (this._sheet = { ...sh, items });
      return wrap(sh.title, html`<p class="sheet-title">${sh.title}</p>${sh.hint ? html`<p class="sub">${sh.hint}</p>` : nothing}
        ${sh.items.map((t, i) => html`<div class="listed"><input class="field" aria-label=${`Item ${i + 1}`} maxlength="40" .value=${t} @input=${(e) => (sh.items[i] = e.target.value)} />
          <button class="val red" style="align-self:center" @click=${() => set(sh.items.filter((_, j) => j !== i))}>Remove</button></div>`)}
        ${sh.items.length < sh.max ? html`<div class="listed"><button class="val" @click=${() => set([...sh.items, ''])}>Add another</button></div>` : nothing}
        <div class="btnrow"><button class="key" @click=${close}>Cancel</button><button class="key go" @click=${() => { this._sheet = null; sh.done([...new Set(sh.items.map((x) => x.trim()).filter(Boolean))]); }}>Done</button></div>`);
    }
    if (sh.type === 'howto') {
      const [title, steps] = HOWTO[sh.id];
      return wrap(title, html`<p class="sheet-title">${title}</p><div class="scroll"><ol class="steps">${steps.map((s) => html`<li>${s}</li>`)}</ol></div>
        <div class="btnrow"><button class="key go" @click=${close}>Done</button></div>`);
    }
    if (sh.type === 'watch') {
      const log = this._data.watchLog || [];
      const date = (n) => new Date(n * 1000).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      const text = log.map((e) => `${date(e.n)}\t${e.t}\t${e.app || ''}\t${hours(e.d)}`).join('\n');
      return wrap('Watch log', html`<p class="sheet-title" style="margin-bottom:2px">Watch log</p>
        <p class="sub" style="margin:0 0 8px">${log.length ? `${log.length} showings, ${hours(log.reduce((n, e) => n + e.d, 0))} in all` : sh.busy ? 'Reading Home Assistant history' : 'Nothing yet. Anything that plays for five minutes or more is listed here.'}</p>
        <div class="scroll">${log.map((e) => html`<div class="setrow"><span>${e.t}<br /><small class="sub">${date(e.n)}${e.app ? `, ${e.app}` : ''}${e.p && e.p !== e.app ? `, on ${e.p}` : ''}</small></span><span class="where">${hours(e.d)}${e.len && e.len >= e.d ? ` of ${hours(e.len)}` : ''}</span></div>`)}</div>
        <div class="btnrow">
          ${log.length ? html`<button class="key danger" @click=${() => this._confirm('Clear the watch log?', 'Showings from the last ten days will come back from Home Assistant history.', 'Clear', () => this._saveData({ watchLog: [] }))}>Clear</button>
            <button class="key" @click=${() => (this._sheet = { type: 'copy', title: 'Watch log as text', hint: 'Copy this and paste it into a note or a spreadsheet. Columns are date, title, app and time watched.', text })}>Copy as text</button>` : nothing}
          <button class="key go" @click=${close}>Done</button>
        </div>`);
    }
    if (sh.type === 'appart') {
      const norm = (t) => t.toLowerCase().replace(/\.[a-z0-9]+$/i, '').replace(/[^a-z0-9]+/g, '');
      /* A picture is shrunk and stored with the settings, so there is no folder to manage and every screen gets it. */
      const shrink = (file) =>
        new Promise((ok, bad) => {
          const url = URL.createObjectURL(file);
          const img = new Image();
          img.onload = () => {
            const max = 112;
            const k = Math.min(1, max / Math.max(img.naturalWidth || max, img.naturalHeight || max));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round((img.naturalWidth || max) * k));
            c.height = Math.max(1, Math.round((img.naturalHeight || max) * k));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            let out = c.toDataURL('image/webp', 0.9);
            if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/png');
            ok(out);
          };
          img.onerror = () => { URL.revokeObjectURL(url); bad(new Error('not an image')); };
          img.src = url;
        });
      const setOne = async (a, file) => {
        if (!file) return;
        try {
          sh.art[a] = await shrink(file);
          this._sheet = { ...sh };
        } catch (_) {
          this._say(`${file.name} is not a picture this browser can open. Try a PNG or JPG.`);
        }
      };
      const setMany = async (files) => {
        let n = 0;
        const missed = [];
        for (const f of files) {
          const fn = norm(f.name);
          const a = sh.apps.find((x) => norm(x) === fn) || sh.apps.find((x) => fn.includes(norm(x)) || norm(x).includes(fn));
          if (!a) { missed.push(f.name); continue; }
          try { sh.art[a] = await shrink(f); n++; } catch (_) { missed.push(f.name); }
        }
        this._sheet = { ...sh };
        this._say(missed.length ? `Matched ${n}. Could not place: ${missed.join(', ')}. Use Choose next to the app instead.` : `Matched all ${n}`);
      };
      const pickFile = (multiple, done) => {
        const i = document.createElement('input');
        i.type = 'file';
        i.accept = 'image/*';
        i.multiple = multiple;
        i.onchange = () => done([...i.files]);
        i.click();
      };
      const have = sh.apps.filter((a) => sh.art[a]).length;
      return wrap('Pictures for apps', html`<p class="sheet-title" style="margin-bottom:2px">Pictures for apps</p>
        <p class="sub" style="margin:0 0 8px">Pick a picture from this device for each app. ${have} of ${sh.apps.length} have one. Pictures are saved with your settings, so there is no folder to set up.</p>
        <div class="scroll">${sh.apps.map((a) => html`<div class="setrow">
          <span style="display:flex;align-items:center;gap:12px;min-width:0"><span style="flex:0 0 44px;height:44px;display:grid;place-items:center;border-radius:10px;background:var(--key-2)">${sh.art[a] ? html`<img alt="" src=${sh.art[a]} style="max-width:36px;max-height:36px;object-fit:contain" />` : nothing}</span><span>${a}</span></span>
          <span style="display:flex;gap:6px">${sh.art[a] ? html`<button class="val red" @click=${() => { delete sh.art[a]; this._sheet = { ...sh }; }}>Remove</button>` : nothing}
            <button class="val ${sh.art[a] ? '' : 'go'}" aria-label=${`Choose a picture for ${a}`} @click=${() => pickFile(false, (f) => setOne(a, f[0]))}>${sh.art[a] ? 'Change' : 'Choose'}</button></span></div>`)}</div>
        <div class="btnrow"><button class="key" @click=${() => pickFile(true, setMany)}>Choose several at once</button><button class="key" @click=${close}>Cancel</button>
          <button class="key go" @click=${async () => { this._put('theater', 'appArt', Object.fromEntries(Object.entries(sh.art).filter(([, v]) => v))); this._sheet = null; await this._save(); }}>Save pictures</button></div>`);
    }
    if (sh.type === 'news') {
      return wrap("What's new", html`<p class="sheet-title">What's new</p>
        <div class="scroll">${CHANGELOG.map(([v, t]) => html`<div class="setrow"><span><b style="font-weight:600">Version ${v}</b><br /><small class="sub">${t}</small></span></div>`)}</div>
        <div class="btnrow"><button class="key go" @click=${close}>Done</button></div>`);
    }
    if (sh.type === 'copy') {
      return wrap(sh.title, html`<p class="sheet-title">${sh.title}</p><p class="sub" style="margin-bottom:8px">${sh.hint}</p>
        <textarea class="field" readonly aria-label=${sh.title} .value=${sh.text}></textarea>
        <div class="btnrow"><button class="key" @click=${close}>Close</button>
          <button class="key go" @click=${async () => { try { await navigator.clipboard.writeText(sh.text); this._say('Copied'); } catch (_) { this._say('Could not copy. Select the text and copy it by hand.'); } }}>Copy</button></div>`);
    }
    return nothing;
  };

  /* ---------- apps, showtime, watch log ---------- */
  P._appsCard = function () {
    const t = this.d.theater;
    const p = this._st(this.d.entities.player);
    const all = (p && p.attributes.source_list) || [];
    const chosen = (t.apps || []).filter((a) => all.includes(a));
    return this._card(
      'Apps and showtime',
      this._row('Apps on the Theater tab', !p ? 'Choose the main player first' : !all.length ? 'This player does not list its apps' : chosen.length ? chosen.join(', ') : `The first ${Math.min(12, all.length)} of ${all.length}`, html`<button class="val" ?disabled=${!all.length} @click=${() => this._opts({ title: 'Apps to show', multi: true, options: all.map((a) => [a, a]), selected: chosen, hint: 'Shown in the order you tick them. Choose none to show the first twelve.', done: (v) => this._put('theater', 'apps', v) })}>Choose</button>`),
      this._row('Pictures for apps', Object.keys(t.appArt || {}).length ? `${Object.keys(t.appArt).length} apps have your own picture` : 'Each app shows a plain symbol until you pick a picture for it', html`<button class="val" ?disabled=${!all.length} @click=${() => (this._sheet = { type: 'appart', apps: chosen.length ? chosen : all.slice(0, 12), art: { ...(t.appArt || {}) } })}>Set up</button>`),
      this._row('Warm-up before showtime', this._hass.states[SHOW] ? 'How early the scene starts, so the projector is ready' : 'Showtime needs one more part. Tap Update under System.', this._stepper(t.showLead == null ? 3 : t.showLead, (v) => this._put('theater', 'showLead', v), { step: 1, min: 0, max: 15, unit: ' min', label: 'Warm-up before showtime' }))
    );
  };
  P._watchCard = function () {
    const log = this._data.watchLog || [];
    const month = log.filter((e) => e.n * 1000 > Date.now() - 30 * 864e5);
    const open = async () => {
      this._sheet = { type: 'watch', busy: true };
      const ok = await syncWatch(this);
      if (this._sheet && this._sheet.type === 'watch') this._sheet = { type: 'watch' };
      if (!ok) this._say('Home Assistant history could not be read, so this shows what was already kept');
    };
    return this._card('Watch log', this._row(month.length ? `${month.length} showings in the last 30 days` : 'Nothing in the last 30 days', month.length ? `${hours(month.reduce((n, e) => n + e.d, 0))} watched` : 'What played and for how long, from Home Assistant history', html`<button class="val" @click=${open}>Open</button>`));
  };

  /* ---------- Phones and the doorbell ---------- */
  P._p_messages = function () {
    const M = this.d.messages;
    const set = (k) => (v) => this._put('messages', k, v);
    const all = phones(this._hass);
    return html`<div class="cols">
      <div class="stack">
        ${this._card(
          'Phones',
          this._row(
            'Notifications go to',
            all.length ? (M.phones.length ? M.phones.map(phoneName).join(', ') : 'No phones chosen') : 'No phones with the Home Assistant app were found',
            html`<button class="val ${M.phones.length ? '' : 'go'}" ?disabled=${!all.length} @click=${() => this._opts({ title: 'Phones to notify', multi: true, options: all.map((p) => [p, phoneName(p)]), selected: M.phones, done: set('phones') })}>Choose</button>`
          ),
          this._row('Used by', 'Controls in a notification, the Live Activity, the left-home reminder and health alerts. Each is switched on under Shortcuts or System.', nothing)
        )}
      </div>
      <div class="stack">
        ${this._card(
          'Doorbell',
          this._row('Doorbell', M.doorbell ? `${this._name(M.doorbell)}. A note appears on the theater screens when it rings.` : 'A note on the theater screens when someone rings', html`${M.doorbell ? html`<button class="val red" @click=${() => set('doorbell')('')}>Remove</button>` : nothing}<button class="val ${M.doorbell ? '' : 'q'}" @click=${() => this._pick({ title: 'Choose the doorbell', crumb: 'Phones', domains: ['event', 'binary_sensor'], multi: false, selected: M.doorbell ? [M.doorbell] : [], done: (ids) => ids[0] && set('doorbell')(ids[0]) })}>${M.doorbell ? 'Change' : 'Choose'}</button>`),
          this._row('Show the note on this screen', 'Turn off on a phone that should not get the pop-up', this._sw(notesHere(), () => { setNotesHere(!notesHere()); this.requestUpdate(); }, 'Show the doorbell note on this screen'))
        )}
      </div>
    </div>`;
  };

  /* ---------- Shortcuts ---------- */
  P._p_shortcuts = function () {
    const S = this.d.shortcuts;
    const M = this.d.messages;
    const H = this._hass;
    const set = (k) => (v) => this._put('shortcuts', k, v);
    const scenes = this.d.scenes;
    const made = (id) => !!H.states[`script.${id}`];
    const dot = (ok) => html`<span class="dot ${ok ? 'g' : 'o'}"></span>`;
    const how = (id) => html`<button class="val" @click=${() => (this._sheet = { type: 'howto', id })}>Show me how</button>`;
    const opts = DO_OPTIONS(this.d);
    const doName = (k) => (opts.find(([id]) => id === k) || ['', 'Nothing'])[1];
    const sceneName = (id) => (scenes.find((x) => x.id === id) || { name: 'Nothing' }).name;
    const B = S.button;
    const press = (k, label) => this._row(label, '', html`<button class="val" ?disabled=${!B.entity} @click=${() => this._opts({ title: label, options: opts, selected: [B[k]], done: (v) => set('button')({ ...B, [k]: v }) })}>${doName(B[k])}</button>`);
    const people = S.people.map((p) => `${this._name(p)}${personPhone(H, p) ? '' : ' (no phone found)'}`);
    const addTag = async () => {
      let tags = [];
      try {
        tags = await H.callWS({ type: 'tag/list' });
      } catch (_) {}
      const free = tags.filter((t) => !S.tags.some((x) => x.tag === t.id));
      if (!free.length) return (this._sheet = { type: 'howto', id: 'tag' });
      this._opts({ title: 'Choose a tag', options: free.map((t) => [t.id, t.name || t.id]), hint: 'Tags you have written with the Home Assistant app.', done: (id) => set('tags')([...S.tags, { tag: id, name: (free.find((t) => t.id === id) || {}).name || 'Tag', first: 'movie', second: 'off' }]) });
    };
    const tagScene = (i, k, title) => this._opts({ title, options: scenes.map((x) => [x.id, x.name]), selected: [S.tags[i][k]], done: (v) => set('tags')(S.tags.map((t, j) => (j === i ? { ...t, [k]: v } : t))) });
    return html`<div class="cols">
      <div class="stack">
        ${this._card(
          'Siri and the Home Assistant app',
          this._row('How it works', 'Each line below is a script in Home Assistant. Siri, lock-screen buttons and the Apple Watch can all run them.', how('siri')),
          ...scenes.map((x) => this._row(`Theater: ${x.name}`, made(`theater_do_${x.id}`) ? 'Ready' : 'Made when you save or update', nothing, dot(made(`theater_do_${x.id}`)))),
          this._row('Theater: Play or pause, Volume up, Volume down, Lights up', made('theater_key_pause') ? 'Ready' : 'Made when you save or update', nothing, dot(made('theater_key_pause')))
        )}
        ${this._card(
          'Phone',
          this._row('Lock-screen buttons', 'Pause, volume and lights up', how('widget')),
          this._row('Controls in a notification', M.phones.length ? 'Appears on the chosen phones while a movie plays' : 'Choose phones under Phones first', this._sw(S.nowPlaying && M.phones.length > 0, () => set('nowPlaying')(!S.nowPlaying), 'Controls in a notification')),
          this._row('Live Activity on the lock screen', M.phones.length ? 'The title and time left while a movie plays. iPhone only.' : 'Choose phones under Phones first', html`${how('live')}${this._sw(S.live && M.phones.length > 0, () => { const base = location.pathname.split('/')[1]; this._put('shortcuts', 'live', !S.live); if (base) this._put('shortcuts', 'liveUrl', `/${base}/theater`); }, 'Live Activity on the lock screen')}`),
          this._row('Ask before I leave it on', 'If someone leaves home and the projector is on', this._sw(S.leave, () => set('leave')(!S.leave), 'Ask before I leave it on')),
          this._row('People to ask', people.length ? people.join(', ') : 'Nobody chosen', html`<button class="val" @click=${() => this._pick({ title: 'Who should be asked?', crumb: 'Shortcuts', domains: ['person'], multi: true, noun: 'person', selected: S.people, done: set('people') })}>Choose</button>`)
        )}
      </div>
      <div class="stack">
        ${this._card(
          'Tap tags',
          ...S.tags.map((t, i) =>
            this._row(
              t.name,
              `Tap: ${sceneName(t.first)}. Tap again: ${sceneName(t.second)}.`,
              html`<button class="val" @click=${() => tagScene(i, 'first', 'First tap')}>First tap</button>
                <button class="val" @click=${() => tagScene(i, 'second', 'Tap again')}>Tap again</button>
                <button class="val red" @click=${() => set('tags')(S.tags.filter((_, j) => j !== i))}>Remove</button>`
            )
          ),
          this._row('Add a tag', 'A sticker by the door that starts movie night', html`<button class="val" @click=${() => (this._sheet = { type: 'howto', id: 'tag' })}>Show me how</button><button class="val go" @click=${addTag}>Add</button>`)
        )}
        ${this._card(
          'Wall button',
          this._row('Button', B.entity ? this._name(B.entity) : 'Any wireless button Home Assistant shows as an event', html`${B.entity ? html`<button class="val red" @click=${() => set('button')({ ...B, entity: '' })}>Clear</button>` : nothing}<button class="val ${B.entity ? '' : 'q'}" @click=${() => this._pick({ title: 'Choose the button', crumb: 'Shortcuts', domains: ['event'], multi: false, selected: B.entity ? [B.entity] : [], done: (ids) => ids[0] && set('button')({ ...B, entity: ids[0] }) })}>${B.entity ? 'Change' : 'Choose a button'}</button>`),
          press('once', 'Press once'),
          press('twice', 'Press twice'),
          press('hold', 'Hold')
        )}
      </div>
    </div>`;
  };

  /* ---------- Health ---------- */
  P._healthList = function () {
    const e = this.d.entities;
    const L = this.d.lighting;
    return [
      ['Projector', [e.projector]],
      ['Receiver', [e.receiver]],
      ['Apple TV', [e.player]],
      ['Ceiling lights', [...L.columns.left, ...L.columns.center, ...L.columns.right], 'light'],
      ['Wall sconces', L.wall, 'light'],
      ['Entry sconces', L.entry, 'light'],
      ['Screen glow', L.glow || [], 'light'],
      ['Music', [e.music]],
      ...this.d.basement.rooms.map((r) => [r.name, [r.zone]]),
      ...this.d.devices.players.map((p) => [p.name, [p.entity]]),
      ...this.d.devices.extra.map((x) => [x.name, x.ids, x.kind === 'light' ? 'light' : undefined]),
    ].filter(([, ids]) => ids.length);
  };
  P._snapshot = function () {
    const H = this._hass;
    const lines = [`Theater Control ${this.constructor.VERSION || ''} (parts v${PARTS_VERSION})`, `Home Assistant ${(H.config && H.config.version) || 'unknown'}`, `Taken ${new Date().toString()}`, `Screen ${window.innerWidth}x${window.innerHeight}, admin ${isAdmin(H) ? 'yes' : 'no'}`, `Browser ${navigator.userAgent}`, '', 'Home Assistant parts:'];
    (this._parts ? this._parts.pieces : []).forEach((p) => lines.push(`  ${p.name}: ${p.state}`));
    lines.push('', 'Devices:');
    this._healthList().forEach(([n, ids]) => ids.forEach((id) => {
      const s = H.states[id];
      const a = (s && s.attributes) || {};
      const bits = ['source', 'sound_mode', 'volume_level', 'brightness', 'app_name'].filter((k) => a[k] != null).map((k) => `${k}=${a[k]}`);
      lines.push(`  ${n}: ${id} = ${s ? s.state : 'NOT FOUND'}${s && s.last_updated ? `, updated ${ago(s.last_updated)}` : ''}${bits.length ? ` (${bits.join(', ')})` : ''}`);
    }));
    const d = this.d;
    lines.push('', `Scenes: ${d.scenes.map((x) => x.name).join(', ')}`, `Rooms: ${d.basement.rooms.map((r) => r.name).join(', ')}`, `Phones: ${d.messages.phones.length}, tags: ${d.shortcuts.tags.length}, wall button: ${d.shortcuts.button.entity || 'none'}`, `Recent changes: ${(this._data.changes || []).slice(0, 5).map((c) => `${c.label} (${c.text})`).join('; ') || 'none'}`);
    return lines.join('\n');
  };
  P._p_health = function () {
    const H = this._hass;
    const Hl = this.d.health;
    const M = this.d.messages;
    const set = (k) => (v) => this._put('health', k, v);
    const list = this._healthList();
    const info = (ids) => {
      const ss = ids.map((id) => H.states[id]);
      const found = ss.filter(Boolean);
      const up = found.filter((s) => this._up(s));
      const last = up.map((s) => s.last_updated).filter(Boolean).sort().pop();
      const state = !found.length ? 'none' : up.length === ids.length ? 'ok' : up.length ? 'part' : 'down';
      return { state, up: up.length, last, down: ids.filter((id, i) => !ss[i] || !this._up(ss[i])) };
    };
    const test = async (name, ids, kind) => {
      if (kind === 'light') return this._flash(ids);
      this._call('homeassistant', 'update_entity', { entity_id: ids });
      await wait(1500);
      this._say(info(ids).state === 'ok' ? `${name} answered` : `${name} did not answer`);
    };
    const fix = async (name, down) => {
      if (this._busy) return;
      this._busy = true;
      this._say(`Trying to wake ${name}`);
      this._call('homeassistant', 'update_entity', { entity_id: down });
      await wait(2500);
      if (down.some((id) => !this._up(this._st(id))) && isAdmin(H)) {
        try {
          await H.callService('homeassistant', 'reload_config_entry', { entity_id: down.filter((id) => H.states[id]) });
        } catch (_) {}
        await wait(6000);
      }
      this._busy = false;
      const still = down.filter((id) => !this._up(this._st(id)));
      this._say(still.length ? `${name} is still not answering. Check its power and network.` : `${name} is answering again`);
    };
    const rows = list.map(([name, ids, kind]) => {
      const x = info(ids);
      const detail = ids.length > 1 ? `${x.up} of ${ids.length} answering` : this._name(ids[0]);
      const status = x.state === 'none' ? 'Not found in Home Assistant' : x.state === 'ok' ? (x.last ? ago(x.last) : 'Answering') : x.state === 'part' ? `${this._name(x.down[0])} is silent` : 'No answer';
      return this._row(
        name,
        detail,
        html`<span class="where" style=${x.state === 'ok' ? '' : `color:${x.state === 'part' ? 'var(--lamp)' : '#ff8f86'}`}>${status}</span>
          ${x.state === 'ok' ? html`<button class="val" @click=${() => test(name, ids, kind)}>Test</button>` : x.state === 'none' ? html`<button class="val" @click=${() => this._go(kind === 'light' ? 'lighting' : 'devices', name)}>Choose</button>` : html`<button class="val go" ?disabled=${this._busy} @click=${() => fix(name, x.down)}>Try to fix</button>`}`,
        html`<span class="dot ${x.state === 'ok' ? 'g' : x.state === 'part' ? 'o' : x.state === 'down' ? 'r' : ''}"></span>`
      );
    });
    const bad = list.filter(([, ids]) => info(ids).state !== 'ok').length;
    const Pt = this._parts;
    return html`<div class="cols" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)">
      <div class="stack">${this._card(`${list.length} parts, ${bad ? `${bad} ${bad === 1 ? 'needs' : 'need'} attention` : 'all answering'}`, ...rows)}</div>
      <div class="stack">
        ${this._card(
          'When something breaks',
          this._row('Copy a support snapshot', 'Setup, versions and every status, as text to paste', html`<button class="val go" @click=${() => (this._sheet = { type: 'copy', title: 'Support snapshot', hint: 'Copy this and paste it into a chat when you ask for help. It holds device names and states, no passwords.', text: this._snapshot() })}>Copy</button>`),
          this._row('Alert my phone', M.phones.length ? 'If the projector, receiver, Apple TV, music or a room stops answering' : 'Choose phones under Phones first', this._sw(Hl.alert && M.phones.length > 0, () => set('alert')(!Hl.alert), 'Alert my phone')),
          this._row('Wait before alerting', '', this._stepper(Hl.wait, set('wait'), { step: 1, min: 1, max: 30, unit: ' min', label: 'Wait before alerting' }))
        )}
        ${this._card(
          'Home Assistant parts',
          this._row(!Pt ? 'Checking' : Pt.overall === 'ok' ? 'Installed and up to date' : 'Needs attention', 'Scripts, rules and helpers this panel made', html`<button class="val" @click=${() => this._go('system', 'Home Assistant parts')}>Open</button>`, html`<span class="dot ${Pt && Pt.overall === 'ok' ? 'g' : 'o'}"></span>`)
        )}
        ${this._card("What's new", ...CHANGELOG.slice(0, 2).map(([v, t]) => this._row(`Version ${v}`, t)), this._row('Earlier versions', '', html`<button class="val" @click=${() => (this._sheet = { type: 'news' })}>Read</button>`))}
      </div>
    </div>`;
  };
}

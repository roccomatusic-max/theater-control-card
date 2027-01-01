/* One place that says what every setting is and what it starts as. */
const col = (p) => [1, 2, 3, 4].map((n) => `light.theater_ceiling_${p}${n}`);

export const SET_DEFAULTS = {
  display: { title: 'Theater', dark: true, darkDelay: 60, darkWake: 10, clock: '12', dim: false, plan: 'rings', haptics: true, movie: {} },
  theater: { apps: [], appArt: {}, showLead: 3,
    maxVolume: 80,
    usualVolume: 45,
    step: 0.5,
    hold: 0.9,
    art: true,
    ends: true,
    badge: true,
    sources: [
      { name: 'Apple TV', source: 'Apple TV' },
      { name: 'Console', source: 'Game' },
    ],
  },
  entities: {
    projector: 'media_player.theater_projector',
    receiver: 'media_player.theater_receiver',
    player: 'media_player.theater_apple_tv',
    remote: 'remote.theater_apple_tv',
    music: 'media_player.basement_music',
  },
  lighting: {
    columns: { left: col('l'), center: col('c'), right: col('r') },
    wall: ['light.theater_sconces'],
    entry: ['light.theater_entry_sconces'],
    custom: [],
    /* Strips behind the screen. During a movie they go off or to a dim white; paused, they come back. */
    glow: [],
    glowPlay: 'off',
    glowBias: 6,
    glowPause: 35,
    glowEnd: true,
    glowSeg: [],
    glowFlip: false,
    matchGlow: 'poster',
    screenSide: 1,
    matchStrength: 70,
    follow: { play: 15, pause: 45, pauseCeiling: 20, fade: 3 },
    colors: [
      { name: 'Warm white', color: { k: 2700 } },
      { name: 'Candle', color: { k: 2200 } },
      { name: 'Amber', color: { hs: [30, 92] } },
      { name: 'Velvet red', color: { hs: [350, 85] } },
      { name: 'Night blue', color: { hs: [228, 78] } },
    ],
  },
  scenes: [
    { id: 'movie', name: 'Movie Night', icon: 'film', projector: 'on', receiver: 'on', source: 'Apple TV', player: 'leave', levels: { ceiling: 0, wall: 15, entry: 10 }, color: { k: 2700 }, fade: 3 },
    { id: 'gaming', name: 'Gaming', icon: 'game', projector: 'on', receiver: 'on', source: 'Game', player: 'leave', levels: { ceiling: 0, wall: 30, entry: 20 }, color: { k: 2700 }, fade: 3 },
    { id: 'intermission', name: 'Intermission', icon: 'cup', projector: 'leave', receiver: 'leave', source: '', player: 'pause', levels: { ceiling: 40, wall: 60, entry: 60 }, color: { k: 2700 }, fade: 2 },
    { id: 'off', name: 'All Off', icon: 'power', fixed: true, projector: 'off', receiver: 'off', source: '', player: 'leave', levels: { ceiling: 70, wall: 50, entry: 50 }, color: { k: 2700 }, fade: 2 },
  ],
  basement: {
    rooms: [
      { id: 'kitchen', name: 'Kitchen', zone: 'media_player.lync_kitchen', limit: 60, tv: null, sources: { Music: 'Music', Theater: 'Theater' } },
      { id: 'dining', name: 'Dining and dry bar', zone: 'media_player.lync_dining', limit: 60, tv: { name: 'Frame TV', entity: 'media_player.frame_tv' }, sources: { Music: 'Music', TV: 'Frame TV', Theater: 'Theater' } },
      { id: 'gym', name: 'Gym', zone: 'media_player.lync_gym', limit: 70, tv: { name: 'Gym TV', entity: 'media_player.gym_tv' }, sources: { Music: 'Music', TV: 'Gym TV', Theater: 'Theater' } },
      { id: 'patio', name: 'Patio', zone: 'media_player.lync_patio', limit: 50, tv: { name: 'Outdoor TV', entity: 'media_player.outdoor_tv' }, sources: { Music: 'Music', TV: 'Outdoor TV', Theater: 'Theater' } },
    ],
    muteSkip: [],
    /* The audio controller's inputs you have named: { source: its name on the controller, name: what you call it }. */
    inputs: [],
    musicInput: '',
  },
  lock: { settings: false },
  messages: {
    toTheater: [
      { text: 'Turn it down', act: 'note' },
      { text: "Dinner's ready", act: 'pause' },
      { text: 'Come upstairs', act: 'note' },
    ],
    replies: ['OK', '5 minutes', 'After this scene'],
    house: ['Movie starts in 5', 'Bring snacks', 'All done down here'],
    houseReplies: ['On my way', 'In a minute'],
    phones: [],
    notifyAnswers: true,
    sayHouse: false,
    houseSpeakers: [],
    theaterSpeaker: '',
    tts: '',
    dnd: true,
    allow: ["Dinner's ready"],
    doorbell: '',
  },
  shortcuts: {
    nowPlaying: false,
    live: false,
    liveUrl: '',
    leave: false,
    people: [],
    tags: [],
    button: { entity: '', once: 'playpause', twice: 'lights', hold: 'scene:off' },
  },
  health: { alert: false, wait: 5 },
  /* The Watch tab. `services` are the ones you pay for, in the order to prefer them. `links` holds how each app is handed a movie. `owned` lists movies bought on Apple TV. */
  watch: { key: '', tmdb: '', services: ['apple', 'disney', 'hulu', 'peacock'], prices: true, scene: true, sceneId: 'movie', links: {}, owned: [] },
  devices: { mainName: 'Apple TV', mainSource: '', players: [], extra: [], tabs: [] },
};

export const SECTIONS = ['display', 'theater', 'entities', 'lighting', 'scenes', 'basement', 'lock', 'messages', 'shortcuts', 'health', 'watch', 'devices'];
const clone = (v) => JSON.parse(JSON.stringify(v));

/* Saved settings laid over the defaults. Lists replace whole; groups of options merge key by key. */
export function settingsOf(data) {
  const saved = (data && data.settings) || {};
  const out = clone(SET_DEFAULTS);
  /* The old theater.yaml package only counts while nothing newer is in place. */
  const legacy = !!(known && known['script.theater_movie_night'] && !known['script.theater_control_scene']);
  if (!legacy) {
    /* Nothing is assumed about your devices. Every slot starts empty until you choose. */
    Object.keys(out.entities).forEach((k) => (out.entities[k] = ''));
    out.lighting.columns = { left: [], center: [], right: [] };
    out.lighting.wall = [];
    out.lighting.entry = [];
    out.basement.rooms = [];
  }
  SECTIONS.forEach((k) => {
    const s = saved[k];
    if (s == null) return;
    out[k] = Array.isArray(s) ? clone(s) : { ...out[k], ...clone(s) };
  });
  if (!legacy && known) {
    /* Earlier versions shipped example device names. Drop any that were saved but never existed. */
    const real = (id) => !GHOSTS.has(id) || !!known[id];
    const keep = (a) => (Array.isArray(a) ? a.filter(real) : []);
    Object.keys(out.entities).forEach((k) => real(out.entities[k]) || (out.entities[k] = ''));
    const C = out.lighting.columns || {};
    out.lighting.columns = { left: keep(C.left), center: keep(C.center), right: keep(C.right) };
    out.lighting.wall = keep(out.lighting.wall);
    out.lighting.entry = keep(out.lighting.entry);
    out.basement.rooms = (out.basement.rooms || []).filter((r) => real(r.zone)).map((r) => (r.tv && !real(r.tv.entity) ? { ...r, tv: null } : r));
  }
  if (!legacy && known && !(saved.theater && saved.theater.sources)) {
    /* The example source buttons only stay if the receiver really has inputs by those names. */
    const r = known[out.entities.receiver];
    const list = r && r.attributes && r.attributes.source_list;
    if (list) out.theater.sources = out.theater.sources.filter((x) => list.includes(x.source));
  }
  out.saved = saved;
  out.legacy = legacy;
  return out;
}

/* The example names older versions used, so they can be told apart from real choices. */
const GHOSTS = new Set([
  ...Object.values(SET_DEFAULTS.entities),
  ...Object.values(SET_DEFAULTS.lighting.columns).flat(),
  ...SET_DEFAULTS.lighting.wall,
  ...SET_DEFAULTS.lighting.entry,
  ...SET_DEFAULTS.basement.rooms.flatMap((r) => [r.zone, r.tv && r.tv.entity]).filter(Boolean),
]);
let known = null;
/* Cards hand over Home Assistant's device list so settings can tell real devices from examples. */
export const seeStates = (states) => (known = states || known);

export const sceneDetail = (s) => {
  const bits = [];
  if (s.projector === 'on') bits.push('Projector on');
  if (s.projector === 'off') bits.push('Everything off');
  if (s.player === 'pause') bits.push('Pause');
  const l = s.levels || {};
  const avg = ((l.ceiling || 0) + (l.wall || 0) + (l.entry || 0)) / 3;
  bits.push(avg === 0 ? 'lights off' : avg < 25 ? 'lights down low' : avg < 65 ? 'lights halfway' : 'lights up');
  const t = bits.join(', ');
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export const sceneChanges = (s, sourceName) => {
  const out = [];
  const act = { on: 'on', off: 'off' };
  if (act[s.projector]) out.push(`Projector ${act[s.projector]}`);
  if (act[s.receiver]) out.push(`Receiver ${act[s.receiver]}${s.receiver === 'on' && s.source ? `, set to ${sourceName || s.source}` : ''}`);
  if (s.player === 'pause') out.push('Apple TV paused');
  const l = s.levels || {};
  [
    ['Ceiling lights', l.ceiling],
    ['Wall sconces', l.wall],
    ['Entry sconces', l.entry],
  ].forEach(([n, v]) => v != null && out.push(v > 0 ? `${n} to ${v}%` : `${n} off`));
  return out;
};

/* The variables handed to the one Home Assistant script that runs any scene. */
export function sceneVars(s, st) {
  const colorKey = s.color && s.color.k ? { kelvin: s.color.k } : s.color && s.color.hs ? { hs: s.color.hs } : {};
  const ceil = [...st.lighting.columns.left, ...st.lighting.columns.center, ...st.lighting.columns.right];
  const groups = [
    [ceil, s.levels.ceiling],
    [st.lighting.wall, s.levels.wall],
    [st.lighting.entry, s.levels.entry],
  ];
  /* A scene can name which player it starts; that player's receiver input then wins over the scene's own. */
  const P = s.use ? allPlayers(st).find((p) => p.id === s.use) : null;
  if (P) st = { ...st, entities: { ...st.entities, player: P.entity } };
  if (P && P.source) s = { ...s, source: P.source };
  return {
    scene_name: s.name,
    projector_id: st.entities.projector,
    projector: st.entities.projector ? s.projector : 'leave',
    receiver_id: st.entities.receiver,
    receiver: st.entities.receiver ? s.receiver : 'leave',
    source: st.entities.receiver ? s.source || '' : '',
    player_id: st.entities.player,
    player: st.entities.player ? s.player : 'leave',
    fade: s.fade ?? 2,
    lights: groups.filter(([ids, v]) => ids.length && v != null).map(([ids, v]) => ({ entity_id: ids, brightness_pct: v, ...colorKey })),
  };
}

/* Every player in the theater: the main one first, then any that were added. */
export const allPlayers = (st) => [{ id: 'main', name: st.devices.mainName || 'Apple TV', entity: st.entities.player, remote: st.entities.remote, source: st.devices.mainSource || '' }, ...st.devices.players];

/* What a scene does with the screen glow. Scenes saved before the glow existed use these starting levels. */
const GLOW_START = { movie: 35, gaming: 40, intermission: 45, off: 0 };
export const glowLevel = (sc) => (sc.levels && sc.levels.glow != null ? sc.levels.glow : GLOW_START[sc.id] != null ? GLOW_START[sc.id] : null);

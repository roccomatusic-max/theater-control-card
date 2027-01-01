(function () {
  const POSTER = '/*POSTER*/';
  const ART = '/*ART*/';
  const now = () => new Date().toISOString();
  const CEIL = ['l', 'c', 'r'].flatMap((p) => [1, 2, 3, 4].map((n) => `light.theater_ceiling_${p}${n}`));
  const S = {
    'media_player.theater_projector': { state: 'on', attributes: {} },
    'media_player.theater_receiver': { state: 'on', attributes: { volume_level: 0.45, is_volume_muted: false, source: 'Apple TV', sound_mode: 'MOVIE', sound_mode_raw: 'DOLBY ATMOS', source_list: ['Apple TV', 'Game'] } },
    'media_player.theater_apple_tv': { state: 'playing', attributes: { media_title: 'Captain America: Civil War', app_name: 'Apple TV', media_duration: 8820, media_position: 2532, media_position_updated_at: now(), entity_picture: POSTER } },
    'remote.theater_apple_tv': { state: 'on', attributes: {} },
    'input_select.theater_mode': { state: 'Movie Night', attributes: {} },
    'input_boolean.theater_follow_movie': { state: 'on', attributes: {} },
    'input_number.theater_follow_play': { state: '15', attributes: {} },
    'input_number.theater_follow_pause': { state: '45', attributes: {} },
    'input_number.theater_follow_fade': { state: '3', attributes: {} },
    'light.theater_ceiling': { state: 'off', attributes: {} },
    'light.theater_sconces': { state: 'on', attributes: { brightness: 38, color_mode: 'color_temp', color_temp_kelvin: 2700, rgb_color: [255, 217, 168] } },
    'light.theater_entry_sconces': { state: 'on', attributes: { brightness: 26, color_mode: 'color_temp', color_temp_kelvin: 2700, rgb_color: [255, 217, 168] } },
    'script.theater_movie_night': { state: 'off', attributes: {} },
    'script.theater_gaming': { state: 'off', attributes: {} },
    'script.theater_intermission': { state: 'off', attributes: {} },
    'script.theater_all_off': { state: 'off', attributes: {} },
    'script.basement_music_everywhere': { state: 'off', attributes: {} },
    'script.basement_game_day': { state: 'off', attributes: {} },
    'media_player.basement_music': { state: 'playing', attributes: { media_title: 'Evening Mix', media_artist: 'Demo playlist', entity_picture: ART } },
    'media_player.lync_kitchen': { state: 'on', attributes: { volume_level: 0.38, is_volume_muted: false, source: 'Music' } },
    'media_player.lync_dining': { state: 'on', attributes: { volume_level: 0.3, is_volume_muted: false, source: 'Frame TV' } },
    'media_player.lync_gym': { state: 'off', attributes: { volume_level: 0.25, is_volume_muted: false, source: 'Music' } },
    'media_player.lync_patio': { state: 'on', attributes: { volume_level: 0.42, is_volume_muted: false, source: 'Music' } },
    'media_player.frame_tv': { state: 'on', attributes: { media_title: 'The Weekend Table', app_name: 'Apple TV' } },
    'media_player.gym_tv': { state: 'off', attributes: {} },
    'media_player.outdoor_tv': { state: 'on', attributes: { source: 'cable' } },
  };
  CEIL.forEach((id, i) => (S[id] = { state: 'off', attributes: { friendly_name: `Theater ceiling ${i + 1}`, color_mode: 'color_temp', color_temp_kelvin: 2700, rgb_color: [255, 217, 168] } }));
  const NAMES = {
    'media_player.theater_projector': 'Epson LS12000', 'media_player.theater_receiver': 'Denon AVR-X3900H', 'media_player.theater_apple_tv': 'Theater Apple TV', 'remote.theater_apple_tv': 'Theater Apple TV remote',
    'media_player.basement_music': 'Sonos Port', 'media_player.lync_kitchen': 'Lync zone 1', 'media_player.lync_dining': 'Lync zone 2', 'media_player.lync_gym': 'Lync zone 3', 'media_player.lync_patio': 'Lync zone 4',
    'media_player.frame_tv': 'Frame TV', 'media_player.gym_tv': 'Gym TV', 'media_player.outdoor_tv': 'Outdoor TV', 'light.theater_sconces': 'Wall sconces (Hue zone)', 'light.theater_entry_sconces': 'Entry sconces (Hue zone)', 'light.theater_ceiling': 'Theater ceiling (group)',
  };
  Object.entries(NAMES).forEach(([id, n]) => (S[id].attributes.friendly_name = n));
  const EXTRA = { 'light.hue_sconce_1': ['Theater sconce 1', 'hue'], 'light.hue_sconce_2': ['Theater sconce 2', 'hue'], 'light.hue_sconce_3': ['Theater sconce 3', 'hue'], 'light.hue_sconce_4': ['Theater sconce 4', 'hue'], 'light.hue_sconce_5': ['Theater sconce 5', 'hue'],
    'light.kitchen_pendants': ['Kitchen pendants', 'other'], 'light.bar_shelf': ['Bar shelf', 'other'], 'light.gym_overhead': ['Gym overhead', 'other'], 'light.hallway': ['Basement hallway', 'wiz'], 'light.stairs': ['Basement stairs', 'wiz'],
    'media_player.lync_zone_5': ['Lync zone 5', 'other'], 'media_player.lync_zone_6': ['Lync zone 6', 'other'] };
  Object.entries(EXTRA).forEach(([id, [n]]) => (S[id] = id.startsWith('light') ? { state: 'off', attributes: { friendly_name: n, color_mode: 'color_temp', color_temp_kelvin: 2700, rgb_color: [255, 217, 168] } } : { state: 'off', attributes: { friendly_name: n, volume_level: 0.3, is_volume_muted: false, source: 'Music' } }));
  S['sun.sun'] = { state: 'below_horizon', attributes: {} };
  /* Things to try Add a device with */
  S['cover.theater_shades'] = { state: 'open', attributes: { friendly_name: 'Blackout shades', current_position: 100, device_class: 'shade' } };
  S['switch.popcorn_machine'] = { state: 'off', attributes: { friendly_name: 'Popcorn machine' } };
  S['switch.neon_sign'] = { state: 'on', attributes: { friendly_name: 'Neon sign' } };
  S['fan.theater_fan'] = { state: 'off', attributes: { friendly_name: 'Ceiling fan', percentage: 0, percentage_step: 33 } };
  S['climate.basement'] = { state: 'cool', attributes: { friendly_name: 'Basement thermostat', temperature: 70, current_temperature: 72, hvac_modes: ['off', 'cool', 'heat', 'auto'], target_temp_step: 1 } };
  S['sensor.rack_temperature'] = { state: '31.4', attributes: { friendly_name: 'Rack temperature', unit_of_measurement: '°C', device_class: 'temperature' } };
  S['binary_sensor.theater_door'] = { state: 'off', attributes: { friendly_name: 'Theater door', device_class: 'door' } };
  S['lock.basement_door'] = { state: 'locked', attributes: { friendly_name: 'Basement door' } };
  S['media_player.blu_ray'] = { state: 'off', attributes: { friendly_name: 'Blu-ray player', supported_features: 152461 } };
  S['media_player.xbox'] = { state: 'off', attributes: { friendly_name: 'Xbox', supported_features: 152461 } };
  S['media_player.bar_tv'] = { state: 'off', attributes: { friendly_name: 'Bar TV', device_class: 'tv', supported_features: 21260, source_list: ['HDMI 1', 'HDMI 2', 'TV'] } };
  S['script.clean_up'] = { state: 'off', attributes: { friendly_name: 'Clean up' } };
  S['vacuum.robot'] = { state: 'docked', attributes: { friendly_name: 'Robot vacuum' } };
  if (S['media_player.frame_tv']) S['media_player.frame_tv'].attributes.supported_features = 21260;
  S['light.screen_strip_left'] = { state: 'off', attributes: { friendly_name: 'Screen strip left', supported_color_modes: ['hs', 'color_temp'], effect_list: ['Sunrise','Sunset','Aurora','Movie','Candlelight','Breathe','Rainbow','Ocean','Forest','Fire','Starry Sky','Party','Gradient','Wave','Meteor','Lightning'], effect: null } };
  S['light.screen_strip_right'] = { state: 'off', attributes: { friendly_name: 'Screen strip right', supported_color_modes: ['hs', 'color_temp'], effect_list: ['Sunrise','Sunset','Aurora','Movie','Candlelight','Breathe','Rainbow','Ocean','Forest','Fire','Starry Sky','Party','Gradient','Wave','Meteor','Lightning'], effect: null } };
  ['left', 'right'].forEach((side) => [1, 2, 3, 4, 5].forEach((n) => (S[`light.screen_strip_${side}_segment_00${n}`] = { state: 'off', attributes: { friendly_name: `Screen strip ${side} Segment 00${n}`, supported_color_modes: ['hs'] } })));
  S['person.me'] = { state: 'home', attributes: { friendly_name: 'Me', source: 'device_tracker.my_phone' } };
  S['person.guest'] = { state: 'home', attributes: { friendly_name: 'Guest' } };
  S['tts.home_assistant_voice'] = { state: 'unknown', attributes: { friendly_name: 'Home Assistant voice' } };
  S['event.wall_button'] = { state: 'unknown', attributes: { friendly_name: 'Theater wall button', event_type: 'single' } };
  S['binary_sensor.front_doorbell'] = { state: 'off', attributes: { friendly_name: 'Front doorbell' } };
  const SERVICES = { notify: { mobile_app_my_phone: {}, mobile_app_kitchen_tablet: {}, mobile_app_family_phone: {} }, apple_tv: { set_keyboard_text: {}, append_keyboard_text: {}, clear_keyboard_text: {} } };
  S['input_text.theater_scene'] = { state: 'Movie Night', attributes: {} };
  S['script.theater_scene'] = { state: 'off', attributes: {} };
  S['media_player.theater_apple_tv'].attributes.source_list = ['Netflix', 'Disney+', 'Apple TV', 'Prime Video', 'Max', 'Hulu', 'Plex', 'YouTube', 'Peacock', 'Paramount+', 'ESPN', 'Music', 'Photos', 'Settings'];
  S['media_player.theater_receiver'].attributes.source_list = ['Apple TV', 'Game', 'Media Player', 'Phono'];
  /* The preview starts like a fresh install: no theater.yaml. Add ?legacy to the address to start with it. */
  const LEGACY = location.search.includes('legacy');
  /* A matrix audio controller names its inputs by number. The old theater.yaml setup keeps its made-up names and lists none. */
  const ZIN = { Music: 'Source 1', Theater: 'Source 2', 'Frame TV': 'Source 3', 'Gym TV': 'Source 4', 'Outdoor TV': 'Source 5' };
  const zs = (n) => (LEGACY ? n : ZIN[n] || n);
  if (!LEGACY) Object.keys(S).filter((id) => id.startsWith('media_player.lync_')).forEach((id) => { const a = S[id].attributes; a.source_list = [1, 2, 3, 4, 5, 6].map((n) => 'Source ' + n); a.source = zs(a.source || 'Music'); });
  if (!LEGACY) ['script.theater_movie_night', 'script.theater_gaming', 'script.theater_intermission', 'script.theater_all_off', 'script.theater_scene', 'input_select.theater_mode', 'input_boolean.theater_follow_movie', 'input_number.theater_follow_play', 'input_number.theater_follow_pause', 'input_number.theater_follow_fade', 'input_text.theater_scene'].forEach((id) => delete S[id]);
  let CFG = {};
  try { CFG = JSON.parse(localStorage.getItem('tcc-preview-cfg')) || {}; } catch (e) {}
  const AUTO = 'automation.theater_control_lights_follow_the_movie';
  const applyCfg = () => Object.keys(CFG).forEach((path) => {
    const m = path.match(/^config\/(script|automation)\/config\/(.+)$/);
    if (!m) return;
    if (m[1] === 'script') S['script.' + m[2]] = S['script.' + m[2]] || { state: 'off', attributes: { friendly_name: CFG[path].alias } };
    else { const id = m[2] === 'theater_control_follow' ? AUTO : 'automation.' + m[2]; S[id] = { state: S[id] ? S[id].state : 'on', attributes: { id: m[2], friendly_name: CFG[path].alias } }; }
  });
  applyCfg();
  if (CFG.__text) S['input_text.theater_scene'] = { state: 'Movie Night', attributes: { friendly_name: 'Theater scene' } };
  Object.entries(CFG.__helpers || {}).forEach(([id, h]) => (S[id] = JSON.parse(JSON.stringify(h))));
  const saveCfg = () => { try { localStorage.setItem('tcc-preview-cfg', JSON.stringify(CFG)); } catch (e) {} };
  const callApi = (method, path, body) => {
    if (!/^config\/(script|automation)\/config\//.test(path)) return Promise.reject({ message: 'Not found' });
    if (method === 'DELETE') { delete CFG[path]; delete S['script.' + path.split('/').pop()]; saveCfg(); setTimeout(push, 60); return Promise.resolve({ result: 'ok' }); }
    if (method === 'GET') return CFG[path] ? Promise.resolve(JSON.parse(JSON.stringify(CFG[path]))) : Promise.reject({ message: 'Resource not found' });
    CFG[path] = JSON.parse(JSON.stringify(body));
    saveCfg(); applyCfg(); setTimeout(push, 60);
    return Promise.resolve({ result: 'ok' });
  };
  const runSeq = (seq) => (seq || []).forEach((a) => { const ids = [].concat(a.target.entity_id); ids.forEach((id) => S[id] && light(id, a.action === 'light.turn_off' ? 0 : a.data.brightness_pct)); });
  const ENT = {};
  Object.keys(S).forEach((id) => (ENT[id] = { platform: CEIL.includes(id) ? 'wiz' : EXTRA[id] ? EXTRA[id][1] : id.includes('sconce') ? 'hue' : 'other' }));
  Object.keys(ENT).filter((id) => id.startsWith('light.screen_strip_')).forEach((id) => (ENT[id].device_id = id.includes('_left') ? 'dev_strip_left' : 'dev_strip_right'));
  ENT['media_player.theater_apple_tv'].device_id = 'dev_atv';
  const cards = [...document.querySelectorAll('[data-card]')];
  /* The preview arrives with its demo devices already chosen. Add ?empty to the address to see a brand-new install. */
  const colIds = (p) => [1, 2, 3, 4].map((n) => 'light.theater_ceiling_' + p + n);
  const DEMO = { settings: {
    ...(location.search.includes('nokey') ? {} : { watch: { key: 'preview-demo-key', tmdb: location.search.includes('nonames') ? '' : location.search.includes('badnames') ? 'bad-people-key-00000000000000000' : 'preview-demo-people-key-0000', services: ['apple', 'disney', 'hulu', 'peacock', 'netflix'] } }),
    entities: { projector: 'media_player.theater_projector', receiver: 'media_player.theater_receiver', player: 'media_player.theater_apple_tv', remote: 'remote.theater_apple_tv', music: 'media_player.basement_music' },
    lighting: { columns: { left: colIds('l'), center: colIds('c'), right: colIds('r') }, wall: ['light.theater_sconces'], entry: ['light.theater_entry_sconces'] },
    basement: { rooms: [
      { id: 'kitchen', name: 'Kitchen', zone: 'media_player.lync_kitchen', limit: 60, tv: null, skip: ['Source 3', 'Source 4', 'Source 5'] },
      { id: 'dining', name: 'Dining and dry bar', zone: 'media_player.lync_dining', limit: 60, tv: { name: 'Frame TV', entity: 'media_player.frame_tv' }, skip: ['Source 4', 'Source 5'] },
      { id: 'gym', name: 'Gym', zone: 'media_player.lync_gym', limit: 70, tv: { name: 'Gym TV', entity: 'media_player.gym_tv' }, skip: ['Source 3', 'Source 5'] },
      { id: 'patio', name: 'Patio', zone: 'media_player.lync_patio', limit: 50, tv: { name: 'Outdoor TV', entity: 'media_player.outdoor_tv' } },
    ],
    /* Add ?rawinputs to the address to see the rooms before any input has been named. */
    inputs: location.search.includes('rawinputs') ? [] : [{ source: 'Source 1', name: 'Sonos' }, { source: 'Source 2', name: 'Theater' }, { source: 'Source 3', name: 'Frame TV' }, { source: 'Source 4', name: 'Gym TV' }, { source: 'Source 5', name: 'Outdoor TV' }] },
  } };
  if (location.search.includes('rawinputs')) DEMO.settings.basement.rooms.forEach((r) => delete r.skip);
  let userData = null;
  try { userData = JSON.parse(localStorage.getItem('tcc-preview-data')); } catch (e) {}
  if (!userData) userData = location.search.includes('empty') || LEGACY ? {} : DEMO;
  const QS = new URLSearchParams(location.search);
  const SLOW_DATA = +QS.get('slowdata') || 0;
  const DATA_DOWN = Date.now() + (+QS.get('datadown') || 0);
  const callWS = (m) => {
    if (m.type === 'frontend/get_user_data') {
      /* ?slowdata=1500 answers late and ?datadown=2500 refuses for that long, to try what a tab draws before its settings arrive. */
      if (Date.now() < DATA_DOWN) return Promise.reject(new Error('not connected'));
      const value = JSON.parse(JSON.stringify(userData));
      return SLOW_DATA ? new Promise((res) => setTimeout(() => res({ value: JSON.parse(JSON.stringify(userData)) }), SLOW_DATA)) : Promise.resolve({ value });
    }
    if (m.type === 'input_datetime/create') { const id = 'input_datetime.' + m.name.toLowerCase().replace(/[^a-z0-9]+/g, '_'); CFG.__helpers = CFG.__helpers || {}; CFG.__helpers[id] = { state: '1970-01-01 00:00:00', attributes: { friendly_name: m.name, timestamp: 0 } }; S[id] = JSON.parse(JSON.stringify(CFG.__helpers[id])); saveCfg(); setTimeout(push, 60); return Promise.resolve({ id }); }
    if (m.type === 'history/history_during_period') {
      const n = Date.now() / 1000, d = 86400, out = {};
      const film = (ago, title, app, len, watched) => [{ s: 'playing', a: { media_title: title, app_name: app, media_duration: len }, lu: n - ago }, { s: 'paused', a: { media_title: title, app_name: app, media_duration: len }, lu: n - ago + watched }, { s: 'idle', a: {}, lu: n - ago + watched + 60 }];
      out['media_player.theater_apple_tv'] = [...film(6 * d, 'Dune: Part Two', 'Max', 9960, 9800), ...film(4 * d, 'The Bear', 'Hulu', 2100, 4100), ...film(2 * d, 'Top Gun: Maverick', 'Paramount+', 7860, 7700), ...film(1 * d, 'Short clip', 'YouTube', 200, 120), ...film(3000, 'Captain America: Civil War', 'Disney+', 8820, 2532)];
      (m.entity_ids || []).forEach((id) => (out[id] = out[id] || []));
      return Promise.resolve(out);
    }
    if (m.type === 'input_text/create' || m.type === 'input_select/create') {
      const slug = m.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      const id = m.type.split('/')[0] + '.' + slug;
      if (slug === 'theater_scene') CFG.__text = true;
      else { CFG.__helpers = CFG.__helpers || {}; CFG.__helpers[id] = { state: m.options ? m.options[0] : '', attributes: { friendly_name: m.name, ...(m.options ? { options: m.options } : {}) } }; }
      S[id] = (CFG.__helpers && CFG.__helpers[id] && JSON.parse(JSON.stringify(CFG.__helpers[id]))) || { state: '', attributes: { friendly_name: m.name } };
      saveCfg(); setTimeout(push, 60); return Promise.resolve({ id: slug });
    }
    if (/^input_(text|select)\/list$/.test(m.type)) { const dom = m.type.split('/')[0]; return Promise.resolve(Object.keys(CFG.__helpers || {}).filter((id) => id.startsWith(dom + '.')).map((id) => ({ id: id.split('.')[1], name: CFG.__helpers[id].attributes.friendly_name }))); }
    if (/^input_(text|select)\/delete$/.test(m.type)) { const dom = m.type.split('/')[0]; const id = dom + '.' + m[dom + '_id']; delete (CFG.__helpers || {})[id]; delete S[id]; saveCfg(); setTimeout(push, 60); return Promise.resolve(null); }
    if (m.type === 'lovelace/config') return Promise.resolve(JSON.parse(JSON.stringify(CFG.__love || { views: [{ title: 'Theater', cards: [{ type: 'custom:theater-control-card' }] }, { title: 'Settings', cards: [{ type: 'custom:theater-settings-card' }] }] })));
    if (m.type === 'lovelace/config/save') { CFG.__love = m.config; saveCfg(); window.dispatchEvent(new CustomEvent('mock-love', { detail: m.config })); return Promise.resolve(null); }
    if (m.type === 'tag/list') return Promise.resolve([{ id: 'a1b2c3', name: 'Theater door' }, { id: 'd4e5f6', name: 'Snack bar' }]);
    if (m.type === 'frontend/set_user_data') { userData = JSON.parse(JSON.stringify(m.value)); try { localStorage.setItem('tcc-preview-data', JSON.stringify(userData)); } catch (e) {} return Promise.resolve(); }
    return Promise.reject(new Error('unknown'));
  };
  const hslRgb = (h, s) => {
    s /= 100; const l = 1 - s / 2; const a = s * Math.min(l, 1 - l);
    const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
    return [f(0), f(8), f(4)];
  };
  const kRgb = (k) => (k <= 2300 ? [255, 184, 102] : k <= 3000 ? [255, 217, 168] : k <= 4200 ? [255, 240, 220] : [223, 233, 255]);
  const set = (id, state, attrs) => { S[id] = { state: state ?? S[id].state, attributes: { ...S[id].attributes, ...(attrs || {}) }, last_updated: now(), last_changed: state != null && state !== S[id].state ? now() : S[id].last_changed }; };
  const syncCeiling = () => {
    const avg = CEIL.reduce((a, id) => a + (S[id].state === 'on' ? S[id].attributes.brightness || 255 : 0), 0) / CEIL.length;
    S['light.theater_ceiling'] = avg > 0 ? { state: 'on', attributes: { brightness: Math.round(avg) } } : { state: 'off', attributes: {} };
  };
  const push = () => { syncCeiling(); const hass = { states: S, entities: ENT, devices: { dev_atv: { config_entries: ['entry_atv'] } }, services: SERVICES, config: { version: 'preview' }, user: { id: 'preview-user', is_admin: true, name: 'upstairs' }, callService, callWS, callApi, hassUrl: (p) => p }; cards.forEach((c) => (c.hass = hass)); };
  const light1 = (id, pct, data) => {
    const extra = {};
    if (data && data.hs_color) Object.assign(extra, { color_mode: 'hs', hs_color: data.hs_color, rgb_color: hslRgb(data.hs_color[0], data.hs_color[1]), color_temp_kelvin: null });
    if (data && data.color_temp_kelvin) Object.assign(extra, { color_mode: 'color_temp', color_temp_kelvin: data.color_temp_kelvin, hs_color: null, rgb_color: kRgb(data.color_temp_kelvin) });
    if (data && data.effect) extra.effect = data.effect;
    else if (data && (data.hs_color || data.color_temp_kelvin) && S[id].attributes.effect_list) extra.effect = null;
    if (pct > 0) set(id, 'on', { brightness: Math.round((pct / 100) * 255), ...extra });
    else S[id] = { state: 'off', attributes: { ...S[id].attributes, brightness: undefined } };
    if (data && data.brightness != null && pct > 0) S[id].attributes.brightness = data.brightness;
  };
  const light = (id, pct, data) => (id === 'light.theater_ceiling' ? CEIL.forEach((i) => light1(i, pct, data)) : light1(id, pct, data));
  const lights = (c, s, e) => { light('light.theater_ceiling', c); light('light.theater_sconces', s); light('light.theater_entry_sconces', e); };
  const ATV = 'media_player.theater_apple_tv';
  const pos = () => { const a = S[ATV].attributes; let p = a.media_position || 0; if (S[ATV].state === 'playing') p += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000; return p; };
  const num = (id) => Number(S[id].state);
  const play = (on) => {
    if (!['playing', 'paused'].includes(S[ATV].state)) return;
    set(ATV, on ? 'playing' : 'paused', { media_position: pos(), media_position_updated_at: now() });
    if (S[AUTO] && S[AUTO].state === 'on' && S['media_player.theater_receiver'].state === 'on') {
      const ch = CFG['config/automation/config/theater_control_follow'].actions[0].choose;
      runSeq(ch[on ? 0 : 1].sequence);
    } else if (S['input_boolean.theater_follow_movie'] && S['input_boolean.theater_follow_movie'].state === 'on' && S['media_player.theater_receiver'].state === 'on') {
      on ? lights(0, num('input_number.theater_follow_play'), 10) : lights(20, num('input_number.theater_follow_pause'), num('input_number.theater_follow_pause'));
    }
  };
  const film = () => Date.now() - lastLink < 20000 || set(ATV, 'playing', { media_title: 'Captain America: Civil War', app_name: 'Apple TV', media_duration: 8820, media_position: 2532, media_position_updated_at: now(), entity_picture: POSTER });
  const zones = ['kitchen', 'dining', 'gym', 'patio'].map((z) => `media_player.lync_${z}`);
  const scenes = {
    'script.theater_movie_night': () => { set('media_player.theater_projector', 'on'); set('media_player.theater_receiver', 'on', { source: 'Apple TV', sound_mode: 'MOVIE', sound_mode_raw: 'DOLBY ATMOS', volume_level: S['media_player.theater_receiver'].attributes.volume_level ?? 0.45 }); lights(0, 15, 10); film(); set('input_select.theater_mode', 'Movie Night'); },
    'script.theater_gaming': () => { set('media_player.theater_projector', 'on'); set('media_player.theater_receiver', 'on', { source: 'Game', sound_mode: 'STEREO', sound_mode_raw: 'STEREO' }); lights(0, 30, 20); set(ATV, 'idle', { media_title: undefined, entity_picture: undefined }); set('input_select.theater_mode', 'Gaming'); },
    'script.theater_intermission': () => { play(false); lights(40, 60, 60); set('input_select.theater_mode', 'Intermission'); },
    'script.theater_all_off': () => { set('media_player.theater_projector', 'off'); set('media_player.theater_receiver', 'off', { is_volume_muted: false }); set(ATV, 'standby', { media_title: undefined, entity_picture: undefined }); lights(70, 50, 50); set('input_select.theater_mode', 'Off'); },
    'script.basement_music_everywhere': () => zones.forEach((z) => set(z, 'on', { source: zs('Music') })),
    'script.basement_game_day': () => { zones.forEach((z) => set(z, 'on', { source: z.includes('kitchen') ? zs('Theater') : S[z].attributes.source })); ['frame_tv', 'gym_tv', 'outdoor_tv'].forEach((t) => set(`media_player.${t}`, 'on', { source: 'cable', media_title: undefined, app_name: undefined })); set('media_player.lync_dining', 'on', { source: zs('Frame TV') }); set('media_player.lync_gym', 'on', { source: zs('Gym TV') }); set('media_player.lync_patio', 'on', { source: zs('Outdoor TV') }); },
  };
  const helperSave = (id) => { if (CFG.__helpers && CFG.__helpers[id]) { CFG.__helpers[id] = { state: S[id].state, attributes: S[id].attributes }; saveCfg(); } };
  function callService(domain, service, data) {
    if (domain === 'notify') {
      window.__mock.sent.push({ service, ...data });
      const acts = (data.data && data.data.actions) || [];
      if (acts[0] && /^TCC_R/.test(acts[0].action) && S['input_text.theater_reply']) setTimeout(() => { set('input_text.theater_reply', JSON.stringify({ h: 1, t: acts[0].title, n: Math.round(Date.now() / 1000) })); push(); }, 2600);
      return Promise.resolve();
    }
    if (domain === 'tts' || (domain === 'homeassistant' && !/^(turn_on|turn_off|toggle)$/.test(service))) { window.__mock.sent.push({ service: domain + '.' + service, ...data }); return Promise.resolve(); }
    const ids = [].concat((data && data.entity_id) || []);
    window.__mock.calls.push(domain + '.' + service + ' ' + ids.join(','));
    let generic = false;
    try { ids.forEach((id) => {
      if (!S[id]) return;
      const d = id.split('.')[0];
      const A = S[id].attributes;
      const onoff = (on) => {
        if (d === 'light') return light(id, on ? 60 : 0);
        if (d === 'cover') return set(id, on ? 'open' : 'closed', { current_position: on ? 100 : 0 });
        if (d === 'media_player') { if (typeof A.supported_features === 'number' && !(A.supported_features & (on ? 128 : 256))) throw new Error('Entity ' + id + ' does not support action media_player.turn_' + (on ? 'on' : 'off')); return set(id, on ? 'on' : 'off'); }
        if (d === 'fan') return set(id, on ? 'on' : 'off', { percentage: on ? A.percentage || 66 : 0 });
        if (d === 'climate') return set(id, on ? 'cool' : 'off');
        set(id, on ? 'on' : 'off');
      };
      if (domain === 'homeassistant') { generic = true; onoff(service === 'turn_on' ? true : service === 'turn_off' ? false : !['on', 'open', 'playing', 'cool', 'heat'].includes(S[id].state)); }
      else if (domain === 'cover') { generic = true; service === 'set_cover_position' ? set(id, data.position > 0 ? 'open' : 'closed', { current_position: data.position }) : service === 'open_cover' ? onoff(true) : service === 'close_cover' ? onoff(false) : 0; }
      else if (domain === 'fan') { generic = true; service === 'set_percentage' ? set(id, data.percentage ? 'on' : 'off', { percentage: data.percentage }) : onoff(service === 'turn_on'); }
      else if (domain === 'climate') { generic = true; service === 'set_temperature' ? set(id, null, { temperature: data.temperature }) : service === 'set_hvac_mode' ? set(id, data.hvac_mode) : 0; }
      else if (domain === 'lock') { generic = true; set(id, service === 'lock' ? 'locked' : 'unlocked'); }
      else if (domain === 'vacuum') { generic = true; set(id, service === 'start' ? 'cleaning' : 'docked'); }
      else if (domain === 'switch') { generic = true; onoff(service === 'turn_on' ? true : service === 'turn_off' ? false : S[id].state !== 'on'); }
    }); } catch (e) { window.__mock.errors = (window.__mock.errors || 0) + 1; return Promise.reject(e); }
    if (generic) { setTimeout(push, 60); return Promise.resolve(); }
    ids.forEach((id) => {
      if (!S[id]) return;
      if (domain === 'light') {
        const cur = S[id].state === 'on';
        const curPct = cur ? Math.round(((S[id].attributes.brightness || 255) / 255) * 100) : 0;
        if (service === 'turn_off' || (service === 'toggle' && cur)) light(id, 0);
        else light(id, data.brightness_pct ?? (data.brightness != null ? Math.round(data.brightness / 2.55) : cur ? curPct : 60), data);
      } else if (domain === 'input_text') {
        set(id, String(data.value));
        if (id === 'input_text.theater_message' && S['automation.theater_control_extras']) { try { if (JSON.parse(data.value).a === 'pause') play(false); } catch (e) {} }
      } else if (domain === 'input_select') { set(id, data.options ? data.options[0] : data.option, data.options ? { options: data.options } : {}); helperSave(id); }
      else if (domain === 'input_boolean') set(id, S[id].state === 'on' ? 'off' : 'on');
      else if (domain === 'input_number') set(id, String(data.value));
      else if (domain === 'input_datetime') { set(id, new Date(data.timestamp * 1000).toISOString().slice(0, 19).replace('T', ' '), { timestamp: data.timestamp }); helperSave(id); }
      else if (domain === 'automation') set(id, S[id].state === 'on' ? 'off' : 'on');
      else if (domain === 'script' && (id === 'script.theater_scene' || id === 'script.theater_control_scene')) {
        const v = data.variables || {};
        set(id, 'on');
        /* Paced like the real script: things switch on first, the receiver takes five seconds before its input is set, and things switch off last. */
        const power = (k, want) => { const e = v[k + '_id']; if (!S[e] || v[k] !== want) return; if (want === 'on') set(e, 'on', k === 'receiver' ? { volume_level: S[e].attributes.volume_level ?? 0.45, source: S[e].attributes.source || 'Apple TV', sound_mode_raw: v.source === 'Game' ? 'STEREO' : 'DOLBY ATMOS' } : {}); else set(e, 'off', { is_volume_muted: false }); };
        const wait = v.receiver === 'on' ? 5000 : 0;
        const at = (ms, fn) => setTimeout(() => { fn(); push(); }, ms);
        at(500, () => power('projector', 'on'));
        at(1100, () => power('receiver', 'on'));
        at(1300 + wait, () => {
          if (v.receiver !== 'off' && v.source && S[v.receiver_id]) set(v.receiver_id, null, { source: v.source });
          if (v.player === 'pause') play(false);
        });
        at(1900 + wait, () => (v.lights || []).forEach((l) => [].concat(l.entity_id).forEach((e) => S[e] && light(e, l.brightness_pct, l.kelvin ? { color_temp_kelvin: l.kelvin } : l.hs ? { hs_color: l.hs } : undefined))));
        at(2500 + wait, () => {
          power('receiver', 'off'); power('projector', 'off');
          if (v.projector === 'off') set(ATV, 'standby', { media_title: undefined, entity_picture: undefined });
          else if (v.projector === 'on' && v.source === 'Apple TV') film();
          else if (v.projector === 'on') set(ATV, 'idle', { media_title: undefined, entity_picture: undefined });
          if (S['input_text.theater_scene']) set('input_text.theater_scene', v.scene_name || '');
          set(id, 'off');
        });
      }
      else if (domain === 'script') { set(id, 'on'); setTimeout(() => { scenes[id] && scenes[id](); set(id, 'off'); push(); }, 1900); }
      else if (domain === 'remote') { remoteKey(data.command); const d = { skip_forward: 10, skip_backward: -10 }[data.command]; if (d) set(ATV, null, { media_position: Math.max(0, pos() + d), media_position_updated_at: now() }); }
      else if (domain === 'media_player') {
        const a = S[id].attributes;
        if (service === 'volume_set') set(id, null, { volume_level: data.volume_level });
        if (service === 'volume_up') set(id, null, { volume_level: Math.min(0.98, (a.volume_level || 0) + 0.005) });
        if (service === 'volume_down') set(id, null, { volume_level: Math.max(0, (a.volume_level || 0) - 0.005) });
        if (service === 'volume_mute') set(id, null, { is_volume_muted: data.is_volume_muted });
        if (service === 'select_source' && id === ATV && window.__mock.appFails) throw new Error('Command failed: Launch app failed');
        if (service === 'turn_on' && id === ATV && window.__mock.wontWake) return;
        if (service === 'select_source') set(id, null, id === ATV ? { app_name: undefined, app_id: undefined, media_title: undefined, entity_picture: undefined } : { source: data.source });
        if (service === 'select_source' && id === ATV && ['off', 'standby', 'playing', 'paused'].includes(S[id].state)) set(id, 'idle');
        if (service === 'play_media' && id === ATV) playMedia(data);
        if (service === 'turn_on' && id === ATV) { set(id, 'idle', { app_name: 'Home', app_id: 'com.apple.HeadBoard' }); return; }
        /* The projector and receiver take a moment to report a power change, as real ones do. powerFails: 'refuse' rejects the command, 'silent' accepts it and does nothing. */
        if (/theater_(projector|receiver)$/.test(id) && /^turn_o(n|ff)$/.test(service)) {
          const M = window.__mock;
          if (M.powerFails === 'refuse') throw new Error('Command failed: device did not answer');
          if (M.powerFails === 'silent') return;
          const wait = M.powerDelay != null ? M.powerDelay : id.includes('projector') ? (service === 'turn_on' ? 4000 : 2500) : 1200;
          setTimeout(() => { service === 'turn_on' ? set(id, 'on', id.includes('receiver') ? { volume_level: S[id].attributes.volume_level ?? 0.45, source: S[id].attributes.source || 'Apple TV' } : {}) : set(id, 'off', { is_volume_muted: false }); push(); }, wait);
          return;
        }
        if (service === 'turn_on') set(id, 'on', id.includes('receiver') ? { volume_level: a.volume_level ?? 0.45, source: a.source || 'Apple TV' } : {});
        if (service === 'turn_off') set(id, 'off', { is_volume_muted: false });
        if (service === 'media_pause') set(id, 'paused');
        if (service === 'media_play_pause') { if (id === ATV) play(S[id].state !== 'playing'); else set(id, S[id].state === 'playing' ? 'paused' : 'playing'); }
        if (service === 'media_seek') set(id, null, { media_position: data.seek_position, media_position_updated_at: now() });
      }
    });
    push();
    return Promise.resolve();
  }

  /* ---------- Watch tab: a made-up movie catalog and an Apple TV that reacts to links ---------- */
  const WATCH_APPS = [[/tv\.apple\.com/, 'Apple TV', 'com.apple.TVWatchList'], [/disneyplus\.com/, 'Disney+', 'com.disney.disneyplus'], [/hulu/, 'Hulu', 'com.hulu.plus'], [/peacocktv\.com/, 'Peacock', 'com.peacocktv.peacock'], [/netflix\.com/, 'Netflix', 'com.netflix.Netflix']];
  const hex = (n, len) => (n * 2654435761 >>> 0).toString(16).padStart(8, '0').repeat(2).slice(0, len);
  const uuid = (i) => `${hex(i + 1, 8)}-${hex(i + 7, 4)}-4${hex(i + 3, 3)}-8${hex(i + 5, 3)}-${hex(i + 11, 12)}`;
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const demoPoster = (title, hue) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 46% 34%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360} 52% 11%)"/></linearGradient></defs><rect width="240" height="360" fill="url(#g)"/><circle cx="${60 + (hue % 120)}" cy="${120 + (hue % 70)}" r="${58 + (hue % 40)}" fill="hsl(${(hue + 24) % 360} 60% 62%)" opacity=".22"/>${title.split(' ').reduce((rows, w) => { const last = rows[rows.length - 1]; if (last && (last + ' ' + w).length <= 11) rows[rows.length - 1] = last + ' ' + w; else rows.push(w); return rows; }, []).map((row, i) => `<text x="20" y="${52 + i * 34}" font-family="Georgia, serif" font-size="29" fill="#f3efe8">${row.replace(/&/g, '&amp;')}</text>`).join('')}</svg>`);
  /* title, year, minutes, genres, where it is: a d h p (included), f (free on Peacock), then rent and buy prices on Apple TV */
  const DEMO_FILMS = [
    ['Harbor Lights', 2026, 118, 'drama', 'h', 5.99, 19.99], ['The Long Orbit', 2026, 141, 'scifi adventure', '', 19.99, 24.99], ['Paper Lanterns', 2025, 96, 'family animation', 'd', 3.99, 14.99], ['Northbound', 2025, 109, 'thriller', 'p', 5.99, 14.99],
    ['Small Hours', 2026, 102, 'comedy', 'a', 0, 0], ['Glass Kingdom', 2026, 128, 'action adventure', '', 5.99, 19.99], ['Juniper Street', 2024, 94, 'comedy romance', 'hp', 3.99, 9.99], ['The Cartographer', 2025, 133, 'drama history', 'a', 0, 0],
    ['Moonwake', 2026, 88, 'animation family', 'd', 0, 0], ['Red Clay', 2025, 121, 'crime thriller', 'hn', 4.99, 14.99], ['Static', 2026, 99, 'horror', '', 6.99, 19.99], ['Ninth Inning', 2024, 112, 'documentary', 'f', 3.99, 12.99],
    ['Tidewater', 2025, 107, 'drama romance', 'p', 5.99, 14.99], ['Overclocked', 2026, 124, 'action scifi', 'dh', 5.99, 19.99], ['A Field in Winter', 2023, 116, 'drama war', 'n', 3.99, 9.99], ['Bramble & Finch', 2026, 91, 'family comedy', 'd', 0, 0],
    ['The Quiet Mile', 2025, 103, 'thriller mystery', '', 0, 14.99], ['Saltwater Kids', 2024, 97, 'family adventure', 'dp', 3.99, 9.99], ['Last Call at Odessa', 2026, 111, 'comedy drama', 'h', 0, 0], ['Vanta', 2026, 136, 'scifi thriller', 'a', 0, 0],
    ['Copper Canyon', 2025, 119, 'western action', '', 5.99, 14.99], ['Lullaby for Giants', 2026, 101, 'fantasy family', 'd', 5.99, 19.99], ['The Understudy', 2024, 108, 'comedy', 'p', 3.99, 9.99], ['Deep Field', 2025, 92, 'documentary', 'a', 0, 0],
    ['Hollow Pine', 2026, 98, 'horror mystery', 'h', 5.99, 14.99], ['Second Wind', 2024, 113, 'drama', 'f', 3.99, 9.99], ['Kite Season', 2025, 95, 'animation family', '', 4.99, 14.99], ['Night Ferry', 2026, 126, 'crime drama', 'p', 5.99, 19.99],
    ['Sugar & Smoke', 2025, 104, 'romance comedy', 'h', 3.99, 9.99], ['The Ironworks', 2023, 131, 'history drama', '', 3.99, 0], ['Polar Express Lane', 2026, 87, 'family comedy', 'd', 0, 0], ['Afterimage', 2026, 117, 'scifi mystery', 'n', 0, 0],
    ['Wild Rye', 2024, 106, 'drama', 'a', 0, 0], ['Ten Thousand Steps', 2025, 93, 'documentary', 'h', 0, 9.99], ['Breakwater', 2026, 129, 'action thriller', 'p', 6.99, 19.99], ['The Honey Thief', 2025, 99, 'comedy crime', 'dh', 3.99, 12.99],
    ['Lowlands', 2024, 122, 'war drama', 'n', 3.99, 9.99], ['Pilot Light', 2026, 90, 'romance', 'a', 0, 0], ['Marrow', 2025, 105, 'horror', 'p', 4.99, 14.99], ['Green Room Blues', 2024, 110, 'music drama', 'f', 3.99, 9.99],
    ['Starling', 2026, 100, 'animation adventure', 'd', 5.99, 19.99], ['Borrowed Time', 2025, 115, 'thriller', 'h', 5.99, 14.99], ['The Orchard Year', 2023, 127, 'drama', '', 2.99, 7.99], ['Two for the Road North', 2026, 97, 'comedy adventure', 'p', 0, 0],
  ];
  const DEMO_LINKS = {};
  /* Made-up people for search by actor. The numbers are places in the list of made-up movies. */
  const DEMO_PEOPLE = [
    { id: 701, name: 'Mara Ellison', known_for_department: 'Acting', popularity: 38, films: [0, 5, 9, 16, 19, 27, 33, 41] },
    { id: 702, name: 'Theo Baptiste', known_for_department: 'Acting', popularity: 21, films: [1, 4, 13, 22, 31, 43] },
    { id: 703, name: 'June Okafor', known_for_department: 'Directing', popularity: 9, films: [7, 12, 25, 36] },
    { id: 704, name: 'Mara Ellis', known_for_department: 'Acting', popularity: 0.4, films: [2] },
    { id: 705, name: 'Ada Kingdom', known_for_department: 'Acting', popularity: 30, films: [3, 10, 20, 28] },
    { id: 706, name: 'Small Hours', known_for_department: 'Acting', popularity: 0.1, films: [6, 7], votes: 4 },
  ];
  const DEMO_SHOWS = DEMO_FILMS.map(([title, year, minutes, genres, where, rent, buy], i) => {
    const id = uuid(i);
    const tv = `https://tv.apple.com/us/movie/${slug(title)}/umc.cmc.demo${i}`;
    const svc = (sid) => ({ id: sid, name: sid });
    const opts = [];
    if (where.includes('a')) opts.push({ service: svc('apple'), type: 'subscription', link: tv, quality: 'uhd' });
    if (where.includes('d')) opts.push({ service: svc('disney'), type: 'subscription', link: `https://www.disneyplus.com/browse/entity-${id}`, quality: 'uhd' });
    if (where.includes('h')) opts.push({ service: svc('hulu'), type: 'subscription', link: `https://www.hulu.com/movie/${slug(title)}-${id}`, videoLink: `https://www.hulu.com/watch/${id}`, quality: 'hd' });
    if (where.includes('p') || where.includes('f')) opts.push({ service: svc('peacock'), type: where.includes('f') ? 'free' : 'subscription', link: `https://www.peacocktv.com/watch/asset/movies/${slug(title)}/${id}`, quality: 'hd' });
    if (where.includes('n')) opts.push({ service: svc('netflix'), type: 'subscription', link: `https://www.netflix.com/title/${81000000 + i}`, videoLink: `https://www.netflix.com/watch/${81000000 + i}`, quality: 'uhd' });
    const price = (n) => ({ amount: n.toFixed(2), currency: 'USD', formatted: `${n.toFixed(2)} USD` });
    if (rent) opts.push({ service: svc('apple'), type: 'rent', link: tv, quality: 'sd', price: price(rent - 1) }, { service: svc('apple'), type: 'rent', link: tv, quality: 'uhd', price: price(rent) });
    if (buy) opts.push({ service: svc('apple'), type: 'buy', link: tv, quality: 'uhd', price: price(buy) });
    opts.forEach((o) => { DEMO_LINKS[o.link] = title; if (o.videoLink) DEMO_LINKS[o.videoLink] = title; });
    DEMO_LINKS[id] = title;
    DEMO_LINKS[String(81000000 + i)] = title;
    const poster = demoPoster(title, (i * 47) % 360);
    return { id: String(1000 + i), imdbId: `tt${7000000 + i}`, tmdbId: `movie/${5000 + i}`, title, releaseYear: year, runtime: minutes, rating: 60 + ((i * 7) % 35), overview: `A made-up movie for this preview${genres.includes('crime') ? ', about a heist that goes wrong' : genres.includes('scifi') ? ', set on a space station' : genres.includes('family') ? ', with a talking dog' : ''}. ${title} is not real, and neither is what it costs or where it plays. On the real panel this line is the story in a few sentences.`, genres: genres.split(' ').map((g) => ({ id: g, name: g === 'scifi' ? 'Sci-fi' : g[0].toUpperCase() + g.slice(1) })), imageSet: { verticalPoster: { w240: poster, w360: poster, w480: poster, w600: poster, w720: poster } }, streamingOptions: { us: opts } };
  });
  const realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = (url, init) => {
    /* TMDB, for search by actor: three made-up people and the made-up movies they are in. */
    const tm = String(url).match(/^https:\/\/api\.themoviedb\.org\/3(\/[^?]*)\??(.*)$/);
    if (tm) {
      const tq = Object.fromEntries(new URLSearchParams(tm[2]));
      const auth = ((init && init.headers) || {}).Authorization || '';
      const tkey = auth.replace(/^Bearer /, '') || tq.api_key || '';
      window.__mock.peopleCalls = (window.__mock.peopleCalls || 0) + 1;
      (window.__mock.peopleUrls = window.__mock.peopleUrls || []).push(decodeURIComponent(String(url)));
      const reply = (status, body) => new Promise((ok) => setTimeout(() => ok({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) }), 120));
      if (window.__mock.peopleDown) return Promise.reject(new TypeError('Failed to fetch'));
      if (!tkey || tkey.startsWith('bad')) return reply(401, { status_code: 7, status_message: 'Invalid API key: You must be granted a valid key.', success: false });
      if (tm[1] === '/search/person') {
        const want = String(tq.query || '').toLowerCase().split(/\s+/).filter(Boolean);
        return reply(200, { page: 1, results: DEMO_PEOPLE.filter((p) => want.every((w) => p.name.toLowerCase().split(' ').some((n) => n.startsWith(w)))).map(({ films, votes, ...p }) => ({ ...p, adult: false, known_for: films.slice(0, 3).map((i) => ({ id: 5000 + i, title: DEMO_FILMS[i][0], media_type: 'movie' })) })) });
      }
      const credit0 = (i, n) => ({ id: 5000 + i, title: DEMO_FILMS[i][0], release_date: `${DEMO_FILMS[i][1]}-03-0${(n % 9) + 1}`, vote_count: 9000 - n * 600, popularity: 40 - n, adult: false, video: false });
      /* Studios: whatever studio is asked for exists, and they all made the same made-up movies. */
      if (tm[1] === '/search/company') return reply(200, { page: 1, results: [{ id: 899, name: 'Some Other Studio' }, { id: 800 + String(tq.query || '').length, name: String(tq.query || ''), origin_country: 'US' }] });
      if (tm[1] === '/discover/movie') return reply(200, { page: 1, results: tq.with_companies ? [2, 8, 15, 17, 21, 26, 30, 40].map(credit0) : [] });
      /* One made-up series. */
      if (tm[1] === '/search/collection') return reply(200, { page: 1, results: /^night f/i.test(tq.query || '') ? [{ id: 901, name: 'Night Ferry Collection' }, { id: 902, name: 'Night Ferry Fan Films Collection' }] : /^glass/i.test(tq.query || '') ? [{ id: 903, name: 'Glass Collection' }] : [] });
      if (tm[1] === '/collection/901') return reply(200, { id: 901, name: 'Night Ferry Collection', parts: [credit0(34, 0), credit0(27, 1), credit0(41, 2), { id: 999998, title: 'Night Ferry 4', release_date: '2099-05-05', vote_count: 0 }] });
      if (tm[1] === '/collection/903') return reply(200, { id: 903, name: 'Glass Collection', parts: [{ ...credit0(5, 0), vote_count: 12 }, { ...credit0(6, 1), vote_count: 3 }] });
      const pc = tm[1].match(/^\/person\/(\d+)\/movie_credits$/);
      if (pc) {
        const p = DEMO_PEOPLE.find((x) => String(x.id) === pc[1]);
        if (!p) return reply(404, { success: false });
        const credit = (i, n) => ({ ...credit0(i, n), ...(p.votes ? { vote_count: p.votes } : {}) });
        const list = p.films.map(credit);
        return reply(200, p.known_for_department === 'Directing'
          ? { id: p.id, cast: [], crew: [...list.map((c) => ({ ...c, job: 'Director', department: 'Directing' })), { ...credit(3, 0), job: 'Producer', department: 'Production' }] }
          : { id: p.id, cast: [...list.map((c) => ({ ...c, character: 'A made-up part' })), { ...credit(11, 0), character: 'Self' }, { id: 999999, title: 'Not Out Yet', release_date: '2099-01-01', vote_count: 99999, character: 'Lead' }, { id: 4999, title: 'A Movie The Catalog Lacks', release_date: '2020-01-01', vote_count: 5000, character: 'Lead' }], crew: [] });
      }
      return reply(404, { success: false });
    }
    const m = String(url).match(/^https:\/\/(?:api\.movieofthenight\.com\/v4|streaming-availability\.p\.rapidapi\.com)(\/[^?]*)\??(.*)$/);
    if (!m) return realFetch ? realFetch(url, init) : Promise.reject(new Error('offline'));
    const q = Object.fromEntries(new URLSearchParams(m[2]));
    const key = ((init && init.headers) || {})['X-API-Key'] || ((init && init.headers) || {})['X-RapidAPI-Key'] || '';
    window.__mock.lookups = (window.__mock.lookups || 0) + 1;
    const answer = (status, body) => new Promise((ok) => setTimeout(() => ok({ ok: status < 300, status, json: () => Promise.resolve(body) }), 350));
    if (window.__mock.catalogDown) return Promise.reject(new TypeError('Failed to fetch'));
    if (!key || /^bad/.test(key)) return answer(401, { message: 'Invalid API key' });
    if (window.__mock.catalogLimit) return answer(429, { message: 'Too many requests' });
    /* Like the real catalog: it finds titles from the beginnings of their words, and a misspelling finds nothing. */
    const toks = (v) => String(v || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
    if (m[1] === '/shows/search/title') { const want = toks(q.title); return answer(200, want.length ? DEMO_SHOWS.filter((x) => { const have = toks(x.title); return want.every((w) => have.some((h) => h.startsWith(w))); }).slice(0, 20) : []); }
    const one = m[1].match(/^\/shows\/movie(?:\/|%2F)(\d+)$/);
    if (one) { const show = DEMO_SHOWS[Number(one[1]) - 5000]; return show ? answer(200, show) : answer(404, { message: 'Not Found' }); }
    if (m[1] === '/shows/search/filters') {
      const cats = String(q.catalogs || '').split(',').filter(Boolean).map((c) => c.split('.'));
      let list = DEMO_SHOWS.filter((x) => x.streamingOptions.us.some((o) => cats.some(([sid, type]) => o.service.id === sid && (!type || o.type === type))));
      if (q.genres) list = list.filter((x) => q.genres.split(',')[q.genres_relation === 'and' ? 'every' : 'some']((g) => x.genres.some((h) => h.id === g)));
      if (q.keyword) list = list.filter((x) => `${x.title} ${x.overview}`.toLowerCase().includes(String(q.keyword).toLowerCase()));
      if (q.year_max) list = list.filter((x) => x.releaseYear <= Number(q.year_max));
      if (q.year_min) list = list.filter((x) => x.releaseYear >= Number(q.year_min));
      const from = Number(q.cursor) || 0;
      return answer(200, { shows: list.slice(from, from + 20), hasMore: list.length > from + 20, nextCursor: list.length > from + 20 ? String(from + 20) : undefined });
    }
    return answer(404, { message: 'Not found' });
  };
  /* What each pretend app does with a link, so every path on the Remote can be tried:
     Disney+ and Hulu app links start the movie, Apple TV and Hulu web links stop on the movie's page, Peacock and Netflix only open. */
  let lastLink = 0;
  let pending = '';
  let pendingApp = null;
  function playMedia(data) {
    const url = String(data.media_content_id || '');
    const app = WATCH_APPS.find(([re]) => re.test(url));
    window.__mock.links = [...(window.__mock.links || []), url];
    /* Like the real Apple TV: a link for an app that is not installed is refused, in these words. */
    const installed = !app || (S[ATV].attributes.source_list || []).includes(app[1]);
    /* A just-woken Apple TV refuses the first few links it is sent. */
    if (window.__mock.linkFailsTimes > 0) { window.__mock.linkFailsTimes--; throw new Error('Command failed: Open URL failed'); }
    if (window.__mock.linkFails) throw new Error('Command failed: Open URL failed');
    if (!installed) throw new Error('Command failed: Open URL failed');
    if (!app) throw new Error('Could not open that link');
    lastLink = Date.now();
    const idm = decodeURIComponent(url).match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/);
    const title = DEMO_LINKS[url] || (idm && DEMO_LINKS[idm[0]]) || 'A movie';
    const starts = app[1] === 'Disney+' || /^hulu:\/\//.test(url);
    const page = app[1] === 'Apple TV' || (app[1] === 'Hulu' && !starts);
    pending = page ? title : '';
    pendingApp = app;
    /* Like Home Assistant: the app is named only while it plays. On a movie's page, or just open, nothing is reported. */
    setTimeout(() => {
      if (starts) set(ATV, 'playing', { app_name: app[1] === 'Apple TV' ? 'TV' : app[1], app_id: app[2], media_title: title, entity_picture: undefined, media_duration: 6600, media_position: 0, media_position_updated_at: now() });
      else set(ATV, 'idle', { app_name: undefined, app_id: undefined, media_title: undefined, entity_picture: undefined, media_duration: undefined });
      push();
    }, 1400);
  }
  function remoteKey(cmd) {
    if (cmd === 'select' && pending && S[ATV].state !== 'playing') { set(ATV, 'playing', { app_name: pendingApp[1] === 'Apple TV' ? 'TV' : pendingApp[1], app_id: pendingApp[2], media_title: pending, media_duration: 6600, media_position: 0, media_position_updated_at: now() }); pending = ''; }
    if (cmd === 'home') { pending = ''; set(ATV, 'idle', { app_name: 'Home', app_id: 'com.apple.HeadBoard', media_title: undefined, entity_picture: undefined }); }
  }
  window.__mock = { S, set, light, lights, push, scenes, play, CEIL, sent: [], calls: [] };
  window.__mock.userData = (v) => (v === undefined ? userData : (userData = v));
  Object.keys(S).forEach((id) => (S[id].last_updated = S[id].last_updated || now()));
  cards.forEach((c) => c.setConfig(c.dataset.card === 'home' ? { dark_room_delay: 20 } : {}));
  light1('light.theater_sconces', 15); light1('light.theater_entry_sconces', 10);
  push();
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const show = (name) => { cards.forEach((c) => (c.style.display = c.dataset.card === name ? '' : 'none')); tabs.forEach((t) => t.classList.toggle('on', t.dataset.tab === name)); window.scrollTo(0, 0); };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.tab)));
  window.__show = show;
  const start = (location.hash || '').slice(1);
  show(/^(watch|lighting|basement|settings|phone|more)$/.test(start) ? start : 'home');
})();

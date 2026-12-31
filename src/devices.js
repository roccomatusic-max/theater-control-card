import { glowLevel } from './settings-model.js';
/* Added devices: what kind each one is, what a scene may do with it, and the calls that does. */
const DOMAIN_KIND = {
  light: 'light', switch: 'switch', input_boolean: 'switch', media_player: 'media', remote: 'switch', cover: 'cover', fan: 'fan', climate: 'climate',
  sensor: 'sensor', binary_sensor: 'binary', lock: 'lock', camera: 'camera', script: 'run', scene: 'run', button: 'run', input_button: 'run', vacuum: 'vacuum',
  humidifier: 'switch', siren: 'switch', valve: 'cover', water_heater: 'climate', number: 'sensor', input_number: 'sensor',
};
export const ADD_DOMAINS = Object.keys(DOMAIN_KIND);
export const KIND_NAME = { light: 'Light', switch: 'Switch or plug', media: 'Media player', tv: 'TV', cover: 'Shade or screen', fan: 'Fan', climate: 'Climate', sensor: 'Sensor', binary: 'Door or motion sensor', lock: 'Lock', camera: 'Camera', run: 'Button', vacuum: 'Vacuum', other: 'Device' };
export const KIND_GETS = {
  light: 'On and off, brightness.', switch: 'On and off.', media: 'Power, volume, mute, source and what is playing.', tv: 'Power, input, volume, mute and what is on.', cover: 'Open, Close, Stop and a position slider.',
  fan: 'On and off, and three speeds.', climate: 'Target temperature and mode.', sensor: 'Its reading, with an optional warning level.', binary: 'Its status, and it can pause the movie.', lock: 'Lock, and hold to unlock.',
  camera: 'A picture that refreshes every few seconds.', run: 'A button that runs it.', vacuum: 'Start and Dock.', other: 'Its status, and on and off if it has them.',
};
export function kindOf(hass, id) {
  const d = (id || '').split('.')[0];
  const s = hass && hass.states[id];
  if (d === 'media_player' && s && s.attributes.device_class === 'tv') return 'tv';
  return DOMAIN_KIND[d] || 'other';
}
export const PLACES = [
  ['theater', 'Theater tab'],
  ['lighting', 'Lighting tab'],
  ['basement', 'Basement tab'],
];
export const placeName = (st, place) => (place === 'none' ? 'Scenes only' : (PLACES.find(([k]) => k === place) || [])[1] || ((st.devices.tabs.find((t) => `tab:${t.id}` === place) || {}).name ? `${st.devices.tabs.find((t) => `tab:${t.id}` === place).name} tab` : 'Scenes only'));
export const devicesAt = (st, place) => st.devices.extra.filter((d) => d.place === place);

/* What a scene is allowed to do with each kind. Sensors and cameras have nothing to set. */
export function sceneOptions(kind, hass) {
  const leave = [['leave', 'Leave alone']];
  const c = hass && hass.config && hass.config.unit_system && hass.config.unit_system.temperature === '°C';
  const temps = (c ? [18, 19, 20, 21, 22, 23, 24] : [64, 66, 68, 70, 72, 74, 76]).map((t) => [`temp:${t}`, `Set to ${t}°`]);
  switch (kind) {
    case 'light': return [...leave, ['off', 'Turn off'], ['pct:10', '10%'], ['pct:30', '30%'], ['pct:60', '60%'], ['on', 'Turn on']];
    case 'fan': return [...leave, ['off', 'Turn off'], ['pct:33', 'Low'], ['pct:66', 'Medium'], ['pct:100', 'High']];
    case 'cover': return [...leave, ['open', 'Open'], ['close', 'Close'], ['pos:50', 'Halfway']];
    case 'climate': return [...leave, ...temps, ['off', 'Turn off']];
    case 'lock': return [...leave, ['lock', 'Lock']];
    case 'run': return [...leave, ['run', 'Run it']];
    case 'vacuum': return [...leave, ['dock', 'Send to dock']];
    case 'sensor': case 'binary': case 'camera': return [];
    default: return [...leave, ['on', 'Turn on'], ['off', 'Turn off']];
  }
}
export const sceneOptionName = (kind, key, hass) => (sceneOptions(kind, hass).find(([k]) => k === key) || ['', 'Leave alone'])[1];

/* One action on one device, as a Home Assistant call. */
export function callFor(dev, key) {
  const ids = dev.ids;
  const [k, v] = String(key || 'leave').split(':');
  const n = Number(v);
  const d = (ids[0] || '').split('.')[0];
  const c = (domain, service, data = {}) => ({ domain, service, data: { entity_id: ids, ...data } });
  switch (k) {
    case 'on': return c('homeassistant', 'turn_on');
    case 'off': return c('homeassistant', 'turn_off');
    case 'toggle': return c('homeassistant', 'toggle');
    case 'pct': return dev.kind === 'fan' ? c('fan', 'set_percentage', { percentage: n }) : c('light', 'turn_on', { brightness_pct: n });
    case 'open': return c(d === 'valve' ? 'valve' : 'cover', d === 'valve' ? 'open_valve' : 'open_cover');
    case 'close': return c(d === 'valve' ? 'valve' : 'cover', d === 'valve' ? 'close_valve' : 'close_cover');
    case 'stop': return c('cover', 'stop_cover');
    case 'pos': return c('cover', 'set_cover_position', { position: n });
    case 'temp': return c('climate', 'set_temperature', { temperature: n });
    case 'lock': return c('lock', 'lock');
    case 'unlock': return c('lock', 'unlock');
    case 'dock': return c('vacuum', 'return_to_base');
    case 'start': return c('vacuum', 'start');
    case 'run': return d === 'script' ? c('script', 'turn_on') : d === 'scene' ? c('scene', 'turn_on') : c(d, 'press');
    default: return null;
  }
}
/* Everything a scene asks of added devices. */
export const sceneCalls = (sc, st) => [
  ...st.devices.extra.map((dev) => callFor(dev, (sc.devices || {})[dev.id])).filter(Boolean),
  ...glowCalls(sc, st),
];
/* The strips behind the screen: a level, and optionally one of the strip's own effects. */
export function glowCalls(sc, st) {
  const ids = (st.lighting.glow || []).filter(Boolean);
  const v = glowLevel(sc);
  if (!ids.length || v == null) return [];
  if (v <= 0) return [{ domain: 'light', service: 'turn_off', data: { entity_id: ids } }];
  const out = [{ domain: 'light', service: 'turn_on', data: { entity_id: ids, brightness_pct: v } }];
  if (sc.glowFx) out.push({ domain: 'light', service: 'turn_on', data: { entity_id: ids, effect: sc.glowFx } });
  return out;
}

/* Some TVs and players cannot be switched on over the network. Ask first, so nobody sees a raw error. */
export function canPower(id, s, on) {
  if (!s) return false;
  const f = s.attributes && s.attributes.supported_features;
  if ((id || '').startsWith('media_player.') && typeof f === 'number') return !!(f & (on ? 128 : 256));
  return true;
}
export function helperCall(hass, id) {
  const d = id.split('.')[0];
  const svc = d === 'script' ? ['script', 'turn_on'] : d === 'scene' ? ['scene', 'turn_on'] : d === 'button' || d === 'input_button' ? [d, 'press'] : ['homeassistant', 'turn_on'];
  return hass.callService(svc[0], svc[1], { entity_id: id });
}
export const HELPER_DOMAINS = ['script', 'switch', 'button', 'input_button', 'scene', 'remote'];
/* Returns false when there is no way to do it, so the caller can explain instead of failing. */
export function setPower(hass, id, on, helper) {
  const s = hass.states[id];
  if (canPower(id, s, on)) {
    hass.callService(id.split('.')[0] === 'media_player' ? 'media_player' : 'homeassistant', on ? 'turn_on' : 'turn_off', { entity_id: id }).catch(() => {});
    return true;
  }
  if (on && helper && hass.states[helper]) {
    helperCall(hass, helper).catch(() => {});
    return true;
  }
  return false;
}

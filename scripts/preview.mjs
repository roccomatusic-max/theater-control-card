// Builds preview/index.html: the cards running against demo devices, for trying changes without Home Assistant.
import { readFileSync, writeFileSync } from 'node:fs';
const b64 = (p) => 'data:image/svg+xml;base64,' + readFileSync(p).toString('base64');
const bundle = readFileSync('dist/theater-control-card.js', 'utf8');
const mock = readFileSync('preview/mock.js', 'utf8').replace('/*POSTER*/', b64('preview/poster.svg')).replace('/*ART*/', b64('preview/art.svg'));
const html = readFileSync('preview/preview.html', 'utf8').replace('/*BUNDLE*/', () => bundle).replace('/*MOCK*/', () => mock);
writeFileSync('preview/index.html', html);
console.log('preview/index.html written');

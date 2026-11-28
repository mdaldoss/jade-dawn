import { build } from 'esbuild';
import fs from 'node:fs';

await build({ entryPoints: ['src/scene.js'], bundle: true, minify: true, format: 'iife', outfile: 'dist/bundle.js', legalComments: 'inline', target: 'es2020' });
const js = fs.readFileSync('dist/bundle.js', 'utf8').replace(/<\/script/gi, '<\\/script');
fs.writeFileSync('index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><meta name="color-scheme" content="dark"><link rel="icon" href="data:,"><title>Jade Dawn</title><style>*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#a3b6b5}canvas{display:block;width:100%;height:100%;touch-action:none;outline:none;cursor:grab}canvas:active{cursor:grabbing}</style></head><body><script>${js}</script></body></html>`);
console.log('index.html:', fs.statSync('index.html').size, 'bytes');

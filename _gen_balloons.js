const fs = require('fs');
const colors = [
  'rgba(10, 77, 115, 0.42)',
  'rgba(26, 125, 196, 0.45)',
  'rgba(164, 214, 249, 0.48)',
  'rgba(91, 178, 240, 0.44)',
  'rgba(10, 77, 115, 0.38)',
  'rgba(26, 125, 196, 0.5)',
  'rgba(164, 214, 249, 0.44)',
  'rgba(91, 178, 240, 0.46)',
];
const p =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
let out = '';
for (let i = 0; i < 40; i++) {
  const x = ((i * 17 + i * i * 3) % 87) + 5.5;
  const lg = i % 7 === 0;
  const w = lg
    ? `${(3.85 + (i % 5) * 0.32).toFixed(2)}rem`
    : `${(1.05 + (i % 12) * 0.11).toFixed(2)}rem`;
  const dur = lg
    ? `${(24 + (i % 6) * 1.4).toFixed(1)}s`
    : `${(11.5 + (i % 10) * 0.82).toFixed(1)}s`;
  const delay = `${(-(i * 1.17) % 17).toFixed(2)}s`;
  const ds = ((i % 5) - 2) * 5;
  const dr = ((i % 7) - 3) * 8;
  const r1 = -11 + (i % 21);
  const r2 = -7 + ((i * 3) % 16);
  const s = (0.74 + (i % 9) * 0.028).toFixed(2);
  const op = (0.29 + (i % 11) * 0.017).toFixed(2);
  const tr = 102 + (i % 20) * 4;
  const cls = lg ? 'heart-balloon-rise heart-balloon-rise--lg' : 'heart-balloon-rise';
  const col = colors[i % colors.length];
  out += `      <div class="${cls}" style="--hb-x: ${x.toFixed(1)}%; --hb-w: ${w}; --hb-dur: ${dur}; --hb-delay: ${delay}; --hb-drift-start: ${ds}px; --hb-drift: ${dr}px; --hb-rot: ${r1}deg; --hb-rot2: ${r2}deg; --hb-s: ${s}; --hb-o: ${op}; --hb-travel: ${tr}vh;">\n`;
  out += `        <svg class="heart-balloon-svg" viewBox="0 0 24 24" style="color: ${col};"><path fill="currentColor" d="${p}"/></svg><div class="heart-balloon-string"></div>\n`;
  out += `      </div>\n`;
}
fs.writeFileSync(__dirname + '/_balloons_snippet.txt', out);
console.log('ok', 40);

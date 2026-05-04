const fs = require('fs');
const path = require('path');
const root = __dirname;
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const snippet = fs.readFileSync(path.join(root, '_balloons_snippet.txt'), 'utf8');

const balloonRe =
  /(<div id="heart-balloons-site-wide" class="heart-balloons-layer pointer-events-none overflow-hidden" aria-hidden="true">)[\s\S]*?(\n  <\/div>\n\n  <!-- ===== CHILDHOOD PHOTOS)/;

if (!balloonRe.test(html)) {
  console.error('balloon block not found');
  process.exit(1);
}
html = html.replace(balloonRe, `$1\n${snippet}$2`);

html = html.replace(
  /\r?\n\s*<div class="section-filigree-side section-filigree-side--left pointer-events-none hidden lg:block" aria-hidden="true"><\/div>\s*\r?\n\s*<div class="section-filigree-side section-filigree-side--right pointer-events-none hidden lg:block" aria-hidden="true"><\/div>/g,
  ''
);

const insertMark = `\n  </div>\n\n  <!-- ===== CHILDHOOD PHOTOS`;
const filigreeBlock = `\n  </div>

  <!-- Боковой узор колец: fixed, lg+, z-12 поверх секций (обложка z-20 выше) -->
  <div id="site-side-filigree" class="fixed inset-0 z-[12] pointer-events-none hidden lg:block" aria-hidden="true">
    <div class="site-side-filigree__strip site-side-filigree__strip--left"></div>
    <div class="site-side-filigree__strip site-side-filigree__strip--right"></div>
  </div>

  <!-- ===== CHILDHOOD PHOTOS`;

if (!html.includes(insertMark)) {
  console.error('filigree insert mark not found');
  process.exit(1);
}
html = html.replace(insertMark, filigreeBlock);

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('ok');

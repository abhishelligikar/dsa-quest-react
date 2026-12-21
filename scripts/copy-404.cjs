const fs = require('fs');
const path = require('path');

const src = path.join('dist', 'index.html');
const dest = path.join('dist', '404.html');

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest);
  console.log('✓ Copied dist/index.html to dist/404.html (SPA fallback)');
} else {
  console.error('✗ dist/index.html not found');
  process.exit(1);
}

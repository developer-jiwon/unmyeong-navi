const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy all HTML files to dist
const htmlFiles = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));
htmlFiles.forEach(file => {
  fs.copyFileSync(path.join(__dirname, file), path.join(distDir, file));
});

// Copy assets if exists
const assetsDir = path.join(__dirname, 'assets');
if (fs.existsSync(assetsDir)) {
  const distAssets = path.join(distDir, 'assets');
  if (!fs.existsSync(distAssets)) fs.mkdirSync(distAssets, { recursive: true });
  fs.readdirSync(assetsDir).forEach(file => {
    fs.copyFileSync(path.join(assetsDir, file), path.join(distAssets, file));
  });
}

console.log('Build completed! dist/ created.');

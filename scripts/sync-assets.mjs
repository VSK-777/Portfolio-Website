import fs from 'fs';
import path from 'path';

const SOURCE_DIR = path.resolve(process.cwd(), 'My Details');
const TARGET_DIR = path.resolve(process.cwd(), 'public', 'portfolio-assets');
const ALLOWED_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.pdf']);

function sanitizeAssetSegment(name) {
  if (name === 'Certifications & Achievements') return 'certifications';
  return name.replace(/\s*&\s*/g, ' and ');
}

function copyAssets(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, sanitizeAssetSegment(entry.name));
    if (entry.isDirectory()) {
      copyAssets(srcPath, destPath);
    } else if (entry.isFile() && ALLOWED_EXTS.has(path.extname(entry.name).toLowerCase())) {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

fs.rmSync(TARGET_DIR, { recursive: true, force: true });
copyAssets(SOURCE_DIR, TARGET_DIR);

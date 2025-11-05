const fs = require('fs');
const path = require('path');

const shouldSync = Boolean(process.env.VERCEL || process.env.SYNC_NEXT_DIST);

if (!shouldSync) {
  process.exit(0);
}

const source = path.resolve(__dirname, '../.next');
const target = path.resolve(__dirname, '../../../.next');

if (!fs.existsSync(source)) {
  console.warn('[sync-next-dist] Skipping copy because source directory does not exist:', source);
  process.exit(0);
}

try {
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true });
  console.log(`[sync-next-dist] Copied Next.js build output from "${source}" to "${target}".`);
} catch (error) {
  console.error('[sync-next-dist] Failed to copy Next.js build output:', error);
  process.exitCode = 1;
}

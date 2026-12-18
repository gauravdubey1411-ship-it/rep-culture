import { existsSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
function cap(...args) { execFileSync(npx, ['--no-install', 'cap', ...args], { stdio: 'inherit' }); }
if (!existsSync('dist/index.html')) throw new Error('Build the web app before preparing Android.');
if (!existsSync('android/app/build.gradle')) cap('add', 'android');
cap('sync', 'android');
const res = 'android/app/src/main/res';
for (const density of ['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi']) {
  const dir = join(res, `mipmap-${density}`);
  mkdirSync(dir, { recursive: true });
  for (const name of ['ic_launcher','ic_launcher_round','ic_launcher_foreground']) {
    copyFileSync(`assets/android/${density}/${name}.png`, join(dir, `${name}.png`));
  }
}
const adaptiveDir = join(res, 'mipmap-anydpi-v26');
mkdirSync(adaptiveDir, { recursive: true });
const xml = '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@android:color/black"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>\n';
for (const name of ['ic_launcher','ic_launcher_round']) writeFileSync(join(adaptiveDir, `${name}.xml`), xml);
console.log('Android app synced and REP CULTURE launcher assets installed.');

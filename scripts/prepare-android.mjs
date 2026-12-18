
import {
  existsSync,
  mkdirSync,
  copyFileSync,
  writeFileSync
} from 'node:fs';

import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const npx = process.platform === 'win32'
  ? 'npx.cmd'
  : 'npx';

function cap(...args) {
  execFileSync(
    npx,
    ['--no-install', 'cap', ...args],
    { stdio: 'inherit' }
  );
}

if (!existsSync('dist/index.html')) {
  throw new Error(
    'Build the web app before preparing Android.'
  );
}

if (!existsSync('android/app/build.gradle')) {
  cap('add', 'android');
}

cap('sync', 'android');

const res = 'android/app/src/main/res';

const densities = [
  'mdpi',
  'hdpi',
  'xhdpi',
  'xxhdpi',
  'xxxhdpi'
];

const icons = [
  'ic_launcher',
  'ic_launcher_round',
  'ic_launcher_foreground'
];

const assetsAvailable = densities.every(
  density => icons.every(
    name => existsSync(
      `assets/android/${density}/${name}.png`
    )
  )
);

if (assetsAvailable) {
  for (const density of densities) {
    const dir = join(res, `mipmap-${density}`);

    mkdirSync(dir, { recursive: true });

    for (const name of icons) {
      copyFileSync(
        `assets/android/${density}/${name}.png`,
        join(dir, `${name}.png`)
      );
    }
  }

  const adaptiveDir = join(
    res,
    'mipmap-anydpi-v26'
  );

  mkdirSync(adaptiveDir, { recursive: true });

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@android:color/black"/>
  <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>`;

  for (const name of [
    'ic_launcher',
    'ic_launcher_round'
  ]) {
    writeFileSync(
      join(adaptiveDir, `${name}.xml`),
      xml
    );
  }

  console.log(
    'REP CULTURE launcher assets installed.'
  );

} else {
  console.warn(
    'Custom launcher assets missing. Using existing Android icons.'
  );
}

console.log(
  'REP CULTURE Android preparation completed.'
);

# REP CULTURE

More than a workout.

This is the first development milestone, prepared for GitHub Pages and Android builds. The public brand name is REP CULTURE (no version suffix).

## Launch directly from GitHub

1. Create an empty **public** repository named `rep-culture` on GitHub. Use the `main` branch.
2. Extract the ZIP. Upload the contents, not the ZIP or an enclosing folder. `package.json`, `index.html`, `src/`, `public/`, `assets/`, `scripts/`, `tests/` and `.github/` must be at the repository root. On macOS, use Command + Shift + . in Finder to reveal hidden files, including `.github`. Verify `.github/workflows/deploy.yml` and `.github/workflows/build-apk.yml` are visible on GitHub after committing.
3. Repository **Settings > Pages > Build and deployment > Source > GitHub Actions**.
4. Open **Actions > Deploy REP CULTURE to GitHub Pages > Run workflow > main > Run workflow**. Future pushes to `main` automatically trigger deployment.
5. Open the link from the successful deployment (usually `https://YOUR-USERNAME.github.io/rep-culture/`). The same frontend works at a repository subpath and inside Capacitor.

## Install on Android

Open **Actions > Build REP CULTURE Android APK > Run workflow**. After a successful run, download the `REP-CULTURE-APK` artifact, extract it and install `REP-CULTURE.apk` on your Android device. This is a debug APK for testing, not a Play Store release or production-signed app. Android may ask you to permit installation from your browser or file manager.

## What's in this milestone

First-run local profile onboarding, personalised dashboard, editable profile, ten split templates, date-based training calendar, workout logging, basic rest timer and deterministic recommendations, Mercury switches, glass styling, brand reveal and Android launcher assets. Gym and campus leagues are reserved for later. The current Time Crunch screen changes duration only; custom split editing, advanced coaching, tracking and Culture modules are not complete. No real authenticated account, live AI assistant, backend sync or community service is connected yet. Do not expose health data or API keys in GitHub; data stays in the current browser/device in this milestone. GitHub Pages serves only static frontend code. Native and browser behaviour can differ.

## Validation

`npm test` runs eight dependency-free engine tests; these passed during packaging. Both workflows also run `npm run typecheck` and `npm run build` before publishing. Registry access was unavailable in the packaging environment, so full dependency installation, production compilation, Android APK generation and on-device visual tests are unverified. The ZIP has no lockfile because npm could not reach the registry; the workflows use npm install on the initial build (or npm ci if a lockfile is later committed). No paid membership or admin interface is included.

## Local development (optional)

Node 22 recommended. Run `npm install`, `npm run check`, then `npm run dev`. For Android, build first, then `npm run android:prepare`; Android SDK and JDK 17 are needed for local APK compilation.

---
project: parichay
created: 2026-11-07T07:25:28Z
last_updated: 2026-12-06T12:00:00Z
---

# TASKS

## Done: Android / Play Store packaging (2026-12-02, build 2026-12-03)

Route chosen: **Trusted Web Activity (TWA)** via Bubblewrap, wrapping the live PWA at
`https://parichay.jagdeepsinghvirdi.com/app/`. Package ID: `com.jagdeepsinghvirdi.parichay`. Personal Play account.

- [x] Audited the PWA: manifest, service worker, icons, Vercel deploy all Play-ready
- [x] `android/twa-manifest.json`, `android/README.md`, `.gitignore` rules for keystore and build output (commit fd393fd)
- [x] `privacy.html` (Play-required policy page) at `/privacy.html`, linked from landing footer and Settings; added as a Vite build input (c030ef5)
- [x] `navigator.storage.persist()` in `src/main.tsx` so Android is less likely to evict IndexedDB (c030ef5)
- [x] Copy fixes: "this browser" to "this device"; scanner messages no longer say "browser settings" (c030ef5)
- [x] Backup and restore in Settings: `src/lib/backup.ts` (pure build/parse/validate), `src/db/backup.ts` (export + atomic replace in a Dexie transaction), two-tap confirm before replacing, 8 new tests (784569c)
- [x] Pushed to `main`; `/privacy.html` verified live (HTTP 200)
- [x] Release keystore created: `android/parichay-release.keystore`, alias `parichay` (git-ignored)
- [x] Built release (2026-12-03): `app-release-bundle.aab` and `app-release-signed.apk` in `android/`, v1.0.0 (code 1), package `com.jagdeepsinghvirdi.parichay`, signature verified. Upload-key SHA-256: `dc9824175c8d2c76c35a8243d84deed7b3b5a4bce27f83f8ffaf4ddf28f23419`
- [x] Build gotchas fixed: `~/.bubblewrap/config.json` uses junction `C:\jdk17` (spaces in `C:\Program Files` break Bubblewrap's signing step); `splashScreenFadeOutDuration: 300` added to `twa-manifest.json`; Gradle zip pre-placed in `~/.gradle/wrapper/dists` (Java timed out on the redirect). Answer **No** to "apply changes" prompts on rebuild

### Launch-crash fix (2026-12-06)

- [x] v1.0.0 (code 2) crashed on every launch on Honor BVL-N49, Android 17: `IllegalArgumentException: Component class ... does not exist` from `LauncherActivity.onCreate` (androidbrowserhelper 2.8.0 toggles `ManageDataLauncherActivity`, which Bubblewrap leaves out of the manifest when `enableSiteSettingsShortcut` is false). Found via `adb logcat -b crash` over wireless debugging; `R.u` resolved with `android/app/build/outputs/mapping/release/mapping.txt`
- [x] Fix: declared `ManageDataLauncherActivity` with `android:enabled="false"` in `android/app/src/main/AndroidManifest.xml` (git-ignored, **re-add if Bubblewrap regenerates the manifest**); `appVersionCode` 3. Verified on the phone with a debug-signed build: opens, no crash
- [x] Built the release `.aab` (code 3), signed with the release key and verified (signature, cert fingerprint, `ManageDataLauncherActivity` present in the manifest): `android/app-release-bundle.aab`
- [ ] Upload `app-release-bundle.aab` (code 3) to the Play track (Play Console currently shows **Internal testing**; testers still get the crashing code 2 until this is done)
- [ ] Uninstall the debug-signed test build from the phone before installing the Play update (signature mismatch)
- [x] Digital Asset Links: `public/.well-known/assetlinks.json` deployed (commit 57e05fc), live and served as `application/json`. Lists the three Play app-signing SHA-256s plus the upload key; which of the three Play certs is current is unknown, so all are included
- [ ] Confirm on the phone that the URL bar is gone after installing from Play (if not: uninstall, clear Chrome data, reinstall; Chrome caches the first verification result)

Checks at last commit: typecheck, lint clean; 33 tests pass; Settings verified at 375px with no overflow.

## Next (in order)

- [ ] **Back up the keystore and its password** outside the repo (password manager + private Drive/USB). Losing either means no more updates under this key.
- [ ] Install the signed APK on a real phone and test: camera scan (permission prompt, denied flow), `.vcf` export, backup download and restore, Android back button, offline launch. Expect a URL bar until assetlinks is live
- [ ] Play Console: create the app, enable **Play App Signing**, upload the `.aab` to a **closed testing** track
- [ ] Store listing: short and long description, screenshots, icon, privacy policy URL `https://parichay.jagdeepsinghvirdi.com/privacy.html`, Data safety form (no data collected or shared), content rating, target audience
- [x] Play app-signing SHA-256s and the upload-key SHA-256 added to `public/.well-known/assetlinks.json` and deployed (see launch-crash section)
- [x] `https://parichay.jagdeepsinghvirdi.com/.well-known/assetlinks.json` returns JSON (verified live). Still to confirm: the URL bar is gone in the installed app
- [ ] Recruit **12 testers** for a closed test running **14 days** (required for new personal accounts before applying for production access), then apply for production
- [ ] Bump `appVersion` and `appVersionCode` in `android/twa-manifest.json` for every release

## Open decisions / later

- [ ] If the `.vcf` blob download fails inside the TWA, switch to `navigator.share({ files })` with the current download as fallback
- [ ] Revisit **Capacitor** (v1.1) if testers lose data to Chrome clearing site data. It gives app-private storage, but needs Filesystem and Share plugins for the `.vcf` (check hard rule 3 first) and native camera permission wiring
- [ ] Add a Google Play badge link to the landing page once the app is live
- [x] Contact email added to `privacy.html` and the listing copy
- [ ] Not yet tested on a real phone (also noted in CLAUDE.md)

## Backlog

- [ ] Automated tests for the Dexie hooks and the camera/scan loop

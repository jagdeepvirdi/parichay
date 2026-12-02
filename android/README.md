# Parichay Android (Trusted Web Activity)

Wraps https://parichay.jagdeepsinghvirdi.com/app/ for Play. No app code lives here.

1. `keytool -genkeypair -v -keystore parichay-release.keystore -alias parichay -keyalg RSA -keysize 2048 -validity 10000`
2. `npx @bubblewrap/cli build` (run in this folder; first run downloads the Android SDK)
3. Upload `app-release-bundle.aab` to Play Console (Play App Signing on).
4. Put the SHA-256 from Play Console > Setup > App signing in `public/.well-known/assetlinks.json`, deploy.
5. Bump `appVersion`/`appVersionCode` in `twa-manifest.json` for every release.

Back up the keystore and its password outside the repo.

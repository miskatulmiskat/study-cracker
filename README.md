# Study Cracker 📚

**Study Cracker — Achieve your goals.** A simple study time tracker for students,
made by **Miskatul Miskat**.

- 🌐 Live app (PWA): https://studycracker.netlify.app
- 📱 Android APK: built automatically by GitHub Actions (see below)

Ei repo-te app-er website file gula ache, ar GitHub Actions diye Android APK
bananor setup ache. APK-ta holo ekta **TWA (Trusted Web Activity)** — mane APK
live website-takei full-screen app hishebe khule. Tai website Netlify-te update
korlei app-o update hoye jay, notun APK lagbe na.

## APK kivabe pabo? (How to get the APK)

1. Repo GitHub-e upload/push korlei **Actions** tab-e "Build Android APK"
   workflow nije nije cholbe. Chaile Actions tab theke manually-o chalano jay
   (**Run workflow** button).
2. Build sesh hole oi workflow run-e dhuke niche **Artifacts** section theke
   **`study-cracker-apk`** download koro.
3. Vitore `study-cracker.apk` pabe — phone-e install koro. (`.aab` file-ta
   Play Store-er jonno, ekhn lagbe na.)

## ⚠️ Keystore backup — khub important!

Prothom build-e kono secret na thakay workflow nije ekta **signing keystore**
baniye nebe, ar seta **`PRIVATE-keystore-backup-DOWNLOAD-AND-KEEP`** namer
alada artifact hishebe upload korbe.

- Ei artifact-ta **download kore safe jaygay rekhe dao**. Future-e app update
  korte hole **ekoi keystore** lagbe — hariye felle purono app-er upor notun
  version install hobe na.
- Tarpor repo-r **Settings → Secrets and variables → Actions**-e 3 ta secret
  add koro, jate porer build gula eki key use kore:
  - `ANDROID_KEYSTORE_BASE64` — `android.keystore` file-er base64
    (computer-e: `base64 -w0 android.keystore`)
  - `ANDROID_KEYSTORE_PASSWORD` — backup-er `KEYSTORE-PASSWORD.txt`-er password
  - `ANDROID_KEY_PASSWORD` — eki password
- Secret add kora hoye gele workflow run theke backup artifact-ta **delete**
  kore dao.
- **Repo-ta private rakho.** Backup artifact-e keystore + password thake;
  public repo hole onno keu download korte parte pare.
- Keystore ba password kokhono repo-te commit koro na (`.gitignore` diye
  block kora ache).

## Full-screen (URL bar chara) korte chaile

APK prothome browser-er URL bar shoho khulte pare. Full-screen korte hole
website-e **Digital Asset Links** file lagbe:

1. APK artifact-er vitore `assetlinks.json` file ready kore deya ache
   (keystore-er fingerprint shoho).
2. Oi file-ta Netlify site-e `/.well-known/assetlinks.json` path-e deploy koro
   (mane zip-e `.well-known/assetlinks.json` rekhe Netlify-te abar deploy).
3. Tarpor app full-screen khulbe, URL bar thakbe na.

## Repo-te ki ki ache

| File | Kaj |
|---|---|
| `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `assets/` | App-er website (PWA) file |
| `twa-manifest.json` | Bubblewrap config — package id, name, icon, color |
| `.github/workflows/build-apk.yml` | APK build workflow |
| `robots.txt`, `sitemap.xml`, `_headers` | SEO / Netlify settings |

## Notes

- Package id: `app.netlify.studycracker.twa` — eta change korle notun app
  hishebe count hobe, tai change koro na.
- App-er content update = Netlify-te website update. APK abar banate hobe
  sudhu name/icon/package change hole.
- Notification: app-er reminder feature website thekei kaj kore; APK-te
  notification permission chaite pare.

— Developed by Miskatul Miskat

Study Cracker — Achieve your goals
==================================

A simple, offline study time tracker. No login. All data stays on the
phone in local storage.

WHAT'S NEW IN THIS VERSION
- Brand-new logo everywhere: app icon (every Android size + maskable),
  home header, install popup and share image.
- Opening the app now shows the new logo small and neat at the top with
  the handwriting "Welcome" under it — logo and Welcome on one page.
- Exam countdown on Home: set your exam name and date and Home shows how
  many days are left (turns red in the last 7 days). Tap the card, or use
  Settings -> Exam countdown, to change or remove it.
- About tab now has a small Settings button at the top-right.
- Funny Bangla study reminders (Settings -> Study reminders): turn them on
  and allow notifications. If you skip studying by your chosen evening
  time (6-9 PM), or miss a day and break your streak, a funny Bangla
  notification arrives on the phone — never inside the app. One per day,
  and none on days you already studied. Exam week gets its own message.
  NOTE: a web app cannot send notifications from a server, so reminders
  rely on the phone: they work best with the app installed (Chrome on
  Android can wake it about once a day) and also trigger when the app is
  closed/hidden in the evening. Exact timing is decided by Android.
- SEO: keyword title/description (Study Cracker, study tracker, time
  tracker, Miskat app, Miskatul Miskat...), canonical URL, Open Graph +
  Twitter share cards with the new logo, WebApplication structured data,
  robots.txt and sitemap.xml. After deploying, submit the sitemap in
  Google Search Console for faster indexing.
- Kept from before: About tab with photo, biography, Facebook/Instagram/
  Email buttons and big "Install this app"; browser-only install popup on
  Home (never inside the installed app); History via Stats/Settings;
  swipe-wheel time picker, monthly heatmap, day/dark mode, offline use.

WHAT IS IN THIS ZIP
- index.html            the whole app
- manifest.webmanifest  install settings (name, icons, theme color)
- sw.js                 service worker for offline use + fast opening
- _headers              Netlify cache rules (other hosts ignore it)
- icons/                new app logo + icons for every Android screen
- assets/               developer photo + share (Open Graph) image
- robots.txt            search-engine rules (points to the sitemap)
- sitemap.xml           sitemap for Google Search Console

HOW TO USE IT
1. Upload ALL files in this zip to any HTTPS web host, keeping the
   folder structure (for example GitHub Pages, Netlify, or Vercel).
   The app must be served over HTTPS for install + offline to work.
2. Open the link in Chrome on Android (Samsung Internet also works).
3. Tap "Install this app" in the home-page popup or on the About
   tab (or Settings -> "Install app on this phone"),
   or use the browser menu (three dots) -> "Install app" / "Add to
   Home screen". Study Cracker then opens full-screen like a normal
   app and works offline on any Android phone.

NICE PUBLIC LINK (Netlify)
Netlify site names look like https://studycracker.netlify.app
(note: .netlify.app, not .netlify.com). In Netlify, open your site ->
Site configuration -> Change site name -> type: studycracker
That works only if nobody else has taken that name. If it is taken,
try study-cracker or studycrackerapp.

TURNING IT INTO AN ANDROID APK (you do this step)
An APK could not be built directly here, so this is a fully
installable PWA ready for conversion:
1. First publish the files on a public HTTPS link (step 1 above).
2. Go to https://www.pwabuilder.com/ and enter your link.
3. Choose the Android package option and download the generated
   package. It contains the APK/AAB plus signing instructions.
   Keep the signing key file it gives you safe — you need the same
   key for future updates.
Alternative: Google's Bubblewrap tool does the same from a computer.

NOTE ON DATA
Sessions, subjects, goal, exam date, reminder settings, theme choice,
and a running timer are
saved in the browser's local storage on that device. Clearing
browser/app data deletes them, and they do not sync between devices.
Updating to this version keeps your existing data.

© Miskatul Miskat. All rights reserved.

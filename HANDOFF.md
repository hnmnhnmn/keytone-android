# Handoff (2026-12-24)

Rebuild of `../Keyboard-Keytone` on the shared base `../android-product-base` (tag `v0.2.0-alpha01`). Same features, screens and application id, so installing it replaces the old app and keeps its data. The old folder is unchanged.

## Done
- Split into modules (map in `CLAUDE.md`); each screen has its own ViewModel instead of one shared `KeytoneViewModel`
- App theme and "onboarding seen" now live in the base's `AppPreferences`; `DefaultAppearanceRepository` moves the old values once. Pure dark stays in Keytone's settings
- Tests and debug build pass. Screenshots match the old app in 14 of 15 cases; in the other, `7-keyboard-light`, the old test rendered the dark keyboard by mistake
- Checked on the Pixel 6 with the `fast` build, installed over the old app: settings kept, no onboarding again, all tabs, Telex typing, feed, 3D keys while typing a review, heart and unheart, appearance and keyboard theme screens. No crashes
- Speed: start 187-194 ms (274 ms on the first run), 0.81% janky frames in the feed. Old app: 164-197 ms, 0.46%
- Also checked on the Pixel 6: recording, renaming and deleting a sound, ambience, sending and deleting a review, offline reviews, landscape. Fixed: reviews hanging or looking sent while offline, and unreadable feed, reviews and home in landscape
- 15 interface languages: en, vi, de, es, fr, hi, in, it, ja, ko, pt, ru, th, tr, zh-rCN. Home, feed, ambience and settings viewed in each new language; the other screens were not
- Keyboard builder and Community tab (`feature/builds`, branch `feature/keyboard-builder`): 13 switches, 6 cases, 7 plates, 3 mounts, 6 keycaps, foam, lube and a 3-band EQ. `BuildSound` in `core/audio` renders the parts into a normal sound bank, so typing has no extra delay. Builds are saved as custom sounds, shared as `keytone://build` links and published to Firestore `builds`. Covered by tests and Robolectric screenshots only

## Open
0. Builder: publish the new `firestore.rules` in the Firebase console, or publishing and loading community builds fails. Then test publish, remove and report on a phone. Nobody has listened to the simulated sounds yet; the constants to tune are in `BuildAcoustics`. The model works relative to the kbsim recordings and is not calibrated against real keyboards. The new texts are not reviewed by native speakers either.
1. Reporting a review is not tested: it needs a review written by a second user (another phone or a second anonymous account).
2. Reports are only stored; nobody is alerted and nothing is hidden for other users.
3. 100 extra keyboard sounds: the source link is missing. Each needs a picture and a `catalog.json` entry (`core/data/src/main/assets/`).
4. Rights: only the kbsim sounds are MIT. Other sounds and pictures come from 1weiho/keytone, which has no license.
5. Release signing: no `key.properties` yet.
6. The 13 new translations have not been reviewed by native speakers. The keyboard itself still types only English and Vietnamese.

## Notes
- Share codes store enum positions: add new parts at the end of the enums in `KeyboardBuild.kt`, never reorder them.
- The base must sit next to this folder. To update it, check out a newer tag there, then copy its `gradle/libs.versions.toml` over ours.
- GitHub: `hnmnhnmn/keytone-android` (private). `app/google-services.json` is not in git; after a clone, download it from the Firebase console, otherwise hearts and reviews are off.
- Firebase `keytone-25ff8` (Spark, Firestore in asia-southeast1, anonymous sign-in). After editing `firestore.rules`, publish it in the Firebase console; the build does not do it. Stay on BoM 34.x unless Kotlin moves up.
- 3D designs are drawn from the pictures, not exact models. New board pictures need an entry in `board3d/src/boards.js`.
- Force-stopping or reinstalling the app makes Android switch back to Gboard.
- Taps by coordinates can hit the volume slider; check that the keyboard is showing first.

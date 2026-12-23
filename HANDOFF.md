# Handoff (2026-12-23)

Rebuild of `../Keyboard-Keytone` on the shared base `../android-product-base` (tag `v0.2.0-alpha01`). Same features, screens and application id, so installing it replaces the old app and keeps its data. The old folder is unchanged.

## Done
- Split into modules (map in `CLAUDE.md`); each screen has its own ViewModel instead of one shared `KeytoneViewModel`
- App theme and "onboarding seen" now live in the base's `AppPreferences`; `DefaultAppearanceRepository` moves the old values once. Pure dark stays in Keytone's settings
- Tests and debug build pass. Screenshots match the old app in 14 of 15 cases; in the other, `7-keyboard-light`, the old test rendered the dark keyboard by mistake
- Checked on the Pixel 6 with the `fast` build, installed over the old app: settings kept, no onboarding again, all tabs, Telex typing, feed, 3D keys while typing a review, heart and unheart, appearance and keyboard theme screens. No crashes
- Speed: start 187-194 ms (274 ms on the first run), 0.81% janky frames in the feed. Old app: 164-197 ms, 0.46%

## Open
1. Not checked on the phone since the rebuild: recording a sound, sending, deleting and reporting reviews, offline reviews, ambience playback, landscape, renaming and deleting recorded sounds.
2. Reports are only stored; nobody is alerted and nothing is hidden for other users.
3. 100 extra keyboard sounds: the source link is missing. Each needs a picture and a `catalog.json` entry (`core/data/src/main/assets/`).
4. Rights: only the kbsim sounds are MIT. Other sounds and pictures come from 1weiho/keytone, which has no license.
5. Release signing: no `key.properties` yet.

## Notes
- The base must sit next to this folder. To update it, check out a newer tag there, then copy its `gradle/libs.versions.toml` over ours.
- GitHub: `hnmnhnmn/keytone-android` (private). `app/google-services.json` is not in git; after a clone, download it from the Firebase console, otherwise hearts and reviews are off.
- Firebase `keytone-25ff8` (Spark, Firestore in asia-southeast1, anonymous sign-in). After editing `firestore.rules`, publish it in the Firebase console; the build does not do it. Stay on BoM 34.x unless Kotlin moves up.
- 3D designs are drawn from the pictures, not exact models. New board pictures need an entry in `board3d/src/boards.js`.
- Force-stopping or reinstalling the app makes Android switch back to Gboard.
- Taps by coordinates can hit the volume slider; check that the keyboard is showing first.

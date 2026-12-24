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
- Keyboard builder and Community tab (`feature/builds`, branch `feature/keyboard-builder`): 13 switches, spring, lube, film, stabilizers, 6 cap profiles, 7 cap materials, 5 sizes, 9 cases, weights, angle, 6 mounts, 9 plates, plate and PCB thickness, foams, tape, 5-band EQ, typing force, desk and room. `BuildSound` in `core/audio` renders the parts into a normal sound bank, so typing has no extra delay. The engine (`BuildAcoustics`, `BoardModes`, `HitForce`, `RoomSound`) solves plate, PCB, case and air as one coupled system, uses a Hertz impact pulse, and renders 39 stereo slices (8 columns x 3 typing forces). Stereo WAV means the new layout, mono the recorded one, so builds saved earlier keep their old sound until saved again. Builds are saved as custom sounds, shared as `keytone://build` links (code version 2, 48 characters) and published to Firestore `builds`
- Sound files: the originals are in `sounds/` (89 WAV, 11 M4A) and are not shipped. The app ships AAC made by `scripts/sounds.py` (needs ffmpeg with `aac_at`), which also checks them. Decoders add a different delay per phone, so each file has a marker pulse that `BankReader` aligns to. Robolectric has no AAC decoder: `ScreensTest` reads the originals through `MasterBankReader`. APK on a Pixel 6: 14.9 MB, was 27.6 MB (2026-12-24).
- The builder shows a Three.js model (`board3d/src/builder`, hosted by `BuildStage`): drag turns it 360°, pinch zooms, double tap resets, tapping a key presses and plays it, "Take apart" lifts the layers. `BuildPhotos` takes pictures of the same model for the build list and the loading placeholder (memory and disk cache); a keyboard icon shows until a picture is ready. The list pictures work on the Pixel 6. The 30 ready-made builds (`BuildRecipes`) are the most expensive boards with a price we found in December 2026 (list, sale or estimate, highest known). Layout, case and price come from the web; switches, foam, colours and many plates are our guesses where no source said. Split and touch boards (AM Hatsu, DataHand, TouchStream) are left out because the model cannot draw them. The model opens on the Pixel 6
- Community tab loads as you scroll: all 30 ready-made builds, then community builds in pages of 20 (paging against Firestore is untested: there are not enough published builds yet). The swipe feed shows one ready-made build after every two boards (`FeedItem`), with its 3D model, price, sound, heart (stored on the phone only) and "Use this sound", which saves it as a custom sound (`SaveBuild`). `BuildStage`, `BuildPhotos` and `BuildLook` now live in `core/build3d`. Checked on the Pixel 6: 0.91% janky frames while swiping

## Open
0. Builder: `firestore.rules` with `builds` is live (published 2026-12-24). Still to test on a phone: publish, remove and report a build. Nobody has judged the simulated sounds yet; the constants to tune are in `BuildAcoustics`. Main levels are `BoardLevel`, `PushLevel` and `Drive` in `BuildSound`. The model works relative to the kbsim recordings and is not calibrated against real keyboards.
   Still to check on a phone: turning and tapping the model, saving a build from the builder and typing with it, opening a `keytone://build` link, sharing, landscape. Frame times while the builder was in use were 24 ms median and 61 ms at the 90th percentile, so the 3D view needs a proper measurement.
1. Reporting a review is not tested: it needs a review written by a second user (another phone or a second anonymous account).
2. Reports are only stored; nobody is alerted and nothing is hidden for other users.
3. 100 extra keyboard sounds: the source link is missing. Each needs a picture and a `catalog.json` entry (`core/data/src/main/assets/`).
4. Rights: only the kbsim sounds are MIT. Other sounds and pictures come from 1weiho/keytone, which has no license. The project owner says all of them gave permission (2026-12-24).
5. Release signing: done. The key is `app/keystore/keytone.jks` with `key.properties` (both ignored by git, only on this Mac; back them up, updates need the same key). v1.0.0 (code 10) is on GitHub Releases. The release APK cannot install over a debug or `fast` build.
6. The 13 new translations have not been reviewed by native speakers. The keyboard itself still types only English and Vietnamese.

## Notes
- Share codes store enum positions: add new parts at the end of the enums in `KeyboardBuild.kt`, never reorder them.
- The base must sit next to this folder. To update it, check out a newer tag there, then copy its `gradle/libs.versions.toml` over ours.
- GitHub: `hnmnhnmn/keytone-android` (public). `app/google-services.json` is not in git; after a clone, download it from the Firebase console, otherwise hearts and reviews are off.
- Firebase `keytone-25ff8` (Spark, Firestore in asia-southeast1, anonymous sign-in). After editing `firestore.rules`, publish it in the Firebase console; the build does not do it. Stay on BoM 34.x unless Kotlin moves up.
- 3D designs are drawn from the pictures, not exact models. New board pictures need an entry in `board3d/src/boards.js`.
- Force-stopping or reinstalling the app makes Android switch back to Gboard.
- Taps by coordinates can hit the volume slider; check that the keyboard is showing first.
- In Compose tests `performScrollTo` never returns on the last builder tab; `ScreensTest.openSection` clicks through semantics instead.
- The keyboard grid still shows one generic picture for every saved build instead of its 3D picture.

# Keytone

Android keyboard (IME) with mechanical keyboard sounds. Kotlin, Compose, Hilt, multi-module. Rules: `AGENTS.md`. State: `HANDOFF.md`.

Built on the shared base in `../android-product-base` (tag `v0.2.0-alpha01`), included by `settings.gradle.kts`. Never edit or copy its source.

- `app/`: entry point, navigation, bottom bar, `MainViewModel`, Logger binding
- `keyboard/`: IME service, layout, touch, Telex, `KeyboardView`, `KeyboardStyle`
- `core/model`: settings, catalog, keyboard theme presets
- `core/data`: settings and appearance repositories, sound catalog, community (Firebase)
- `core/audio`: `SoundController`, `SoundEngine`, `SoundRenderer`, recording to bank, `BuildSound`/`BuildAcoustics` (parts to bank), `BoardModes`/`HitForce`/`RoomSound` (its physics), `BankReader`/`AudioDecoder` (AAC assets)
- `core/build3d`: the builder's 3D model (`BuildStage`), its pictures (`BuildPhotos`) and colours (`BuildLook`), used by `builds` and `feed`
- `core/ui`: `KeytoneTheme` (wraps `ProductBaseTheme`), shared components, `Motion.kt`
- `feature/*`: one module per screen group, each with its own ViewModels; `feed` has the swipe feed, reviews and 3D board; `builds` has the Community tab and the keyboard builder (`BuildOptions` has its settings)
- From the base: `core:common`, `core:designsystem`, `core:datastore` (app theme, onboarding seen), `core:testing`, `feature:onboarding`

Versions: `libs` is the base's catalog and must stay identical to it; Keytone's own go in `gradle/keytone.versions.toml`.
3D: source in `board3d/` (feed boards; builder model in `src/builder/`), `cd board3d && bun run build` to rebuild both, `node board3d/check.mjs` to check designs.
Sounds: originals in `sounds/` (not shipped); after changing them run `python3 scripts/sounds.py` to rebuild and check the AAC assets.
Strings: always in `values` and all 14 `values-*` locales; `scripts/strings.py` finds missing ones.

Commands
- `scripts/check.sh [tasks]`: tests and debug build, prints PASS or FAIL
- `scripts/check.sh :app:installFast`: R8 build signed with the debug key; use it to judge speed
- `scripts/perf.sh "Bàn phím"`: start time and dropped frames on the phone
- `scripts/ui.sh list|tap "<text>"|shot <name>`: drive the app over adb

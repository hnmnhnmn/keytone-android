# Keytone

An Android keyboard that sounds like a mechanical one. Pick a keyboard, record your own, or build one from parts and hear how it might sound.

<p>
  <img src="docs/images/community.png" width="24%" alt="Ready-made builds">
  <img src="docs/images/build.png" width="24%" alt="Keyboard builder with a 3D model">
  <img src="docs/images/apart.png" width="24%" alt="The same keyboard taken apart">
  <img src="docs/images/theme.png" width="24%" alt="Keyboard themes">
</p>

## Features

- **A full keyboard app:** types English and Vietnamese (Telex), with sounds for key presses and releases.
- **Sound catalog:** 72 keyboards and 89 key sounds, in a swipe feed or a searchable grid.
- **Keyboard builder:** choose the switch, keycaps, plate, case, mount, foams and more. The 3D model turns 360 degrees and comes apart.
- **Ready-made builds:** 30 of the most expensive keyboards we could find. Their look and sound are approximations.
- **Your own sounds:** record a real keyboard and type with it.
- **Background sounds:** rain, ocean, fireplace, lofi and more, which can fade when you stop typing.
- **Themes:** ten keyboard themes, or your own colors.
- **15 interface languages.**

## How the builder makes sound

The builder starts from a recording of the switch and simulates the rest. The plate, PCB, case and the air inside vibrate as one system. Each key hits it with a force that depends on how hard you type, and the desk and room are added at the end. The result is saved as ordinary sound samples, so typing has no extra delay.

The model is not calibrated against real keyboards. The code is in `core/audio`; start with `BuildAcoustics` and `BoardModes`.

## Build it

You need JDK 21, the Android SDK (with `ANDROID_HOME` set), and a device with Android 8.0 (API 26) or newer.

Keytone uses a shared base project, which must sit next to this folder:

```bash
git clone --branch v0.2.0-alpha01 https://github.com/trinhthimai1509/android-product-base.git
git clone https://github.com/hnmnhnmn/keytone-android.git
cd keytone-android
./gradlew :app:installDebug
```

Likes, reviews and shared builds need Firebase. To use them, create your own Firebase project with Firestore and anonymous sign-in, put its `google-services.json` in `app/`, and publish `firestore.rules`. The rest of the app works without it.

Run the tests with `./gradlew testDebugUnitTest`.

## Project layout

| Folder | What it holds |
| --- | --- |
| `app` | Entry point and navigation |
| `keyboard` | The keyboard itself: layout, touch, Telex |
| `core` | Settings, data, sound engine, 3D stage, shared UI |
| `feature` | One module per group of screens |
| `board3d` | Three.js source of the 3D models |
| `sounds` | Original sound files; `scripts/sounds.py` compresses them for the app |

## Credits

- Sounds of 13 switches: [kbsim](https://github.com/tplai/kbsim) by Thomas Lai, MIT license.
- 3D rendering: [Three.js](https://threejs.org), MIT license.
- Other key sounds: ComputerBase, NuPhy, Raycast, GIGAZINE and Freesound. Each source is listed in `core/data/src/main/assets/catalog.json`.
- Catalog, sounds and pictures: many come from [1weiho/keytone](https://github.com/1weiho/keytone).

Keyboard names and brands belong to their owners. Keytone is not affiliated with them.

## License

The code is under the [Apache License 2.0](LICENSE). Key sounds, keyboard pictures and fonts are not covered by it and belong to their owners; see [NOTICE](NOTICE). Ask the owners before you reuse them.

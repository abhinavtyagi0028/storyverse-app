# StoryVerse

A native Expo SDK 54 audio-story app based on the supplied Figma Make export. The five tabs and the player use React Native components. All covers, fonts and six short English narration samples are bundled with the app.

## Run locally

Use Node.js 22 LTS and npm. Open a terminal in the extracted folder containing package.json.

```sh
npm ci
npx expo start
```

Open the QR code with an Expo Go client that supports SDK 54, or press **a** for a configured Android emulator. For a native build on a configured development machine, use `npx expo run:android` or, on macOS with Xcode, `npx expo run:ios`. For an SDK-compatible Expo Go client, see https://expo.dev/go.

## Try the app

- Tap **Play now** on The Last Kingdom. Seek, skip 15 seconds, cycle playback speed or select another episode in Queue. Minimize the player to browse while listening.
- Search Explore by story title, genre or episode. Select a genre or change the sort order.
- Heart a show, follow a series through the player menu, or save a preview to the Library Downloads list. All preview audio is included with the app.
- Claim the daily check-in, change the profile name or adjust playback preferences. The app stores these changes, listening history and resume positions on the device.

## Content and services

The design supplied sample listener statistics, catalog episode counts, an example profile and a starting coin balance. The six original synthetic narrations are short playable samples. The four Unsplash cover images come from the URLs in the supplied design. The featured illustration and app icon come from the export.

Coins and preferences are local demo data. Premium billing, rewarded ads, referral tracking, cloud accounts, push messaging and a full episode service require separate integrations. The family-friendly switch records a preference for a future recommendation service. The sleep timer operates while the app is active.

To replace the demo episodes, update the audio and metadata in src/catalog.js. The UI lives in src/Discovery.js, src/Account.js and src/Player.js.

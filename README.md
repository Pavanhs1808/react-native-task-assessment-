# RNPostsSearch (Expo)

A small React Native app (Expo-managed) that fetches posts, supports instant search with persistence via AsyncStorage, and includes loading, error handling, and pull-to-refresh.

## Requirements
- Windows machine
- Node.js LTS (18+ recommended)
- Android Studio with an Android Virtual Device (AVD) set up, or a physical Android device with USB debugging enabled

## Getting Started

1) Install dependencies
```
npm install
```

2) Start Metro and open on Android emulator (recommended on Windows)
- If your Android emulator is already running:
```
npm run android:emu
```
This will start Expo and launch the app on the running emulator.

- Or build and run a dev APK on Android (first time may take longer):
```
npm run android
```

If you prefer using a physical device, install Expo Go from the Play Store and run:
```
npm start
```
Then press `a` to open on Android, or scan the QR in the terminal with Expo Go.

## Useful Scripts
- `npm start` – Start Expo dev server (Metro)
- `npm run android:emu` – Start Expo and open in Android emulator (if running)
- `npm run android` – Build and run native Android dev app (Expo Run)
- `npm run typecheck` – TypeScript check
- `npm run clean` – Clean prebuild artifacts, node_modules, and .expo, then reinstall

## Features
- Fetch posts from https://jsonplaceholder.typicode.com/posts
- Instant title-based search (case-insensitive)
- Last search persisted with AsyncStorage and restored on app start
- Error handling for network failure and empty search results
- Loading indicator and pull-to-refresh

## Project Structure
```
src/
  App.tsx
  screens/PostsScreen.tsx
  components/PostCard.tsx
  hooks/useAsyncStorage.ts
  services/api.ts
  types/post.ts
```

## Troubleshooting
- Ensure Android SDK and emulator are properly installed via Android Studio.
- If `adb` is not recognized, add the Android SDK platform-tools directory to your PATH.
- If the emulator does not launch from Expo, start it manually from Android Studio (AVD Manager), then run `npm run android:emu`.
- If you see network errors inside the emulator, confirm the emulator has internet access. JSONPlaceholder should be reachable.


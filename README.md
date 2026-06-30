# Mobile Developer Entrance Task App

An Expo React Native app that displays Star Wars characters with search, detail pages, and cached offline data.

## Tech Stack

- Expo
- React Native
- TypeScript
- React Navigation
- Zustand
- AsyncStorage

## Getting Started

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

Run on Android:

```bash
npm run android or 
npx expo run:android
```

Run on iOS:

```bash
npm run ios
```

## Mobile Notes

For Android, make sure Android Studio, the Android SDK, and an emulator or USB-connected device are set up before running `npm run android`.

For physical devices, you can also use Expo Go by running `npm start` and scanning the QR code.

## Project Structure

```text
src/
  components/
  navigation/
  screens/
  store/
  types/
```

## Scripts

- `npm start` - start Expo
- `npm run android` - run the Android app
- `npm run ios` - run the iOS app
- `npm run web` - run the web app

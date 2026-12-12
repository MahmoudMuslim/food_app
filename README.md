# FoodApp

Expo (React Native) food-ordering app — sign-up screen starter.

## Features
- Sign up / sign in screen with form validation
- Liquid glass UI (frosted backdrop + lit rim) per [Glassy UI](https://glassyui.com/blog/liquid-glass-android)
- EN / AR language toggle with RTL layout
- Light / dark theme toggle
- Zustand state management (`useAuthStore`, `useSettingsStore`)
- Expo Router file-based navigation (`src/app/`)
- `SafeAreaView` for notch / home-indicator safety

## Routes
| Route | Screen |
|-------|--------|
| `/` | redirects to `/signup` |
| `/signup` | sign up form |
| `/login` | sign in stub |

## Requirements
- Node 18+
- Expo Go on Android / iOS device, or a development build

## Run
```bash
cd D:\Nextjs Projects\food_app
npm install
npx expo start
```
Open Expo Go → scan the QR code (or connect to `exp://<your-ip>:8081`).

## Notes
- `expo-blur` (native frost) is bundled in Expo Go; the glass blur works on device.
- Auth is simulated (`setTimeout`) — wire `useAuthStore` to your real backend.
- Backdrop is a code gradient; swap `GradientBackdrop` for a real food photo.

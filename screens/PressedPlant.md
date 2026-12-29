# PressedPlant (free)

Onboarding for a plant, bird, nature, food or journal app. One long page to scroll instead of cards to swipe. A plant grows from flower to root beside the text, printed like a cyanotype.

Install: `npx expo install react-native-svg react-native-safe-area-context expo-font @expo-google-fonts/newsreader`

```tsx
<PressedPlant
  onStart={async () => { await Camera.requestCameraPermissionsAsync(); router.replace('/scan'); }}
  onSkip={() => router.replace('/')}
/>
```

Change:
1. The four blocks of text in the page. Keep four, and keep them in this order: what it does, how to do it well, how far to trust it, what stays.
2. The sample result (91% and 6%). It is invented. Show a real result from your app, and keep the warning if a mistake can hurt someone.
3. The button text and the line under it. It says the phone asks about the camera next. If you ask for something else, say that.

Keep: the stem runs on the right of text 1, 2 and 4 and on the left of text 3 (`s.right`). If you move a block to the other side, change `stops` in `drawPlant` too.

Colors: `BLUE` and `PAPER`. `RAW` is the pale coating before the print develops. The drawing follows the height of the text by itself.

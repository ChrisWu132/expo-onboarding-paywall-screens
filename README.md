# Expo onboarding and paywall screens, as source code

Two finished screens for Expo and React Native that do not look like a template. Copy the files into your app and change the words.

- **What it is:** an onboarding and a subscription paywall in TypeScript. Each one is a single file with no shared parts.
- **Free here:** `PressedPlant` (onboarding, one long page to scroll) and `LimitReached` (paywall for the moment a free limit runs out). You may use both in closed apps that you sell.
- **Install:** copy a file from `screens/`, then run the one `npx expo install` line in its `.md`. To look first: `npm install`, then `npx expo start`.
- **Paid, $49 once:** six more screens (3 onboardings; paywalls for a free trial, for plans, and for before and after) and the file that connects all the paywalls to RevenueCat.
- **Where:** https://anvolworks.com/kits/app-screens?ref=github-expo-onboarding-paywall-screens&from=github

![The free onboarding, the same screen scrolled down, and the free paywall](docs/screens.png)

These are pictures of the app in this repository, in a web preview at 390 x 844.

## See them run

```bash
git clone https://github.com/ChrisWu132/expo-onboarding-paywall-screens.git
cd expo-onboarding-paywall-screens
npm install
npx expo start
```

Press `w` for the browser, or scan the code with Expo Go. `App.tsx` shows the onboarding first, then a button that opens the paywall. The prices there are samples and nothing is charged.

## Put one in your app

**The onboarding**

```bash
npx expo install react-native-svg react-native-safe-area-context expo-font @expo-google-fonts/newsreader
```

Copy `screens/PressedPlant.tsx` to your components:

```tsx
<PressedPlant onStart={() => router.replace('/scan')} onSkip={() => router.replace('/')} />
```

**The paywall**

```bash
npx expo install react-native-svg react-native-safe-area-context expo-font @expo-google-fonts/libre-franklin
```

Copy `screens/LimitReached.tsx`:

```tsx
<LimitReached
  plans={plans} limit={10} unit={['scan', 'scans']} resetsOn={firstOfNextMonth}
  onBuy={onBuy} onRestore={onRestore} onClose={close} onTerms={openTerms} onPrivacy={openPrivacy}
/>
```

You write `plans`, `onBuy` and `onRestore` with your own billing library. With RevenueCat, `plans` comes from the offering and each price is `product.priceString`.

What to change in each file: [PressedPlant.md](screens/PressedPlant.md), [LimitReached.md](screens/LimitReached.md).

**With Claude Code, Codex or Cursor**, put the files in your project and say:

> Read START-HERE.md and add the LimitReached paywall to my app. Rewrite the text for my app.

## Will the paywall pass App Store review?

A reviewer decides, not we. These are the points we read in Apple's and Google's rules on December 27, 2026, and built in:

- The full amount that will be charged is the largest price on the screen. The price per month is smaller.
- The line under the button says what is charged, how often, that it renews, and how to cancel.
- The close button is there from the first moment.
- Restore purchase, Terms and Privacy are on the screen.

[START-HERE.md](START-HERE.md) has the whole list with links to the rules.

## What was tested

Expo SDK 58, React Native 0.88, React 19. TypeScript strict is clean, and the buttons were pressed in a web preview. **Not tested:** a real iPhone or Android phone, VoiceOver and TalkBack by ear, a real purchase.

## When something else is better

- **You want to study how known apps ask for money:** [top-paywall-screens](https://github.com/Appllama/top-paywall-screens) has 10 paywalls for Expo. The code is GPL-3.0, and its readme says to replace every name, picture and color before you ship.
- **You want a plain welcome flow:** [react-native-onboarding](https://github.com/software-mansion-labs/react-native-onboarding) is free and MIT.
- **You want login, payments and the rest already wired up:** look for a full Expo starter kit. This is only screens.

## License

You may use these screens, changed or not, in any number of apps for yourself or for clients, and you may sell those apps. No credit is needed. You may not sell or give away the screens themselves as a template, a component library or a screen generator. This is not an open source license: see [LICENSE.txt](LICENSE.txt).

Made by Anvol, Inc. Questions: open an issue, or chris@anvol.dev.

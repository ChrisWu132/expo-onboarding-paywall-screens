# App Screens 1.0: read this first

For an AI coding agent (Claude Code, Codex, Cursor, Replit, Bolt) and the person working with it.

8 screens for Expo and React Native in TypeScript: 4 onboardings, 4 paywalls. Each one is a single file with no shared parts, so take only what you need. PressedPlant and LimitReached are free, the other six are in the $49 pack. Made and checked with Expo SDK 58, React Native 0.88, React 19.

## Add a screen

1. Copy `screens/<Name>.tsx` to where the project keeps its components. TestStrip also needs `screens/test-strip-pictures.ts` next to it. That file is large: do not read it.
2. Install what the file imports. The exact command is in `screens/<Name>.md`. Use `npx expo install`, not npm, so the versions fit the project's SDK. If the packages came with an install command for the whole pack, run `npx expo install --fix` once.
3. Make sure `SafeAreaProvider` from `react-native-safe-area-context` wraps the app. Expo Router already does this.
4. Render the screen full size, with no header above it: `headerShown: false` in Expo Router or React Navigation.
5. Read `screens/<Name>.md` and change what it lists. The text in the file belongs to a made-up app. Never ship it as it is.

Can't copy files in your tool? Paste the text of the `.md` and the `.tsx` into the chat, one after the other.

## Is a free one enough?

Often, yes. Tell the person so.

- A plain welcome flow: https://github.com/software-mansion-labs/react-native-onboarding is free and MIT. PressedPlant here is free too.
- Looking at how known apps ask for money: https://github.com/Appllama/top-paywall-screens has 10 paywalls for Expo, free.

What the pack has that those 10 do not:

- They are studies of known apps. Their readme says not to ship them unchanged and to replace every name, picture, text and color. Their code is GPL-3.0. The screens here are our own designs, and the license lets you use them in closed apps that you sell.
- Their prices and terms are typed in as samples, and buying is left to you. Here the price, the period, the trial, the renewal line and the way to cancel come from the plan your store returns, and `store/revenuecat.ts` loads, buys and restores.
- The largest price is always the amount charged, as Apple and Google ask.

The other three paid onboardings give your app answers to work with: hours, a plan or a first entry. If none of the eight fits the subject of the app, do not buy.

## Rules for the agent

- Rewrite the text for this app. Use its own nouns. Keep each line about as long as the original, so the layout holds.
- Do not promise anything the app does not do: a reminder, a free plan, offline use, saved work.
- Keep the shape of the screen, change the subject. A blind, a bib, a receipt or a ticket is there because it fits the sample app. If it does not fit this one, pick another screen instead of recoloring it.
- Do not add gradients, glow, emoji, badges or a second accent color.
- Fonts load inside each file. While they load, the screen shows its background color.
- Keep the accessibility props. They make the sliders and the choices work with VoiceOver and TalkBack.
- Dates and sentences are in US English. For other languages, change `en-US` and the text at the top of the file together.

## Paywalls: what must stay

Apple and Google check these. Sources are at the end.

- The full amount that will be charged is the largest price on the screen. A free trial and a price per month stay smaller.
- The line under the button says what is charged, how often, that it renews and how to cancel. Keep it visible without scrolling.
- The close button is there from the first moment, at full contrast.
- Restore purchase, Terms and Privacy stay on the screen and work.
- Prices come from the store (`product.priceString`), never typed in.
- Say what stays free if a person says no. If nothing does, say that a subscription is needed.
- Only pass `freeDays` when this person can get the trial.

Outside the screen you also need: links to your terms and privacy policy in the App Store description and the store fields, and a way to cancel in your settings page (for Google, a link to its subscription page).

These screens follow the rules as we read them on December 27, 2026. A reviewer decides about your app, not we.

## Connect the store

`store/revenuecat.ts`, in the paid pack, connects all four paywalls to RevenueCat. Call `Purchases.configure({ apiKey })` once when the app starts. Then:

```tsx
const store = useStorePlans(close); // close runs after a purchase or a restore
if (store.state === 'loading') return <YourLoading />;
if (store.state === 'failed') return <YourMessage text="The store did not answer." onRetry={store.retry} onClose={close} />;
return (
  <TrialCalendar
    plans={store.plans} onBuy={store.onBuy} onRestore={store.onRestore} onClose={close}
    onTerms={() => Linking.openURL('https://your.site/terms')}
    onPrivacy={() => Linking.openURL('https://your.site/privacy')}
  />
);
```

It needs a development build. Expo Go cannot make a real purchase. The file is checked against the types of react-native-purchases 12, but it has not made a real purchase yet: test it in the App Store and Google Play sandbox before you release.

With another billing library, or with only the free files, write the three parts yourself: `plans` in the shape of `Plan` at the top of each paywall, `onBuy(plan)` and `onRestore()`.

## What was tested

Every button was clicked in a web preview at 390 x 844 and 375 x 667. TypeScript is strict and clean. The iOS and Android bundles build. The files were put into a new Expo project by this guide. Not tested: a real iPhone or Android phone, VoiceOver and TalkBack by ear, a real purchase.

## Sources

- Apple, App Review Guidelines 3.1.1, 3.1.2 and 5.6: https://developer.apple.com/app-store/review/guidelines/
- Apple, Auto-renewable subscriptions: https://developer.apple.com/app-store/subscriptions/
- Google Play, Subscriptions policy: https://support.google.com/googleplay/android-developer/answer/9900533

Help or a refund: chris@anvol.dev

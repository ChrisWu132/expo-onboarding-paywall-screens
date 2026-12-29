# LimitReached (free)

Paywall for the moment a free limit runs out: scans, exports, messages, projects. It slides over your own screen, shows what was used and offers waiting as a real second button.

Install: `npx expo install react-native-svg react-native-safe-area-context expo-font @expo-google-fonts/libre-franklin`

```tsx
<View style={{ flex: 1 }}>
  <YourScreen />
  {showPaywall ? (
    <LimitReached
      plans={plans} limit={10} unit={['scan', 'scans']} resetsOn={firstOfNextMonth} keptNote="The last one is saved."
      onBuy={onBuy} onRestore={onRestore} onClose={() => setShowPaywall(false)} onTerms={openTerms} onPrivacy={openPrivacy}
    />
  ) : null}
</View>
```

It fills its parent, so the parent has to fill the screen. Above a tab bar, use a `Modal` with `transparent`.

Change:
1. `limit`, `unit` and `resetsOn`: from your app. Leave `resetsOn` out if the free ones never come back. The second button then says "Not now".
2. `keptNote`: only if the last piece of work really is kept.
3. "Pay for unlimited": change it if the paid plan has a limit too.

Keep: the full price as the largest number. `perMonth` stays small next to it.

Show it once when the limit is reached and again when the person tries the next one, not on every launch.

// Shows both screens with sample data. In your app, copy the files in screens/ and leave this one behind.
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LimitReached, { type Plan } from './screens/LimitReached';
import PressedPlant from './screens/PressedPlant';

// In a real app these come from the store, for example from RevenueCat. Never type prices in.
const PLANS: Plan[] = [
  { id: 'year', name: 'Yearly', price: '$29.99', period: 'year', perMonth: '$2.50 a month' },
  { id: 'month', name: 'Monthly', price: '$4.99', period: 'month' },
];
const now = new Date(), nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
const wait = () => new Promise<void>((done) => setTimeout(done, 800));

export default function App() {
  const [at, setAt] = useState<'onboarding' | 'app' | 'paywall'>('onboarding');
  const home = () => setAt('app');
  return (
    <SafeAreaProvider>
      {at === 'onboarding' ? <PressedPlant onStart={home} onSkip={home} /> : (
        <View style={s.app}>
          <Pressable style={s.button} onPress={() => setAt('paywall')}><Text style={s.text}>Scan number 11 (opens the paywall)</Text></Pressable>
          <Pressable style={s.button} onPress={() => setAt('onboarding')}><Text style={s.text}>See the onboarding again</Text></Pressable>
          {at === 'paywall' ? (
            <LimitReached
              plans={PLANS} limit={10} unit={['scan', 'scans']} resetsOn={nextMonth} keptNote="The last one is saved."
              onBuy={async () => { await wait(); home(); }} onRestore={async () => { await wait(); return false; }} onClose={home}
              onTerms={() => Linking.openURL('https://example.com/terms')} onPrivacy={() => Linking.openURL('https://example.com/privacy')}
            />
          ) : null}
        </View>
      )}
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#dfe5e1', paddingTop: 96, paddingHorizontal: 20, gap: 12 },
  button: { minHeight: 52, borderRadius: 8, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  text: { fontSize: 17, color: '#1b2524' },
});

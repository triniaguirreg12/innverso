import React, { useContext } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ThemeContext } from '@/providers/theme-provider';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';



function SectionCard({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme();
  return (
    <View style={[styles.card, { backgroundColor: Colors[scheme].card, borderColor: Colors[scheme].border }]}>{children}</View>
  );
}

function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  const scheme = useColorScheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.primaryButton, { backgroundColor: Colors[scheme].primary }]}>
      <Text style={[styles.primaryButtonText, { color: Colors[scheme].primaryTextOn }]}>{title}</Text>
    </Pressable>
  );
}

function OutlineButton({ title, onPress }: { title: string; onPress: () => void }) {
  const scheme = useColorScheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.outlineButton, { borderColor: Colors[scheme].border }]}>
      <Text style={[styles.outlineButtonText, { color: Colors[scheme].text }]}>{title}</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { toggleScheme } = useContext(ThemeContext)!;
  const scheme = useColorScheme();
  const palette = Colors[scheme];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }] }>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={[styles.avatarText, { color: palette.text }]}>CG</Text>
            </View>
            <Text style={[styles.greeting, { color: palette.text }]}>Hola Camila!</Text>
          </View>
          <View style={styles.headerIcons}>
            <Feather name="bell" size={20} color={palette.text} />
            <Feather name="settings" size={20} color={palette.text} />
            <Pressable accessibilityLabel="Toggle theme" onPress={toggleScheme} style={styles.toggleBtn}>
              <Feather name={scheme === 'dark' ? 'sun' : 'moon'} size={20} color={palette.text} />
            </Pressable>
          </View>
        </View>

        {/* Portfolio summary */}
        <View style={[styles.hero, { backgroundColor: scheme === 'dark' ? '#111315' : '#f3f4f6' }] }>
          <View style={styles.heroTitleRow}>
            <Text style={[styles.heroTitle, { color: palette.text }]}>Portfolio</Text>
            <Feather name="eye" size={16} color={palette.muted} />
          </View>
          <Text style={[styles.heroValue, { color: palette.text }]}>50,00 USD</Text>
          <View style={[styles.badge, { borderColor: palette.border, backgroundColor: scheme === 'dark' ? '#0e1911' : '#e8f7ee' }] }>
            <Text style={[styles.badgeText, { color: palette.success }]}>▲ 20,4%</Text>
          </View>
          <PrimaryButton title="Ver detalle" onPress={() => {}} />
        </View>

        {/* Balances */}
        <SectionCard>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>Balances disponibles</Text>
          <View style={[styles.divider, { backgroundColor: palette.border }]} />

          {/* Current */}
          <View style={styles.rowBetween}>
            <Text style={[styles.caption, { color: palette.muted }]}>Actual</Text>
            <Feather name="info" size={16} color={palette.muted} />
          </View>
          <Text style={[styles.balance, { color: palette.text }]}>25,00 USD</Text>
          <View style={styles.rowGap}>
            <OutlineButton title="Depositar" onPress={() => {}} />
            <PrimaryButton title="Retirar" onPress={() => {}} />
          </View>

          {/* For stocks */}
          <View style={[styles.divider, { backgroundColor: palette.border, marginVertical: 16 }]} />
          <View style={styles.rowBetween}>
            <Text style={[styles.caption, { color: palette.muted }]}>Para acciones</Text>
            <Feather name="info" size={16} color={palette.muted} />
          </View>
          <Text style={[styles.balance, { color: palette.text }]}>30,00 USD</Text>
          <View style={styles.rowGap}>
            <OutlineButton title="Intercambiar" onPress={() => {}} />
            <PrimaryButton title="Comprar acciones" onPress={() => {}} />
          </View>
        </SectionCard>

        {/* Transactions */}
        <SectionCard>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>Transacciones</Text>
          <Text style={[styles.small, { color: palette.muted, marginTop: 8 }]}>11 de Agosto</Text>

          {[
            { title: 'Compra – APPLE', ticker: 'AAPL', amount: '$1,200', change: '+5.80%', up: true },
            { title: 'Compra – Tesla', ticker: 'TSLA', amount: '$1,200', change: '-5.80%', up: false },
            { title: 'Compra – Tesla', ticker: 'TSLA', amount: '$1,200', change: '+5.80%', up: true },
          ].map((t, i) => (
            <View key={i} style={styles.txRow}>
              <View style={styles.dot} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.txTitle, { color: palette.text }]}>{t.title}</Text>
                <Text style={[styles.small, { color: palette.muted }]}>{t.ticker}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.txAmount, { color: palette.text }]}>{t.amount}</Text>
                <Text style={[styles.small, { color: t.up ? palette.success : palette.danger }]}>
                  {t.up ? '▲' : '▼'} {t.change}
                </Text>
              </View>
            </View>
          ))}
        </SectionCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  contentContainer: { paddingBottom: 24, paddingHorizontal: 20, paddingTop: 20, rowGap: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', columnGap: 12 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#e5e7eb' },
  avatarText: { fontSize: 12, fontWeight: '600' },
  greeting: { fontSize: 16, fontWeight: '500' },
  headerIcons: { flexDirection: 'row', alignItems: 'center', columnGap: 12 },
  toggleBtn: { padding: 4, borderRadius: 999 },
  hero: { borderRadius: 16, padding: 20, alignItems: 'center', rowGap: 12 },
  heroTitleRow: { flexDirection: 'row', alignItems: 'center', columnGap: 8 },
  heroTitle: { fontSize: 16 },
  heroValue: { fontSize: 44, fontWeight: '800', letterSpacing: -0.5 },
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  badgeText: { fontSize: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  divider: { height: 1, width: '100%' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 },
  caption: { fontSize: 12 },
  balance: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  rowGap: { flexDirection: 'row', columnGap: 12 },
  card: { borderRadius: 16, padding: 16, borderWidth: 1 },
  primaryButton: { flex: 1, alignItems: 'center', borderRadius: 24, paddingVertical: 12 },
  primaryButtonText: { fontSize: 14, fontWeight: '600' },
  outlineButton: { flex: 1, alignItems: 'center', borderRadius: 24, paddingVertical: 12, borderWidth: 1 },
  outlineButtonText: { fontSize: 14, fontWeight: '600' },
  small: { fontSize: 12 },
  txRow: { flexDirection: 'row', alignItems: 'center', columnGap: 12, paddingVertical: 12 },
  dot: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#c4c4c4' },
  txTitle: { fontSize: 16, fontWeight: '600' },
  txAmount: { fontSize: 16, fontWeight: '600' },
});
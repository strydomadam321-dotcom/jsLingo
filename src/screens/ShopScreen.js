import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts } from '../theme';
import { Confetti, PixelButton, Pop, type, useShake } from '../components/ui';
import Animated from 'react-native-reanimated';
import TopStats from '../components/TopStats';
import FreezeCard from '../components/FreezeCard';
import CodyMe from '../components/CodyMe';
import Cody, { itemName } from '../pixel/Cody';
import { Icon } from '../pixel/icons';
import { useProgress } from '../state/progress';
import { RARITY, SHOP } from '../state/shop';
import { buzz, good, bad } from '../feedback';

export default function ShopScreen() {
  const insets = useSafeAreaInsets();
  const { p, buy, equip } = useProgress();
  const [kind, setKind] = useState('hat');
  const [burst, setBurst] = useState(0);
  const [shakeStyle, shake] = useShake();


  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.headTitle}>shop</Text>
        <TopStats />
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.preview, shakeStyle]}>
          <CodyMe mood="happy" size={6} tap />
          <Text style={type.h2}>{"cody's closet"}</Text>
          <Text style={type.small}>spend gems to dress me up</Text>
        </Animated.View>

        <FreezeCard onBought={() => setBurst((n) => n + 1)} />

        <View style={styles.tabs}>
          <PixelButton small title="hats" tone={kind === 'hat' ? 'mint' : 'gray'} onPress={() => setKind('hat')} style={{ flex: 1 }} />
          <PixelButton small title="colors" tone={kind === 'color' ? 'mint' : 'gray'} onPress={() => setKind('color')} style={{ flex: 1 }} />
        </View>

        <View style={styles.grid}>
          {SHOP[kind].map((item, i) => {
            const owned = p.owned[kind].includes(item.id);
            const equipped = p.equipped[kind] === item.id;
            const canBuy = p.gems >= item.price;
            const color = kind === 'color' ? item.id : p.equipped.color;
            const hat = kind === 'hat' ? item.id : p.equipped.hat;
            const rar = RARITY[item.rarity || 'common'];
            return (
              <Pop key={`${kind}:${item.id}`} delay={i * 45} style={[styles.card, item.rarity && { borderColor: rar.color + '66' }, equipped && { borderColor: colors.mint }]}>
                <View style={styles.cardCody}>
                  <Cody mood="idle" size={3} color={color} hat={hat} animated={false} live shadow={false} />
                </View>
                <Text style={[styles.rarity, { color: rar.color }]}>{rar.label.toUpperCase()}</Text>
                <Text style={styles.cardName}>{itemName(kind, item.id)}</Text>
                {equipped ? (
                  <View style={styles.wearing}>
                    <Icon name="check" size={1} />
                    <Text style={styles.wearingText}>wearing</Text>
                  </View>
                ) : owned ? (
                  <PixelButton
                    small
                    title="wear"
                    tone="cyan"
                    style={{ alignSelf: 'stretch' }}
                    onPress={() => {
                      buzz('light');
                      equip(kind, item.id);
                    }}
                  />
                ) : (
                  <PixelButton
                    small
                    tone={canBuy ? 'yellow' : 'gray'}
                    style={{ alignSelf: 'stretch' }}
                    onPress={() => {
                      if (buy(kind, item.id, item.price)) {
                        good();
                        setBurst((n) => n + 1);
                      } else {
                        bad();
                        shake();
                      }
                    }}
                    icon={<Icon name="gem" size={1} dull={!canBuy} />}
                    title={String(item.price)}
                  />
                )}
              </Pop>
            );
          })}
        </View>
      </ScrollView>
      {burst ? <Confetti burst={burst} count={36} at={{ x: 0.5, y: 0.3 }} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 2, borderBottomColor: colors.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headTitle: { fontFamily: fonts.pixel, fontSize: 36, lineHeight: 38, color: colors.text },
  content: { padding: 16, gap: 16, paddingBottom: 30 },
  preview: { alignItems: 'center', gap: 6, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 5, borderColor: colors.line, borderRadius: 24, padding: 18 },
  tabs: { flexDirection: 'row', gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  card: { width: '48%', backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 18, padding: 10, alignItems: 'center', gap: 8 },
  cardCody: { height: 86, justifyContent: 'center' },
  rarity: { fontFamily: fonts.pixel, fontSize: 16, lineHeight: 16, letterSpacing: 1.5, marginBottom: -4 },
  cardName: { fontFamily: fonts.pixel, color: colors.text, fontSize: 24, lineHeight: 26 },
  wearing: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10 },
  wearingText: { fontFamily: fonts.pixel, color: colors.mint, fontSize: 20 },
});

import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Text from './Text';
import { colors, fonts } from '../theme';
import { Panel, PixelButton, type, useShake } from './ui';
import { Icon } from '../pixel/icons';
import { FREEZE_PRICE, MAX_FREEZES, settle, useProgress } from '../state/progress';
import { bad, good } from '../feedback';

// Streak freezes: how many you hold and a button to buy one. Used in the shop and, compact, in the streak popup.
export default function FreezeCard({ onBought, compact = false }) {
  const { p, buyFreeze } = useProgress();
  const [shakeStyle, shake] = useShake();
  const held = settle(p).freezes;
  const full = held >= MAX_FREEZES;
  const canBuy = p.gems >= FREEZE_PRICE;

  const line = full
    ? `full. it covers up to ${MAX_FREEZES} missed days.`
    : held
      ? `it covers ${held} missed ${held === 1 ? 'day' : 'days'}. you can hold ${MAX_FREEZES}.`
      : 'you have none. one missed day ends your streak.';
  // the compact card has room for one short line: what you are short of wins over the explanation
  const short = !full && !canBuy ? `you need ${FREEZE_PRICE - p.gems} more gems.` : full ? 'full. it covers 2 missed days.' : held ? 'it covers 1 missed day.' : 'one missed day ends your streak.';

  const buy = () => {
    const r = buyFreeze();
    if (r === 'ok') {
      good();
      if (onBought) onBought();
    } else {
      bad();
      shake();
    }
  };

  // the shop shows one icon per freeze you can hold, the compact card one icon that lights up when you hold any
  const slots = compact ? (
    <Icon name="freeze" size={2} dull={!held} />
  ) : (
    <View style={styles.slots}>
      {Array.from({ length: MAX_FREEZES }, (_, i) => (
        <Icon key={i} name="freeze" size={3} dull={i >= held} />
      ))}
    </View>
  );
  const heading = (
    <View style={{ flex: compact ? 1 : undefined }}>
      <Text style={[styles.title, compact && { fontSize: 22, lineHeight: 24 }]}>streak freeze</Text>
      <Text style={styles.count}>
        {held} / {MAX_FREEZES} held
      </Text>
    </View>
  );

  if (compact) {
    // slots, name and the price button on one row, then one line of explanation
    return (
      <Animated.View style={shakeStyle}>
        <Panel style={{ gap: 4, padding: 12 }}>
          <View style={styles.top}>
            {slots}
            {heading}
            {full ? (
              <PixelButton small title="full" tone="gray" disabled />
            ) : (
              <PixelButton small tone={canBuy ? 'cyan' : 'gray'} icon={<Icon name="gem" size={1} dull={!canBuy} />} title={String(FREEZE_PRICE)} onPress={buy} />
            )}
          </View>
          <Text style={type.small}>{short}</Text>
        </Panel>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={shakeStyle}>
      <Panel style={{ gap: 10 }}>
        <View style={styles.top}>
          {slots}
          {heading}
        </View>
        <Text style={type.small}>{line}</Text>
        {full ? (
          <PixelButton small title="full" tone="gray" disabled />
        ) : (
          <>
            <PixelButton small tone={canBuy ? 'cyan' : 'gray'} icon={<Icon name="gem" size={1} dull={!canBuy} />} title={`buy for ${FREEZE_PRICE}`} onPress={buy} />
            {!canBuy ? <Text style={[type.small, { textAlign: 'center' }]}>you need {FREEZE_PRICE - p.gems} more gems.</Text> : null}
          </>
        )}
      </Panel>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  slots: { flexDirection: 'row', gap: 4 },
  title: { fontFamily: fonts.pixel, fontSize: 26, lineHeight: 28, color: colors.text },
  count: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.cyan },
});

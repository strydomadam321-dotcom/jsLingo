import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Text from '../components/Text';
import { colors, fonts, keyboardBehavior } from '../theme';
import { Bubble, IconTile, PixelButton, Pop, ProgressBar, Reveal, type } from '../components/ui';
import RichText from '../components/RichText';
import Cody from '../pixel/Cody';
import { DemoTerminal, TermWindow } from '../components/Terminal';
import { OptionButton } from '../steps/common';
import { GOALS, useProgress } from '../state/progress';

const MOODS = ['wave', 'think', 'happy', 'excited'];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { setProfile } = useProgress();
  const [stage, setStage] = useState(0);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(10);

  const clean = name.trim();
  const finish = () => setProfile({ name: clean, goalMin: goal, onboarded: true });

  return (
    <KeyboardAvoidingView style={[styles.screen, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }]} behavior={keyboardBehavior}>
      <ProgressBar value={(stage + 1) / 4} height={10} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Animated.View key={stage} entering={FadeInRight.duration(280)} style={{ gap: 16 }}>
          <View style={styles.row}>
            <Cody mood={MOODS[stage]} size={stage === 0 ? 7 : 5} />
          </View>

          {stage === 0 ? (
            <View style={{ gap: 14 }}>
              <Reveal delay={150}>
                <Text style={styles.logo}>
                  JS<Text style={{ color: colors.mint, fontFamily: fonts.pixel }}>.</Text>Lingo
                </Text>
              </Reveal>
              <Reveal delay={300}>
                <Bubble tail={false}>
                  <RichText style={styles.say}>{"hey. i'm cody. i'm going to teach you how to code, and we're starting from absolute zero."}</RichText>
                </Bubble>
              </Reveal>
              <Reveal delay={450}>
                <Bubble tail={false}>
                  <RichText style={styles.say}>no experience needed. no maths. just you, me and a terminal.</RichText>
                </Bubble>
              </Reveal>
              <Reveal delay={600}>
                <DemoTerminal code={`console.log("hello world")`} out={['hello world']} />
              </Reveal>
            </View>
          ) : null}

          {stage === 1 ? (
            <View style={{ gap: 14 }}>
              <Bubble tail={false}>
                <RichText style={styles.say}>first things first. what should i call you?</RichText>
              </Bubble>
              <TermWindow title="name">
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.promptText}>{'name > '}</Text>
                  <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    maxLength={16}
                    autoFocus
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="type here"
                    placeholderTextColor={colors.dim}
                    selectionColor={colors.mint}
                    cursorColor={colors.mint}
                    underlineColorAndroid="transparent"
                  />
                </View>
              </TermWindow>
            </View>
          ) : null}

          {stage === 2 ? (
            <View style={{ gap: 14 }}>
              <Bubble tail={false}>
                <RichText style={styles.say}>{`nice to meet you, ${clean}. how much do you want to learn each day? you can change this later.`}</RichText>
              </Bubble>
              {GOALS.map((g, i) => (
                <Reveal key={g.min} delay={150 + i * 90}>
                  <OptionButton label={`${g.title}: ${g.min} minutes a day`} state={goal === g.min ? 'selected' : 'idle'} onPress={() => setGoal(g.min)} />
                </Reveal>
              ))}
            </View>
          ) : null}

          {stage === 3 ? (
            <View style={{ gap: 12 }}>
              <Bubble tail={false}>
                <RichText style={styles.say}>{`ok ${clean}, here's how it works.`}</RichText>
              </Bubble>
              {[
                ['terminal', colors.mint, 'short lessons. mostly you type real code into a terminal, like the one above.'],
                ['flame', colors.orange, 'come back every day to keep your streak alive.'],
                ['gem', colors.cyan, 'finish lessons to earn gems, then spend them on hats and colors for me.'],
                ['bulb', colors.yellow, 'you will get stuff wrong. that is the point. i will explain every time.'],
              ].map(([icon, tint, text], i) => (
                <Pop key={icon} delay={150 + i * 110}>
                  <View style={styles.point}>
                    <IconTile name={icon} color={tint} size={52} iconSize={2} />
                    <Text style={[type.body, { flex: 1 }]}>{text}</Text>
                  </View>
                </Pop>
              ))}
            </View>
          ) : null}
        </Animated.View>
      </ScrollView>

      <PixelButton
        title={['hey cody', 'that is me', 'sounds good', "let's go"][stage]}
        disabled={stage === 1 && clean.length === 0}
        onPress={() => (stage === 3 ? finish() : setStage(stage + 1))}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 18, gap: 8 },
  content: { gap: 18, paddingVertical: 14, flexGrow: 1 },
  row: { alignItems: 'center', paddingTop: 6 },
  logo: { fontFamily: fonts.pixel, fontSize: 72, lineHeight: 74, color: colors.text, textAlign: 'center' },
  say: { fontSize: 18, lineHeight: 26, color: colors.text },
  promptText: { fontFamily: fonts.mono, color: colors.prompt, fontSize: 16 },
  input: { flex: 1, padding: 0, fontFamily: fonts.mono, fontSize: 16, color: '#ffffff' },
  point: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.panel, borderWidth: 2, borderBottomWidth: 4, borderColor: colors.line, borderRadius: 18, padding: 12 },
});

import { Platform } from 'react-native';

export const colors = {
  bg: '#0b1020',
  bg2: '#0f1730',
  panel: '#141b2e',
  panel2: '#1b2540',
  panel3: '#232f50',
  line: '#27334f',
  text: '#e8ecf6',
  muted: '#8d98b5',
  dim: '#5d6885',

  mint: '#63e6be',
  mintLight: '#a6f5dc',
  mintDark: '#2fb88f',
  mintBg: '#10352f',
  cyan: '#4cc9f0',
  cyanLight: '#9ae7ff',
  cyanDark: '#2a9bc2',
  cyanBg: '#10303d',
  yellow: '#ffd23f',
  yellowLight: '#ffe58a',
  yellowDark: '#d4a90f',
  orange: '#ff9f5a',
  orangeDark: '#d97a33',
  purple: '#b794f6',
  purpleDark: '#8b66d1',
  pink: '#ff7eb6',
  red: '#ff6b6b',
  redDark: '#d94a4a',
  redBg: '#3a1a22',

  term: '#05070b',
  termBar: '#161b26',
  termText: '#d7f5e6',
  prompt: '#3fc79f',
};

// Jersey 15 is a pixel font drawn on a grid, so it stays sharp and readable. It is used for titles,
// buttons and numbers. Nunito is the friendly rounded font for sentences. IBM Plex Mono is for code.
export const fonts = {
  pixel: 'Jersey15_400Regular',
  body: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_700Bold',
  bodyHeavy: 'Nunito_800ExtraBold',
  mono: 'IBMPlexMono_500Medium',
  monoBold: 'IBMPlexMono_600SemiBold',
};

// Behavior for KeyboardAvoidingView. Android already shrinks the window when the keyboard opens,
// so adding padding there would shrink the screen twice and squash the content to nothing.
export const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : undefined;

// Syntax colors used for code that is shown (not edited).
export const syntax = {
  keyword: '#c792ea',
  string: '#ffd866',
  number: '#ff9f5a',
  comment: '#5d6885',
  method: '#4cc9f0',
  plain: '#d7f5e6',
  punct: '#8d98b5',
};

// Spring settings shared by the animations so everything moves with the same feel.
export const springs = {
  // well damped on purpose: things settle, they do not wobble
  pop: { damping: 24, stiffness: 300, mass: 0.7 },
  soft: { damping: 26, stiffness: 200, mass: 0.9 },
  snappy: { damping: 28, stiffness: 420, mass: 0.6 },
};

// Timings used for fades and slides. Enter a little slower than exit, so leaving never feels sluggish.
export const motion = { enter: 240, exit: 140 };

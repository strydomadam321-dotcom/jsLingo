import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { createAudioPlayer } from 'expo-audio';

// Sounds and vibration. Everything is wrapped so a failure here can never break a lesson.
const FILES = {
  tap: require('../assets/sounds/tap.wav'),
  correct: require('../assets/sounds/correct.wav'),
  wrong: require('../assets/sounds/wrong.wav'),
  complete: require('../assets/sounds/complete.wav'),
  levelup: require('../assets/sounds/levelup.wav'),
  run: require('../assets/sounds/run.wav'),
};

const players = {};
const settings = { sound: true, haptics: true };

export function configureFeedback({ sound, haptics }) {
  settings.sound = sound !== false;
  settings.haptics = haptics !== false;
}

export function playSound(name) {
  if (!settings.sound) return;
  try {
    if (!players[name]) players[name] = createAudioPlayer(FILES[name]);
    const p = players[name];
    p.seekTo(0);
    p.play();
  } catch {
    // ignore
  }
}

export function buzz(kind = 'light') {
  if (!settings.haptics || Platform.OS === 'web') return;
  try {
    if (kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    else if (kind === 'error') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // ignore
  }
}

export const good = () => {
  playSound('correct');
  buzz('success');
};
export const bad = () => {
  playSound('wrong');
  buzz('error');
};

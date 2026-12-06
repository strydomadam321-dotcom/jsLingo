import { Text as RNText } from 'react-native';
import { colors, fonts } from '../theme';

// Every piece of text in the app goes through here so it gets the app font by default.
// (Custom fonts are one file per weight, so bold text picks a bold font file in its own style.)
export default function Text({ style, ...rest }) {
  return <RNText {...rest} style={[{ fontFamily: fonts.body, color: colors.text, userSelect: 'none' }, style]} />;
}

import { Text as RNText } from 'react-native';
import { colors, fonts } from '../theme';

// Renders text where ~like this~ is shown as inline code. Plain text uses the app body font.
export default function RichText({ children, style, codeStyle }) {
  const text = Array.isArray(children) ? children.join('') : String(children ?? '');
  const parts = text.split(/~([^~]+)~/g);
  const flat = Array.isArray(style) ? Object.assign({}, ...style.filter(Boolean)) : style || {};
  return (
    <RNText style={[{ fontFamily: fonts.body, color: colors.text }, style]}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <RNText
            key={i}
            style={[
              { fontFamily: fonts.monoBold, color: colors.mint, backgroundColor: colors.term, fontSize: (flat.fontSize ? flat.fontSize : 17) - 1 },
              codeStyle,
            ]}
          >
            {` ${part} `}
          </RNText>
        ) : (
          part
        )
      )}
    </RNText>
  );
}

import { KeyboardTypeOptions, StyleSheet, TextInput, View } from 'react-native';

export interface GlassInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'words' | 'sentences' | 'characters';
  style?: any;
  theme?: 'light' | 'dark';
}

/**
 * Glass input. Theme-aware surface and text.
 */
export function GlassInput({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  autoCapitalize = 'none',
  style,
  theme = 'light',
}: GlassInputProps) {
  return (
    <View style={[styles.container, inputColors(theme), style]}>
      <View style={[styles.glass, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.30)' }]} />
      <TextInput
        style={[styles.input, { color: theme === 'dark' ? '#fff' : '#111' }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(17,17,17,0.5)'}
        secureTextEntry={!!secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        selectionColor="#111"
      />
    </View>
  );
}

function inputColors(theme: 'light' | 'dark') {
  return theme === 'dark'
    ? { borderColor: 'rgba(255, 255, 255, 0.25)' }
    : { borderColor: 'rgba(255, 255, 255, 0.55)' };
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    height: 52,
  },
  glass: {
    ...StyleSheet.absoluteFill,
  },
  input: {
    ...StyleSheet.absoluteFill,
    paddingHorizontal: 16,
    fontSize: 16,
  },
});

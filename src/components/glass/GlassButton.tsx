import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export interface GlassButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  style?: any;
  variant?: 'prominent' | 'subtle';
  disabled?: boolean;
  loading?: boolean;
  theme?: 'light' | 'dark';
}

/**
 * Glass button. Theme-aware fill and text.
 */
export function GlassButton({
  children,
  onPress,
  style,
  variant = 'prominent',
  disabled,
  loading,
  theme = 'light',
}: GlassButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[styles.button, buttonColors(variant, theme), disabled && styles.disabled, style]}
    >
      <View style={[styles.glass, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.25)' }]} />
      <Text style={[styles.text, textColors(variant, theme), disabled && styles.disabledText]}>
        {loading ? '…' : children}
      </Text>
    </TouchableOpacity>
  );
}

function buttonColors(variant: 'prominent' | 'subtle', theme: 'light' | 'dark') {
  if (theme === 'dark') {
    return variant === 'prominent'
      ? { backgroundColor: 'rgba(255, 255, 255, 0.20)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.35)' }
      : { backgroundColor: 'rgba(255, 255, 255, 0.10)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.20)' };
  }
  return variant === 'prominent'
    ? { backgroundColor: 'rgba(255, 255, 255, 0.55)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.75)' }
    : { backgroundColor: 'rgba(255, 255, 255, 0.25)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.40)' };
}

function textColors(variant: 'prominent' | 'subtle', theme: 'light' | 'dark') {
  return {
    color: theme === 'dark' ? '#fff' : '#111',
    fontWeight: variant === 'prominent' ? '700' : '600',
  };
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 14,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  glass: {
    ...StyleSheet.absoluteFill,
  },
  text: { fontSize: 16 },
  disabled: { opacity: 0.5 },
  disabledText: { color: '#fff' },
});

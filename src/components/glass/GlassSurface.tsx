import { StyleSheet, View } from 'react-native';

export interface GlassSurfaceProps {
  children: React.ReactNode;
  style?: any;
  preset?: 'subtle' | 'prominent';
  theme?: 'light' | 'dark';
}

/**
 * Glass card surface. Theme-aware fill and rim.
 */
export function GlassSurface({ children, style, preset = 'subtle', theme = 'light' }: GlassSurfaceProps) {
  return (
    <View style={[styles.surface, surfaceColors(preset, theme), style]}>{children}</View>
  );
}

function surfaceColors(preset: 'subtle' | 'prominent', theme: 'light' | 'dark') {
  if (theme === 'dark') {
    return preset === 'prominent'
      ? { backgroundColor: 'rgba(255, 255, 255, 0.12)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.20)' }
      : { backgroundColor: 'rgba(255, 255, 255, 0.08)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.15)' };
  }
  return preset === 'prominent'
    ? { backgroundColor: 'rgba(255, 255, 255, 0.45)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.65)' }
    : { backgroundColor: 'rgba(255, 255, 255, 0.30)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.45)' };
}

const styles = StyleSheet.create({
  surface: {
    borderRadius: 20,
    overflow: 'hidden',
  },
});

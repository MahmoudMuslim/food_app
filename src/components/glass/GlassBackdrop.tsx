import { StyleSheet, View } from 'react-native';
import { useRef } from 'react';
import { BlurTargetView, BlurView } from 'expo-blur';

export interface GlassBackdropProps {
  backdrop: React.ReactNode;
  children: React.ReactNode;
  style?: any;
  theme?: 'light' | 'dark';
}

/**
 * Liquid glass backdrop. Theme-aware blur tint.
 */
export function GlassBackdrop({ backdrop, children, style, theme = 'light' }: GlassBackdropProps) {
  const targetRef = useRef<React.ComponentRef<typeof BlurTargetView> | null>(null);

  return (
    <View style={[styles.container, style]}>
      <BlurTargetView ref={targetRef} style={styles.backdrop}>
        {backdrop}
      </BlurTargetView>
      <BlurView
        style={styles.glass}
        blurTarget={targetRef}
        intensity={theme === 'dark' ? 60 : 80}
        blurMethod="dimezisBlurViewSdk31Plus"
        tint={theme === 'dark' ? 'dark' : 'light'}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFill },
  backdrop: { ...StyleSheet.absoluteFill },
  glass: { ...StyleSheet.absoluteFill },
  content: { flex: 1 },
});

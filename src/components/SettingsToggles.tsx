import { StyleSheet, View } from 'react-native';

import { GlassButton } from '@/components/glass/GlassButton';
import { useSettingsStore } from '@/store/useSettingsStore';

export function SettingsToggles() {
  const { language, theme, toggleLanguage, toggleTheme } = useSettingsStore();

  return (
    <View style={styles.row}>
      <GlassButton variant="subtle" onPress={toggleLanguage} style={styles.toggle} theme={theme}>
        {language === 'en' ? 'EN' : 'AR'}
      </GlassButton>
      <GlassButton variant="subtle" onPress={toggleTheme} style={styles.toggle} theme={theme}>
        {theme === 'light' ? '☀️' : '🌙'}
      </GlassButton>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  toggle: { flex: 1, height: 40, paddingHorizontal: 10 },
});

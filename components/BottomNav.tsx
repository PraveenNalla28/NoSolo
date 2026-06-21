import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { GlassSurface } from '@/components/GlassSurface';
import { colors, radii, shadows, spacing } from '@/constants/theme';

type Tab = 'home' | 'chat' | 'create' | 'discover' | 'profile';

type BottomNavProps = {
  activeTab?: Tab;
  onTabPress?: (tab: Tab) => void;
};

const tabs: { id: Tab; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'home', icon: 'home' },
  { id: 'chat', icon: 'chatbubble-outline' },
  { id: 'create', icon: 'add' },
  { id: 'discover', icon: 'compass-outline' },
  { id: 'profile', icon: 'person-outline' },
];

export function BottomNav({ activeTab = 'home', onTabPress }: BottomNavProps) {
  return (
    <View style={styles.container}>
      <GlassSurface variant="nav" borderRadius={radii.nav} style={styles.bar}>
        <View style={styles.barInner}>
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            const isCreate = tab.id === 'create';

            if (isCreate) {
              return (
                <Pressable
                  key={tab.id}
                  onPress={() => onTabPress?.(tab.id)}
                  style={({ pressed }) => [
                    styles.createButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons name="add" size={28} color="#0A0A0B" />
                </Pressable>
              );
            }

            return (
              <Pressable
                key={tab.id}
                onPress={() => onTabPress?.(tab.id)}
                style={({ pressed }) => [
                  styles.tabButton,
                  isActive && styles.tabButtonActive,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name={tab.icon}
                  size={22}
                  color={isActive ? '#0A0A0B' : colors.white}
                />
              </Pressable>
            );
          })}
        </View>
      </GlassSurface>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    maxWidth: 340,
  },
  barInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  tabButton: {
    width: 48,
    height: 48,
    borderRadius: radii.icon,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.glassBorderSoft,
  },
  tabButtonActive: {
    backgroundColor: colors.white,
    borderColor: 'transparent',
  },
  createButton: {
    width: 52,
    height: 52,
    borderRadius: radii.icon,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    ...shadows.accentGlow,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
});

import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '@/constants/theme';

type FormInfoBannerProps = {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  tint: string;
  border: string;
};

export function FormInfoBanner({
  icon,
  text,
  tint,
  border,
}: FormInfoBannerProps) {
  return (
    <View style={[styles.banner, { backgroundColor: tint, borderColor: border }]}>
      <Ionicons name={icon} size={18} color={colors.accent} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
  },
  text: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
});

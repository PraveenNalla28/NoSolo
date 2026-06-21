import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '@/constants/theme';
import type { FormOption } from '@/data/createOpenCallForm';

type SelectableChipCardProps = {
  option: FormOption;
  selected: boolean;
  onToggle: () => void;
  columns?: 2 | 3;
};

export function SelectableChipCard({
  option,
  selected,
  onToggle,
  columns = 2,
}: SelectableChipCardProps) {
  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.card,
        columns === 3 && styles.cardThreeCol,
        selected && styles.cardSelected,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconWrap, selected && styles.iconWrapSelected]}>
        <Ionicons
          name={option.icon}
          size={20}
          color={selected ? colors.accent : colors.textSecondary}
        />
      </View>
      <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={3}>
        {option.label}
      </Text>
      <View style={[styles.check, selected && styles.checkSelected]}>
        {selected ? (
          <Ionicons name="checkmark" size={14} color="#0A0A0B" />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 108,
    padding: spacing.md,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    gap: spacing.sm,
  },
  cardThreeCol: {
    width: '31.5%',
    minHeight: 118,
    padding: spacing.sm + 2,
  },
  cardSelected: {
    borderColor: 'rgba(200, 240, 40, 0.55)',
    backgroundColor: 'rgba(200, 240, 40, 0.1)',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  iconWrapSelected: {
    backgroundColor: 'rgba(200, 240, 40, 0.16)',
  },
  label: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 17,
    color: colors.textPrimary,
    paddingRight: spacing.lg,
  },
  labelSelected: {
    color: colors.textPrimary,
  },
  check: {
    position: 'absolute',
    top: spacing.sm + 2,
    right: spacing.sm + 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  checkSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});

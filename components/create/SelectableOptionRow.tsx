import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '@/constants/theme';
import type { FormOption } from '@/data/createOpenCallForm';

type SelectableOptionRowProps = {
  option: FormOption;
  selected: boolean;
  onToggle: () => void;
};

export function SelectableOptionRow({
  option,
  selected,
  onToggle,
}: SelectableOptionRowProps) {
  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.row,
        selected && styles.rowSelected,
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
      <Text style={styles.label} numberOfLines={3}>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  rowSelected: {
    borderColor: 'rgba(200, 240, 40, 0.55)',
    backgroundColor: 'rgba(200, 240, 40, 0.08)',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  iconWrapSelected: {
    backgroundColor: 'rgba(200, 240, 40, 0.14)',
  },
  label: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
    color: colors.textPrimary,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 8,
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
    transform: [{ scale: 0.99 }],
  },
});

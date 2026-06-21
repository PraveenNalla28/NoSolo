import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radii, spacing } from '@/constants/theme';

export const FILTER_OPTIONS = [
  'Dance',
  'Music',
  'Duet',
  'Group',
  'Paid',
  'Free',
] as const;

export type FilterOption = (typeof FILTER_OPTIONS)[number];

type FilterDropdownProps = {
  selected: FilterOption[];
  onChange: (selected: FilterOption[]) => void;
};

function toggleOption(selected: FilterOption[], option: FilterOption) {
  return selected.includes(option)
    ? selected.filter((item) => item !== option)
    : [...selected, option];
}

export function FilterDropdown({ selected, onChange }: FilterDropdownProps) {
  const [open, setOpen] = useState(false);

  const triggerLabel = useMemo(() => {
    if (selected.length === 0) return 'Filters';
    if (selected.length === 1) return selected[0];
    return `${selected[0]} +${selected.length - 1}`;
  }, [selected]);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          styles.trigger,
          selected.length > 0 && styles.triggerActive,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons
          name="options-outline"
          size={16}
          color={selected.length > 0 ? '#0A0A0B' : colors.textSecondary}
        />
        <Text
          style={[
            styles.triggerLabel,
            selected.length > 0 && styles.triggerLabelActive,
          ]}
        >
          {triggerLabel}
        </Text>
        <Ionicons
          name="chevron-down"
          size={14}
          color={selected.length > 0 ? '#0A0A0B' : colors.textMuted}
        />
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.panel} onPress={() => undefined}>
            <View style={styles.panelHeader}>
              <Text style={styles.panelTitle}>Filters</Text>
              {selected.length > 0 ? (
                <Pressable
                  onPress={() => onChange([])}
                  hitSlop={8}
                  style={({ pressed }) => pressed && styles.pressed}
                >
                  <Text style={styles.clearText}>Clear all</Text>
                </Pressable>
              ) : null}
            </View>

            <View style={styles.optionsList}>
              {FILTER_OPTIONS.map((option) => {
                const isSelected = selected.includes(option);

                return (
                  <Pressable
                    key={option}
                    onPress={() => onChange(toggleOption(selected, option))}
                    style={({ pressed }) => [
                      styles.optionRow,
                      isSelected && styles.optionRowSelected,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionLabel,
                        isSelected && styles.optionLabelSelected,
                      ]}
                    >
                      {option}
                    </Text>
                    <View
                      style={[
                        styles.checkbox,
                        isSelected && styles.checkboxSelected,
                      ]}
                    >
                      {isSelected ? (
                        <Ionicons name="checkmark" size={14} color="#0A0A0B" />
                      ) : null}
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={() => setOpen(false)}
              style={({ pressed }) => [
                styles.applyButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.applyLabel}>Done</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  triggerActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  triggerLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  triggerLabelActive: {
    color: '#0A0A0B',
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.88,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-start',
    paddingTop: 148,
    paddingHorizontal: spacing.lg,
  },
  panel: {
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(28, 32, 26, 0.94)',
    padding: spacing.lg,
    gap: spacing.md,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  panelTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.accent,
  },
  optionsList: {
    gap: spacing.sm,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorderSoft,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  optionRowSelected: {
    borderColor: 'rgba(200, 240, 40, 0.35)',
    backgroundColor: 'rgba(200, 240, 40, 0.08)',
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  optionLabelSelected: {
    color: colors.textPrimary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  checkboxSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  applyButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    marginTop: spacing.xs,
  },
  applyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A0A0B',
  },
});

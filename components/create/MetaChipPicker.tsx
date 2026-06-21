import { Ionicons } from '@expo/vector-icons';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { colors, radii, spacing } from '@/constants/theme';
import type { MetaChipOption } from '@/data/createOpenCallForm';

type MetaChipPickerProps = {
  visible: boolean;
  chip: MetaChipOption | null;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
  onClose: () => void;
  allowCustom?: boolean;
};

export function MetaChipPicker({
  visible,
  chip,
  value,
  options,
  onSelect,
  onClose,
  allowCustom = false,
}: MetaChipPickerProps) {
  if (!chip) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => undefined}>
          <View style={styles.handle} />
          <Text style={styles.title}>{chip.label}</Text>
          <Text style={styles.subtitle}>
            {chip.optional ? 'Optional — pick one' : 'Pick one'}
          </Text>

          <ScrollView
            style={styles.list}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {options.map((option) => {
              const selected = value === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => {
                    onSelect(option);
                    onClose();
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    selected && styles.optionSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[styles.optionText, selected && styles.optionTextSelected]}
                  >
                    {option}
                  </Text>
                  {selected ? (
                    <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
                  ) : null}
                </Pressable>
              );
            })}

            {allowCustom ? (
              <View style={styles.customBlock}>
                <Text style={styles.customLabel}>Or type your own</Text>
                <TextInput
                  value={value && !options.includes(value) ? value : ''}
                  onChangeText={onSelect}
                  placeholder="Song name, link, or audio idea..."
                  placeholderTextColor={colors.textMuted}
                  style={styles.customInput}
                />
                <Pressable
                  onPress={onClose}
                  style={({ pressed }) => [styles.doneBtn, pressed && styles.pressed]}
                >
                  <Text style={styles.doneBtnText}>Done</Text>
                </Pressable>
              </View>
            ) : null}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  sheet: {
    maxHeight: '72%',
    borderTopLeftRadius: radii.card,
    borderTopRightRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: colors.backgroundBaseMid,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    backgroundColor: colors.glassBorder,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: spacing.md,
    fontSize: 13,
    color: colors.textSecondary,
  },
  list: {
    maxHeight: 360,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  optionSelected: {
    borderColor: 'rgba(200, 240, 40, 0.5)',
    backgroundColor: 'rgba(200, 240, 40, 0.1)',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  optionTextSelected: {
    fontWeight: '600',
    color: colors.accent,
  },
  customBlock: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  customLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  customInput: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    fontSize: 15,
    color: colors.textPrimary,
  },
  doneBtn: {
    alignSelf: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
  },
  doneBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0A0A0B',
  },
  pressed: {
    opacity: 0.88,
  },
});

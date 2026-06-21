import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FormInfoBanner } from '@/components/create/FormInfoBanner';
import { SelectableOptionRow } from '@/components/create/SelectableOptionRow';
import { colors, radii, spacing } from '@/constants/theme';
import {
  ENVIRONMENT_OPTIONS_BY_LOCATION,
  LOCATION_TYPES,
  SECTION_INFO,
  type LocationTypeId,
} from '@/data/createOpenCallForm';

type ShootEnvironmentFieldsProps = {
  locationType: LocationTypeId;
  selectedByLocation: Record<LocationTypeId, string[]>;
  onLocationTypeChange: (type: LocationTypeId) => void;
  onToggleOption: (locationType: LocationTypeId, optionId: string) => void;
};

export function ShootEnvironmentFields({
  locationType,
  selectedByLocation,
  onLocationTypeChange,
  onToggleOption,
}: ShootEnvironmentFieldsProps) {
  const activeLocation = LOCATION_TYPES.find((item) => item.id === locationType);
  const locationOptions = ENVIRONMENT_OPTIONS_BY_LOCATION[locationType];
  const selectedForLocation = selectedByLocation[locationType] ?? [];
  const totalSelected = Object.values(selectedByLocation).reduce(
    (sum, ids) => sum + ids.length,
    0,
  );

  return (
    <View style={styles.wrap}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionHeaderLeft}>
          <Text style={styles.sectionTitle}>
            4. Shoot Environment (What to expect at the location)
          </Text>
          <Text style={styles.sectionHint}>First, choose the type of location</Text>
        </View>
        <View style={styles.selectedBadge}>
          <Text style={styles.selectedBadgeText}>{totalSelected} selected</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.locationRow}
      >
        {LOCATION_TYPES.map((type) => {
          const selected = locationType === type.id;
          return (
            <Pressable
              key={type.id}
              onPress={() => onLocationTypeChange(type.id)}
              style={({ pressed }) => [
                styles.locationCard,
                selected && styles.locationCardSelected,
                pressed && styles.pressed,
              ]}
            >
              {selected ? (
                <View style={styles.locationCheck}>
                  <Ionicons name="checkmark" size={12} color="#0A0A0B" />
                </View>
              ) : null}
              <View
                style={[
                  styles.locationIconWrap,
                  selected && styles.locationIconWrapSelected,
                ]}
              >
                <Ionicons
                  name={type.icon}
                  size={24}
                  color={selected ? colors.accent : colors.textSecondary}
                />
              </View>
              <Text
                style={[
                  styles.locationLabel,
                  selected && styles.locationLabelSelected,
                ]}
              >
                {type.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {activeLocation ? (
        <View style={styles.optionsBlock}>
          <View style={styles.optionsHeader}>
            <Ionicons name={activeLocation.icon} size={18} color={colors.accent} />
            <Text style={styles.optionsTitle}>
              Options for {activeLocation.label}
            </Text>
          </View>
          <Text style={styles.optionsHint}>Select all that apply</Text>

          <View style={styles.optionList}>
            {locationOptions.map((option) => (
              <SelectableOptionRow
                key={option.id}
                option={option}
                selected={selectedForLocation.includes(option.id)}
                onToggle={() => onToggleOption(locationType, option.id)}
              />
            ))}
          </View>
        </View>
      ) : null}

      <FormInfoBanner {...SECTION_INFO.shootEnvironment} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  sectionHeaderLeft: {
    flex: 1,
    gap: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
    color: colors.textPrimary,
    lineHeight: 21,
  },
  sectionHint: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  selectedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(200, 240, 40, 0.14)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(200, 240, 40, 0.35)',
  },
  selectedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.accent,
  },
  locationRow: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  locationCard: {
    width: 88,
    minHeight: 96,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  locationCardSelected: {
    borderColor: 'rgba(200, 240, 40, 0.65)',
    backgroundColor: 'rgba(200, 240, 40, 0.1)',
  },
  locationCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  locationIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  locationIconWrapSelected: {
    backgroundColor: 'rgba(200, 240, 40, 0.16)',
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.textSecondary,
  },
  locationLabelSelected: {
    color: colors.textPrimary,
  },
  optionsBlock: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  optionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  optionsHint: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  optionList: {
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});

import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/constants/theme';
import { CREATE_STEPS } from '@/data/createOpenCallForm';

type CreateOpenCallStepperProps = {
  activeStep?: number;
};

export function CreateOpenCallStepper({
  activeStep = 0,
}: CreateOpenCallStepperProps) {
  return (
    <View style={styles.wrap}>
      {CREATE_STEPS.map((step, index) => {
        const isActive = index === activeStep;
        const isComplete = index < activeStep;
        const isReached = index <= activeStep;
        const isLast = index === CREATE_STEPS.length - 1;

        return (
          <View key={step.id} style={styles.stepItem}>
            <View style={styles.stepTop}>
              <View
                style={[
                  styles.dot,
                  isActive && styles.dotActive,
                  isComplete && styles.dotComplete,
                ]}
              >
                <Text
                  style={[
                    styles.dotText,
                    isActive && styles.dotTextActive,
                    isComplete && styles.dotTextComplete,
                  ]}
                >
                  {index + 1}
                </Text>
              </View>
              {!isLast ? (
                <View
                  style={[
                    styles.line,
                    isReached && styles.lineActive,
                  ]}
                />
              ) : null}
            </View>
            <Text
              style={[
                styles.label,
                isActive && styles.labelActive,
                isComplete && styles.labelComplete,
              ]}
              numberOfLines={2}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  stepTop: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  dotActive: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(200, 240, 40, 0.18)',
  },
  dotComplete: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  dotText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  dotTextActive: {
    color: colors.accent,
  },
  dotTextComplete: {
    color: '#0A0A0B',
  },
  line: {
    flex: 1,
    height: 2,
    marginHorizontal: 4,
    borderRadius: 1,
    backgroundColor: colors.glassBorderSoft,
    maxWidth: 36,
  },
  lineActive: {
    backgroundColor: 'rgba(200, 240, 40, 0.45)',
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    textAlign: 'center',
    color: colors.textMuted,
    lineHeight: 13,
  },
  labelActive: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  labelComplete: {
    color: colors.textSecondary,
  },
});

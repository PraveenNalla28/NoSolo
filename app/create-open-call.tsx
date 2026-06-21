import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBackground } from '@/components/AppBackground';
import { CreateOpenCallStepper } from '@/components/create/CreateOpenCallStepper';
import { FormInfoBanner } from '@/components/create/FormInfoBanner';
import { MetaChipPicker } from '@/components/create/MetaChipPicker';
import { ShootEnvironmentFields } from '@/components/create/ShootEnvironmentFields';
import { SelectableChipCard } from '@/components/create/SelectableChipCard';
import { colors, radii, shadows, spacing } from '@/constants/theme';
import {
  CREATE_NOTES_MAX,
  CREATE_TITLE_MAX,
  CREATE_STEPS,
  DANCE_STYLE_OPTIONS,
  GOOD_FIT_OPTIONS,
  HOW_WE_CREATE_OPTIONS,
  LOCATION_TYPES,
  META_CHIPS,
  REEL_GOAL_OPTIONS,
  SECTION_INFO,
  SONG_AUDIO_SUGGESTIONS,
  type LocationTypeId,
  type MetaChipOption,
} from '@/data/createOpenCallForm';

const EMPTY_ENV_BY_LOCATION: Record<LocationTypeId, string[]> = {
  home: [],
  studio: [],
  public: [],
  other: [],
};

const LAST_STEP = CREATE_STEPS.length - 1;

function toggleId(list: string[], id: string) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

function FormSection({
  title,
  subtitle,
  hint,
  selectedCount,
  children,
}: {
  title: string;
  subtitle?: string;
  hint?: string;
  selectedCount?: number;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionHeaderLeft}>
          <Text style={styles.sectionTitle}>{title}</Text>
          {subtitle ? (
            <Text style={styles.sectionSubtitle}>{subtitle}</Text>
          ) : null}
          {hint ? <Text style={styles.sectionHint}>{hint}</Text> : null}
        </View>
        {selectedCount != null ? (
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeText}>
              {selectedCount} selected
            </Text>
          </View>
        ) : null}
      </View>
      {children}
    </View>
  );
}

function NumberedSectionCard({
  number,
  title,
  subtitle,
  hint,
  selectedCount,
  children,
}: {
  number: number;
  title: string;
  subtitle?: string;
  hint?: string;
  selectedCount?: number;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.sectionCard}>
      <FormSection
        title={`${number}. ${title}${subtitle ? ` ${subtitle}` : ''}`}
        hint={hint}
        selectedCount={selectedCount}
      >
        {children}
      </FormSection>
    </View>
  );
}

export default function CreateOpenCallScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [currentStep, setCurrentStep] = useState(0);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [danceStyle, setDanceStyle] = useState('');
  const [songAudio, setSongAudio] = useState('');
  const [reelGoal, setReelGoal] = useState('');
  const [goodFit, setGoodFit] = useState<string[]>([]);
  const [howWeCreate, setHowWeCreate] = useState<string[]>([]);
  const [locationType, setLocationType] = useState<LocationTypeId>('home');
  const [envByLocation, setEnvByLocation] =
    useState<Record<LocationTypeId, string[]>>(EMPTY_ENV_BY_LOCATION);
  const [activeMetaChip, setActiveMetaChip] = useState<MetaChipOption | null>(
    null,
  );

  const totalEnvSelected = useMemo(
    () =>
      Object.values(envByLocation).reduce((sum, ids) => sum + ids.length, 0),
    [envByLocation],
  );

  const isLastStep = currentStep === LAST_STEP;
  const canContinue = currentStep === 0 ? title.trim().length > 0 : true;

  const metaValues: Record<string, string> = useMemo(
    () => ({
      'dance-style': danceStyle,
      'song-audio': songAudio,
      'reel-goal': reelGoal,
    }),
    [danceStyle, reelGoal, songAudio],
  );

  const metaPickerOptions = useMemo(() => {
    if (!activeMetaChip) return [];
    if (activeMetaChip.id === 'dance-style') return DANCE_STYLE_OPTIONS;
    if (activeMetaChip.id === 'song-audio') return SONG_AUDIO_SUGGESTIONS;
    if (activeMetaChip.id === 'reel-goal') return REEL_GOAL_OPTIONS;
    return [];
  }, [activeMetaChip]);

  const handleMetaSelect = (value: string) => {
    if (!activeMetaChip) return;
    if (activeMetaChip.id === 'dance-style') setDanceStyle(value);
    if (activeMetaChip.id === 'song-audio') setSongAudio(value);
    if (activeMetaChip.id === 'reel-goal') setReelGoal(value);
  };

  const handleEnvToggle = (loc: LocationTypeId, optionId: string) => {
    setEnvByLocation((prev) => ({
      ...prev,
      [loc]: toggleId(prev[loc] ?? [], optionId),
    }));
  };

  const buildSummary = () => {
    const locationLabel =
      LOCATION_TYPES.find((item) => item.id === locationType)?.label ??
      locationType;
    const lines = [
      `Title: ${title}`,
      danceStyle ? `Dance: ${danceStyle}` : null,
      songAudio ? `Audio: ${songAudio}` : null,
      reelGoal ? `Goal: ${reelGoal}` : null,
      goodFit.length ? `Good fit: ${goodFit.length} tags` : null,
      howWeCreate.length ? `Create style: ${howWeCreate.length} tags` : null,
      `Location: ${locationLabel}`,
      totalEnvSelected
        ? `Environment: ${totalEnvSelected} options selected`
        : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const goNext = () => {
    if (!canContinue) return;
    setCurrentStep((step) => Math.min(step + 1, LAST_STEP));
  };

  const goBack = () => {
    if (currentStep === 0) {
      router.back();
      return;
    }
    setCurrentStep((step) => Math.max(step - 1, 0));
  };

  const handlePreview = () => {
    Alert.alert('Open Call Preview', buildSummary(), [{ text: 'OK' }]);
  };

  const handlePost = () => {
    Alert.alert(
      'Posted!',
      'Your open call is ready. (Mock — backend coming soon.)',
      [{ text: 'Done', onPress: () => router.back() }],
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <FormSection title="What are we creating?">
            <View style={styles.inputCard}>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="E.g. Fun dance reel on trending song"
                placeholderTextColor={colors.textMuted}
                maxLength={CREATE_TITLE_MAX}
                multiline
                style={styles.titleInput}
              />
              <Text style={styles.counter}>
                {title.length}/{CREATE_TITLE_MAX}
              </Text>
            </View>

            <View style={styles.metaRow}>
              {META_CHIPS.map((chip) => {
                const value = metaValues[chip.id];
                const hasValue = value.length > 0;
                return (
                  <Pressable
                    key={chip.id}
                    onPress={() => setActiveMetaChip(chip)}
                    style={({ pressed }) => [
                      styles.metaChip,
                      hasValue && styles.metaChipFilled,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Ionicons
                      name={chip.icon}
                      size={15}
                      color={hasValue ? colors.accent : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.metaChipText,
                        hasValue && styles.metaChipTextFilled,
                      ]}
                      numberOfLines={1}
                    >
                      {hasValue
                        ? value
                        : `${chip.label}${chip.optional ? ' (optional)' : ''}`}
                    </Text>
                    <Ionicons
                      name="chevron-down"
                      size={14}
                      color={colors.textMuted}
                    />
                  </Pressable>
                );
              })}
            </View>
          </FormSection>
        );

      case 1:
        return (
          <FormSection
            title="Good Fit If..."
            subtitle="Who can join?"
            hint="Select all that apply"
            selectedCount={goodFit.length}
          >
            <View style={styles.gridTwo}>
              {GOOD_FIT_OPTIONS.map((option) => (
                <SelectableChipCard
                  key={option.id}
                  option={option}
                  selected={goodFit.includes(option.id)}
                  onToggle={() =>
                    setGoodFit((prev) => toggleId(prev, option.id))
                  }
                />
              ))}
            </View>
            <FormInfoBanner {...SECTION_INFO.goodFit} />
          </FormSection>
        );

      case 2:
        return (
          <FormSection
            title="How We'll Create"
            subtitle="What to expect"
            hint="Select all that apply"
            selectedCount={howWeCreate.length}
          >
            <View style={styles.gridThree}>
              {HOW_WE_CREATE_OPTIONS.map((option) => (
                <SelectableChipCard
                  key={option.id}
                  option={option}
                  columns={3}
                  selected={howWeCreate.includes(option.id)}
                  onToggle={() =>
                    setHowWeCreate((prev) => toggleId(prev, option.id))
                  }
                />
              ))}
            </View>
            <FormInfoBanner {...SECTION_INFO.howWeCreate} />
          </FormSection>
        );

      case 3:
        return (
          <View style={styles.finalStep}>
            <View style={styles.sectionCard}>
              <ShootEnvironmentFields
                locationType={locationType}
                selectedByLocation={envByLocation}
                onLocationTypeChange={setLocationType}
                onToggleOption={handleEnvToggle}
              />
            </View>

            <NumberedSectionCard
              number={5}
              title="Anything else others should know?"
              subtitle="(Optional)"
            >
              <View style={styles.inputCard}>
                <TextInput
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="E.g. Parking info, dress code, props, special instructions..."
                  placeholderTextColor={colors.textMuted}
                  maxLength={CREATE_NOTES_MAX}
                  multiline
                  style={styles.notesInput}
                />
                <Text style={styles.counter}>
                  {notes.length}/{CREATE_NOTES_MAX}
                </Text>
              </View>
            </NumberedSectionCard>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.screen}>
      <AppBackground />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + spacing.sm,
          paddingBottom: insets.bottom + (isLastStep ? 140 : 120),
          paddingHorizontal: spacing.lg,
        }}
      >
        <View style={styles.header}>
          <Pressable
            onPress={goBack}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name={currentStep === 0 ? 'close' : 'chevron-back'}
              size={22}
              color={colors.white}
            />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Create Open Call</Text>
            <Text style={styles.headerSubtitle}>
              Tell others what you&apos;re creating
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.draftButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="bookmark-outline" size={14} color={colors.accent} />
            <Text style={styles.draftText}>Save Draft</Text>
          </Pressable>
        </View>

        <View style={styles.stepperWrap}>
          <CreateOpenCallStepper activeStep={currentStep} />
        </View>

        <View style={styles.stepContent}>{renderStepContent()}</View>
      </ScrollView>

      <View
        style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}
      >
        {currentStep > 0 && !isLastStep ? (
          <Pressable
            onPress={() => setCurrentStep((step) => step - 1)}
            style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
          >
            <Ionicons name="chevron-back" size={18} color={colors.textPrimary} />
            <Text style={styles.backBtnText}>Back</Text>
          </Pressable>
        ) : null}

        {isLastStep ? (
          <>
            <Pressable
              onPress={handlePreview}
              style={({ pressed }) => [
                styles.previewBtn,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="eye-outline" size={18} color={colors.textPrimary} />
              <Text style={styles.previewBtnText}>Preview</Text>
            </Pressable>
            <Pressable
              onPress={handlePost}
              style={({ pressed }) => [
                styles.postBtn,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.postBtnText}>Post</Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            disabled={!canContinue}
            onPress={goNext}
            style={({ pressed }) => [
              styles.continueBtn,
              currentStep > 0 && styles.continueBtnWithBack,
              !canContinue && styles.continueBtnDisabled,
              pressed && canContinue && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.continueText,
                !canContinue && styles.continueTextDisabled,
              ]}
            >
              Continue
            </Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={canContinue ? '#0A0A0B' : colors.textMuted}
            />
          </Pressable>
        )}
      </View>

      <MetaChipPicker
        visible={activeMetaChip != null}
        chip={activeMetaChip}
        value={activeMetaChip ? metaValues[activeMetaChip.id] : ''}
        options={metaPickerOptions}
        onSelect={handleMetaSelect}
        onClose={() => setActiveMetaChip(null)}
        allowCustom={activeMetaChip?.id === 'song-audio'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.backgroundBaseBottom,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radii.icon,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  headerCenter: {
    flex: 1,
    paddingTop: 2,
    gap: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  draftButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  draftText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.accent,
  },
  stepperWrap: {
    marginBottom: spacing.lg,
  },
  stepContent: {
    minHeight: 320,
  },
  finalStep: {
    gap: spacing.lg,
  },
  sectionCard: {
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: spacing.lg,
  },
  section: {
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
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  sectionHint: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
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
  inputCard: {
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    padding: spacing.md,
    gap: spacing.sm,
  },
  titleInput: {
    minHeight: 88,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textPrimary,
    textAlignVertical: 'top',
  },
  notesInput: {
    minHeight: 112,
    fontSize: 15,
    lineHeight: 21,
    color: colors.textPrimary,
    textAlignVertical: 'top',
  },
  counter: {
    alignSelf: 'flex-end',
    fontSize: 12,
    fontWeight: '500',
    color: colors.textMuted,
  },
  metaRow: {
    gap: spacing.sm,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  metaChipFilled: {
    borderColor: 'rgba(200, 240, 40, 0.45)',
    backgroundColor: 'rgba(200, 240, 40, 0.1)',
  },
  metaChipText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  metaChipTextFilled: {
    color: colors.accent,
    fontWeight: '600',
  },
  gridTwo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
  },
  gridThree: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
  },
  optionList: {
    gap: spacing.sm,
  },
  footer: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: 0,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.md,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: spacing.lg,
    paddingVertical: 16,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  continueBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 16,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    ...shadows.accentGlow,
  },
  continueBtnWithBack: {
    flex: 1,
  },
  continueBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    shadowOpacity: 0,
    elevation: 0,
  },
  continueText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0A0A0B',
  },
  continueTextDisabled: {
    color: colors.textMuted,
  },
  previewBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 16,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth + 0.5,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  previewBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  postBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    ...shadows.accentGlow,
  },
  postBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0A0A0B',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});

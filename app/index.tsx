import { Href, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBackground } from '@/components/AppBackground';
import { BottomNav } from '@/components/BottomNav';
import { FilterDropdown, FilterOption } from '@/components/FilterDropdown';
import { LocationChip } from '@/components/LocationChip';
import { OpenCallCard } from '@/components/OpenCallCard';
import { CURRENT_USER_ID } from '@/constants/currentUser';
import { colors, spacing, typography } from '@/constants/theme';
import { useShowcase } from '@/context/ShowcaseContext';
import { getProfileById } from '@/data/mockProfiles';
import { mockOpenCalls } from '@/data/mockOpenCalls';

const HEADER_BLOCK = 132;
const BOTTOM_NAV_BLOCK = 108;
const VISIBLE_CARD_PORTION = 2.5;
const VISIBLE_CARD_GAPS = 2;
const SCROLL_EDGE_THRESHOLD = 24;

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { resolveShowcase } = useShowcase();
  const { height: screenHeight } = useWindowDimensions();
  const [headerHeight, setHeaderHeight] = useState(0);
  const [activeId, setActiveId] = useState(mockOpenCalls[0].id);
  const [selectedFilters, setSelectedFilters] = useState<FilterOption[]>([]);

  const listPaddingTop = insets.top + spacing.md;

  const headerBlock =
    headerHeight > 0 ? headerHeight + spacing.lg : HEADER_BLOCK;

  const cardViewportHeight =
    screenHeight -
    insets.bottom -
    BOTTOM_NAV_BLOCK -
    listPaddingTop -
    headerBlock;

  const cardHeight = Math.max(
    140,
    Math.floor(
      (cardViewportHeight - spacing.lg * VISIBLE_CARD_GAPS) /
        VISIBLE_CARD_PORTION,
    ),
  );

  const cardSlotHeight = cardHeight + spacing.lg;

  const updateActiveCard = useCallback(
    (scrollY: number, viewportHeight: number, contentHeight: number) => {
      if (headerHeight <= 0) return;

      const atTop = scrollY <= SCROLL_EDGE_THRESHOLD;
      const atBottom =
        scrollY + viewportHeight >= contentHeight - SCROLL_EDGE_THRESHOLD;

      if (atTop) {
        setActiveId((current) =>
          current === mockOpenCalls[0].id ? current : mockOpenCalls[0].id,
        );
        return;
      }

      if (atBottom) {
        const lastId = mockOpenCalls[mockOpenCalls.length - 1].id;
        setActiveId((current) => (current === lastId ? current : lastId));
        return;
      }

      const viewportCenter = scrollY + viewportHeight / 2;
      let nextActiveId = mockOpenCalls[0].id;
      let closestDistance = Number.POSITIVE_INFINITY;

      mockOpenCalls.forEach((item, index) => {
        const cardCenter =
          listPaddingTop +
          headerHeight +
          index * cardSlotHeight +
          cardHeight / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          nextActiveId = item.id;
        }
      });

      setActiveId((current) =>
        current === nextActiveId ? current : nextActiveId,
      );
    },
    [cardHeight, cardSlotHeight, headerHeight, listPaddingTop],
  );

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, layoutMeasurement, contentSize } =
        event.nativeEvent;
      updateActiveCard(
        contentOffset.y,
        layoutMeasurement.height,
        contentSize.height,
      );
    },
    [updateActiveCard],
  );

  useEffect(() => {
    if (headerHeight > 0) {
      updateActiveCard(0, screenHeight, Number.POSITIVE_INFINITY);
    }
  }, [headerHeight, screenHeight, updateActiveCard]);

  return (
    <View style={styles.screen}>
      <AppBackground />

      <FlatList
        data={mockOpenCalls}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const hostProfile = getProfileById(item.host.id);
          const showcase = hostProfile
            ? resolveShowcase(hostProfile.id, hostProfile.showcase)
            : null;

          return (
            <Pressable
              onPress={() =>
                router.push(`/open-call/${item.id}` as Href)
              }
              style={[styles.cardSlot, { height: cardSlotHeight }]}
            >
              {showcase ? (
                <OpenCallCard
                  openCall={item}
                  showcase={showcase}
                  height={cardHeight}
                  isActive={item.id === activeId}
                />
              ) : null}
            </Pressable>
          );
        }}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: listPaddingTop,
            paddingBottom: insets.bottom + 120,
          },
        ]}
        ListHeaderComponent={
          <View
            style={styles.headerBlock}
            onLayout={(event) => {
              setHeaderHeight(event.nativeEvent.layout.height);
            }}
          >
            <View style={styles.headerTop}>
              <View style={styles.headerLeft}>
                <Text style={styles.logo}>NoSolo</Text>
                <Text style={styles.subtitle}>
                  create something amazing together
                </Text>
              </View>
              <LocationChip city="Hyderabad" />
            </View>

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Open calls</Text>
              <FilterDropdown
                selected={selectedFilters}
                onChange={setSelectedFilters}
              />
            </View>
          </View>
        }
      />

      <BottomNav
        activeTab="home"
        onTabPress={(tab) => {
          if (tab === 'create') {
            router.push('/create-open-call' as Href);
            return;
          }
          if (tab === 'profile') {
            router.push(`/profile/${CURRENT_USER_ID}` as Href);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.backgroundBaseBottom,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
  },
  cardSlot: {
    justifyContent: 'center',
    overflow: 'visible',
  },
  headerBlock: {
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headerLeft: {
    flex: 1,
    gap: spacing.xs,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: colors.textPrimary,
  },
  logo: {
    ...typography.logo,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
});

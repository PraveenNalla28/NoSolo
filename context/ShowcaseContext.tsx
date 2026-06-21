import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CURRENT_USER_ID } from '@/constants/currentUser';
import type { ShowcaseMedia } from '@/types/showcase';

type ShowcaseContextValue = {
  resolveShowcase: (userId: string, fallback: ShowcaseMedia) => ShowcaseMedia;
  setOwnShowcase: (showcase: ShowcaseMedia) => void;
};

const ShowcaseContext = createContext<ShowcaseContextValue | null>(null);

export function ShowcaseProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, ShowcaseMedia>>({});

  const resolveShowcase = useCallback(
    (userId: string, fallback: ShowcaseMedia) =>
      overrides[userId] ?? fallback,
    [overrides],
  );

  const setOwnShowcase = useCallback((showcase: ShowcaseMedia) => {
    setOverrides((prev) => ({ ...prev, [CURRENT_USER_ID]: showcase }));
  }, []);

  const value = useMemo(
    () => ({ resolveShowcase, setOwnShowcase }),
    [resolveShowcase, setOwnShowcase],
  );

  return (
    <ShowcaseContext.Provider value={value}>{children}</ShowcaseContext.Provider>
  );
}

export function useShowcase() {
  const ctx = useContext(ShowcaseContext);
  if (!ctx) {
    throw new Error('useShowcase must be used within ShowcaseProvider');
  }
  return ctx;
}

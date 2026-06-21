import { useEffect, useState } from 'react';
import {
  detectReferencePlatform,
  fetchReferenceMetadata,
  ReferenceMetadata,
} from '@/utils/referenceLink';

export function useReferenceMetadata(url: string) {
  const [metadata, setMetadata] = useState<ReferenceMetadata | null>(null);
  const [loading, setLoading] = useState(true);

  const platform = detectReferencePlatform(url);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchReferenceMetadata(url, platform).then((result) => {
      if (!cancelled) {
        setMetadata(result);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [url, platform]);

  return { metadata, loading, platform };
}

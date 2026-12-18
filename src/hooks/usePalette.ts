import { useEffect, useState } from 'react';
import { STORAGE_KEYS } from '@/lib/constants';

type Palette = 'pink' | 'blue';

function readActivePalette(): Palette {
  return document.documentElement.dataset.palette === 'blue' ? 'blue' : 'pink';
}

export function usePalette() {
  const [palette, setPalette] = useState<Palette>('pink');

  useEffect(() => {
    setPalette(readActivePalette());
  }, []);

  function togglePalette() {
    const next: Palette = palette === 'blue' ? 'pink' : 'blue';
    document.documentElement.dataset.palette = next;

    try {
      localStorage.setItem(STORAGE_KEYS.palette, next);
    } catch {
      // Private mode: the choice simply won't persist.
    }

    setPalette(next);
  }

  return { palette, togglePalette };
}

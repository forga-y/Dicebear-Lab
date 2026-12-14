import { useCallback, useState } from 'react';

const TIP_PREFIX = 'dicebear_atelier_tip_dismissed_';

export function useDismissibleTip(tipId: string) {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(`${TIP_PREFIX}${tipId}`) === '1';
    } catch {
      return false;
    }
  });

  const dismiss = useCallback(() => {
    setDismissed(true);
    try {
      localStorage.setItem(`${TIP_PREFIX}${tipId}`, '1');
    } catch {
      // Ignore storage failures
    }
  }, [tipId]);

  const restore = useCallback(() => {
    setDismissed(false);
    try {
      localStorage.removeItem(`${TIP_PREFIX}${tipId}`);
    } catch {
      // Ignore storage failures
    }
  }, [tipId]);

  return { dismissed, dismiss, restore };
}

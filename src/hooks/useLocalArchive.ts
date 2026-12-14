import { useCallback, useEffect, useState } from 'react';
import { PRODUCT_SUITE_PRESETS } from '../data/productSuitePresets';
import type { AvatarRenderState, SavedAvatarWork } from '../types/avatar';

const STORAGE_KEY = 'dicebear_atelier_archive_v1';
const SUITE_SEEDED_KEY = 'dicebear_atelier_suite_v1_seeded';

function getInitialWorks(): SavedAvatarWork[] {
  let existing: SavedAvatarWork[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed.filter(
          (item): item is SavedAvatarWork =>
            Boolean(item && typeof item.id === 'string' && item.state?.styleId && item.state?.core)
        );
      }
    }
  } catch {
    existing = [];
  }

  let alreadySeeded = false;
  try {
    alreadySeeded = localStorage.getItem(SUITE_SEEDED_KEY) === '1';
  } catch {
    alreadySeeded = false;
  }

  if (!alreadySeeded) {
    const suiteWorks: SavedAvatarWork[] = PRODUCT_SUITE_PRESETS.map((preset) => ({
      ...structuredClone(preset),
      isOfficialSuite: true,
    }));
    const existingIds = new Set(existing.map((item) => item.id));
    const merged = [
      ...existing,
      ...suiteWorks.filter((item) => !existingIds.has(item.id)),
    ];
    try {
      localStorage.setItem(SUITE_SEEDED_KEY, '1');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota errors gracefully
    }
    return merged;
  }

  return existing;
}

export function useLocalArchive() {
  const [works, setWorks] = useState<SavedAvatarWork[]>(getInitialWorks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(works));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [works]);

  const saveWork = useCallback((title: string, state: AvatarRenderState): SavedAvatarWork => {
    const newWork: SavedAvatarWork = {
      id: `work_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: title.trim() || state.core.seed || '未命名作品',
      createdAt: new Date().toISOString(),
      state: structuredClone(state),
    };
    setWorks((prev) => [newWork, ...prev]);
    return newWork;
  }, []);

  const removeWork = useCallback((id: string) => {
    setWorks((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const restoreOfficialSuite = useCallback(() => {
    const suiteWorks: SavedAvatarWork[] = PRODUCT_SUITE_PRESETS.map((preset) => ({
      ...structuredClone(preset),
      isOfficialSuite: true,
    }));
    setWorks((prev) => {
      const customOnly = prev.filter((item) => !item.id.startsWith('suite_'));
      return [...customOnly, ...suiteWorks];
    });
  }, []);

  const clearCustomWorks = useCallback(() => {
    setWorks((prev) => prev.filter((item) => item.isOfficialSuite));
  }, []);

  return {
    works,
    saveWork,
    removeWork,
    restoreOfficialSuite,
    clearCustomWorks,
  };
}

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { CHARACTER_STYLES, CURATED_STYLE_MAP, POETIC_SEEDS } from '../data/stylesCatalog';
import { isCharacterStyleId, type AvatarRenderState, type DiceBearStyleId } from '../types/avatar';
import type { AppPage, AppRoute } from '../types/navigation';

interface RouterContextValue {
  route: AppRoute;
  activeStudioState: AvatarRenderState;
  setActiveStudioState: React.Dispatch<React.SetStateAction<AvatarRenderState>>;
  activeCharacterState: AvatarRenderState;
  setActiveCharacterState: React.Dispatch<React.SetStateAction<AvatarRenderState>>;
  characterLockedTraits: string[];
  toggleCharacterLock: (traitKey: string) => void;
  setCharacterLock: (traitKey: string, locked: boolean) => void;
  clearCharacterLocks: () => void;
  navigate: (next: AppRoute) => void;
  openStyleMonograph: (styleId: DiceBearStyleId, seed?: string) => void;
  openInStudio: (styleId: DiceBearStyleId, seed?: string, presetState?: AvatarRenderState) => void;
  openInCharacterStudio: (
    styleId?: DiceBearStyleId,
    seed?: string,
    presetState?: AvatarRenderState
  ) => void;
  inspireCharacter: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function createInitialStudioState(
  styleId: DiceBearStyleId = 'lorelei',
  seed?: string
): AvatarRenderState {
  const entry = CURATED_STYLE_MAP[styleId] ?? CURATED_STYLE_MAP.lorelei;
  return {
    styleId: entry.id,
    core: {
      seed: seed || entry.recommendedSeeds[0] || 'Matisse-Blue',
      flip: false,
      rotate: 0,
      scale: 100,
      radius: 0,
      translateX: 0,
      translateY: 0,
      backgroundColor: [entry.featuredBackground],
      backgroundType: ['solid'],
      backgroundRotation: 0,
    },
    traits: {},
  };
}

export function createInitialCharacterState(
  styleId: DiceBearStyleId = 'characterPortrait',
  seed?: string
): AvatarRenderState {
  const safeId = isCharacterStyleId(styleId) ? styleId : 'characterPortrait';
  const entry = CURATED_STYLE_MAP[safeId] ?? CURATED_STYLE_MAP.characterPortrait;
  return {
    styleId: entry.id,
    core: {
      seed: seed || entry.recommendedSeeds[0] || 'Studio-Muse',
      flip: false,
      rotate: 0,
      scale: 100,
      radius: 16,
      translateX: 0,
      translateY: 0,
      backgroundColor: [entry.featuredBackground],
      backgroundType: ['solid'],
      backgroundRotation: 0,
    },
    traits: {},
  };
}

function parseHashRoute(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { page: 'gallery' };

  const [pathPart, queryPart] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart ?? '');
  const seed = params.get('seed') ?? undefined;

  const first = segments[0] as AppPage | undefined;
  const second = segments[1] as DiceBearStyleId | undefined;
  const validStyle = second && second in CURATED_STYLE_MAP ? second : undefined;

  if (first === 'character') {
    const charStyle = validStyle && isCharacterStyleId(validStyle) ? validStyle : 'characterPortrait';
    return { page: 'character', styleId: charStyle, seed };
  }
  if (first === 'studio') {
    if (validStyle && isCharacterStyleId(validStyle)) {
      return { page: 'character', styleId: validStyle, seed };
    }
    return { page: 'studio', styleId: validStyle ?? 'lorelei', seed };
  }
  if (first === 'monograph' && validStyle) {
    return { page: 'monograph', styleId: validStyle, seed };
  }
  if (first === 'architecture') {
    return { page: 'architecture' };
  }
  if (first === 'archive') {
    return { page: 'archive' };
  }
  return { page: 'gallery' };
}

function serializeHashRoute(route: AppRoute): string {
  const query = route.seed ? `?seed=${encodeURIComponent(route.seed)}` : '';
  switch (route.page) {
    case 'character':
      return `#/character/${route.styleId ?? 'characterPortrait'}${query}`;
    case 'studio':
      return `#/studio/${route.styleId ?? 'lorelei'}${query}`;
    case 'monograph':
      return `#/monograph/${route.styleId ?? 'lorelei'}${query}`;
    case 'architecture':
      return '#/architecture';
    case 'archive':
      return '#/archive';
    case 'gallery':
    default:
      return '#/';
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [activeStudioState, setActiveStudioState] = useState<AvatarRenderState>(() =>
    createInitialStudioState(
      route.styleId && !isCharacterStyleId(route.styleId) ? route.styleId : 'lorelei',
      route.page === 'studio' ? route.seed : undefined
    )
  );
  const [activeCharacterState, setActiveCharacterState] = useState<AvatarRenderState>(() =>
    createInitialCharacterState(
      route.styleId && isCharacterStyleId(route.styleId) ? route.styleId : 'characterPortrait',
      route.page === 'character' ? route.seed : undefined
    )
  );
  const [characterLockedTraits, setCharacterLockedTraits] = useState<string[]>([]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
      if (next.page === 'studio' && next.styleId && !isCharacterStyleId(next.styleId)) {
        setActiveStudioState((prev) =>
          prev.styleId === next.styleId && !next.seed
            ? prev
            : createInitialStudioState(next.styleId!, next.seed)
        );
      }
      if (next.page === 'character' && next.styleId && isCharacterStyleId(next.styleId)) {
        setActiveCharacterState((prev) =>
          prev.styleId === next.styleId && !next.seed
            ? prev
            : createInitialCharacterState(next.styleId!, next.seed)
        );
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.location.hash = serializeHashRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleCharacterLock = useCallback((traitKey: string) => {
    setCharacterLockedTraits((prev) =>
      prev.includes(traitKey) ? prev.filter((k) => k !== traitKey) : [...prev, traitKey]
    );
  }, []);

  const setCharacterLock = useCallback((traitKey: string, locked: boolean) => {
    setCharacterLockedTraits((prev) => {
      const has = prev.includes(traitKey);
      if (locked && !has) return [...prev, traitKey];
      if (!locked && has) return prev.filter((k) => k !== traitKey);
      return prev;
    });
  }, []);

  const clearCharacterLocks = useCallback(() => {
    setCharacterLockedTraits([]);
  }, []);

  const openStyleMonograph = useCallback(
    (styleId: DiceBearStyleId, seed?: string) => {
      navigate({ page: 'monograph', styleId, seed });
    },
    [navigate]
  );

  const openInCharacterStudio = useCallback(
    (
      styleId: DiceBearStyleId = 'characterPortrait',
      seed?: string,
      presetState?: AvatarRenderState
    ) => {
      const targetId = isCharacterStyleId(styleId) ? styleId : 'characterPortrait';
      setCharacterLockedTraits([]);
      if (presetState) {
        setActiveCharacterState(structuredClone(presetState));
      } else {
        setActiveCharacterState(createInitialCharacterState(targetId, seed));
      }
      navigate({ page: 'character', styleId: targetId, seed });
    },
    [navigate]
  );

  const inspireCharacter = useCallback(() => {
    const characterStyles = CHARACTER_STYLES;
    const randomStyle =
      characterStyles[Math.floor(Math.random() * characterStyles.length)] ??
      CURATED_STYLE_MAP.characterPortrait;
    const baseSeed =
      randomStyle.recommendedSeeds[
        Math.floor(Math.random() * randomStyle.recommendedSeeds.length)
      ] ??
      POETIC_SEEDS[Math.floor(Math.random() * POETIC_SEEDS.length)] ??
      'Atelier';
    const nextSeed = `${baseSeed}-${Math.floor(Math.random() * 900 + 100)}`;
    const bgChoices = ['f8f7f4', 'dbeafe', 'f5f1e8', 'e8ece6', 'e0e7ff'];
    const bg = bgChoices[Math.floor(Math.random() * bgChoices.length)] ?? randomStyle.featuredBackground;

    setCharacterLockedTraits([]);
    setActiveCharacterState({
      styleId: randomStyle.id,
      core: {
        seed: nextSeed,
        flip: false,
        rotate: 0,
        scale: 100,
        radius: 16,
        translateX: 0,
        translateY: 0,
        backgroundColor: [bg],
        backgroundType: ['solid'],
        backgroundRotation: 0,
      },
      traits: {},
    });
    navigate({ page: 'character', styleId: randomStyle.id, seed: nextSeed });
  }, [navigate]);

  const openInStudio = useCallback(
    (styleId: DiceBearStyleId, seed?: string, presetState?: AvatarRenderState) => {
      if (isCharacterStyleId(styleId)) {
        openInCharacterStudio(styleId, seed, presetState);
        return;
      }
      if (presetState) {
        setActiveStudioState(structuredClone(presetState));
      } else {
        setActiveStudioState(createInitialStudioState(styleId, seed));
      }
      navigate({ page: 'studio', styleId, seed });
    },
    [navigate, openInCharacterStudio]
  );

  return (
    <RouterContext.Provider
      value={{
        route,
        activeStudioState,
        setActiveStudioState,
        activeCharacterState,
        setActiveCharacterState,
        characterLockedTraits,
        toggleCharacterLock,
        setCharacterLock,
        clearCharacterLocks,
        navigate,
        openStyleMonograph,
        openInStudio,
        openInCharacterStudio,
        inspireCharacter,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useAppRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useAppRouter must be used inside RouterProvider');
  }
  return ctx;
}

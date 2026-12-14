'use client';

import { useCallback, useState } from 'react';
import { DEFAULT_CONFIG, STORAGE_KEY } from '@/data/mockData';
import { ThemeConfig } from '@/types/theme';

const MAX_HISTORY = 35;

interface HistoryState {
  history: ThemeConfig[];
  index: number;
}

function loadInitialState(): HistoryState {
  const fallback: HistoryState = { history: [DEFAULT_CONFIG], index: 0 };

  if (typeof window === 'undefined') return fallback;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return fallback;

    const parsed = JSON.parse(saved) as ThemeConfig;
    if (parsed?.general && parsed?.sectionOrder) {
      return { history: [parsed], index: 0 };
    }
  } catch {
    // ignore broken / unreadable storage
  }

  return fallback;
}

export function useThemeHistory() {
  // read the saved theme during the first render so a reload doesn't flash
  // the default theme
  const [state, setState] = useState<HistoryState>(loadInitialState);

  const config = state.history[state.index];
  const canUndo = state.index > 0;
  const canRedo = state.index < state.history.length - 1;

  const updateConfig = useCallback(
    (updater: ThemeConfig | ((prev: ThemeConfig) => ThemeConfig)) => {
      setState(({ history, index }) => {
        const current = history[index];
        const next = typeof updater === 'function' ? updater(current) : updater;
        const trimmed = [...history.slice(0, index + 1), next].slice(-MAX_HISTORY);

        return { history: trimmed, index: trimmed.length - 1 };
      });
    },
    []
  );

  const undo = useCallback(() => {
    setState((prev) =>
      prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev
    );
  }, []);

  const redo = useCallback(() => {
    setState((prev) =>
      prev.index < prev.history.length - 1
        ? { ...prev, index: prev.index + 1 }
        : prev
    );
  }, []);

  const saveToStorage = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  const resetConfig = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ history: [DEFAULT_CONFIG], index: 0 });
  }, []);

  return {
    config,
    updateConfig,
    undo,
    redo,
    canUndo,
    canRedo,
    saveToStorage,
    resetConfig,
  };
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CONFIG, STORAGE_KEY } from '../data/mockData';
import { ThemeConfig } from '../types/theme';

const MAX_HISTORY = 35;

export function useThemeHistory() {
  const [history, setHistory] = useState<ThemeConfig[]>([DEFAULT_CONFIG]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as ThemeConfig;
      if (parsed?.general && parsed?.sectionOrder) {
        setHistory([parsed]);
        setIndex(0);
      }
    } catch {
      
    }
  }, []);

  const config = history[index];
  const canUndo = index > 0;
  const canRedo = index < history.length - 1;

  const updateConfig = useCallback(
    (updater: ThemeConfig | ((prev: ThemeConfig) => ThemeConfig)) => {
      setHistory((prev) => {
        const current = prev[index];
        const next = typeof updater === 'function' ? updater(current) : updater;
        const sliced = prev.slice(0, index + 1);
        const updated = [...sliced, next].slice(-MAX_HISTORY);
        setIndex(updated.length - 1);
        return updated;
      });
    },
    [index]
  );

  const undo = useCallback(() => {
    if (canUndo) setIndex((i) => i - 1);
  }, [canUndo]);

  const redo = useCallback(() => {
    if (canRedo) setIndex((i) => i + 1);
  }, [canRedo]);

  const saveToStorage = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  const resetConfig = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([DEFAULT_CONFIG]);
    setIndex(0);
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
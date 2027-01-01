import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_SETTINGS, DEFAULT_STATS, type Settings, type Stats } from '../types';

interface SettingsContextValue {
  settings: Settings;
  setSettings: (next: Settings | ((prev: Settings) => Settings)) => void;
  stats: Stats;
  setStats: (next: Stats | ((prev: Stats) => Stats)) => void;
  resetStats: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<Settings>('relacione:settings', DEFAULT_SETTINGS);
  const [stats, setStats, resetStats] = useLocalStorage<Stats>('relacione:stats', DEFAULT_STATS);

  return (
    <SettingsContext.Provider value={{ settings, setSettings, stats, setStats, resetStats }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings deve ser usado dentro de SettingsProvider');
  return ctx;
}

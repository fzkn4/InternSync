import { useState, useEffect } from 'react';
import type { LogEntry } from '../types';

const STORAGE_KEY = 'ojt_entries_v1';

export function useEntries() {
  const [entries, setEntries] = useState<LogEntry[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to parse entries from local storage', e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry: Omit<LogEntry, 'id' | 'createdAt'>) => {
    const newEntry: LogEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  return { entries, addEntry, deleteEntry };
}

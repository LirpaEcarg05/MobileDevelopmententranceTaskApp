import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Person } from '../types';

const CACHE_KEY = 'swapi_people_cache';

interface PeopleState {
  people: Person[];
  loading: boolean;
  error: string | null;
  isOffline: boolean;
  fetchPeople: () => Promise<void>;
}

export const usePeopleStore = create<PeopleState>((set) => ({
  people: [],
  loading: false,
  error: null,
  isOffline: false,

  fetchPeople: async () => {
    set({ loading: true, error: null, isOffline: false });

    try {
      const response = await fetch('https://swapi.info/api/people');

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data: Person[] = await response.json();

      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));

      set({ people: data, loading: false });
    } catch (err) {
      try {
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed: Person[] = JSON.parse(cached);
          set({
            people: parsed,
            loading: false,
            error: null,
            isOffline: true,
          });
        } else {
          set({
            loading: false,
            error: err instanceof Error ? err.message : 'Failed to fetch data',
          });
        }
      } catch {
        set({
          loading: false,
          error: err instanceof Error ? err.message : 'Failed to fetch data',
        });
      }
    }
  },
}));

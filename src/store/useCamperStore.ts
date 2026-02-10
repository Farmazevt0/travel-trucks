import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Camper, FilterState } from '../types/campers';

interface CamperStore {
  items: Camper[];
  favorites: string[];
  filters: FilterState;
  page: number;
  isLoading: boolean;
  error: string | null;

  // Методы
  setItems: (newItems: Camper[], append: boolean) => void;
  toggleFavorite: (id: string) => void;
  setFilters: (newFilters: Partial<FilterState>) => void;
  setPage: (page: number) => void;
  resetSearch: () => void;
  setError: (error: string | null) => void;
  setLoading: (status: boolean) => void;
}

export const useCamperStore = create<CamperStore>()(
  persist(
    (set) => ({
      items: [],
      favorites: [],
      page: 1,
      isLoading: false,
      error: null,
      filters: {
        location: '',
        form: '',
        features: [],
      },

      setItems: (newItems, append) =>
        set((state) => ({
          items: append ? [...state.items, ...newItems] : newItems,
        })),

      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((favId) => favId !== id)
            : [...state.favorites, id],
        })),

      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
          page: 1, // Сбрасываем страницу при изменении фильтров
        })),

      setPage: (page) => set({ page }),

      resetSearch: () => set({ items: [], page: 1, error: null }),

      setLoading: (status) => set({ isLoading: status }),

      setError: (error) => set({ error }),
    }),
    {
      name: 'travel-trucks-storage',
      // Сохраняем ТОЛЬКО избранное, чтобы не кэшировать старые данные поиска
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
);
import { PlantScan, PlantStore } from '@/types/plant';
import { create } from 'zustand';
import { useAuthStore } from './authStore';

export const usePlantStore = create<PlantStore>((set, get) => ({
  scans: [],
  currentScan: null,
  loading: false,

  addScan: async (scan: PlantScan) => {
    const { user } = useAuthStore.getState();
    if (!user) return;
    // Add to local state only
    set((state: PlantStore) => ({ 
      scans: [scan, ...state.scans] 
    }));
  },

  updateScan: async (id: string, data: Partial<PlantScan>) => {
    const { user } = useAuthStore.getState();
    if (!user) return;
    // Update local state only
    set((state: PlantStore) => ({
      scans: state.scans.map((scan: PlantScan) => 
        scan.id === id ? { ...scan, ...data } : scan
      ),
      currentScan: state.currentScan?.id === id 
        ? { ...state.currentScan, ...data } 
        : state.currentScan
    }));
  },

  setCurrentScan: (scan: PlantScan | null) => set({ currentScan: scan }),
  clearCurrentScan: () => set({ currentScan: null }),

  loadScans: async () => {
    // No-op for local-only
    set({ loading: false });
  },

  clearScans: async () => {
    set({ scans: [] });
  },
}));
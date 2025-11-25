export interface PlantScan {
    id: string;
    imageUri: string;
    timestamp: number;
    plantName?: string;
    condition?: string;
    advice?: string;
    isProcessing?: boolean;
    error?: string;
  }
  
  export interface PlantStore {
    scans: PlantScan[];
    currentScan: PlantScan | null;
    loading: boolean;
    addScan: (scan: PlantScan) => Promise<void>;
    updateScan: (id: string, data: Partial<PlantScan>) => Promise<void>;
    setCurrentScan: (scan: PlantScan | null) => void;
    clearCurrentScan: () => void;
    loadScans: () => Promise<void>;
    clearScans: () => Promise<void>;
  }
import { create } from "zustand";

interface ProductUiState {
  isFilterDrawerOpen: boolean;
  setFilterDrawerOpen: (open: boolean) => void;
}

export const useProductUiStore = create<ProductUiState>((set) => ({
  isFilterDrawerOpen: false,
  setFilterDrawerOpen: (open) => set({ isFilterDrawerOpen: open }),
}));

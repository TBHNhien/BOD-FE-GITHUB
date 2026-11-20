import { create } from "zustand";

interface PartnerUiState {
  isFilterDrawerOpen: boolean;
  setFilterDrawerOpen: (open: boolean) => void;
}

export const usePartnerUiStore = create<PartnerUiState>((set) => ({
  isFilterDrawerOpen: false,
  setFilterDrawerOpen: (open) => set({ isFilterDrawerOpen: open }),
}));

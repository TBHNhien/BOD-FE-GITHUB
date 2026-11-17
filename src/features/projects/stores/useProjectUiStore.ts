import { create } from "zustand";

interface ProjectUiState {
  isFilterDrawerOpen: boolean;
  setFilterDrawerOpen: (open: boolean) => void;
}

export const useProjectUiStore = create<ProjectUiState>((set) => ({
  isFilterDrawerOpen: false,
  setFilterDrawerOpen: (open) => set({ isFilterDrawerOpen: open }),
}));

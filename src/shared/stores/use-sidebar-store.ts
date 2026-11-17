import { create } from "zustand";

interface SidebarUiState {
  collapsed: boolean;
  hidden: boolean;
  peeking: boolean;
  toggleCollapsed: () => void;
  setCollapsed: (next: boolean) => void;
  hideSidebar: () => void;
  showSidebar: () => void;
  setPeeking: (next: boolean) => void;
}

export const useSidebarStore = create<SidebarUiState>((set) => ({
  collapsed: false,
  hidden: false,
  peeking: false,
  toggleCollapsed: () =>
    set((state) => {
      if (state.hidden) {
        return { hidden: false, peeking: false };
      }
      return { collapsed: !state.collapsed };
    }),
  setCollapsed: (next) => set({ collapsed: next }),
  hideSidebar: () => set({ hidden: true, peeking: false }),
  showSidebar: () => set({ hidden: false, peeking: false }),
  setPeeking: (next) => set({ peeking: next }),
}));

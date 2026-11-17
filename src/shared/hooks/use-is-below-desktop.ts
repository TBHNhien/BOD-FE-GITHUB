"use client";

import { useEffect, useState } from "react";

const DESKTOP_BREAKPOINT = 1024;

export const useIsBelowDesktop = (): boolean => {
  const [belowDesktop, setBelowDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${DESKTOP_BREAKPOINT - 1}px)`);
    const update = () => setBelowDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return belowDesktop;
};

"use client";

import React, { useEffect } from "react";
import { ThemeDirection, ThemeAnimation } from "../types";
import { createThemeStyles } from "./themeStyles";

interface ThemeTransitionProps {
  animation: ThemeAnimation;
  direction?: ThemeDirection;
  duration: number;
}

export const ThemeTransition: React.FC<ThemeTransitionProps> = ({ animation, direction = "left", duration }) => {
  if (!Number.isFinite(duration) || duration < 0) {
    throw new RangeError("duration must be a finite, non-negative number of milliseconds.");
  }

  useEffect(() => {
    const styleId = "react-theme-transitions-styles";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement;

    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = createThemeStyles(duration);
    document.documentElement.setAttribute("data-theme-animation", animation);
    document.documentElement.setAttribute("data-theme-direction", direction);
  }, [animation, direction, duration]);

  return null;
};
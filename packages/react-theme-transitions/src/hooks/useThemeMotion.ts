"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { ThemeAnimation, ThemeMotionOptions, ThemeMotionResult } from "../types";
import { ThemeTransition } from "../components/ThemeTransition";

export function useThemeMotion(options: ThemeMotionOptions = {}): ThemeMotionResult & { TransitionComponent: React.ReactElement } {
  const {
    storageKey = "theme",
    disableTransitionAPI = false,
    defaultTheme = "dark",
  } = options;

  const resolveSystemTheme = useCallback(() => {
    return typeof window !== "undefined"
      && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }, []);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (defaultTheme === "system") {
      return typeof window !== "undefined" ? resolveSystemTheme() : false;
    }
    return defaultTheme === "dark";
  });

  // Initialize theme
  useEffect(() => {
    let initial = defaultTheme === "system"
      ? resolveSystemTheme()
      : defaultTheme === "dark";
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored === "light" || stored === "dark") {
        initial = stored === "dark";
      }
    } catch {
      // Storage can be unavailable in private mode or restricted contexts.
    }

    setIsDarkMode(initial);
    document.documentElement.classList.toggle("dark", initial);

    const handleStorage = (event: StorageEvent) => {
      if (event.storageArea !== window.localStorage || event.key !== storageKey) {
        return;
      }
      if (event.newValue !== "light"
        && event.newValue !== "dark"
        && event.newValue !== null) {
        return;
      }
      const nextIsDark = event.newValue === "dark"
        || (event.newValue === null
          && (defaultTheme === "system"
            ? resolveSystemTheme()
            : defaultTheme === "dark"));
      setIsDarkMode(nextIsDark);
      document.documentElement.classList.toggle("dark", nextIsDark);
    };

    window.addEventListener("storage", handleStorage);

    const mediaQuery = defaultTheme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;
    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(storageKey) === "light"
          || window.localStorage.getItem(storageKey) === "dark") {
          return;
        }
      } catch {
        return;
      }
      setIsDarkMode(event.matches);
      document.documentElement.classList.toggle("dark", event.matches);
    };
    mediaQuery?.addEventListener("change", handleSystemChange);

    return () => {
      window.removeEventListener("storage", handleStorage);
      mediaQuery?.removeEventListener("change", handleSystemChange);
    };
  }, [storageKey, defaultTheme, resolveSystemTheme]);

  const updateTheme = useCallback((newTheme: "light" | "dark") => {
    const isDark = newTheme === "dark";
    
    const applyTheme = () => {
      setIsDarkMode(isDark);
      try {
        window.localStorage.setItem(storageKey, newTheme);
      } catch {
        // Theme switching should still work when storage is unavailable.
      }
      document.documentElement.classList.toggle("dark", isDark);
    };

    // Check for prefers-reduced-motion
    const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      !disableTransitionAPI &&
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      !prefersReducedMotion
    ) {
      const transitionDocument = document as Document & {
        startViewTransition?: (callback: () => void) => unknown;
      };
      if (typeof transitionDocument.startViewTransition === "function") {
        transitionDocument.startViewTransition(() => {
          applyTheme();
        });
      } else {
        applyTheme();
      }
    } else {
      applyTheme();
    }
  }, [disableTransitionAPI, storageKey]);

  const toggleTheme = useCallback(() => {
    updateTheme(isDarkMode ? "light" : "dark");
  }, [isDarkMode, updateTheme]);

  const setTheme = useCallback((theme: "light" | "dark") => {
    updateTheme(theme);
  }, [updateTheme]);

  // Compose the default transitions
  const TransitionComponent = useMemo(() => {
    const currentAnimation = options.animation ?? "spotlight-reveal";
    const defaultDurations: Record<ThemeAnimation, number> = {
      "spotlight-reveal": 1200,
      "wave": 1500,
      "shutter-split": 1000,
      "curtain-reveal": 1000,
      "slide": 800,
      "neon-pulse": 800,
    };
    const currentDuration = options.duration ?? defaultDurations[currentAnimation];
    return React.createElement(ThemeTransition, {
      animation: currentAnimation,
      direction: options.direction,
      duration: currentDuration,
    });
  }, [options.animation, options.direction, options.duration]);

  return {
    toggleTheme,
    isDarkMode,
    setTheme,
    TransitionComponent,
  };
}

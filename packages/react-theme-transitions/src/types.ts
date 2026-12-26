export type ThemeAnimation =
  | "curtain-reveal"
  | "slide"
  | "wave"
  | "shutter-split"
  | "neon-pulse"
  | "spotlight-reveal";

export type ThemeDirection = "up" | "down" | "left" | "right";
export type ThemeMode = "light" | "dark" | "system";

export interface ThemeMotionOptions {
  animation?: ThemeAnimation;
  direction?: ThemeDirection;
  duration?: number;
  storageKey?: string;
  disableTransitionAPI?: boolean;
  defaultTheme?: ThemeMode;
}

export interface ThemeMotionResult {
  toggleTheme: () => void;
  isDarkMode: boolean;
  setTheme: (theme: "light" | "dark") => void;
}

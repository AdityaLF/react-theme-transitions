import { act, render, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useThemeMotion } from "./hooks/useThemeMotion";

describe("useThemeMotion", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
    document.getElementById("react-theme-transitions-styles")?.remove();
    document.documentElement.removeAttribute("data-theme-animation");
    vi.restoreAllMocks();
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: false,
        media: "",
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it("restores a saved light theme", async () => {
    localStorage.setItem("theme", "light");
    const { result } = renderHook(() => useThemeMotion());

    await waitFor(() => expect(result.current.isDarkMode).toBe(false));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("uses and follows the system theme by default", async () => {
    let systemChangeListener: ((event: MediaQueryListEvent) => void) | undefined;
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-color-scheme: dark)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn((event: string, listener: (event: MediaQueryListEvent) => void) => {
          if (event === "change") systemChangeListener = listener;
        }),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    const { result } = renderHook(() =>
      useThemeMotion({ defaultTheme: "system" }),
    );

    await waitFor(() => expect(result.current.isDarkMode).toBe(true));
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    act(() => {
      systemChangeListener?.({ matches: false } as MediaQueryListEvent);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("toggles theme and persists it", () => {
    const { result } = renderHook(() =>
      useThemeMotion({ disableTransitionAPI: true, defaultTheme: "light" }),
    );

    act(() => result.current.toggleTheme());

    expect(result.current.isDarkMode).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("uses View Transition API when available", () => {
    const startViewTransition = vi.fn((callback: () => void) => callback());
    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: startViewTransition,
    });

    const { result } = renderHook(() =>
      useThemeMotion({ disableTransitionAPI: false }),
    );
    act(() => result.current.toggleTheme());

    expect(startViewTransition).toHaveBeenCalledOnce();
  });

  it("uses each animation's default duration", async () => {
    const { result } = renderHook(() =>
      useThemeMotion({ animation: "wave" }),
    );
    render(result.current.TransitionComponent);

    await waitFor(() => {
      expect(document.getElementById("react-theme-transitions-styles")?.textContent)
        .toContain("--theme-transition-duration: 1500ms");
    });

    const explicit = renderHook(() =>
      useThemeMotion({ animation: "slide", direction: "left", duration: 500 }),
    );
    render(explicit.result.current.TransitionComponent);

    await waitFor(() => {
      expect(document.getElementById("react-theme-transitions-styles")?.textContent)
        .toContain("--theme-transition-duration: 500ms");
    });
  });

  it("keeps switching when storage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Blocked");
    });

    const { result } = renderHook(() =>
      useThemeMotion({ disableTransitionAPI: true }),
    );
    act(() => result.current.toggleTheme());

    expect(result.current.isDarkMode).toBe(false);
  });

  it("syncs theme changes from another tab", async () => {
    const { result, unmount } = renderHook(() => useThemeMotion());

    act(() => {
      window.dispatchEvent(new StorageEvent("storage", {
        key: "theme",
        newValue: "light",
        storageArea: window.localStorage,
      }));
    });

    await waitFor(() => expect(result.current.isDarkMode).toBe(false));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    unmount();
  });
});

"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
export type ThemeOrigin = { x: number; y: number };

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme, origin?: ThemeOrigin) => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
}>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function applyThemeClass(nextTheme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(nextTheme);
  localStorage.setItem("theme", nextTheme);
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("theme") as Theme) || "light";
    }
    return "light";
  });

  useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  const updateTheme = (nextTheme: Theme, origin?: ThemeOrigin) => {
    if (nextTheme === theme) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (typeof doc.startViewTransition === "function" && !prefersReducedMotion) {
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const isClosing = nextTheme === "light";
      document.documentElement.classList.add("theme-animating");
      if (isClosing) {
        document.documentElement.classList.add("theme-closing");
      }

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setThemeState(nextTheme);
        });
        applyThemeClass(nextTheme);
      });

      transition.ready
        .then(() => {
          const clipStart = `circle(0px at ${x}px ${y}px)`;
          const clipEnd = `circle(${maxRadius}px at ${x}px ${y}px)`;

          document.documentElement.animate(
            {
              clipPath: isClosing ? [clipEnd, clipStart] : [clipStart, clipEnd],
            },
            {
              duration: 440,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              pseudoElement: isClosing
                ? "::view-transition-old(root)"
                : "::view-transition-new(root)",
              fill: "forwards",
            }
          );
        })
        .catch(() => {
          // Ignore transition abort
        });

      transition.finished.finally(() => {
        document.documentElement.classList.remove("theme-closing", "theme-animating");
      });
    } else {
      setThemeState(nextTheme);
    }
  };

  const setTheme = (t: Theme, origin?: ThemeOrigin) => updateTheme(t, origin);
  const toggleTheme = (origin?: ThemeOrigin) =>
    updateTheme(theme === "light" ? "dark" : "light", origin);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

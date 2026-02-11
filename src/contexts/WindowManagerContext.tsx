"use client";

import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type WindowType =
  | "portfolio"
  | "music"
  | "paint"
  | "browser"
  | "andy-online"
  | "andy-im"
  | "andy-im-chat"
  | "flying-toasters"
  | "quake"
  | "minesweeper"
  | "solitaire"
  | "notepad"
  | "my-computer"
  | "recycle-bin"
  | "dos-prompt"
  | "calculator";

export interface BrowserWindowProps {
  url: string;
  title: string;
}

export interface WindowState {
  id: string;
  type: WindowType;
  title: string;
  props?: BrowserWindowProps;
  data?: any; // For passing arbitrary data like buddy info
  left: number;
  top: number;
  width?: number;
  height?: number;
  isMinimized?: boolean;
  isMaximized?: boolean;
}

interface WindowManagerContextValue {
  windows: WindowState[];
  activeId: string | null;
  openWindow: (params: { type: WindowType; title: string; props?: BrowserWindowProps; data?: any; isMaximized?: boolean }) => string;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, left: number, top: number) => void;
  updateWindowSize: (id: string, width: number, height: number) => void;
  minimizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) throw new Error("useWindowManager must be used within WindowManagerProvider");
  return ctx;
}

let chatCascadeCounter = 0;

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [windowCounter, setWindowCounter] = useState(0);
  const idSeed = useId();

  const openWindow = useCallback(
    (params: { type: WindowType; title: string; props?: BrowserWindowProps; data?: any; isMaximized?: boolean }): string => {
      const { type, title, props, data, isMaximized = false } = params;
      const uniqueId = `${type}-${idSeed}-${Date.now()}-${windowCounter}`;
      setWindowCounter(prev => prev + 1);
      
      let left: number;
      let top: number;
      
      if (type === "andy-im") {
        // Position on right side (accounting for window width of 350px + some margin)
        left = typeof window !== "undefined" ? window.innerWidth - 370 : 1200;
        top = 80;
      } else if (type === "andy-im-chat") {
        // Cascade chat windows from left to right, overlapping slightly
        const step = chatCascadeCounter;
        chatCascadeCounter = (step + 1) % 6;
        left = 80 + step * 60;
        top = 80 + step * 40;
      } else {
        // Stagger position for other windows
        const count = windows.length;
        left = 60 + (count % 5) * 30;
        top = 80 + Math.floor(count / 5) * 40;
      }
      
      setWindows((prev) => [...prev, { id: uniqueId, type, title, props, data, left, top, isMinimized: false, isMaximized }]);
      setActiveId(uniqueId);
      return uniqueId;
    },
    [idSeed, windows.length, windowCounter]
  );

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveId((current) => (current === id ? null : current));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const updateWindowPosition = useCallback((id: string, left: number, top: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, left, top } : w)));
  }, []);

  const updateWindowSize = useCallback((id: string, width: number, height: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, width, height } : w)));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    setActiveId(null);
  }, []);

  const restoreWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: false } : w)));
    setActiveId(id);
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized, left: w.isMaximized ? w.left : 0, top: w.isMaximized ? w.top : 0 } : w
      )
    );
  }, []);

  const value = useMemo(
    () => ({ windows, activeId, openWindow, closeWindow, focusWindow, updateWindowPosition, updateWindowSize, minimizeWindow, restoreWindow, maximizeWindow }),
    [windows, activeId, openWindow, closeWindow, focusWindow, updateWindowPosition, updateWindowSize, minimizeWindow, restoreWindow, maximizeWindow]
  );

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  );
}

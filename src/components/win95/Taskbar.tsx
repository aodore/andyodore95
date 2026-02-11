"use client";

import { useEffect, useState } from "react";
import { useWindowManager } from "@/contexts/WindowManagerContext";
import { AppBar, List, ListItem, Divider } from "react95";

interface TaskbarProps {
  onStartClick: () => void;
}

export function Taskbar({ onStartClick }: TaskbarProps) {
  const { windows, activeId, focusWindow, minimizeWindow, restoreWindow } = useWindowManager();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      const displayHours = hours % 12 || 12;
      setTime(`${displayHours}:${minutes.toString().padStart(2, "0")} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleTaskbarClick = (win: typeof windows[number]) => {
    if (win.isMinimized) {
      restoreWindow(win.id);
    } else if (win.id === activeId) {
      minimizeWindow(win.id);
    } else {
      focusWindow(win.id);
    }
  };

  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      height: 40,
      background: "#c0c0c0",
      border: "2px solid #fff",
      borderRightColor: "#808080",
      borderBottomColor: "#808080",
      display: "flex",
      alignItems: "center",
      padding: "0 4px",
      gap: 4,
      zIndex: 100,
    }}>
      {/* Start button - clicking triggers the menu */}
      <div 
        onClick={(e) => {
          e.stopPropagation();
          onStartClick();
        }} 
        style={{ cursor: "pointer" }}
      >
        <div style={{ 
          background: "#c0c0c0",
          border: "2px solid #fff",
          borderRightColor: "#808080",
          borderBottomColor: "#808080",
          padding: "2px 4px",
          display: "flex",
          alignItems: "center",
          gap: 6
        }}>
          <img 
            src="https://framerusercontent.com/images/OZaPIDWkDAv2nbK4NLl5ixPlnbM.png?width=104&height=104" 
            alt="Andy O'Dore Logo"
            style={{
              width: 16,
              height: 16,
              objectFit: "contain",
            }}
          />
          <span style={{ fontWeight: "bold", fontSize: 13, padding: "0 8px" }}>Start</span>
        </div>
      </div>

      {/* Window buttons */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 4, overflow: "auto" }}>
        {windows.map((win) => {
          const isActive = win.id === activeId && !win.isMinimized;
          return (
            <div
              key={win.id}
              onClick={() => handleTaskbarClick(win)}
              style={{
                padding: "4px 8px",
                fontSize: 11,
                maxWidth: 160,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                cursor: "pointer",
                border: isActive ? "2px solid #808080" : "2px solid #fff",
                borderRightColor: isActive ? "#fff" : "#808080",
                borderBottomColor: isActive ? "#fff" : "#808080",
                background: isActive ? "#c0c0c0" : "#c0c0c0",
                fontWeight: isActive ? "bold" : "normal",
              }}
            >
              {win.title}
            </div>
          );
        })}
      </div>

      {/* System tray */}
      <div style={{
        border: "2px solid #808080",
        borderRightColor: "#fff",
        borderBottomColor: "#fff",
        padding: "2px 8px",
        fontSize: 11,
        fontFamily: "monospace",
        background: "#c0c0c0",
      }}>
        {time}
      </div>
    </div>
  );
}

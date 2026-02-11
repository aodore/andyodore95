"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface DraggableIconProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  x: number;
  y: number;
  onPositionChange: (x: number, y: number) => void;
}

const GRID_SIZE = 80;

export function DraggableIcon({ label, icon, onClick, x, y, onPositionChange }: DraggableIconProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; iconX: number; iconY: number } | null>(null);
  const clickTimeRef = useRef<number>(0);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      clickTimeRef.current = Date.now();
      setIsDragging(true);
      dragStartRef.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        iconX: x,
        iconY: y,
      };
    },
    [x, y]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.mouseX;
      const dy = e.clientY - dragStartRef.current.mouseY;
      const newX = Math.max(0, dragStartRef.current.iconX + dx);
      const newY = Math.max(0, dragStartRef.current.iconY + dy);
      onPositionChange(newX, newY);
    },
    [isDragging, onPositionChange]
  );

  const handleMouseUp = useCallback(() => {
    if (isDragging && dragStartRef.current) {
      // Check if it was a click (no movement) vs drag
      const timeDelta = Date.now() - clickTimeRef.current;
      const moved = Math.abs(x - dragStartRef.current.iconX) > 5 || Math.abs(y - dragStartRef.current.iconY) > 5;

      if (!moved && timeDelta < 300) {
        // It was a click
        onClick();
      } else if (moved) {
        // Snap to grid on release
        const snappedX = Math.round(x / GRID_SIZE) * GRID_SIZE;
        const snappedY = Math.round(y / GRID_SIZE) * GRID_SIZE;
        onPositionChange(snappedX, snappedY);
      }
    }
    setIsDragging(false);
    dragStartRef.current = null;
  }, [isDragging, x, y, onClick, onPositionChange]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: MouseEvent) => handleMouseMove(e);
    const handleUp = () => handleMouseUp();
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div
      className="absolute group flex flex-col items-center gap-1 w-24 p-2 rounded-none cursor-move select-none"
      style={{ left: x, top: y }}
      onMouseDown={handleMouseDown}
    >
      <div className="w-10 h-10 flex items-center justify-center bg-[var(--win-silver)] win-raised text-[var(--win-black)] group-hover:bg-[var(--win-highlight)]">
        {icon}
      </div>
      <span className="text-xs text-center text-[var(--win-black)] font-normal max-w-full break-words group-hover:text-[var(--win-title-text)] bg-[var(--win-silver)] px-1">
        {label}
      </span>
    </div>
  );
}

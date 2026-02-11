"use client";

import { Rnd } from "react-rnd";
import { Window, WindowHeader, WindowContent, Button } from "react95";
import { useState } from "react";

interface Win95WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  menuItems?: { label: string; items: { label: string; onClick?: () => void }[] }[];
  onClose: () => void;
  onFocus: () => void;
  onUpdatePosition: (left: number, top: number) => void;
  onUpdateSize: (width: number, height: number) => void;
  onMinimize: () => void;
  onMaximize: () => void;
  isActive: boolean;
  defaultWidth?: number;
  defaultHeight?: number;
  width?: number;
  height?: number;
  left?: number;
  top?: number;
  isMaximized?: boolean;
}

export function Win95Window({
  id,
  title,
  children,
  menuItems = [],
  onClose,
  onFocus,
  onUpdatePosition,
  onUpdateSize,
  onMinimize,
  onMaximize,
  isActive,
  defaultWidth = 480,
  defaultHeight = 320,
  width,
  height,
  left = 60,
  top = 80,
  isMaximized = false,
}: Win95WindowProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  if (isMaximized) {
    // Maximized window (no dragging)
    return (
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "100vw",
          height: "calc(100vh - 40px)",
          zIndex: isActive ? 50 : 40,
        }}
        onClick={onFocus}
      >
        <Window style={{ width: "100%", height: "100%" }}>
          <WindowHeader active={isActive} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>{title}</span>
            <div style={{ display: "flex", gap: "2px" }}>
              <Button onClick={(e: any) => { e.stopPropagation(); onMinimize(); }}>
                <span style={{ fontWeight: "bold", fontSize: "10px" }}>_</span>
              </Button>
              <Button onClick={(e: any) => { e.stopPropagation(); onMaximize(); }}>
                <span style={{ fontWeight: "bold", fontSize: "10px" }}>□</span>
              </Button>
              <Button onClick={(e: any) => { e.stopPropagation(); onClose(); }}>
                <span style={{ fontWeight: "bold", fontSize: "10px" }}>×</span>
              </Button>
            </div>
          </WindowHeader>
          {menuItems.length > 0 && (
            <div style={{ 
              display: "flex", 
              alignItems: "stretch", 
              borderBottom: "1px solid #808080",
              background: "#c0c0c0",
              fontSize: "11px" 
            }}>
              {menuItems.map((menu) => (
                <div key={menu.label} style={{ position: "relative" }}>
                  <Button
                    onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
                    style={{ borderRadius: 0, padding: "2px 8px" }}
                  >
                    {menu.label}
                  </Button>
                  {openMenu === menu.label && (
                    <>
                      <div
                        style={{
                          position: "fixed",
                          inset: 0,
                          zIndex: 40,
                        }}
                        onClick={() => setOpenMenu(null)}
                      />
                      <div style={{
                        position: "absolute",
                        left: 0,
                        top: "100%",
                        zIndex: 50,
                        background: "#c0c0c0",
                        border: "2px solid #fff",
                        borderRightColor: "#808080",
                        borderBottomColor: "#808080",
                        minWidth: 120,
                      }}>
                        {menu.items.map((item) => (
                          <Button
                            key={item.label}
                            onClick={() => {
                              item.onClick?.();
                              setOpenMenu(null);
                            }}
                            style={{
                              width: "100%",
                              textAlign: "left",
                              borderRadius: 0,
                              padding: "4px 12px",
                              fontSize: "11px",
                            }}
                          >
                            {item.label}
                          </Button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
          <WindowContent style={{ padding: 0, height: "calc(100% - 60px)", overflow: "auto" }}>{children}</WindowContent>
        </Window>
      </div>
    );
  }

  // Normal draggable window
  return (
    <Rnd
      position={{ x: left, y: top }}
      size={{ width: width || defaultWidth, height: height || defaultHeight }}
      onDragStop={(e, d) => {
        onUpdatePosition(d.x, d.y);
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        onUpdateSize(ref.offsetWidth, ref.offsetHeight);
        onUpdatePosition(position.x, position.y);
      }}
      onDrag={() => onFocus()}
      minWidth={200}
      minHeight={120}
      bounds="parent"
      cancel=".window-content"
      style={{ zIndex: isActive ? 50 : 40 }}
    >
      <div onClick={onFocus} style={{ width: "100%", height: "100%" }}>
        <Window style={{ width: "100%", height: "100%" }}>
          <WindowHeader active={isActive} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>{title}</span>
            <div style={{ display: "flex", gap: "2px" }}>
              <Button onClick={(e: any) => { e.stopPropagation(); onMinimize(); }}>
                <span style={{ fontWeight: "bold", fontSize: "10px" }}>_</span>
              </Button>
              <Button onClick={(e: any) => { e.stopPropagation(); onMaximize(); }}>
                <span style={{ fontWeight: "bold", fontSize: "10px" }}>□</span>
              </Button>
              <Button onClick={(e: any) => { e.stopPropagation(); onClose(); }}>
                <span style={{ fontWeight: "bold", fontSize: "10px" }}>×</span>
              </Button>
            </div>
          </WindowHeader>
          {menuItems.length > 0 && (
            <div style={{ 
              display: "flex", 
              alignItems: "stretch", 
              borderBottom: "1px solid #808080",
              background: "#c0c0c0",
              fontSize: "11px" 
            }}>
              {menuItems.map((menu) => (
                <div key={menu.label} style={{ position: "relative" }}>
                  <Button
                    onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
                    style={{ borderRadius: 0, padding: "2px 8px" }}
                  >
                    {menu.label}
                  </Button>
                  {openMenu === menu.label && (
                    <>
                      <div
                        style={{
                          position: "fixed",
                          inset: 0,
                          zIndex: 40,
                        }}
                        onClick={() => setOpenMenu(null)}
                      />
                      <div style={{
                        position: "absolute",
                        left: 0,
                        top: "100%",
                        zIndex: 50,
                        background: "#c0c0c0",
                        border: "2px solid #fff",
                        borderRightColor: "#808080",
                        borderBottomColor: "#808080",
                        minWidth: 120,
                      }}>
                        {menu.items.map((item) => (
                          <Button
                            key={item.label}
                            onClick={() => {
                              item.onClick?.();
                              setOpenMenu(null);
                            }}
                            style={{
                              width: "100%",
                              textAlign: "left",
                              borderRadius: 0,
                              padding: "4px 12px",
                              fontSize: "11px",
                            }}
                          >
                            {item.label}
                          </Button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
          <WindowContent className="window-content" style={{ padding: 0, height: "calc(100% - 60px)", overflow: "auto" }}>
            {children}
          </WindowContent>
        </Window>
      </div>
    </Rnd>
  );
}

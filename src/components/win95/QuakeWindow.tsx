"use client";

export function QuakeWindow() {
  return (
    <div style={{ 
      height: "100%", 
      width: "100%",
      display: "flex",
      flexDirection: "column",
      background: "#000",
    }}>
      <iframe
        src="https://www.netquake.io/quake"
        title="Quake"
        style={{ 
          width: "100%", 
          height: "100%", 
          border: 0,
          display: "block",
        }}
        allow="fullscreen; gamepad; keyboard-map *"
      />
    </div>
  );
}

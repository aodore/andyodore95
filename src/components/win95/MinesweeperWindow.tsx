"use client";

import { Button, Panel } from "react95";

export function MinesweeperWindow() {
  return (
    <div style={{ height: "100%", padding: 8, display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Panel variant="well" style={{ padding: "4px 12px", fontFamily: "monospace", color: "red", fontWeight: "bold" }}>
          000
        </Panel>
        <Button style={{ padding: "4px 8px", fontSize: 18 }}>
          🙂
        </Button>
        <Panel variant="well" style={{ padding: "4px 12px", fontFamily: "monospace", color: "red", fontWeight: "bold" }}>
          999
        </Panel>
      </div>
      <Panel variant="well" style={{ padding: 4, background: "#c0c0c0", flex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 1 }}>
          {Array.from({ length: 81 }).map((_, i) => (
            <Button
              key={i}
              style={{ width: 24, height: 24, fontSize: 11, padding: 0 }}
            />
          ))}
        </div>
      </Panel>
      <p style={{ fontSize: 11, textAlign: "center", color: "#808080" }}>
        Click cells to reveal. Right-click to flag mines.
      </p>
    </div>
  );
}

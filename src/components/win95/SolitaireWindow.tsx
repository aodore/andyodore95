"use client";

import { Panel } from "react95";

export function SolitaireWindow() {
  return (
    <div style={{ 
      height: "100%", 
      padding: 8, 
      background: "#008000", 
      display: "flex", 
      flexDirection: "column", 
      gap: 16 
    }}>
      <div style={{ display: "flex", gap: 8 }}>
        <Panel variant="well" style={{ width: 64, height: 96, background: "#006000" }} />
        <Panel 
          variant="outside" 
          style={{ 
            width: 64, 
            height: 96, 
            background: "white", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            fontSize: 36 
          }}
        >
          🂠
        </Panel>
        <div style={{ flex: 1 }} />
        {[1, 2, 3, 4].map((i) => (
          <Panel key={i} variant="well" style={{ width: 64, height: 96, background: "#006000" }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Panel key={i} variant="well" style={{ width: 64, height: 96, background: "#006000" }} />
        ))}
      </div>
      <p style={{ fontSize: 11, textAlign: "center", color: "white", marginTop: "auto" }}>
        Solitaire (under construction)
      </p>
    </div>
  );
}

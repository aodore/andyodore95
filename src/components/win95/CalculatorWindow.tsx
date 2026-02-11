"use client";

import { Button, Panel } from "react95";

export function CalculatorWindow() {
  const buttons = [
    ["MC", "MR", "MS", "M+"],
    ["C", "±", "/", "*"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", "."],
  ];

  return (
    <div style={{ height: "100%", padding: 8, display: "flex", flexDirection: "column", gap: 8 }}>
      <Panel
        variant="well"
        style={{ 
          padding: 8, 
          background: "white", 
          textAlign: "right", 
          fontFamily: "monospace", 
          fontSize: 18 
        }}
      >
        0
      </Panel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
        {buttons.flat().map((btn, i) => (
          <Button
            key={i}
            style={{
              padding: "8px 0",
              fontSize: 13,
              fontWeight: "bold",
              gridColumn: btn === "0" || btn === "=" ? "span 2" : "span 1",
            }}
          >
            {btn}
          </Button>
        ))}
      </div>
      <p style={{ fontSize: 11, textAlign: "center", color: "#808080" }}>
        Calculator (demo only)
      </p>
    </div>
  );
}

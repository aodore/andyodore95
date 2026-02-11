"use client";

import { Button } from "react95";

export function RecycleBinWindow() {
  return (
    <div style={{ 
      height: "100%", 
      padding: 16, 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      gap: 16 
    }}>
      <div style={{ fontSize: 48 }}>🗑️</div>
      <p style={{ fontSize: 13, textAlign: "center" }}>The Recycle Bin is empty.</p>
      <Button style={{ padding: "8px 16px", fontSize: 13 }}>
        Empty Recycle Bin
      </Button>
    </div>
  );
}

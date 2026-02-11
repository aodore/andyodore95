"use client";

export function FlyingToastersWindow() {
  return (
    <div style={{ 
      height: "100%", 
      width: "100%",
      background: "#000",
    }}>
      <iframe
        src="https://www.bryanbraun.com/after-dark-css/all/flying-toasters.html"
        title="Flying Toasters"
        style={{ 
          width: "100%", 
          height: "100%", 
          border: 0,
          display: "block",
        }}
      />
    </div>
  );
}

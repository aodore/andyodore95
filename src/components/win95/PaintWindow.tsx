"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "react95";

const PALETTE = [
  "#000000",
  "#808080",
  "#800000",
  "#808000",
  "#008000",
  "#008080",
  "#000080",
  "#800080",
  "#c0c0c0",
  "#ff0000",
  "#ffff00",
  "#00ff00",
  "#00ffff",
  "#0000ff",
  "#ff00ff",
  "#ffffff",
];

export function PaintWindow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentColor, setCurrentColor] = useState("#000000");
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<"brush" | "eraser">("brush");

  const getCtx = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext("2d");
  }, []);

  const getCoords = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    },
    []
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      setIsDrawing(true);
      const ctx = getCtx();
      const { x, y } = getCoords(e);
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.strokeStyle = tool === "eraser" ? "#ffffff" : currentColor;
        ctx.lineWidth = tool === "eraser" ? 16 : 4;
        ctx.lineCap = "round";
      }
    },
    [getCtx, getCoords, currentColor, tool]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawing) return;
      const ctx = getCtx();
      const { x, y } = getCoords(e);
      if (ctx) {
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    },
    [isDrawing, getCtx, getCoords]
  );

  const handleMouseUp = useCallback(() => {
    setIsDrawing(false);
  }, []);

  const handleClear = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (canvas && ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, [getCtx]);

  const handleSave = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "paint.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, []);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
      {/* Toolbar */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        <Button
          onClick={() => setTool("brush")}
          style={{ 
            padding: "4px 8px", 
            fontSize: 11,
            background: tool === "brush" ? "#000080" : undefined,
            color: tool === "brush" ? "#fff" : undefined,
          }}
        >
          Brush
        </Button>
        <Button
          onClick={() => setTool("eraser")}
          style={{ 
            padding: "4px 8px", 
            fontSize: 11,
            background: tool === "eraser" ? "#000080" : undefined,
            color: tool === "eraser" ? "#fff" : undefined,
          }}
        >
          Eraser
        </Button>
        <Button onClick={handleClear} style={{ padding: "4px 8px", fontSize: 11 }}>
          Clear
        </Button>
        <Button onClick={handleSave} style={{ padding: "4px 8px", fontSize: 11 }}>
          Save
        </Button>
      </div>
      {/* Color palette */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
        {PALETTE.map((color) => (
          <button
            key={color}
            type="button"
            style={{
              width: 20,
              height: 20,
              border: "2px solid #000",
              backgroundColor: color,
              cursor: "pointer",
            }}
            onClick={() => setCurrentColor(color)}
            title={color}
          />
        ))}
      </div>
      {/* Canvas */}
      <div style={{ 
        flex: 1, 
        minHeight: 0, 
        border: "2px solid #808080", 
        borderRightColor: "#fff", 
        borderBottomColor: "#fff",
        background: "#c0c0c0", 
        padding: 4 
      }}>
        <canvas
          ref={canvasRef}
          width={400}
          height={280}
          style={{ 
            width: "100%", 
            height: "100%", 
            background: "white", 
            cursor: "crosshair" 
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
      </div>
    </div>
  );
}

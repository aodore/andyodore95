"use client";

import { useState } from "react";
import { TextField } from "react95";

export function NotepadWindow() {
  const [text, setText] = useState("");

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ 
        borderBottom: "1px solid #808080", 
        background: "#c0c0c0", 
        fontSize: 11,
        display: "flex" 
      }}>
        <button 
          style={{ padding: "2px 8px", border: "none", background: "transparent", cursor: "pointer" }}
          className="hover:bg-[#000080] hover:text-white"
        >
          File
        </button>
        <button 
          style={{ padding: "2px 8px", border: "none", background: "transparent", cursor: "pointer" }}
          className="hover:bg-[#000080] hover:text-white"
        >
          Edit
        </button>
        <button 
          style={{ padding: "2px 8px", border: "none", background: "transparent", cursor: "pointer" }}
          className="hover:bg-[#000080] hover:text-white"
        >
          Search
        </button>
        <button 
          style={{ padding: "2px 8px", border: "none", background: "transparent", cursor: "pointer" }}
          className="hover:bg-[#000080] hover:text-white"
        >
          Help
        </button>
      </div>
      <TextField
        value={text}
        onChange={(e: any) => setText(e.target.value)}
        placeholder="Type here..."
        multiline
        rows={10}
        style={{ 
          flex: 1, 
          fontFamily: "monospace", 
          fontSize: 13,
          resize: "none",
        }}
      />
    </div>
  );
}

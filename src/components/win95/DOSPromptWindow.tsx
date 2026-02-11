"use client";

import { useState } from "react";

export function DOSPromptWindow() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([
    "Microsoft(R) Windows 95",
    "   (C)Copyright Microsoft Corp 1981-1995.",
    "",
    "C:\\>",
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    let response = "";
    const cmd = command.toLowerCase().trim();

    if (cmd === "dir") {
      response = " Volume in drive C is WINDOWS95\n Directory of C:\\\n\n WINDOWS    <DIR>     12-25-95  10:00a\n PROGRAM FILES <DIR>  12-25-95  10:00a\n            2 Dir(s)";
    } else if (cmd === "cd" || cmd.startsWith("cd ")) {
      response = "";
    } else if (cmd === "exit") {
      response = "Close the window to exit.";
    } else if (cmd === "help") {
      response = "Available commands: dir, cd, help, exit";
    } else {
      response = `Bad command or file name`;
    }

    setHistory((prev) => [...prev, `C:\\>${command}`, response, "", "C:\\>"]);
    setCommand("");
  };

  return (
    <div style={{ 
      height: "100%", 
      background: "black", 
      color: "white", 
      fontFamily: "monospace", 
      fontSize: 13, 
      padding: 8, 
      display: "flex", 
      flexDirection: "column" 
    }}>
      <div style={{ flex: 1, overflow: "auto", whiteSpace: "pre-wrap" }}>
        {history.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <form onSubmit={handleCommand} style={{ display: "flex", gap: 4 }}>
        <span>C:\&gt;</span>
        <input
          type="text"
          value={command}
          onChange={(e: any) => setCommand(e.target.value)}
          style={{ 
            flex: 1, 
            background: "black", 
            color: "white", 
            border: "none", 
            outline: "none",
            fontFamily: "monospace",
            fontSize: 13,
          }}
          autoFocus
        />
      </form>
    </div>
  );
}

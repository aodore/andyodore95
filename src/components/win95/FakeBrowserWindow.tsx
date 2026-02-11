"use client";

import { Button } from "react95";
import { useState, useEffect } from "react";

interface FakeBrowserWindowProps {
  url: string;
  title: string;
}

export function FakeBrowserWindow({ url: initialUrl, title }: FakeBrowserWindowProps) {
  const [currentUrl, setCurrentUrl] = useState(initialUrl);
  const [addressBarValue, setAddressBarValue] = useState(initialUrl);

  // Update address bar when url prop changes
  useEffect(() => {
    setCurrentUrl(initialUrl);
    setAddressBarValue(initialUrl);
  }, [initialUrl]);

  const handleNavigate = () => {
    setCurrentUrl(addressBarValue);
    // Update the browser's actual URL
    window.history.pushState({}, '', addressBarValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleNavigate();
    }
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#c0c0c0" }}>
      {/* Main Toolbar */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: 2, 
        padding: "4px 6px",
        background: "#c0c0c0",
        borderBottom: "1px solid #808080",
      }}>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Back
        </Button>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Forward
        </Button>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Stop
        </Button>
        <Button 
          onClick={() => {
            setCurrentUrl(addressBarValue);
            // Force iframe reload
            setCurrentUrl('');
            setTimeout(() => setCurrentUrl(addressBarValue), 0);
          }}
          style={{ padding: "2px 8px", fontSize: 11 }}
        >
          Refresh
        </Button>
        <Button 
          onClick={() => {
            setAddressBarValue('/');
            setCurrentUrl('/');
            window.history.pushState({}, '', '/');
          }}
          style={{ padding: "2px 8px", fontSize: 11 }}
        >
          Home
        </Button>
        
        <div style={{ width: 1, height: 20, background: "#808080", margin: "0 4px" }} />
        
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Search
        </Button>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Favorites
        </Button>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          History
        </Button>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Mail
        </Button>
        <Button style={{ padding: "2px 8px", fontSize: 11 }}>
          Print
        </Button>
      </div>

      {/* Address Bar */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: 6, 
        padding: "4px 8px",
        background: "#c0c0c0",
        borderBottom: "1px solid #808080",
      }}>
        <span style={{ fontSize: 11, fontWeight: "normal", color: "#000" }}>Address</span>
        <div style={{ 
          flex: 1,
          display: "flex",
          alignItems: "center",
          background: "#fff",
          border: "2px inset #808080",
          padding: "2px 4px",
        }}>
          <span style={{ fontSize: 11, marginRight: 4 }}>🌐</span>
          <input
            type="text"
            value={addressBarValue}
            onChange={(e: any) => setAddressBarValue(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: 11,
              background: "transparent",
              fontFamily: "ms_sans_serif, sans-serif",
            }}
          />
        </div>
        <Button 
          onClick={handleNavigate}
          style={{ padding: "2px 12px", fontSize: 11, fontWeight: "bold" }}
        >
          Go
        </Button>
      </div>

      {/* Links Bar (Optional toolbar) */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: 4, 
        padding: "2px 8px",
        background: "#c0c0c0",
        borderBottom: "1px solid #808080",
        fontSize: 11,
      }}>
        <span style={{ color: "#000", marginRight: 4 }}>Links</span>
        <Button 
          onClick={() => {
            setAddressBarValue('/work');
            setCurrentUrl('/work');
            window.history.pushState({}, '', '/work');
          }}
          style={{ padding: "1px 6px", fontSize: 10 }}
        >
          Case Studies
        </Button>
        <Button 
          onClick={() => {
            setAddressBarValue('/about');
            setCurrentUrl('/about');
            window.history.pushState({}, '', '/about');
          }}
          style={{ padding: "1px 6px", fontSize: 10 }}
        >
          About Me
        </Button>
      </div>

      {/* Content area */}
      <div style={{ 
        flex: 1, 
        minHeight: 0,
        background: "#fff",
        border: "2px inset #808080",
        margin: "2px",
        overflow: "hidden",
        position: "relative",
      }}>
        {currentUrl && (
          <iframe
            key={currentUrl}
            src={currentUrl}
            title={title}
            style={{ 
              width: "100%", 
              height: "100%", 
              border: 0,
              display: "block",
            }}
            sandbox="allow-same-origin allow-scripts"
          />
        )}
      </div>

      {/* Status Bar */}
      <div style={{
        display: "flex",
        alignItems: "center",
        padding: "2px 8px",
        background: "#c0c0c0",
        borderTop: "2px solid #fff",
        fontSize: 11,
        height: 24,
      }}>
        <div style={{ 
          flex: 1,
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}>
          <div style={{ 
            border: "1px inset #808080",
            padding: "1px 6px",
            background: "#c0c0c0",
            minWidth: 100,
          }}>
            <span>🌐 Done</span>
          </div>
          <span style={{ color: "#000" }}>Internet</span>
        </div>
      </div>
    </div>
  );
}

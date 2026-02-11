"use client";

import { SPOTIFY_EMBED_URL } from "@/config/spotify";
import { Panel } from "react95";

export function MusicWindow() {
  if (!SPOTIFY_EMBED_URL) {
    return (
      <div style={{ 
        height: "100%", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        padding: 16, 
        textAlign: "center",
        fontSize: 11,
        color: "#000"
      }}>
        <div>
          <p>Add a Spotify playlist URL in config.</p>
          <p style={{ marginTop: 8 }}>
            Set <code style={{ background: "#fff", padding: "2px 4px", border: "1px solid #000" }}>NEXT_PUBLIC_SPOTIFY_PLAYLIST_URL</code> in .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", background: "#c0c0c0", padding: 8 }}>
      {/* Windows 95 styled header */}
      <div style={{ 
        marginBottom: 8,
        padding: "8px 12px",
        background: "linear-gradient(180deg, #000080 0%, #1084d0 100%)",
        color: "#fff",
        fontSize: 12,
        fontWeight: "bold",
        display: "flex",
        alignItems: "center",
        gap: 8,
        border: "2px solid #fff",
        borderRightColor: "#808080",
        borderBottomColor: "#808080"
      }}>
        <span style={{ fontSize: 16 }}>🎵</span>
        <div>
          <div>Windows Media Player</div>
          <div style={{ fontSize: 9, fontWeight: "normal", opacity: 0.9 }}>Now Playing: Yacht Rock</div>
        </div>
      </div>

      {/* Player container with Windows 95 frame */}
      <Panel variant="well" style={{ 
        flex: 1, 
        padding: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 0
      }}>
        <div style={{ 
          width: "100%",
          maxWidth: "100%",
          height: "380px",
          background: "#000",
          border: "1px solid #808080",
          position: "relative",
          overflow: "hidden"
        }}>
          <iframe
            src={SPOTIFY_EMBED_URL}
            title="Spotify Player"
            style={{ 
              width: "100%", 
              height: "100%", 
              border: 0,
              display: "block"
            }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </Panel>

      {/* Windows 95 styled status bar */}
      <div style={{
        marginTop: 8,
        padding: "4px 8px",
        background: "#c0c0c0",
        border: "2px solid #808080",
        borderRightColor: "#fff",
        borderBottomColor: "#fff",
        fontSize: 10,
        display: "flex",
        gap: 8
      }}>
        <Panel variant="well" style={{ padding: "2px 6px", fontSize: 10, flex: 1 }}>
          ▶️ Playing
        </Panel>
        <Panel variant="well" style={{ padding: "2px 6px", fontSize: 10 }}>
          Powered by Spotify
        </Panel>
      </div>
    </div>
  );
}

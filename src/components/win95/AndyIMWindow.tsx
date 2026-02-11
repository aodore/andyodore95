"use client";

import { useState, useEffect, useRef } from "react";
import { Panel } from "react95";
import { useWindowManager } from "@/contexts/WindowManagerContext";

interface Buddy {
  id: string;
  name: string;
  status: "online" | "away" | "offline";
  statusMessage?: string;
}

const INITIAL_BUDDIES: Buddy[] = [
  { id: "1", name: "ProductManager_Dan", status: "online", statusMessage: "In a meeting (please help)" },
  { id: "2", name: "Designer_Sarah", status: "online", statusMessage: "Figma or die" },
  { id: "3", name: "CoffeeLover2000", status: "away", statusMessage: "BRB - coffee run #4" },
  { id: "4", name: "DadJoke_Enthusiast", status: "online", statusMessage: "Why did the designer break up with Comic Sans? It wasn't their type." },
  { id: "5", name: "PhillySportsFan", status: "away", statusMessage: "Crying about the Eagles" },
  { id: "6", name: "PizzaMaster_Andy", status: "online", statusMessage: "Homemade dough > store bought, fight me" },
  { id: "7", name: "RunningMan5K", status: "offline", statusMessage: "Out for a run (will tell you about it later)" },
  { id: "8", name: "Y2K_Survivor", status: "offline", statusMessage: "Still using Windows 95 unironically" },
  { id: "9", name: "DialUpWarrior", status: "offline", statusMessage: "Mom's on the phone again" },
  { id: "10", name: "BagelBoss88", status: "offline", statusMessage: "Everything bagel or nothing" },
  { id: "11", name: "CSS_Wizard420", status: "offline", statusMessage: "div > div > div > div > div" },
  { id: "12", name: "StandupComedian", status: "offline", statusMessage: "Is this thing on? *tap tap*" },
  { id: "13", name: "SyntaxErrorSam", status: "offline", statusMessage: "Missing semicolon; help" },
  { id: "14", name: "MemeQueen2000", status: "offline", statusMessage: "If you know, you know 😏" },
  { id: "15", name: "StackOverflowCopyPasta", status: "offline", statusMessage: "Marked as duplicate" },
];

export function AndyIMWindow() {
  const [buddies, setBuddies] = useState<Buddy[]>(INITIAL_BUDDIES);
  const { openWindow } = useWindowManager();

  const playSound = (soundType: "open" | "close" | "send" | "receive" | "buddyin" | "buddyout") => {
    try {
      const audio = new Audio(`/audio/aim-${soundType}.wav`);
      audio.volume = 0.5;
      audio.play().catch(() => {
        console.log(`AIM ${soundType} sound not available`);
      });
    } catch (e) {
      // No audio file
    }
  };

  // Keep a ref to buddies so the proactive message interval never resets
  const buddiesRef = useRef(buddies);
  useEffect(() => {
    buddiesRef.current = buddies;
  }, [buddies]);

  // Auto-open a chat from a random buddy every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      const onlineBuddies = buddiesRef.current.filter(b => b.status === "online");
      if (onlineBuddies.length > 0) {
        const randomBuddy = onlineBuddies[Math.floor(Math.random() * onlineBuddies.length)];
        openWindow({
          type: "andy-im-chat",
          title: `Instant Message from ${randomBuddy.name}`,
          data: { 
            buddy: randomBuddy,
            autoMessage: true
          }
        });
      }
    }, 300000); // 5 minutes

    return () => {
      clearInterval(interval);
    };
  }, [openWindow]);

  // Random buddy status changes
  useEffect(() => {
    const interval = setInterval(() => {
      setBuddies((prevBuddies) => {
        const newBuddies = [...prevBuddies];
        
        const randomIndex = Math.floor(Math.random() * newBuddies.length);
        const buddy = newBuddies[randomIndex];
        
        if (Math.random() > 0.4) {
          const oldStatus = buddy.status;
          const statuses: ("online" | "away" | "offline")[] = ["online", "away", "offline"];
          const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
          
          if (oldStatus !== newStatus) {
            buddy.status = newStatus;
            
            if (newStatus === "online" && oldStatus === "offline") {
              playSound("buddyin");
            } else if (newStatus === "offline" && oldStatus === "online") {
              playSound("buddyout");
            }
          }
        }
        
        return newBuddies;
      });
    }, 180000 + Math.random() * 120000); // 3-5 minutes

    return () => clearInterval(interval);
  }, []);

  const handleBuddyClick = (buddy: Buddy) => {
    if (buddy.status === "offline") return;
    
    openWindow({
      type: "andy-im-chat",
      title: `Instant Message from ${buddy.name}`,
      data: { buddy }
    });
  };

  const onlineBuddies = buddies.filter(b => b.status === "online");
  const awayBuddies = buddies.filter(b => b.status === "away");
  const offlineBuddies = buddies.filter(b => b.status === "offline");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return "🟢";
      case "away": return "🟡";
      case "offline": return "⚪";
      default: return "⚪";
    }
  };

  return (
    <div style={{ 
      display: "flex",
      flexDirection: "column",
      height: "100%",
      minHeight: 0,
      background: "white"
    }}>
      {/* Header */}
      <Panel
        variant="well"
        style={{
          padding: 8,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "linear-gradient(180deg, #fff 0%, #f0f0f0 100%)",
          borderBottom: "2px solid #808080"
        }}
      >
        <span style={{ fontSize: 18 }}>💬</span>
        <div>
          <div style={{ fontWeight: "bold", fontSize: 13 }}>Andy's Buddy List</div>
          <div style={{ fontSize: 11, color: "#666" }}>
            {onlineBuddies.length} online, {awayBuddies.length} away
          </div>
        </div>
      </Panel>

      {/* Buddy List */}
      <div style={{ 
        flex: 1,
        minHeight: 0,
        minWidth: 0,
        overflow: "auto",
        padding: 8
      }}>
        {/* Online */}
        {onlineBuddies.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ 
              fontSize: 11, 
              fontWeight: "bold", 
              color: "#000080",
              marginBottom: 4,
              borderBottom: "1px solid #ccc",
              paddingBottom: 2
            }}>
              Online ({onlineBuddies.length})
            </div>
            {onlineBuddies.map(buddy => (
              <div
                key={buddy.id}
                onDoubleClick={() => handleBuddyClick(buddy)}
                style={{
                  padding: "6px 8px",
                  fontSize: 12,
                  cursor: "pointer",
                  borderRadius: 2,
                  marginBottom: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
                className="hover:bg-[#e0e0e0]"
              >
                <span>{getStatusIcon(buddy.status)}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: "bold", wordBreak: "break-word" }}>{buddy.name}</div>
                  {buddy.statusMessage && (
                    <div style={{ fontSize: 11, color: "#666", fontStyle: "italic", wordBreak: "break-word" }}>
                      {buddy.statusMessage}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Away */}
        {awayBuddies.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ 
              fontSize: 11, 
              fontWeight: "bold", 
              color: "#cc6600",
              marginBottom: 4,
              borderBottom: "1px solid #ccc",
              paddingBottom: 2
            }}>
              Away ({awayBuddies.length})
            </div>
            {awayBuddies.map(buddy => (
              <div
                key={buddy.id}
                onDoubleClick={() => handleBuddyClick(buddy)}
                style={{
                  padding: "6px 8px",
                  fontSize: 12,
                  cursor: "pointer",
                  borderRadius: 2,
                  marginBottom: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
                className="hover:bg-[#e0e0e0]"
              >
                <span>{getStatusIcon(buddy.status)}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: "bold", color: "#666", wordBreak: "break-word" }}>{buddy.name}</div>
                  {buddy.statusMessage && (
                    <div style={{ fontSize: 11, color: "#666", fontStyle: "italic", wordBreak: "break-word" }}>
                      {buddy.statusMessage}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Offline */}
        {offlineBuddies.length > 0 && (
          <div>
            <div style={{ 
              fontSize: 11, 
              fontWeight: "bold", 
              color: "#808080",
              marginBottom: 4,
              borderBottom: "1px solid #ccc",
              paddingBottom: 2
            }}>
              Offline ({offlineBuddies.length})
            </div>
            {offlineBuddies.map(buddy => (
              <div
                key={buddy.id}
                style={{
                  padding: "6px 8px",
                  fontSize: 12,
                  borderRadius: 2,
                  marginBottom: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: 0.5
                }}
              >
                <span>{getStatusIcon(buddy.status)}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: "bold", color: "#999", wordBreak: "break-word" }}>{buddy.name}</div>
                  {buddy.statusMessage && (
                    <div style={{ fontSize: 11, color: "#999", fontStyle: "italic", wordBreak: "break-word" }}>
                      {buddy.statusMessage}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status bar */}
      <Panel
        variant="well"
        style={{
          padding: "4px 8px",
          fontSize: 11,
          borderTop: "2px solid #808080",
          background: "#c0c0c0"
        }}
      >
        Double-click a buddy to start chatting
      </Panel>
    </div>
  );
}

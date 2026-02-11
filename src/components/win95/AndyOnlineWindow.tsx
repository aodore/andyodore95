"use client";

import { useEffect, useState } from "react";
import { Button, TextField, Progress, Toolbar } from "react95";

type Phase = "signon" | "connecting" | "main";

const CONNECTION_STEPS = [
  "Initializing modem...",
  "Dialing 1-800-ANDY-WEB...",
  "Verifying username and password...",
  "Connecting to Andy Online...",
  "Loading your personalized experience...",
];

export function AndyOnlineWindow() {
  const [phase, setPhase] = useState<Phase>("signon");
  const [connectionStep, setConnectionStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<"main" | "mail" | "portfolio" | "about">("main");
  const [soundsPlayed, setSoundsPlayed] = useState(false);

  // Play welcome sounds when main page loads
  useEffect(() => {
    if (phase === "main" && !soundsPlayed) {
      setSoundsPlayed(true);
      
      // Play welcome sound, then you've got mail
      try {
        const welcomeAudio = new Audio("/audio/aol-welcome.wav");
        
        // When welcome sound ends, play "you've got mail"
        welcomeAudio.addEventListener("ended", () => {
          try {
            const mailAudio = new Audio("/audio/aol-gotmail.wav");
            mailAudio.play().catch((err) => {
              console.log("You've got mail sound not available", err);
            });
          } catch (e) {
            console.log("You've got mail sound not available");
          }
        });
        
        welcomeAudio.play().catch((err) => {
          console.log("Welcome sound not available", err);
        });
      } catch (e) {
        console.log("Audio files not available");
      }
    }
  }, [phase, soundsPlayed]);

  useEffect(() => {
    if (phase !== "connecting") return;

    let dialupAudio: HTMLAudioElement | null = null;
    let audioFinished = false;
    let stepInterval: NodeJS.Timeout;
    let progressInterval: NodeJS.Timeout;

    // Function to check if we should move to main screen
    const checkComplete = () => {
      if (audioFinished) {
        setTimeout(() => setPhase("main"), 500);
      }
    };

    // Play dial-up sound
    try {
      dialupAudio = new Audio("/audio/dialup.mp3");
      
      // When audio ends, mark as finished and show "Connected!"
      dialupAudio.addEventListener("ended", () => {
        audioFinished = true;
        // Show final "Connected!" message
        setConnectionStep(CONNECTION_STEPS.length - 1);
        setProgress(100);
        // Wait a moment on "Connected!" then transition
        setTimeout(() => {
          checkComplete();
        }, 1000);
      });

      // Fallback timeout in case audio doesn't load (30 seconds)
      setTimeout(() => {
        if (!audioFinished) {
          audioFinished = true;
          setConnectionStep(CONNECTION_STEPS.length - 1);
          setProgress(100);
          setTimeout(() => {
            checkComplete();
          }, 1000);
        }
      }, 30000);

      dialupAudio.play().catch(() => {
        console.log("Dial-up sound not available");
        audioFinished = true;
        setConnectionStep(CONNECTION_STEPS.length - 1);
        checkComplete();
      });
    } catch (e) {
      // No audio file, proceed normally
      audioFinished = true;
      checkComplete();
    }

    // Advance through steps until "Connecting to Andy Online..." (step 3)
    stepInterval = setInterval(() => {
      setConnectionStep((prev) => {
        if (prev >= 3) {
          // Stop at step 3 ("Connecting to Andy Online...")
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    // Progress bar continues slowly while audio plays
    progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95 && !audioFinished) {
          // Slow down at 95% while waiting for audio
          return prev + 0.2;
        }
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1.5;
      });
    }, 100);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
      // Stop dial-up sound when leaving connecting phase
      if (dialupAudio) {
        dialupAudio.pause();
        dialupAudio.currentTime = 0;
      }
    };
  }, [phase]);

  if (phase === "signon") {
    return (
      <div style={{ 
        height: "100%", 
        display: "flex",
        background: "#d4d0c8"
      }}>
        {/* Left sidebar with logo */}
        <div style={{
          width: 180,
          background: "linear-gradient(180deg, #006699 0%, #003366 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "32px 20px 20px 20px",
          borderRight: "2px solid #999"
        }}>
          <div style={{ textAlign: "center" }}>
            <img 
              src="https://framerusercontent.com/images/OZaPIDWkDAv2nbK4NLl5ixPlnbM.png?width=104&height=104" 
              alt="Andy Online"
              style={{ 
                width: 80, 
                height: 80, 
                objectFit: "contain",
                marginBottom: 12,
                filter: "brightness(0) invert(1) drop-shadow(2px 2px 4px rgba(0,0,0,0.3))"
              }}
            />
            <div style={{ 
              color: "white", 
              fontSize: 28, 
              fontWeight: "bold",
              fontStyle: "italic",
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              lineHeight: 1.2
            }}>
              Andy<br/>Online
            </div>
          </div>
          <div style={{ 
            color: "white", 
            fontSize: 11,
            textAlign: "center"
          }}>
            version 1.0
          </div>
        </div>

        {/* Main sign-on area */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: 40
        }}>
          <div style={{ width: "100%", maxWidth: 280 }}>
            <div style={{ marginBottom: 24 }}>
              <label style={{ 
                fontSize: 12, 
                display: "block", 
                marginBottom: 8, 
                fontWeight: "bold",
                color: "#000"
              }}>
                Select Screen Name:
              </label>
              <select style={{
                width: "100%",
                padding: "6px 8px",
                fontSize: 12,
                border: "2px inset #fff",
                background: "#fff",
                fontFamily: "ms_sans_serif, sans-serif"
              }}>
                <option>AndyGuest</option>
                <option>NewUser</option>
              </select>
            </div>

            <div style={{ marginBottom: 32 }}>
              <label style={{ 
                fontSize: 12, 
                display: "block", 
                marginBottom: 8, 
                fontWeight: "bold",
                color: "#000"
              }}>
                Select Location:
              </label>
              <select style={{
                width: "100%",
                padding: "6px 8px",
                fontSize: 12,
                border: "2px inset #fff",
                background: "#fff",
                fontFamily: "ms_sans_serif, sans-serif"
              }}>
                <option>Portfolio Connection</option>
                <option>Remote Access</option>
              </select>
            </div>

            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "1fr 1fr",
              gap: 8
            }}>
              <Button style={{ fontSize: 11, padding: "6px 8px" }}>
                SETUP
              </Button>
              <Button style={{ fontSize: 11, padding: "6px 8px" }}>
                PASSWORD
              </Button>
              <Button style={{ fontSize: 11, padding: "6px 8px" }}>
                HELP
              </Button>
              <Button 
                onClick={() => setPhase("connecting")}
                style={{ fontSize: 11, padding: "6px 8px", fontWeight: "bold" }}
              >
                SIGN ON
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "connecting") {
    return (
      <div style={{ 
        height: "100%", 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        justifyContent: "center", 
        gap: 32, 
        padding: 40, 
        background: "#c0c0c0"
      }}>
        {/* Logo at top */}
        <div style={{ textAlign: "center" }}>
          <img 
            src="https://framerusercontent.com/images/OZaPIDWkDAv2nbK4NLl5ixPlnbM.png?width=104&height=104" 
            alt="Andy Online"
            style={{ 
              width: 60, 
              height: 60, 
              objectFit: "contain",
              marginBottom: 8
            }}
          />
          <div style={{ 
            fontSize: 22, 
            fontWeight: "bold", 
            color: "#003366",
            fontStyle: "italic",
            letterSpacing: 1
          }}>
            ANDY Online
          </div>
        </div>

        {/* Three animation panels */}
        <div style={{ 
          display: "flex", 
          gap: 12,
          justifyContent: "center"
        }}>
          {/* Panel 1 - Initial */}
          <div style={{
            width: 200,
            height: 140,
            background: "linear-gradient(180deg, #e6e6ff 0%, #ccccff 100%)",
            border: "3px solid #003366",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative"
          }}>
            <div style={{ 
              fontSize: 48,
              animation: connectionStep >= 0 ? "fadeIn 0.5s" : "none"
            }}>
              📡
            </div>
          </div>

          {/* Panel 2 - Connecting */}
          <div style={{
            width: 200,
            height: 140,
            background: "linear-gradient(180deg, #e6e6ff 0%, #ccccff 100%)",
            border: "3px solid #003366",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative"
          }}>
            <div style={{ 
              fontSize: 48,
              animation: connectionStep >= 2 ? "slideIn 0.5s" : "none",
              opacity: connectionStep >= 2 ? 1 : 0.3
            }}>
              💻
            </div>
          </div>

          {/* Panel 3 - Connected */}
          <div style={{
            width: 200,
            height: 140,
            background: "linear-gradient(180deg, #e6e6ff 0%, #ccccff 100%)",
            border: "3px solid #003366",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ 
              fontSize: 48,
              animation: connectionStep >= 4 ? "bounce 0.6s" : "none",
              opacity: connectionStep >= 4 ? 1 : 0.3
            }}>
              🎉
            </div>
          </div>
        </div>

        {/* Status text */}
        <div style={{ textAlign: "center" }}>
          <div style={{ 
            fontSize: 16, 
            fontWeight: "bold",
            marginBottom: 16,
            color: "#003366"
          }}>
            {connectionStep >= 4 ? "Connected!" : CONNECTION_STEPS[connectionStep]}
          </div>
          
          {/* Progress bar */}
          <div style={{ 
            width: 640, 
            height: 8,
            background: "#fff",
            border: "2px solid #003366",
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              background: "#003366",
              transition: "width 0.3s ease"
            }} />
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes slideIn {
            from { transform: translateX(-20px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}</style>
      </div>
    );
  }

  // Main UI - AOL Welcome Screen
  return (
    <div style={{ 
      height: "100%", 
      display: "flex",
      background: "white"
    }}>
      {/* Left Sidebar Navigation */}
      <div style={{
        width: 180,
        background: "#f0f0f0",
        borderRight: "2px solid #999",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: "12px 8px"
      }}>
        <Button 
          onClick={() => setActiveTab("mail")}
          style={{ 
            justifyContent: "flex-start", 
            padding: "10px 12px",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8
          }}
        >
          <span style={{ fontSize: 18 }}>📧</span>
          <span>You've Got Design!</span>
        </Button>
        <Button 
          onClick={() => setActiveTab("portfolio")}
          style={{ 
            justifyContent: "flex-start", 
            padding: "10px 12px",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8
          }}
        >
          <span style={{ fontSize: 18 }}>💼</span>
          <span>Portfolio Center</span>
        </Button>
        <Button 
          onClick={() => setActiveTab("about")}
          style={{ 
            justifyContent: "flex-start", 
            padding: "10px 12px",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8
          }}
        >
          <span style={{ fontSize: 18 }}>📖</span>
          <span>About Andy</span>
        </Button>
        <div style={{ height: 1, background: "#ccc", margin: "8px 0" }} />
        <Button 
          style={{ 
            justifyContent: "flex-start", 
            padding: "10px 12px",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8
          }}
        >
          <span style={{ fontSize: 18 }}>🎨</span>
          <span>Design Resources</span>
        </Button>
        <Button 
          style={{ 
            justifyContent: "flex-start", 
            padding: "10px 12px",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 8
          }}
        >
          <span style={{ fontSize: 18 }}>☕</span>
          <span>Dad Jokes Daily</span>
        </Button>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{
          padding: "20px 24px",
          background: "linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%)",
          borderBottom: "2px solid #999",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img 
              src="https://framerusercontent.com/images/OZaPIDWkDAv2nbK4NLl5ixPlnbM.png?width=104&height=104" 
              alt="Andy Online"
              style={{ width: 36, height: 36, objectFit: "contain" }}
            />
            <h1 style={{ 
              fontSize: 32, 
              fontWeight: "bold", 
              color: "#000080",
              margin: 0
            }}>
              Welcome
            </h1>
          </div>
          <div style={{ 
            textAlign: "right",
            fontSize: 12,
            lineHeight: 1.5
          }}>
            <div style={{ fontWeight: "bold", marginBottom: 4, fontSize: 13 }}>
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
            <div style={{ color: "#000", marginBottom: 2 }}>Today's Weather:</div>
            <div style={{ fontSize: 14, fontWeight: "bold", color: "#000080" }}>☀️ Perfect for Design</div>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{
          padding: "14px 24px",
          background: "white",
          borderBottom: "1px solid #999",
          display: "flex",
          gap: 10,
          alignItems: "center"
        }}>
          <input
            type="text"
            placeholder="Search Andy's Work, Dad Jokes, Pizza Recipes..."
            style={{
              flex: 1,
              padding: "8px 12px",
              border: "2px inset #999",
              fontSize: 13,
              fontFamily: "ms_sans_serif, sans-serif",
              background: "white"
            }}
          />
          <Button style={{ fontSize: 12, padding: "8px 20px", fontWeight: "bold" }}>
            Search
          </Button>
        </div>

        {/* Popular Searches */}
        <div style={{
          padding: "10px 24px",
          background: "#ffffcc",
          borderBottom: "1px solid #999",
          fontSize: 12,
          lineHeight: 1.5
        }}>
          <strong style={{ color: "#000" }}>Popular Searches:</strong>{" "}
          <a href="#" style={{ color: "#0000ff", textDecoration: "underline", marginLeft: 8 }}>Figma Tips</a> |
          <a href="#" style={{ color: "#0000ff", textDecoration: "underline", marginLeft: 8 }}>Best Dad Jokes 2026</a> |
          <a href="#" style={{ color: "#0000ff", textDecoration: "underline", marginLeft: 8 }}>Philly Sports Drama</a>
        </div>

        {/* Main Content Grid */}
        <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
            {/* Left Column - Main Content */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Featured Content */}
              <div style={{
                border: "3px solid #000080",
                background: "white"
              }}>
                <div style={{
                  background: "#000080",
                  color: "white",
                  padding: "8px 16px",
                  fontSize: 15,
                  fontWeight: "bold"
                }}>
                  Today on Andy Online
                </div>
                <div style={{ padding: 20 }}>
                  <h3 style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#000", lineHeight: 1.3 }}>
                    How Dad Jokes Make Better Designers
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16, color: "#000" }}>
                    Share laughs, build rapport & create psychological safety. With expert tips from Andy O'Dore.{" "}
                    <a href="#" style={{ color: "#0000ff", fontWeight: "bold", textDecoration: "underline" }}>Get Started</a>
                  </p>
                  <div style={{ fontSize: 13, color: "#000", lineHeight: 2 }}>
                    • Why puns improve user empathy<br/>
                    • The science of groans per minute<br/>
                    • Making stakeholders smile (reluctantly)
                  </div>
                </div>
              </div>

              {/* News Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {/* Top News */}
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12, color: "#000080" }}>
                    Top News:
                  </h3>
                  <div style={{ fontSize: 13, lineHeight: 2, color: "#000" }}>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Atlassian Designer Discovers Infinite Coffee Glitch</a><br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Local Man Runs 5K, Won't Shut Up About It</a><br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Philly Sports: Pain Continues</a>
                  </div>
                </div>

                {/* Business */}
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12, color: "#000080" }}>
                    Career:
                  </h3>
                  <div style={{ fontSize: 13, lineHeight: 2, color: "#000" }}>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>10 Years of Turning "Make It Pop" Into Real Solutions</a><br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>How to Lead With Kindness (And Still Ship)</a>
                  </div>
                </div>

                {/* Entertainment */}
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12, color: "#000080" }}>
                    Life & Family:
                  </h3>
                  <div style={{ fontSize: 13, lineHeight: 2, color: "#000" }}>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Surviving Suburbs with 3 Daughters</a><br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Pizza Dough Recipe (Actually Good)</a><br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Why Everyone Stopped Laughing at My Jokes</a>
                  </div>
                </div>

                {/* Tech */}
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12, color: "#000080" }}>
                    Design:
                  </h3>
                  <div style={{ fontSize: 13, lineHeight: 2, color: "#000" }}>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Design Systems That Don't Make You Cry</a><br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Growth Experiments: A/B Testing Everything (Even This)</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Right Andy Online For You */}
              <div style={{
                background: "linear-gradient(180deg, #ff6699 0%, #cc3366 100%)",
                color: "white",
                padding: 18,
                border: "3px solid #990033"
              }}>
                <h3 style={{ fontSize: 16, fontWeight: "bold", marginBottom: 12 }}>
                  Right Andy for You
                </h3>
                <p style={{ fontSize: 13, marginBottom: 14, lineHeight: 1.6 }}>
                  Choose the experience to match your vibe:
                </p>
                <div style={{ fontSize: 12, textAlign: "left", marginBottom: 14, lineHeight: 2 }}>
                  • Andy.design - Portfolio<br/>
                  • Andy.dad - Joke Archive<br/>
                  • Andy.run - Strava Brags<br/>
                  • Andy.pizza - Recipe Blog
                </div>
                <Button style={{ fontSize: 12, width: "100%", padding: "8px 0", fontWeight: "bold" }}>
                  Explore All
                </Button>
              </div>

              {/* Quick Links */}
              <div style={{
                border: "2px solid #808080",
                background: "white",
                padding: 16
              }}>
                <h3 style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12, color: "#000" }}>
                  Andy Online Shopping
                </h3>
                <div style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 12, color: "#000" }}>
                  <strong>Look Your Best</strong><br/>
                  <span style={{ fontSize: 12 }}>
                    Shop Running Shoes in "Dad Who's Trying"<br/>
                    Buy Now: <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Browse Selection</a>
                  </span>
                </div>
                <div style={{ height: 1, background: "#ccc", margin: "12px 0" }} />
                <div style={{ fontSize: 13, lineHeight: 1.7, color: "#000" }}>
                  <strong>Express Yourself</strong><br/>
                  <span style={{ fontSize: 12 }}>
                    Latest Dad Joke Trends.<br/>
                    <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Shop Now</a>
                  </span>
                </div>
              </div>

              {/* Contact CTA */}
              <div style={{
                background: "#e6f3ff",
                border: "3px solid #0066cc",
                padding: 16
              }}>
                <h3 style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12, color: "#000080" }}>
                  💬 Let's Connect
                </h3>
                <p style={{ fontSize: 13, marginBottom: 14, lineHeight: 1.6, color: "#000" }}>
                  Have a project? Need design help? Just want to talk Philly sports?
                </p>
                <Button style={{ fontSize: 12, width: "100%", padding: "8px 0", fontWeight: "bold" }}>
                  Say Hello →
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div style={{ 
          borderTop: "2px solid #999",
          padding: "8px 24px",
          background: "#c0c0c0",
          fontSize: 12,
          display: "flex",
          justifyContent: "space-between",
          fontWeight: "bold"
        }}>
          <span style={{ color: "#000" }}>🟢 Connected to Andy Online</span>
          <span style={{ color: "#000" }}>Screen Name: AndyGuest | <a href="#" style={{ color: "#0000ff", textDecoration: "underline" }}>Sign Off</a></span>
        </div>
      </div>
    </div>
  );
}

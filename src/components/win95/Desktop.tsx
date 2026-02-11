"use client";

import { useState, useEffect, useRef } from "react";
import { useWindowManager } from "@/contexts/WindowManagerContext";
import type { CaseStudy } from "@/lib/case-studies";
import { DraggableIcon } from "./DraggableIcon";
import { FakeBrowserWindow } from "./FakeBrowserWindow";
import { MusicWindow } from "./MusicWindow";
import { PaintWindow } from "./PaintWindow";
import { PortfolioFolderWindow } from "./PortfolioFolderWindow";
import { Win95Window } from "./Win95Window";
import { Taskbar } from "./Taskbar";
import { StartMenu } from "./StartMenu";
import { MinesweeperWindow } from "./MinesweeperWindow";
import { SolitaireWindow } from "./SolitaireWindow";
import { NotepadWindow } from "./NotepadWindow";
import { CalculatorWindow } from "./CalculatorWindow";
import { MyComputerWindow } from "./MyComputerWindow";
import { RecycleBinWindow } from "./RecycleBinWindow";
import { DOSPromptWindow } from "./DOSPromptWindow";
import { AndyOnlineWindow } from "./AndyOnlineWindow";
import { AndyIMWindow } from "./AndyIMWindow";
import { AndyIMChatWindow } from "./AndyIMChatWindow";
import { FlyingToastersWindow } from "./FlyingToastersWindow";
import { QuakeWindow } from "./QuakeWindow";
import { Computer, FolderOpen, RecycleFull, Network, CdMusic, Textchat, Progman34 } from "@react95/icons";
import { Panel, Button } from "react95";

interface DesktopProps {
  caseStudies: CaseStudy[];
}

interface DesktopIconState {
  id: string;
  label: string;
  icon: React.ReactNode;
  x: number;
  y: number;
  onClick: () => void;
}

interface ContextMenuState {
  show: boolean;
  x: number;
  y: number;
  submenu?: string;
}

const WALLPAPERS = [
  { id: "bliss", name: "Bliss (Windows XP)", url: "/images/bliss-wallpaper.png", type: "image" as const, dark: false },
  { id: "clouds", name: "Clouds (Windows 95)", url: "/images/clouds-win95.png", type: "image" as const, dark: false },
  { id: "synthwave", name: "Synthwave", type: "synthwave" as const, dark: true },
  { id: "teal", name: "Teal (Classic)", color: "#008080", type: "solid" as const, dark: true },
  { id: "circles", name: "Circles", url: "/images/pattern-circles.png", type: "pattern" as const, dark: true },
  { id: "triangles", name: "Triangles", url: "/images/pattern-triangles.png", type: "pattern" as const, dark: true },
  { id: "houndstooth", name: "Houndstooth", url: "/images/pattern-houndstooth.png", type: "pattern" as const, dark: true },
  { id: "thatch", name: "Black Thatch", url: "/images/pattern-thatch.png", type: "pattern" as const, dark: true },
  { id: "rivets", name: "Blue Rivets", url: "/images/pattern-rivets.png", type: "pattern" as const, dark: true },
  { id: "blocks", name: "Red Blocks", url: "/images/pattern-blocks.png", type: "pattern" as const, dark: true },
];

export function Desktop({ caseStudies }: DesktopProps) {
  const { windows, activeId, openWindow, closeWindow, focusWindow, updateWindowPosition, updateWindowSize, minimizeWindow, maximizeWindow } =
    useWindowManager();

  const [contextMenu, setContextMenu] = useState<ContextMenuState>({ show: false, x: 0, y: 0 });
  const [currentWallpaper, setCurrentWallpaper] = useState(WALLPAPERS[0]);
  const [showProperties, setShowProperties] = useState(false);

  const hasOpenedInitialWindows = useRef(false);

  // Play Windows 95 startup sound when desktop loads
  useEffect(() => {
    if (hasOpenedInitialWindows.current) return;
    hasOpenedInitialWindows.current = true;

    try {
      const audio = new Audio("/audio/win95-startup.mp3");
      audio.play().catch(() => {
        console.log("Win95 startup sound not available");
      });
    } catch (e) {
      console.log("Error loading Win95 startup sound");
    }

    // Automatically open Andy Instant Messenger
    openWindow({ type: "andy-im", title: "Andy Instant Messenger" });
    
    // Automatically open browser with About page
    openWindow({ 
      type: "browser", 
      title: "About - Andy O'Dore",
      props: { url: "/about", title: "About - Andy O'Dore" }
    });
  }, []);

  // Icon positions
  const [icons, setIcons] = useState<DesktopIconState[]>([
    {
      id: "my-computer",
      label: "My Computer",
      icon: <Computer variant="32x32_4" />,
      x: 20,
      y: 20,
      onClick: () => openWindow({ type: "my-computer", title: "My Computer" }),
    },
    {
      id: "recycle-bin",
      label: "Recycle Bin",
      icon: <RecycleFull variant="32x32_4" />,
      x: 20,
      y: 100,
      onClick: () => openWindow({ type: "recycle-bin", title: "Recycle Bin" }),
    },
    {
      id: "andy-online",
      label: "Andy Online",
      icon: <img src="/images/aol-icon.png" alt="Andy Online" style={{ width: 32, height: 32 }} />,
      x: 20,
      y: 180,
      onClick: () => openWindow({ type: "andy-online", title: "Andy Online" }),
    },
    {
      id: "portfolio",
      label: "Portfolio",
      icon: <FolderOpen variant="32x32_4" />,
      x: 20,
      y: 260,
      onClick: () => openWindow({ type: "portfolio", title: "Portfolio" }),
    },
    {
      id: "music",
      label: "Music",
      icon: <CdMusic variant="32x32_4" />,
      x: 20,
      y: 340,
      onClick: () => openWindow({ type: "music", title: "Music" }),
    },
    {
      id: "andy-im",
      label: "Andy IM",
      icon: <Textchat variant="32x32_4" />,
      x: 20,
      y: 420,
      onClick: () => openWindow({ type: "andy-im", title: "Andy Instant Messenger" }),
    },
    {
      id: "flying-toasters",
      label: "Flying Toasters",
      icon: <Progman34 variant="32x32_4" />,
      x: 20,
      y: 500,
      onClick: () => openWindow({ type: "flying-toasters", title: "After Dark: Flying Toasters", isMaximized: true }),
    },
    {
      id: "quake",
      label: "Quake",
      icon: <img src="/images/quake-icon.png" alt="Quake" style={{ width: 32, height: 32 }} />,
      x: 20,
      y: 580,
      onClick: () => openWindow({ type: "quake", title: "Quake" }),
    },
  ]);

  const updateIconPosition = (id: string, x: number, y: number) => {
    setIcons((prev) => prev.map((icon) => (icon.id === id ? { ...icon, x, y } : icon)));
  };

  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  // Arrange icons functions
  const arrangeIconsByName = () => {
    const sorted = [...icons].sort((a, b) => a.label.localeCompare(b.label));
    sorted.forEach((icon, index) => {
      icon.x = 20;
      icon.y = 20 + index * 80;
    });
    setIcons(sorted);
    setContextMenu({ show: false, x: 0, y: 0 });
  };

  const lineUpIcons = () => {
    const snapped = icons.map((icon, index) => ({
      ...icon,
      x: 20,
      y: 20 + index * 80,
    }));
    setIcons(snapped);
    setContextMenu({ show: false, x: 0, y: 0 });
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      show: true,
      x: e.clientX,
      y: e.clientY,
    });
    setIsStartMenuOpen(false);
  };

  const handleContextMenuAction = (action: string) => {
    switch (action) {
      case "arrange-name":
        arrangeIconsByName();
        break;
      case "lineup":
        lineUpIcons();
        break;
      case "refresh":
        window.location.reload();
        break;
      case "portfolio":
        openWindow({ type: "portfolio", title: "Portfolio" });
        setContextMenu({ show: false, x: 0, y: 0 });
        break;
      case "contact":
        window.open("mailto:andy@andyodore.com", "_blank");
        setContextMenu({ show: false, x: 0, y: 0 });
        break;
      case "resume":
        // You can add actual resume link here
        alert("Resume download coming soon!");
        setContextMenu({ show: false, x: 0, y: 0 });
        break;
      case "github":
        window.open("https://github.com", "_blank");
        setContextMenu({ show: false, x: 0, y: 0 });
        break;
      case "properties":
        setShowProperties(true);
        setContextMenu({ show: false, x: 0, y: 0 });
        break;
      case "screensaver":
        openWindow({ type: "flying-toasters", title: "After Dark: Flying Toasters", isMaximized: true });
        setContextMenu({ show: false, x: 0, y: 0 });
        break;
      default:
        setContextMenu({ show: false, x: 0, y: 0 });
    }
  };

  const getBackgroundStyle = () => {
    if (currentWallpaper.type === "synthwave") {
      return {
        className: "synthwave-bg",
        style: {
          padding: 16,
        },
      };
    }
    if (currentWallpaper.type === "pattern") {
      return {
        className: "",
        style: {
          backgroundImage: `url('${currentWallpaper.url}')`,
          backgroundRepeat: "repeat",
          backgroundSize: "auto",
          padding: 16,
        },
      };
    }
    if (currentWallpaper.type === "solid") {
      return {
        className: "",
        style: {
          background: currentWallpaper.color,
          padding: 16,
        },
      };
    }
    // image type
    return {
      className: "",
      style: {
        backgroundImage: `url('${currentWallpaper.url}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: 16,
      },
    };
  };

  const bgStyle = getBackgroundStyle();

  return (
    <div
      className={`min-h-screen win95-cursor ${bgStyle.className} ${currentWallpaper.dark ? "dark-wallpaper" : ""}`}
      style={{ ...bgStyle.style, overflow: "hidden" }}
      onContextMenu={handleContextMenu}
      onClick={() => {
        setContextMenu({ show: false, x: 0, y: 0 });
        setIsStartMenuOpen(false);
      }}
    >
      {/* Synthwave animated layers */}
      {currentWallpaper.type === "synthwave" && (
        <>
          <div className="synthwave-stars" />
          <div className="synthwave-sun" />
          <div className="synthwave-grid">
            <div className="synthwave-grid-inner" />
          </div>
        </>
      )}

      {/* Desktop icons */}
      {icons.map((icon) => (
        <DraggableIcon
          key={icon.id}
          label={icon.label}
          icon={icon.icon}
          x={icon.x}
          y={icon.y}
          onClick={icon.onClick}
          onPositionChange={(x, y) => updateIconPosition(icon.id, x, y)}
        />
      ))}

      {/* Open windows */}
      {windows
        .filter((win) => !win.isMinimized)
        .map((win) => {
          const isActive = win.id === activeId;
          let content = null;

          switch (win.type) {
            case "portfolio":
              content = <PortfolioFolderWindow caseStudies={caseStudies} />;
              break;
            case "music":
              content = <MusicWindow />;
              break;
            case "paint":
              content = <PaintWindow />;
              break;
            case "browser":
              content = win.props ? <FakeBrowserWindow url={win.props.url} title={win.props.title} /> : null;
              break;
            case "minesweeper":
              content = <MinesweeperWindow />;
              break;
            case "solitaire":
              content = <SolitaireWindow />;
              break;
            case "notepad":
              content = <NotepadWindow />;
              break;
            case "calculator":
              content = <CalculatorWindow />;
              break;
            case "my-computer":
              content = <MyComputerWindow />;
              break;
            case "recycle-bin":
              content = <RecycleBinWindow />;
              break;
            case "dos-prompt":
              content = <DOSPromptWindow />;
              break;
            case "andy-online":
              content = <AndyOnlineWindow />;
              break;
            case "andy-im":
              content = <AndyIMWindow />;
              break;
            case "andy-im-chat":
              content = win.data?.buddy ? (
                <AndyIMChatWindow 
                  buddy={win.data.buddy} 
                  autoMessage={win.data.autoMessage}
                />
              ) : null;
              break;
            case "flying-toasters":
              content = <FlyingToastersWindow />;
              break;
            case "quake":
              content = <QuakeWindow />;
              break;
          }

          const defaultSizes = {
            browser: { width: 1280, height: 960 },
            portfolio: { width: 960, height: 640 },
            music: { width: 640, height: 760 },
            minesweeper: { width: 320, height: 380 },
            solitaire: { width: 640, height: 480 },
            notepad: { width: 480, height: 360 },
            calculator: { width: 240, height: 320 },
            "my-computer": { width: 480, height: 360 },
            "recycle-bin": { width: 400, height: 320 },
            "dos-prompt": { width: 600, height: 400 },
            "andy-online": { width: 900, height: 600 },
            "andy-im": { width: 350, height: 960 },
            "andy-im-chat": { width: 480, height: 400 },
            "flying-toasters": { width: 800, height: 600 },
            "quake": { width: 1200, height: 800 },
          };

          const size = defaultSizes[win.type as keyof typeof defaultSizes] || { width: 480, height: 320 };

          return (
            <Win95Window
              key={win.id}
              id={win.id}
              title={win.title}
              onClose={() => {
                // Play goodbye sound for Andy Online
                if (win.type === "andy-online") {
                  try {
                    const goodbyeAudio = new Audio("/audio/aol-goodbye.wav");
                    goodbyeAudio.play().catch(() => {
                      console.log("Goodbye sound not available");
                    });
                  } catch (e) {
                    console.log("Goodbye sound not available");
                  }
                }
                closeWindow(win.id);
              }}
              onFocus={() => focusWindow(win.id)}
              onUpdatePosition={(left, top) => updateWindowPosition(win.id, left, top)}
              onUpdateSize={(width, height) => updateWindowSize(win.id, width, height)}
              onMinimize={() => minimizeWindow(win.id)}
              onMaximize={() => maximizeWindow(win.id)}
              isActive={isActive}
              left={win.left}
              top={win.top}
              width={win.width}
              height={win.height}
              isMaximized={win.isMaximized}
              defaultWidth={size.width}
              defaultHeight={size.height}
            >
              {content}
            </Win95Window>
          );
        })}

      {/* Context Menu */}
      {contextMenu.show && (
        <div
          className="win95-cursor"
          style={{
            position: "fixed",
            left: contextMenu.x,
            top: contextMenu.y,
            zIndex: 9999,
            background: "#c0c0c0",
            border: "2px solid #fff",
            borderRightColor: "#808080",
            borderBottomColor: "#808080",
            minWidth: 180,
            boxShadow: "2px 2px 4px rgba(0,0,0,0.3)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Arrange Icons */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setContextMenu(prev => ({ ...prev, submenu: "arrange" }))}
            onMouseLeave={() => setContextMenu(prev => ({ ...prev, submenu: undefined }))}
          >
            <div
              style={{
                padding: "4px 24px 4px 12px",
                fontSize: 11,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              <span>Arrange Icons</span>
              <span>▶</span>
            </div>
            {contextMenu.submenu === "arrange" && (
              <div
                style={{
                  position: "absolute",
                  left: "100%",
                  top: 0,
                  background: "#c0c0c0",
                  border: "2px solid #fff",
                  borderRightColor: "#808080",
                  borderBottomColor: "#808080",
                  minWidth: 140,
                  boxShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  onClick={() => handleContextMenuAction("arrange-name")}
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  by Name
                </div>
                <div
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer", color: "#808080" }}
                >
                  by Type
                </div>
                <div
                  onClick={() => handleContextMenuAction("lineup")}
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  Auto Arrange
                </div>
              </div>
            )}
          </div>

          <div
            onClick={() => handleContextMenuAction("lineup")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            Line Up Icons
          </div>

          <div style={{ height: 1, background: "#808080", margin: "2px 0" }} />

          <div
            onClick={() => handleContextMenuAction("refresh")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            Refresh
          </div>

          <div style={{ height: 1, background: "#808080", margin: "2px 0" }} />

          {/* New submenu */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setContextMenu(prev => ({ ...prev, submenu: "new" }))}
            onMouseLeave={() => setContextMenu(prev => ({ ...prev, submenu: undefined }))}
          >
            <div
              style={{
                padding: "4px 24px 4px 12px",
                fontSize: 11,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              <span>New</span>
              <span>▶</span>
            </div>
            {contextMenu.submenu === "new" && (
              <div
                style={{
                  position: "absolute",
                  left: "100%",
                  top: 0,
                  background: "#c0c0c0",
                  border: "2px solid #fff",
                  borderRightColor: "#808080",
                  borderBottomColor: "#808080",
                  minWidth: 140,
                  boxShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer", color: "#808080" }}
                >
                  Folder
                </div>
                <div
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer", color: "#808080" }}
                >
                  Shortcut
                </div>
                <div
                  onClick={() => handleContextMenuAction("notepad")}
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  Text Document
                </div>
              </div>
            )}
          </div>

          <div style={{ height: 1, background: "#808080", margin: "2px 0" }} />

          {/* Portfolio Actions */}
          <div
            onClick={() => handleContextMenuAction("portfolio")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer", fontWeight: "bold" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            📁 View Portfolio
          </div>

          <div
            onClick={() => handleContextMenuAction("contact")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            📧 Contact Andy
          </div>

          <div
            onClick={() => handleContextMenuAction("resume")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            📄 Download Resume
          </div>

          <div style={{ height: 1, background: "#808080", margin: "2px 0" }} />

          {/* Wallpaper submenu */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setContextMenu(prev => ({ ...prev, submenu: "wallpaper" }))}
            onMouseLeave={() => setContextMenu(prev => ({ ...prev, submenu: undefined }))}
          >
            <div
              style={{
                padding: "4px 24px 4px 12px",
                fontSize: 11,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              <span>Change Wallpaper</span>
              <span>▶</span>
            </div>
            {contextMenu.submenu === "wallpaper" && (
              <div
                style={{
                  position: "absolute",
                  left: "100%",
                  top: 0,
                  background: "#c0c0c0",
                  border: "2px solid #fff",
                  borderRightColor: "#808080",
                  borderBottomColor: "#808080",
                  minWidth: 160,
                  boxShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                {WALLPAPERS.map((wp) => (
                  <div
                    key={wp.id}
                    onClick={() => {
                      setCurrentWallpaper(wp);
                      setContextMenu({ show: false, x: 0, y: 0 });
                    }}
                    style={{
                      padding: "4px 12px",
                      fontSize: 11,
                      cursor: "pointer",
                      background: currentWallpaper.id === wp.id ? "#000080" : "transparent",
                      color: currentWallpaper.id === wp.id ? "white" : "#000",
                    }}
                    className="hover:bg-[#000080] hover:text-white"
                  >
                    {currentWallpaper.id === wp.id && "✓ "}
                    {wp.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Easter Eggs submenu */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setContextMenu(prev => ({ ...prev, submenu: "easter" }))}
            onMouseLeave={() => setContextMenu(prev => ({ ...prev, submenu: undefined }))}
          >
            <div
              style={{
                padding: "4px 24px 4px 12px",
                fontSize: 11,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              <span>Easter Eggs</span>
              <span>▶</span>
            </div>
            {contextMenu.submenu === "easter" && (
              <div
                style={{
                  position: "absolute",
                  left: "100%",
                  top: 0,
                  background: "#c0c0c0",
                  border: "2px solid #fff",
                  borderRightColor: "#808080",
                  borderBottomColor: "#808080",
                  minWidth: 160,
                  boxShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  onClick={() => handleContextMenuAction("screensaver")}
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  🍞 Flying Toasters
                </div>
                <div
                  onClick={() => {
                    openWindow({ type: "minesweeper", title: "Minesweeper" });
                    setContextMenu({ show: false, x: 0, y: 0 });
                  }}
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  💣 Minesweeper
                </div>
                <div
                  onClick={() => {
                    openWindow({ type: "paint", title: "Paint" });
                    setContextMenu({ show: false, x: 0, y: 0 });
                  }}
                  style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  🎨 Paint
                </div>
              </div>
            )}
          </div>

          <div
            onClick={() => handleContextMenuAction("github")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            💻 View Source Code
          </div>

          <div style={{ height: 1, background: "#808080", margin: "2px 0" }} />

          <div
            onClick={() => handleContextMenuAction("properties")}
            style={{ padding: "4px 12px", fontSize: 11, cursor: "pointer" }}
            className="hover:bg-[#000080] hover:text-white"
          >
            Properties
          </div>
        </div>
      )}

      {/* Properties Dialog */}
      {showProperties && (
        <>
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.5)",
              zIndex: 10000,
            }}
            onClick={() => setShowProperties(false)}
          />
          <div
            style={{
              position: "fixed",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 10001,
              width: 400,
            }}
          >
            <Panel
              variant="outside"
              shadow
              style={{
                padding: 0,
                background: "#c0c0c0",
              }}
            >
              {/* Title Bar */}
              <div
                style={{
                  background: "linear-gradient(90deg, #000080, #1084d0)",
                  color: "white",
                  padding: "3px 8px",
                  fontSize: 11,
                  fontWeight: "bold",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>Andy95 Properties</span>
                <Button
                  onClick={() => setShowProperties(false)}
                  style={{ padding: "0 6px", fontSize: 10, minWidth: 16, minHeight: 14 }}
                >
                  ×
                </Button>
              </div>

              {/* Content */}
              <div style={{ padding: 16 }}>
                <div style={{ fontSize: 11, lineHeight: 1.6 }}>
                  <div style={{ marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid #808080" }}>
                    <div style={{ fontSize: 13, fontWeight: "bold", marginBottom: 8 }}>
                      Andy O'Dore - Portfolio
                    </div>
                    <div style={{ color: "#000" }}>Windows 95 Retro Edition</div>
                  </div>

                  <div style={{ marginBottom: 8 }}>
                    <strong>Role:</strong> Lead Product Designer
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <strong>Company:</strong> Atlassian
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <strong>Location:</strong> Philadelphia, PA
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <strong>Email:</strong> andy@andyodore.com
                  </div>

                  <div style={{ marginTop: 12, paddingTop: 8, borderTop: "1px solid #808080", fontSize: 10, color: "#666" }}>
                    Built with React, Next.js, and React95
                    <br />
                    © 2026 Andy O'Dore
                  </div>
                </div>

                <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
                  <Button onClick={() => setShowProperties(false)}>
                    OK
                  </Button>
                </div>
              </div>
            </Panel>
          </div>
        </>
      )}

      <Taskbar onStartClick={() => setIsStartMenuOpen((prev) => !prev)} />
      <StartMenu isOpen={isStartMenuOpen} onClose={() => setIsStartMenuOpen(false)} />
    </div>
  );
}

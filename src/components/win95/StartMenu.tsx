"use client";

import { useWindowManager } from "@/contexts/WindowManagerContext";

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StartMenu({ isOpen, onClose }: StartMenuProps) {
  const { openWindow } = useWindowManager();

  if (!isOpen) return null;

  const handleItemClick = (type: any, title: string) => {
    openWindow({ type, title });
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 90,
        }}
        onClick={onClose}
      />

      {/* Start menu */}
      <div
        style={{
          position: "fixed",
          bottom: 40,
          left: 4,
          zIndex: 95,
          width: 256,
          background: "#c0c0c0",
          border: "2px solid #fff",
          borderRightColor: "#808080",
          borderBottomColor: "#808080",
          boxShadow: "2px 2px 0 rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ display: "flex" }}>
          {/* Sidebar */}
          <div
            style={{
              width: 32,
              background: "#000080",
              color: "#fff",
              fontSize: 11,
              fontWeight: "bold",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              padding: "8px 0",
            }}
          >
            <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
              Andy 95
            </span>
          </div>

          {/* Menu items */}
          <div style={{ flex: 1, padding: "4px 0" }}>
            {/* Programs with submenu */}
            <div style={{ position: "relative" }} className="group">
              <div
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "6px 12px",
                  fontSize: 13,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
                className="hover:bg-[#000080] hover:text-white"
              >
                <span>Programs</span>
                <span>▶</span>
              </div>
              {/* Submenu */}
              <div
                className="hidden group-hover:block"
                style={{
                  position: "absolute",
                  left: "100%",
                  top: 0,
                  width: 192,
                  background: "#c0c0c0",
                  border: "2px solid #fff",
                  borderRightColor: "#808080",
                  borderBottomColor: "#808080",
                  padding: "4px 0",
                }}
              >
                <div
                  onClick={() => handleItemClick("portfolio", "Portfolio")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "6px 12px",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  Portfolio
                </div>
                <div
                  onClick={() => handleItemClick("andy-online", "Andy Online")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "6px 12px",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  Andy Online
                </div>
                <div
                  onClick={() => handleItemClick("andy-im", "Andy Instant Messenger")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "6px 12px",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                  className="hover:bg-[#000080] hover:text-white"
                >
                  Andy Instant Messenger
                </div>

                {/* Games nested submenu */}
                <div style={{ position: "relative" }} className="group/games">
                  <div
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "6px 12px",
                      fontSize: 13,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                    className="hover:bg-[#000080] hover:text-white"
                  >
                    <span>Games</span>
                    <span>▶</span>
                  </div>
                  <div
                    className="hidden group-hover/games:block"
                    style={{
                      position: "absolute",
                      left: "100%",
                      top: 0,
                      width: 160,
                      background: "#c0c0c0",
                      border: "2px solid #fff",
                      borderRightColor: "#808080",
                      borderBottomColor: "#808080",
                      padding: "4px 0",
                    }}
                  >
                    <div
                      onClick={() => handleItemClick("minesweeper", "Minesweeper")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Minesweeper
                    </div>
                    <div
                      onClick={() => handleItemClick("solitaire", "Solitaire")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Solitaire
                    </div>
                    <div
                      onClick={() => handleItemClick("quake", "Quake")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Quake
                    </div>
                  </div>
                </div>

                {/* Accessories nested submenu */}
                <div style={{ position: "relative" }} className="group/accessories">
                  <div
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "6px 12px",
                      fontSize: 13,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                    className="hover:bg-[#000080] hover:text-white"
                  >
                    <span>Accessories</span>
                    <span>▶</span>
                  </div>
                  <div
                    className="hidden group-hover/accessories:block"
                    style={{
                      position: "absolute",
                      left: "100%",
                      top: 0,
                      width: 160,
                      background: "#c0c0c0",
                      border: "2px solid #fff",
                      borderRightColor: "#808080",
                      borderBottomColor: "#808080",
                      padding: "4px 0",
                    }}
                  >
                    <div
                      onClick={() => handleItemClick("notepad", "Notepad")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Notepad
                    </div>
                    <div
                      onClick={() => handleItemClick("paint", "Paint")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Paint
                    </div>
                    <div
                      onClick={() => handleItemClick("calculator", "Calculator")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Calculator
                    </div>
                    <div
                      onClick={() => handleItemClick("dos-prompt", "MS-DOS Prompt")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      MS-DOS Prompt
                    </div>
                  </div>
                </div>

                {/* Entertainment nested submenu */}
                <div style={{ position: "relative" }} className="group/entertainment">
                  <div
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "6px 12px",
                      fontSize: 13,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                    className="hover:bg-[#000080] hover:text-white"
                  >
                    <span>Entertainment</span>
                    <span>▶</span>
                  </div>
                  <div
                    className="hidden group-hover/entertainment:block"
                    style={{
                      position: "absolute",
                      left: "100%",
                      top: 0,
                      width: 180,
                      background: "#c0c0c0",
                      border: "2px solid #fff",
                      borderRightColor: "#808080",
                      borderBottomColor: "#808080",
                      padding: "4px 0",
                    }}
                  >
                    <div
                      onClick={() => handleItemClick("music", "Music Player")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Music Player
                    </div>
                    <div
                      onClick={() => handleItemClick("flying-toasters", "After Dark: Flying Toasters")}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "6px 12px",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                      className="hover:bg-[#000080] hover:text-white"
                    >
                      Flying Toasters
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ height: 1, background: "#808080", margin: "4px 8px" }} />

            <div
              style={{
                width: "100%",
                textAlign: "left",
                padding: "6px 12px",
                fontSize: 13,
                cursor: "pointer",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              Documents
            </div>
            <div
              style={{
                width: "100%",
                textAlign: "left",
                padding: "6px 12px",
                fontSize: 13,
                cursor: "pointer",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              Settings
            </div>
            <div
              style={{
                width: "100%",
                textAlign: "left",
                padding: "6px 12px",
                fontSize: 13,
                cursor: "pointer",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              Find
            </div>
            <div
              style={{
                width: "100%",
                textAlign: "left",
                padding: "6px 12px",
                fontSize: 13,
                cursor: "pointer",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              Help
            </div>

            <div style={{ height: 1, background: "#808080", margin: "4px 8px" }} />

            <div
              onClick={onClose}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "6px 12px",
                fontSize: 13,
                cursor: "pointer",
              }}
              className="hover:bg-[#000080] hover:text-white"
            >
              Shut Down...
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

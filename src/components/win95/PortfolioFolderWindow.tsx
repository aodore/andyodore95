"use client";

import { useWindowManager } from "@/contexts/WindowManagerContext";
import type { CaseStudy } from "@/lib/case-studies";
import { useState } from "react";
import { Explorer100 } from "@react95/icons";

interface PortfolioFolderWindowProps {
  caseStudies: CaseStudy[];
}

export function PortfolioFolderWindow({ caseStudies }: PortfolioFolderWindowProps) {
  const { openWindow } = useWindowManager();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const openCaseStudy = (study: CaseStudy) => {
    openWindow({
      type: "browser",
      title: study.title,
      props: {
        url: `/work/${study.slug}`,
        title: study.title,
      }
    });
  };

  const openWorkIndex = () => {
    openWindow({
      type: "browser",
      title: "Case studies",
      props: { url: "/work", title: "Case studies" }
    });
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#fff" }}>
      {/* Toolbar */}
      <div style={{
        padding: "4px 8px",
        background: "#c0c0c0",
        borderBottom: "1px solid #808080",
        fontSize: 11,
        display: "flex",
        gap: 8,
        alignItems: "center",
      }}>
        <span style={{ fontWeight: "bold" }}>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>

      {/* Address/Location Bar */}
      <div style={{
        padding: "4px 8px",
        background: "#c0c0c0",
        borderBottom: "1px solid #808080",
        fontSize: 11,
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}>
        <span style={{ color: "#000" }}>📂 Location:</span>
        <div style={{
          flex: 1,
          background: "#fff",
          border: "2px inset #808080",
          padding: "2px 6px",
          fontFamily: "ms_sans_serif, sans-serif",
        }}>
          C:\Andy95\Desktop\Portfolio
        </div>
      </div>

      {/* Icon Grid */}
      <div style={{
        flex: 1,
        overflow: "auto",
        padding: 16,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
        gap: 16,
        alignContent: "start",
      }}>
        {/* Case Studies Index */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            cursor: "pointer",
            padding: 4,
            background: selectedItem === "index" ? "#000080" : "transparent",
          }}
          onClick={() => setSelectedItem("index")}
          onDoubleClick={openWorkIndex}
        >
          <Explorer100 variant="32x32_4" />
          <div style={{
            fontSize: 11,
            textAlign: "center",
            wordBreak: "break-word",
            color: selectedItem === "index" ? "#fff" : "#000",
            maxWidth: "100%",
          }}>
            Case Studies
          </div>
        </div>

        {/* Individual Case Studies */}
        {caseStudies.map((study) => (
          <div
            key={study.slug}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              cursor: "pointer",
              padding: 4,
              background: selectedItem === study.slug ? "#000080" : "transparent",
            }}
            onClick={() => setSelectedItem(study.slug)}
            onDoubleClick={() => openCaseStudy(study)}
          >
            <Explorer100 variant="32x32_4" />
            <div style={{
              fontSize: 11,
              textAlign: "center",
              wordBreak: "break-word",
              color: selectedItem === study.slug ? "#fff" : "#000",
              maxWidth: "100%",
              lineHeight: 1.2,
            }}>
              {study.title}
            </div>
          </div>
        ))}
      </div>

      {/* Status Bar */}
      <div style={{
        padding: "2px 8px",
        background: "#c0c0c0",
        borderTop: "2px solid #fff",
        fontSize: 11,
        display: "flex",
        justifyContent: "space-between",
      }}>
        <span>{caseStudies.length + 1} object(s)</span>
        <span>My Computer</span>
      </div>
    </div>
  );
}

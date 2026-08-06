import React from "react";

function CurrentControlsPanel({ modeName, noteMapping }) {
  const directionOrder = [
    { label: "UP", arrow: "↑" },
    { label: "RIGHT", arrow: "→" },
    { label: "DOWN", arrow: "↓" },
    { label: "LEFT", arrow: "←" },
  ];

  function getNoteForDirection(direction) {
    if (!noteMapping) {
      return "--";
    }
    const noteEntry = Object.entries(noteMapping).find(([, mappedDirection]) => mappedDirection === direction);
    return noteEntry ? noteEntry[0] : "--";
  }

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 6,
        padding: 12,
        maxWidth: 260,
        backgroundColor: "#fafafa",
        marginTop: 16,
      }}
    >
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontWeight: "bold", fontSize: 16, marginBottom: 4 }}>Current Controls</div>
        <div style={{ color: "#555" }}>Mode: {modeName}</div>
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {directionOrder.map(({ label, arrow }) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace" }}>
            <span>{arrow} {label}</span>
            <span>{getNoteForDirection(label)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CurrentControlsPanel;

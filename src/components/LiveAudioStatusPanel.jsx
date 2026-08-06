import React, { useEffect, useState } from "react";

function LiveAudioStatusPanel({ audioManager }) {
  const [microphoneConnected, setMicrophoneConnected] = useState(false);
  const [note, setNote] = useState(null);
  const [direction, setDirection] = useState(null);
  const [clarity, setClarity] = useState(null);

  useEffect(() => {
    let unsubscribe = null;

    function handleSnapshot(snapshot) {
      setMicrophoneConnected(!!snapshot.microphoneConnected);
      setNote(snapshot.note ?? null);
      setDirection(snapshot.direction ?? null);
      setClarity(snapshot.clarity ?? null);
    }

    if (audioManager && typeof audioManager.subscribe === "function") {
      unsubscribe = audioManager.subscribe(handleSnapshot);
    } else {
      // No audio manager: show disconnected/default state
      handleSnapshot({
        microphoneConnected: false,
        note: null,
        direction: null,
        clarity: null,
      });
    }

    return () => {
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, [audioManager]);

  return (
    <div style={{ border: "1px solid #ccc", padding: 8, marginTop: 8, display: "inline-block", minWidth: 160 }}>
      <div>
        <strong>Microphone Status:</strong>{" "}
        {microphoneConnected ? "Connected" : "Disconnected"}
      </div>
      <div>
        <strong>Detected Note:</strong>{" "}
        {note ? note : "--"}
      </div>
      <div>
        <strong>Current Direction:</strong>{" "}
        {direction ? direction : "--"}
      </div>
      <div>
        <strong>Detection Clarity:</strong>{" "}
        {clarity != null ? clarity.toFixed(2) : "--"}
      </div>
    </div>
  );
}

export default LiveAudioStatusPanel;

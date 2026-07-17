import { useEffect, useRef, useState } from "react";
import GameEngine from "../game/game-engine";
import AudioManager from "../audio/audio-manager";
import GAME_MODES from "../../config/game-modes";

function GameCanvas() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const audioManagerRef = useRef(null);
  const [score, setScore] = useState(0);
  const [selectedModeKey, setSelectedModeKey] = useState("MEDIUM");
  const selectedMode = GAME_MODES[selectedModeKey];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Create new audio manager and game engine for the selected mode.
    audioManagerRef.current = new AudioManager(selectedMode);
    engineRef.current = new GameEngine(ctx, selectedMode, setScore);

    // Wire audio directions to the engine
    audioManagerRef.current.onDirectionDetected = (direction) => {
      engineRef.current.changeDirection(direction);
    };

    // Resize canvas according to the board
    canvas.width = engineRef.current.board.width;
    canvas.height = engineRef.current.board.height;

    // Reset displayed score and start the game automatically when mode changes
    setScore(0);
    engineRef.current.start();

    function handleKeyDown(event) {
      switch (event.key) {
        case "ArrowUp":
          engineRef.current.changeDirection("UP");
          break;

        case "ArrowDown":
          engineRef.current.changeDirection("DOWN");
          break;

        case "ArrowLeft":
          engineRef.current.changeDirection("LEFT");
          break;

        case "ArrowRight":
          engineRef.current.changeDirection("RIGHT");
          break;
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      // Stop current engine and audio manager before switching/cleanup
      if (engineRef.current) {
        try {
          engineRef.current.stop();
        } catch (e) {
          console.warn("Error stopping GameEngine:", e);
        }
      }

      if (audioManagerRef.current) {
        try {
          audioManagerRef.current.stop();
        } catch (e) {
          console.warn("Error stopping AudioManager:", e);
        }
      }

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedModeKey]);

  function handleModeChange(key) {
    if (key === selectedModeKey) return;
    // Setting the state will trigger the effect which cleans up the previous engine/audio and creates new ones.
    setSelectedModeKey(key);
  }

  return (
    <div>
      <h3>Mode: {selectedMode.name}</h3>
      <div style={{ marginBottom: 8 }}>
        <button onClick={() => handleModeChange("EASY")} disabled={selectedModeKey === "EASY"}>
          Easy
        </button>
        <button onClick={() => handleModeChange("MEDIUM")} disabled={selectedModeKey === "MEDIUM"} style={{ marginLeft: 8 }}>
          Medium
        </button>
        <button onClick={() => handleModeChange("HARD")} disabled={selectedModeKey === "HARD"} style={{ marginLeft: 8 }}>
          Hard
        </button>
      </div>
      <h2>Score: {score}</h2>
      <canvas
        ref={canvasRef}
        style={{
          border: "2px solid black",
        }}
      />
      <div style={{ marginTop: 8 }}>
        <button onClick={() => engineRef.current && engineRef.current.restart()}>
          Restart
        </button>
        <button onClick={() => audioManagerRef.current && audioManagerRef.current.initialize()} style={{ marginLeft: 8 }}>
          Enable Microphone
        </button>
      </div>
    </div>
  );
}

export default GameCanvas;
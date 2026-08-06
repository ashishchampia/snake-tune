import { useEffect, useRef, useState } from "react";
import GameEngine from "../game/game-engine";
import AudioManager from "../audio/audio-manager";
import LiveAudioStatusPanel from "./LiveAudioStatusPanel";
import CurrentControlsPanel from "./CurrentControlsPanel";
import GAME_MODES from "../../config/game-modes";
import "./GameCanvas.css";

function GameCanvas() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const audioManagerRef = useRef(null);
  const microphoneEnabledRef = useRef(false);
  const [audioManager, setAudioManager] = useState(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedModeKey, setSelectedModeKey] = useState("EASY");
  const selectedMode = GAME_MODES[selectedModeKey];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    setGameOver(false);

    // Create new audio manager and make it available to child components via state.
    audioManagerRef.current = new AudioManager(selectedMode);
    setAudioManager(audioManagerRef.current);

    engineRef.current = new GameEngine(ctx, selectedMode, setScore);
 
    // Wire audio directions to the engine
    audioManagerRef.current.onDirectionDetected = (direction) => {
      engineRef.current.changeDirection(direction);
    };
 
    engineRef.current.onGameOver = () => {
      setGameOver(true);
    };
 
    if (microphoneEnabledRef.current) {
      audioManagerRef.current.initialize();
    }

    // Resize canvas according to the board
    canvas.width = engineRef.current.board.width;
    canvas.height = engineRef.current.board.height;

    // Reset displayed score and start the game automatically when mode changes
    setScore(0);
    if (!isPaused) {
      engineRef.current.start();
    }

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

      // Clear audioManager state so LiveAudioStatusPanel unsubscribes
      setAudioManager(null);

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedModeKey]);

  function handleModeChange(key) {
    if (key === selectedModeKey) return;
    // Setting the state will trigger the effect which cleans up the previous engine/audio and creates new ones.
    setSelectedModeKey(key);
  }

  function restartGame() {
    if (engineRef.current) {
      engineRef.current.restart();
    }
    setGameOver(false);
    setIsPaused(false);
  }

  return (
    <div className="game-canvas-root">
      <header className="game-header">
        <div className="game-title">SnakeTune</div>
        <div className="mode-buttons">
          <button onClick={() => handleModeChange("EASY")} disabled={selectedModeKey === "EASY"}>
            Easy
          </button>
          <button onClick={() => handleModeChange("MEDIUM")} disabled={selectedModeKey === "MEDIUM"}>
            Medium
          </button>
          <button onClick={() => handleModeChange("HARD")} disabled={selectedModeKey === "HARD"}>
            Hard
          </button>
        </div>
        <div className="score-display">Score : {score}</div>
      </header>

      <div className="three-column-row">
        <div className="panel-left">
          <div className="panel-inner">
            <CurrentControlsPanel modeName={selectedMode.name} noteMapping={selectedMode.noteMapping} />
          </div>
        </div>

        <div className="panel-center">
          <div className="canvas-wrapper" style={{ position: "relative" }}>
            <canvas
              ref={canvasRef}
              style={{
                border: "2px solid black",
                display: "block",
              }}
            />

            {gameOver && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: "rgba(0, 0, 0, 0.65)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  textAlign: "center",
                  padding: 16,
                }}
              >
                <div style={{ fontSize: 24, fontWeight: "bold", marginBottom: 12 }}>
                  GAME OVER
                </div>
                <div style={{ marginBottom: 18, fontSize: 16 }}>
                  Score: {score}
                </div>
                <button
                  onClick={restartGame}
                  style={{
                    padding: "10px 18px",
                    fontSize: 16,
                    cursor: "pointer",
                    borderRadius: 4,
                    border: "none",
                    backgroundColor: "#ffffff",
                    color: "#000000",
                  }}
                >
                  Play Again
                </button>
              </div>
            )}
          </div>

          <div className="center-controls">
            <button onClick={restartGame}>Restart</button>
            <button onClick={() => {
              if (engineRef.current) {
                if (isPaused) {
                  engineRef.current.start();
                } else {
                  engineRef.current.stop();
                }
              }
              setIsPaused((prev) => !prev);
            }}>
              {isPaused ? "Resume" : "Pause"}
            </button>
          </div>
        </div>

        <div className="panel-right">
          <div className="panel-inner">
            {/* Live audio status panel always visible during gameplay */}
            <LiveAudioStatusPanel audioManager={audioManager} />
          </div>

          <div className="mic-control">
            <button onClick={() => {
              if (audioManagerRef.current) {
                microphoneEnabledRef.current = true;
                audioManagerRef.current.initialize();
              }
            }}>
              Enable Microphone
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default GameCanvas;
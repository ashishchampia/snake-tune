import { useEffect, useRef } from "react";
import { useState } from "react";
import GameEngine from "../game/game-engine";
import AudioManager from "../audio/audio-manager";
import GAME_MODES from "../../config/game-modes";

function GameCanvas() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const audioManagerRef = useRef(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const selectedMode = GAME_MODES.MEDIUM;

    audioManagerRef.current = new AudioManager(selectedMode);

    engineRef.current = new GameEngine(ctx, selectedMode, setScore);

    audioManagerRef.current.onDirectionDetected = (direction) => {
    engineRef.current.changeDirection(direction);
};

    canvas.width = engineRef.current.board.width;
    canvas.height = engineRef.current.board.height;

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
      engineRef.current.stop();
      audioManagerRef.current.stop();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      <h2>Score: {score}</h2>
      <canvas
        ref={canvasRef}
        style={{
          border: "2px solid black",
        }}

      />
      <button
        onClick={() => engineRef.current.restart()}
      >
        Restart
      </button>
      <button
        onClick={() => audioManagerRef.current.initialize()}
      >
        Enable Microphone
      </button>
    </div>

  );
}

export default GameCanvas;
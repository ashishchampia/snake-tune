import { useEffect, useRef } from "react";
import { useState } from "react";
import GameEngine from "../game/game-engine";
import AudioManager from "../audio/audio-manager";

function GameCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const audioManagerRef = useRef(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");

    audioManagerRef.current = new AudioManager();

    engineRef.current = new GameEngine(ctx, setScore);

    audioManagerRef.current.onDirectionDetected = (direction) => {
      engineRef.current.changeDirection(direction);
    };

    const board = engineRef.current.board;

    const dpr = Math.max(1, window.devicePixelRatio || 1);

    function resizeCanvas() {
      // Determine the CSS display size we want for the canvas
      const containerWidth = Math.max(0, container.clientWidth);
      // clamp the scale so canvas never grows beyond its natural size on very large screens
      const desiredDisplayWidth = Math.min(containerWidth, Math.min(window.innerWidth * 0.85, 900));
      const scaleFactor = desiredDisplayWidth / board.width;

      // Set the CSS size
      canvas.style.width = `${Math.round(board.width * scaleFactor)}px`;
      canvas.style.height = `${Math.round(board.height * scaleFactor)}px`;

      // Set the internal resolution with devicePixelRatio to keep it crisp
      canvas.width = Math.round(board.width * scaleFactor * dpr);
      canvas.height = Math.round(board.height * scaleFactor * dpr);

      // Transform the context so existing drawing code using board coordinates still works
      ctx.setTransform(dpr * scaleFactor, 0, 0, dpr * scaleFactor, 0, 0);

      // Re-render after resize to ensure crispness
      if (engineRef.current) engineRef.current.render();
    }

    // Initial setup
    resizeCanvas();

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
    window.addEventListener("resize", resizeCanvas);

    return () => {
      if (engineRef.current) engineRef.current.stop();
      if (audioManagerRef.current) audioManagerRef.current.stop();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="game-layout">
      <section className="game-area" ref={containerRef}>
        <h2 className="score">Score: {score}</h2>

        <div className="canvas-wrap">
          <canvas ref={canvasRef} className="game-canvas" />
        </div>

        <div className="controls">
          <button onClick={() => engineRef.current && engineRef.current.restart()}>
            Restart
          </button>

          <button onClick={() => audioManagerRef.current && audioManagerRef.current.initialize()}>
            Enable Microphone
          </button>
        </div>
      </section>

      <aside className="game-sidebar">
        <p style={{margin:0}}>Mode selector / Sidebar content</p>
      </aside>
    </div>
  );
}

export default GameCanvas;
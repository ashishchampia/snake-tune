import GameCanvas from "./components/GameCanvas.jsx";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px",
      }}
    >
      <GameCanvas />
    </div>
  );
}

export default App;
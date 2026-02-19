import { useState } from "react";
import Square from "./square";
import "./Sumi2.css";

export default function App() {
  const [player, setPlayer] = useState(0); // 0 = Player 1, 1 = Player 2

  function changePlayer() {
    setPlayer((prev) => (prev + 1) % 2);
  }

  function renderSquare(id) {
    return <Square key={id} player={player} />;
  }

  return (
    <div className="page">
      <h1>React Tic-Tac-Toe</h1>

      <div className="board">
        <div className="row">
          {renderSquare(0)}
          {renderSquare(1)}
          {renderSquare(2)}
        </div>

        <div className="info">
          <h2 className="player-text">
            Player {player + 1}
          </h2>

          <button onClick={changePlayer} className="btn">
            Change Player
          </button>
        </div>
      </div>
    </div>
  );
}
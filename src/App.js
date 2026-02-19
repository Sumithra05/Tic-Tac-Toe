// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


// pro1

import { useState } from "react";
import "./style.css";

// export default function App() {
//   const [player, setPlayer] = useState(1);

//   let status = `Player ${player}`;

//   return (
//     <>
//       <div className="gameboard">
//         <div className="grid-row">
//           <button onClick={() => setPlayer(1)}>Button 1</button>
//           <button onClick={() => setPlayer(2)}>Button 2</button>
//           <button onClick={() => alert("Button clicked")}>Button 3</button>
//         </div>

//         <h1>{status}</h1>
//       </div>
//     </>
//   );
// }

// pro2

// export default function App(){
//   const[Player,setPlayer]=useState(0);
//   let status=`Player ${Player}`
//   return(
//     <div className="game-board"
//     onClick={e=>
//     {setPlayer((Player+1)%2);
//       e.target.style.background='pink';
//       e.target.style.width=400}}
//       >
//         <div className="grid-row">
//           <h1>{status}</h1>
//           </div>
//           </div>
    
//   )
// }



// Program 3 -> Creating  Child Components

// function Square(){
//   return(<button></button>)
// }

// export default function App(){
//   const[player,setPlayer]=useState(0);
//   let status=`Player${player}`;

//   return(
//     <div
//     className="game-board"
//     onClick={(e)=>{
//       setPlayer((player+1)%2);
//       status=`Player${player}`;
//       e.target.style.background="yellow"
//     }}
//   >
//     <div className="grid-row">
//     {Square()}
//     {Square()}
//     {Square()}
//     </div>
//   <div>  
//     <h1>{status}</h1>
//     </div>

// </div> 
//   );

// }


// Program 4 -> Passing Props


// function Square({ id, player }) {
//   return (
//     <button onClick={() => alert(`I am Player ${player}`)}>
//       Square {id}
//     </button>
//   );
// }


// export default function App() {
//   const [player, setPlayer] = useState(0);

//   const status = `Player ${player}`;

//   function renderSquare(id) {
//     return <Square id={id} player={player} />;
//   }

//   return (
//     <div
//       className="game-board"
//       onClick={() => {
//         setPlayer((player + 1) % 2);
//       }}
//     >
//       <div className="grid-row">
//         {renderSquare(0)}
//         {renderSquare(1)}
//         {renderSquare(2)}
//       </div>

//       <div>
//         <h1>{status}</h1>
//       </div>
//     </div>
//   );
// }


//program5

// function Square({ player }) {
//   const [color, setColor] = useState("grey");

//   const palette = ["green", "red", "blue"];

//   const getRandomColor = () => {
//     return palette[Math.floor(Math.random() * palette.length)];
//   };

//   return (
//     <button
//       className="square"
//       style={{ backgroundColor: color }}
//       onClick={() => setColor(getRandomColor())}
//     >
//       {player}
//     </button>
//   );
// }


// export default function App() {
//   const [player, setPlayer] = useState(0);

//   const status = `Player ${player}`;

//   const renderSquare = (id) => {
//     return <Square key={id} player={player} />;
//   };

//   return (
//     <div className="game-board">
//       <h1>{status}</h1>

//       <div className="grid-row" onClick={() => setPlayer((player + 1) % 2)}>
//         {renderSquare(0)}
//         {renderSquare(1)}
//         {renderSquare(2)}
//       </div>
//     </div>
//   );
// }

// program 6


// function Square({ id }) {
//   const [color, setColor] = useState("red");

//   const palette = ["green", "yellow", "pink"];

//   const getRandomColor = () => {
//     return palette[Math.floor(Math.random() * palette.length)];
//   };

//   return (
//     <button
//       className="square"
//       style={{ backgroundColor: color }}
//       onClick={(e) => {
//         e.stopPropagation(); 
//         setColor(getRandomColor());
//       }}
//     >
//       {id}
//     </button>
//   );
// }


// export default function App() {
//   const [player, setPlayer] = useState(0);
//   const [mount, setMount] = useState(true);

//   const status = `Player ${player}`;

//   function renderSquare(id) {
//     return <Square key={id} id={id} />;
//   }

//   function toggle() {
//     setMount(!mount);
//   }

//   return (
//     <div
//       className="game-board"
//       onClick={() => setPlayer((player + 1) % 2)}
//     >
//       <div className="grid-row">
//         {mount && renderSquare(0)}
//         {mount && renderSquare(1)}
//         {mount && renderSquare(2)}
//       </div>

//       <div>
//         <h1>{status}</h1>
//         <button onClick={toggle}>
//           {mount ? "Hide" : "Show"}
//         </button>
//       </div>
//     </div>
//   );
// }


//note-2



// function Square({ id }) {
//   const [color, setColor] = useState("red");

//   const palette = ["green", "yellow", "pink"];

//   const getRandomColor = () => {
//     return palette[Math.floor(Math.random() * palette.length)];
//   };

//   return (
//     <button
//       className="square"
//       style={{ backgroundColor: color }}
//       onClick={(e) => {
//         e.stopPropagation(); 
//         setColor(getRandomColor());
//       }}
//     >
//       {id}
//     </button>
//   );
// }

// export default function App() {
//   const [player, setPlayer] = useState(0);
//   const [mount, setMount] = useState(true);

//   const status = `Player ${player}`;

//   function renderSquare(id) {
//     return <Square key={id} id={id} />;
//   }

//   function toggle() {
//     setMount(!mount);
//   }

//   return (
//     <div
//       className="game-board"
//       onClick={() => setPlayer((player + 1) % 2)}
//     >
//       <div className="grid-row">
//         {mount && renderSquare(0)}
//         {mount && renderSquare(1)}
//         {mount && renderSquare(2)}
//       </div>

//       <div>
//         <h1>{status}</h1>
//         <button onClick={toggle}>
//           {mount ? "Hide" : "Show"}
//         </button>
//       </div>
//     </div>
//   );
// }



//note-3

function Square({ value, onClick }) {
  return (
    <button className="block" onClick={onClick}>
      <h1>{value}</h1>
    </button>
  );
}


function checkWinner(squares) {
  const win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < win.length; i++) {
    const [a, b, c] = win[i];
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }
  return null;
}

export default function App() {
  const [player, setPlayer] = useState(0); 
  const [squares, setSquares] = useState(Array(9).fill(null));

  const xo = ["X", "O"];
  const winner = checkWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);

  function handleClick(index) {
    if (squares[index] || winner || isDraw) return;

    const newSquares = squares.slice();
    newSquares[index] = xo[player];
    setSquares(newSquares);
    setPlayer((player + 1) % 2);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setPlayer(0);
  }

  return (
    <div className="game-board">
      <div className="grid-row">
        <Square value={squares[0]} onClick={() => handleClick(0)} />
        <Square value={squares[1]} onClick={() => handleClick(1)} />
        <Square value={squares[2]} onClick={() => handleClick(2)} />
      </div>

      <div className="grid-row">
        <Square value={squares[3]} onClick={() => handleClick(3)} />
        <Square value={squares[4]} onClick={() => handleClick(4)} />
        <Square value={squares[5]} onClick={() => handleClick(5)} />
      </div>

      <div className="grid-row">
        <Square value={squares[6]} onClick={() => handleClick(6)} />
        <Square value={squares[7]} onClick={() => handleClick(7)} />
        <Square value={squares[8]} onClick={() => handleClick(8)} />
      </div>

      <h1>
        {winner
          ? `Winner is Player ${winner}`
          : isDraw
          ? "Game Draw"
          : `Next Player: ${xo[player]}`}
      </h1>

      <button onClick={resetGame}>Reset Game</button>
    </div>
  );
}
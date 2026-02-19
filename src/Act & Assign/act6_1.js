
import React, { useState } from "react";
import Square from "./act6_1";

function App() {
  const [showBlue, setShowBlue] = useState(true);
  const [showRed, setShowRed] = useState(true);

  return (
    <div>
      <h1>React Mount/Unmount</h1>

      <div className="container">
        
        <div className="top-row">
          {showBlue && (  
            <Square
              color="blue"
              onClick={() => setShowBlue(false)}
            />
          )}

          {showRed && (
            <Square
              color="red"
              onClick={() => setShowRed(false)}
            />
          )}
        </div>

       
        <div className="bottom-area"></div>
      </div>

     
      <div className="controls">
        <button onClick={() => setShowBlue(true)}>Mount Blue</button>
        <button onClick={() => setShowRed(true)}>Mount Red</button>
      </div>
    </div>
  );
}

export default App;
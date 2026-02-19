
// import React, { useEffect } from "react";

// function Square({ color, onClick }) {
//   useEffect(() => {
//     console.log(`${color} square mounted`);

//     return () => {
//       console.log(`${color} square unmounted`);
//     };
//   }, [color]);

//   return (
//     <div
//       className={`square ${color}`}
//       onClick={onClick}
//     >
//       +
//     </div>
//   );
// }

// export default Square;



import React from "react";

function Square({ color, onClick }) {
  return (
    <div className={`square ${color}`} onClick={onClick}></div>
  );
}

export default Square;

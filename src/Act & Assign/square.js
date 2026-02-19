export default function Square({ player }) {
  let color;

  if (player === 0) {
    color = "green";
  } else {
    color = "red";
  }

  return (
    <div
      className="square"
      style={{ backgroundColor: color }}
    ></div>
  );
}
import React from "react";
import "./App.css";

function App() {
  const rows = 5;
  const cols = 5;

  // Create a 5x5 matrix of numbers 1–25
  const grid = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => i * cols + j + 1)
  );

  return (
    <div className="App">
      <h2>React Grid Visualization</h2>
      <p>This project demonstrates a simple matrix/grid layout using React.js.</p>

      <div className="grid">
        {grid.map((row, i) => (
          <div key={i} className="row">
            {row.map((num, j) => (
              <div
                key={j}
                className="cell"
                onClick={() => alert(`You clicked cell (${i + 1}, ${j + 1})`)}
              >
                {num}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;


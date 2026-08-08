import { useState } from "react";

const ColorChanger = () => {
  const [backgroundColor, setBackgroundColor] = useState("white");

  const changeColor = (color) => {
    setBackgroundColor(color);
  };

  const resetColor = () => {
    setBackgroundColor("white");
  };

  const generateRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    setBackgroundColor(color);
  };

  return (
    <div
      className="card color-card"
      style={{ backgroundColor: backgroundColor }}
    >
      <h2>Background Color Changer</h2>

      <p className="current-color">
        Current Color: <strong>{backgroundColor}</strong>
      </p>

      <div className="button-group">
        <button onClick={() => changeColor("red")}>Red</button>

        <button onClick={() => changeColor("blue")}>Blue</button>

        <button onClick={() => changeColor("green")}>Green</button>

        <button onClick={resetColor}>Reset</button>

        <button onClick={generateRandomColor}>Random Color</button>
      </div>
    </div>
  );
};

export default ColorChanger;
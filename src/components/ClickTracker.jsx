import { useState } from "react";

const ClickTracker = () => {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount((previousCount) => previousCount + 1);
  };

  return (
    <div className="card">
      <h2>Click Tracker</h2>

      <p className="count">
        Total Clicks: <strong>{clickCount}</strong>
      </p>

      <div className="button-group">
        <button onClick={handleClick}>Like</button>

        <button onClick={handleClick}>Share</button>

        <button onClick={handleClick}>Subscribe</button>
      </div>
    </div>
  );
};

export default ClickTracker;

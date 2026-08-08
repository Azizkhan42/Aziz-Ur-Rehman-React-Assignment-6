import ClickTracker from "./components/ClickTracker";
import ColorChanger from "./components/ColorChanger";

const App = () => {
  return (
    <div className="app">
      <h1>React Event Handling</h1>

      <p className="subtitle">
        Click Tracker + Background Color Changer
      </p>

      <div className="components-container">
        <ClickTracker />

        <ColorChanger />
      </div>
    </div>
  );
};

export default App;
import "./counter.css";

function CounterControls({ onDecrement, onIncrement }) {
  return (
    <div className="counter-controls">
      <button className="btn secondary" onClick={onDecrement}>
        −
      </button>

      <button className="btn primary" onClick={onIncrement}>
        +
      </button>
    </div>
  );
}

export default CounterControls;

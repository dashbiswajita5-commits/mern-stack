import React, { useState, useCallback, memo } from "react";

const CounterBtn = memo(({ onClick, label }) => <button onClick={onClick}>{label}</button>);

const CounterMulBtn = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => setCount(c => c + 1), []);
  const decrement = useCallback(() => setCount(c => c - 1), []);
  const reset = useCallback(() => setCount(0), []);

  return (
    <div>
      <h2>Counter: {count}</h2>
      <CounterBtn onClick={increment} label="+" />
      <CounterBtn onClick={decrement} label="-" />
      <CounterBtn onClick={reset} label="Reset" />
    </div>
  );
};
export default CounterMulBtn;
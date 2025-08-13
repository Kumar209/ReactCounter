import React, { useState } from 'react';

const FunctionalCounter = () => {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(prevCount => prevCount + 1);
    }

    const decrement = () => {
        if(count > 0) {
            setCount(prevCount => prevCount - 1);
        }
    }

    return (
      <div className="counter-card">
        <h3>Function Component</h3>
        <div className="counter-display">{count}</div>
        <div className="button-group">
            <button 
            onClick={decrement} 
            disabled={count === 0}
            >
            -
            </button>
            <button onClick={increment}>+</button>
        </div>
      </div>
  );
}

export default FunctionalCounter;
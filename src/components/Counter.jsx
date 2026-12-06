
import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1);
    }

    function decrement() {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    function reset() {
        setCount(0);
    }

    return (
        <div className="utility-card counter-card">
            <div className="card-icon">🔢</div>

            <h2>Counter</h2>

            <p className="card-description">
                Increase or decrease your counter value.
            </p>

            <div className="count-display">
                {count}
            </div>

            {count === 0 && (
                <p className="status-message">
                    Minimum limit reached
                </p>
            )}

            <div className="button-group">
                <button className="btn increment-btn" onClick={increment}>
                    + Increment
                </button>

                <button
                    className="btn decrement-btn"
                    onClick={decrement}
                    disabled={count === 0}
                >
                    - Decrement
                </button>
            </div>

            <button className="btn reset-btn" onClick={reset}>
                Reset Counter
            </button>
        </div>
    );
}

export default Counter;

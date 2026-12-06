
import { useState } from "react";

function RandomNumber() {

    const [randomNumber, setRandomNumber] = useState(null);

    function generateNumber() {
        const number = Math.floor(Math.random() * 100) + 1;
        setRandomNumber(number);
    }

    return (
        <div className="utility-card random-card">

            <div className="card-icon">🎲</div>

            <h2>Random Number Generator</h2>

            <p className="card-description">
                Generate a random number between 1 and 100.
            </p>

            <div className="random-display">
                {randomNumber === null ? "?" : randomNumber}
            </div>

            {randomNumber === null ? (
                <p className="status-message">
                    No number generated yet
                </p>
            ) : (
                <p className="success-message">
                    Your random number is generated!
                </p>
            )}

            <button
                className="btn generate-btn"
                onClick={generateNumber}
            >
                Generate Random Number
            </button>

        </div>
    );
}

export default RandomNumber;

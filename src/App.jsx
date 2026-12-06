
import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";
import "./App.css";

function App() {

    return (
        <>
            <header className="header">
                <h1>React Utility Dashboard</h1>
                <p>Your simple collection of useful utilities</p>
            </header>

            <main className="dashboard">

                <Counter />

                <RandomNumber />

            </main>

            <footer>
                <p>Built with React & useState</p>
            </footer>
        </>
    );
}

export default App;

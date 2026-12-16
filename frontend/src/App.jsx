
import { useState, useEffect } from 'react';
import './App.css';
import Keyboard from './components/Keyboard';

function GameTitle(props) {
  return <h1>{props.title}</h1>;
}

function App() {
  const [won, setWon] = useState(false);
  const [gameId, setGameId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(6);
  const [letters, setLetters] = useState(Array(30).fill(""));
  const [tileColours, setTileColours] = useState(Array(30).fill(""));
  const [currentRow, setCurrentRow] = useState(0);
  const [secretWord, setSecretWord] = useState("");
  const [keyColours, setKeyColours] = useState({});

  const startIndex = currentRow * 5;

  async function startNewGame() {
    try {
      setLoading(true);
      setMessage("");
      setSecretWord("");
      const response = await fetch("http://localhost:5000/api/new-game", {
        method: "POST"
      });

      if (!response.ok) {
        throw new Error("Could not start game");
      }

      const data = await response.json();

      setGameId(data.game_id);
      setCurrentRow(0);
      setWon(false);
      setAttempts(6);
      setLetters(Array(30).fill(""));
      setTileColours(Array(30).fill(""));
      setKeyColours({});

    } catch (error) {
      setMessage("Could not connect to server");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    startNewGame();
  }, []);

  async function submitGuess(guess) {
    setMessage("");

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/guess", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          game_id: gameId,
          guess: guess
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not submit guess");

        const updatedLetters = [...letters];

        for (let i = 0; i < 5; i++) {
          updatedLetters[startIndex + i] = "";
        }

        setLetters(updatedLetters);
        return;
      }

      setWon(data.won);
      setAttempts(data.attempts_remaining);
      if (data.game_over) {
    setSecretWord(data.secret_word);
}

      const updatedColours = [...tileColours];

      for (let i = 0; i < 5; i++) {
        updatedColours[startIndex + i] = data.colours[i];
      }

      setTileColours(updatedColours);

      const updatedKeyColours = {...keyColours}
      for(let i = 0; i<5; i++){
        const letter = guess[i];
        const colour = data.colours[i];
        const priority = {
          "": 0,
          grey: 1,
          yellow: 2,
          green: 3
        };

        if(priority[colour] > priority[updatedKeyColours[letter] || ""]){
          updatedKeyColours[letter] = colour;
        }
      }
      setKeyColours(updatedKeyColours);

      if (!data.won && !data.game_over) {
        setCurrentRow(prevRow => prevRow + 1);
      }

    } catch (error) {
      setMessage("Could not connect to server");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyPress(event) {
    if (attempts === 0 || won || loading || !gameId) {
      return;
    }

    const row = letters.slice(startIndex, startIndex + 5);

    if (/^[a-zA-Z]$/.test(event.key)) {
      setMessage("");

      const position = row.findIndex(letter => letter === "");

      if (position !== -1) {
        const index = startIndex + position;
        const updated = [...letters];

        updated[index] = event.key.toUpperCase();
        setLetters(updated);
      }
    }

    if (event.key === "Backspace") {
      const position = row.findLastIndex(letter => letter !== "");

      if (position !== -1) {
        const index = position + startIndex;
        const updated = [...letters];

        updated[index] = "";
        setLetters(updated);
      }
    }

    if (event.key === "Enter") {
      if (row.every(letter => letter !== "")) {
        const guess = row.join("");
        submitGuess(guess);
      } else {
        setMessage("Enter all five letters first.");
      }
    }
  }

  return (
    <>
      <div className="game-container" onKeyDown={handleKeyPress} tabIndex={0}>
        <GameTitle title="WORDLE MINI" />
 
        <p>Attempts remaining: {attempts}</p>

        {message && <p>{message}</p>}

        {won &&(
          <div className="game-result win">
            <h2>Congratulations 🎉</h2>
            <p>You guessed the word correctly!</p>
          </div>
        )}

        {attempts === 0 && !won && (
          <div className="game-result lose">
            <h2>Game Over!</h2>
            <p>The correct word was: <strong>{secretWord}</strong></p>
            <p>Better luck next time!</p>
          </div>
        )}

        <div className="board">
          {letters.map((letter, index) => (
            <div
              className={`tile ${tileColours[index]}`}
              key={index}
            >
              {letter}
            </div>
          ))}
        </div>

        <Keyboard
        onKeyPress={handleKeyPress}
        keyColours={keyColours}
        disabled={won || attempts === 0 || loading}
        />

        {(won || attempts === 0) && (
          <button onClick={startNewGame} disabled={loading}>
            {loading ? "Starting..." : "Play Again"}
          </button>
        )}
      </div>
    </>
  );
}

export default App;

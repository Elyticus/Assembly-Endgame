import "./App.css";
import { languages } from "./languages";
import { useState } from "react";
import { clsx } from "clsx";
import { getFarewellText, getRandomWord } from "./utils";
import Confetti from "react-confetti";

function App() {
  const [currentWord, setCurrentWord] = useState(() => getRandomWord());
  const [getLetter, setGetLetter] = useState([]);

  function resetGame() {
    setCurrentWord(() => {
      return getRandomWord();
    });

    setGetLetter(() => {
      return [];
    });
  }

  const wrongGuessCount = getLetter.filter(
    (letter) => !currentWord.includes(letter)
  ).length;

  const isGameWon = currentWord
    .split("")
    .every((letter) => getLetter.includes(letter));

  const isGameLost = wrongGuessCount >= languages.length - 1;
  const isGameOver = isGameWon || isGameLost;

  const lastGuessedLetter = getLetter[getLetter.length - 1];

  console.log(lastGuessedLetter);
  const isLastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  console.log(isLastGuessIncorrect);

  function getLetterFunc(letter) {
    setGetLetter((prevLetter) =>
      prevLetter.includes(letter) ? prevLetter : [...prevLetter, letter]
    );
  }

  const languagesElement = languages.map((item, index) => {
    const lostClass = clsx(wrongGuessCount <= index ? "language-item" : "lost");

    return (
      <p
        className={`language-item ${lostClass}`}
        style={{ backgroundColor: item.backgroundColor, color: item.color }}
        key={index}
      >
        {item.name}
      </p>
    );
  });

  const letterElement = currentWord.split("").map((letter, index) => {
    const revealMissingLetters = isGameLost || getLetter.includes(letter);
    const letterClassName = clsx(
      isGameLost && !getLetter.includes(letter) && "missed-letter"
    );
    return (
      <p className={`letter ${letterClassName}`} key={index}>
        {revealMissingLetters ? letter.toUpperCase() : ""}
      </p>
    );
  });

  const alphabet = "qwertyuiopasdfghjklzxcvbnm";

  const displayKeyboard = alphabet.split("").map((keyWord, index) => {
    const isGuessed = getLetter.includes(keyWord);
    const isCorrect = isGuessed && currentWord.includes(keyWord);
    const isWrong = isGuessed && !currentWord.includes(keyWord);

    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });

    return (
      <button
        // disabled={isGameOver} <--- a different approach
        className={`keyLetter ${className}`}
        onClick={() => getLetterFunc(keyWord)}
        key={index}
      >
        {keyWord.toUpperCase()}
      </button>
    );
  });

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessIncorrect,
  });

  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return (
        <p className="farewell-message">
          {getFarewellText(languages[wrongGuessCount - 1].name)}
        </p>
      );
    }

    if (isGameWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      );
    }
    if (isGameLost) {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      );
    }

    return null;
  }

  return (
    <main>
      {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}

      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>

      <section className={gameStatusClass}>{renderGameStatus()}</section>

      <section className="languages">{languagesElement}</section>
      <section className="letter-conatiner">{letterElement}</section>
      <section className="keys-container">
        {!isGameOver && displayKeyboard}
      </section>
      {isGameOver && (
        <button onClick={resetGame} className="new-game">
          New Game
        </button>
      )}
    </main>
  );
}

export default App;

# Assembly: Endgame

**Assembly: Endgame** is a React-based word-guessing game inspired by classic Hangman. Guess the hidden word within a limited number of attempts to save the programming world from Assembly doom!

---

## Features

- Guess letters to reveal the hidden word
- Visual feedback for correct and incorrect guesses
- Language chips indicate remaining attempts
- Confetti celebration on win
- Accessible with ARIA live regions for screen readers
- Resettable game with a new word on completion

---

## Component Overview

This React functional component `AssemblyEndgame` manages the entire game logic and UI:

- **State:**
  - `currentWord`: The word to guess, randomly selected on start.
  - `guessedLetters`: Array of letters guessed so far.

- **Derived Values:**
  - Calculates guesses left based on number of languages (max attempts).
  - Determines game status: won, lost, or ongoing.
  - Tracks last guessed letter and correctness.

- **UI Sections:**
  - Header with game title and instructions.
  - Language chips showing progress (wrong guesses).
  - Display of current word with revealed letters.
  - On-screen keyboard to guess letters.
  - Game status messages and confetti animation on win.
  - Screen reader-friendly live regions for accessibility.
  - New game button after game over.

---

## Usage

Import and use the component within your React app:

```jsx
import AssemblyEndgame from './AssemblyEndgame';

function App() {
  return (
    <div>
      <AssemblyEndgame />
    </div>
  );
}

export default App;

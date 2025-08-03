import { useState } from "react"
import Confetti from "react-confetti"

// Component Imports
import LanguageChips from "./components/LanguageChips"
import WordDisplay from "./components/WordDisplay"
import Keyboard from "./components/Keyboard"
import GameStatus from "./components/GameStatus"
import NewGameButton from "./components/NewGameButton"

// Data and Helper function Import
import { languages } from "./data/languages"
import { getRandomWord } from "./utils/utils"
import "./App.css"

export default function AssemblyEndgame() {
    // State values
    const [currentWord, setCurrentWord] = useState(() => getRandomWord())
    const [guessedLetters, setGuessedLetters] = useState([])

    // ******************** Callback to setStates ********************
    const state_setCurrentWord = (word) => {
        setCurrentWord(word)
    }

    // Use only to pass as props to add new letter to guessedLetters Array (state)
    const state_addGuessedLetter = (letter) => {
            setGuessedLetters(prevLetters =>
                prevLetters.includes(letter) ?
                    prevLetters :
                    [...prevLetters, letter]
        )
    }

    // Use only to pass as prop to reset the guessedLetters Array (state)
    const state_resetGuessedLetters = () => {
        setGuessedLetters([])
    }

    // ******************** END OF Callback to setStates ********************

    // Derived values
    const numGuessesLeft = languages.length - 1
    const wrongGuessCount =
        guessedLetters.filter(letter => !currentWord.includes(letter)).length
    const isGameWon =
        currentWord.split("").every(letter => guessedLetters.includes(letter))
    const isGameLost = wrongGuessCount >= numGuessesLeft
    const isGameOver = isGameWon || isGameLost
    const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
    const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

    return (
        <main>
            {
                isGameWon && 
                    <Confetti
                        recycle={false}
                        numberOfPieces={1000}
                    />
            }
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
            </header>

            <GameStatus
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isLastGuessIncorrect={isLastGuessIncorrect}
                wrongGuessCount={wrongGuessCount}

            />

            <LanguageChips 
                wrongGuessCount={wrongGuessCount}
            />

            <WordDisplay
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                isGameLost={isGameLost}
                lastGuessedLetter={lastGuessedLetter}
                numGuessesLeft={numGuessesLeft}
            />

            <Keyboard 
                guessedLetters={guessedLetters}
                currentWord={currentWord}
                isGameOver={isGameOver}
                state_addGuessedLetter={state_addGuessedLetter}
            />

            <NewGameButton 
                isGameOver={isGameOver}
                state_setCurrentWord={state_setCurrentWord}
                state_resetGuessedLetters={state_resetGuessedLetters}
            />
        </main>
    )
}

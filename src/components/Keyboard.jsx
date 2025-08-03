import { alphabet } from "../constants/alphabet"
import { clsx } from "clsx"

export default function Keyboard(props) {
    const keyboardElements = alphabet.split("").map(letter => {
        const isGuessed = props.guessedLetters.includes(letter)
        const isCorrect = isGuessed && props.currentWord.includes(letter)
        const isWrong = isGuessed && !props.currentWord.includes(letter)
        const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })

        const handleGuess = (letter) => {
            props.state_addGuessedLetter(letter)
        } 

        return (
            <button
                className={className}
                key={letter}
                disabled={props.isGameOver}
                aria-disabled={props.guessedLetters.includes(letter)}
                aria-label={`Letter ${letter}`}
                onClick={() => handleGuess(letter)}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    return (
        <section className="keyboard">
                {keyboardElements}
        </section>
    )
}
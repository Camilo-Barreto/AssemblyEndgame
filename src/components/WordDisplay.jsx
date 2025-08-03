import { clsx } from "clsx"

export default function WordDisplay(props) {

    const letterElements = props.currentWord.split("").map((letter, index) => {
        const shouldRevealLetter = props.isGameLost || props.guessedLetters.includes(letter)
        const letterClassName = clsx(
            props.isGameLost && !props.guessedLetters.includes(letter) && "missed-letter"
        )
        return (
            <span key={index} className={letterClassName}>
                {shouldRevealLetter ? letter.toUpperCase() : ""}
            </span>
        )
    })

    return (
        <>
            <section className="word">
                {letterElements}
            </section>

            {/* Combined visually-hidden aria-live region for status updates */}
            <section
                className="sr-only"
                aria-live="polite"
                role="status"
            >
                <p>
                    {props.currentWord.includes(props.lastGuessedLetter) ?
                        `Correct! The letter ${props.lastGuessedLetter} is in the word.` :
                        `Sorry, the letter ${props.lastGuessedLetter} is not in the word.`
                    }
                    You have {props.numGuessesLeft} attempts left.
                </p>
                <p>Current word: {props.currentWord.split("").map(letter =>
                    props.guessedLetters.includes(letter) ? letter + "." : "blank.")
                    .join(" ")}</p>

            </section>
        </>
    )
}
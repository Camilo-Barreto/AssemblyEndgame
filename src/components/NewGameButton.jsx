import { getRandomWord } from "../utils/utils"

export default function NewGameButton(props) {

    function startNewGame() {
        props.state_setCurrentWord(getRandomWord())
        props.state_resetGuessedLetters()
    }

    return (
        <>
            {props.isGameOver &&
                <button
                    className="new-game"
                    onClick={startNewGame}
                >New Game</button>}
        </>
    )
}
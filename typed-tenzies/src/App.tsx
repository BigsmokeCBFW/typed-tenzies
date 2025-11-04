import { useState, useRef, useEffect } from "react"
import Die from "./Die.tsx"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"
import type { JSX } from "react"

export default function App():JSX.Element {
    const [dice, setDice] = useState(() => generateAllNewDice())
    const buttonRef = useRef<HTMLButtonElement>(null!)

    const gameWon:boolean = dice.every((die):boolean => die.isHeld) &&
        dice.every((die):boolean => die.value === dice[0].value)
        
    useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    }, [gameWon])
    type Die = {
        value: number
        isHeld: boolean
        id: string
    }
    function generateAllNewDice():Die[] {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                id: nanoid()
            }))
    }
    
    function rollDice():void {
        if (!gameWon) {
            setDice((oldDice) => oldDice.map(die =>
                die.isHeld ?
                    die :
                    { ...die, value: Math.ceil(Math.random() * 6) }
            ))
        } else {
            setDice(generateAllNewDice())
        }
    }

    function hold(id:string):void {
        setDice(oldDice => oldDice.map(die =>
            die.id === id ?
                { ...die, isHeld: !die.isHeld } :
                die
        ))
    }

    function reset():void{
      setDice(generateAllNewDice())
    }

    const diceElements: JSX.Element[] = dice.map((dieObj):JSX.Element => (
        <Die
            key={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            hold={() => hold(dieObj.id)}
        />
    ))

    return (
      <>
            {gameWon && <Confetti />}
        <main>
            <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
            </div>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
                {diceElements}
            </div>
            <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
                {gameWon ? "New Game" : "Roll"}
            </button>
            <button className="roll-dice reset" onClick={reset}>Reset</button>
        </main>
      </>
    )
}
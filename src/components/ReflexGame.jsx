import './reflex.css';
import { useState, useRef } from 'react';

export default function ReflexGame() {
    const [status, setStatus] = useState("waiting");
    const [score, setScore] = useState(0);
    const timeStart = useRef(null);
    const startGame = () => {
        setStatus("waiting");
        setTimeout(() => {
            setStatus("ready");
            timeStart.current = Date.now();
        }, 2000);
    }

    const targetFire = () => {
        if (status === "ready") {
            console.log("Target clicked!");
            setStatus("idle");
            const reactionTime = Date.now() - timeStart.current;
            console.log(`Reaction time: ${reactionTime} ms`);
            setScore(reactionTime);
        }
    };

    return (
        <div>
            <h1>Reflex Game</h1>
            <p>Click the button as fast as you can!</p>
            <button onClick={startGame}>Start Game</button>
            <div className={`target ${status}`} onClick={targetFire}></div>
            <div className="score">Reaction Time: {score} ms</div>
        </div>
    );
}
import './reflex.css';
import { useEffect, useState, useRef } from 'react';

const gameStatuses = ["waiting", "ready", "success", "idle", "false-start", "timeout"];

export default function ReflexGame() {
    const [status, setStatus] = useState(() => {
        const savedStatus = sessionStorage.getItem("reflexGameStatus");
        return gameStatuses.includes(savedStatus) ? savedStatus : "waiting";
    });
    const [score, setScore] = useState(() => {
        const savedScore = Number(sessionStorage.getItem("reflexGameScore"));
        return Number.isFinite(savedScore) && savedScore >= 0 ? savedScore : 0;
    });
    const fault = useRef(false);
    const timeStart = useRef(null);
    const startTimeout = useRef(null);
    const targetTimeout = useRef(null);

    useEffect(() => {
        sessionStorage.setItem("reflexGameStatus", status);
    }, [status]);

    useEffect(() => {
        sessionStorage.setItem("reflexGameScore", score);
    }, [score]);

    useEffect(() => () => {
        clearTimeout(startTimeout.current);
        clearTimeout(targetTimeout.current);
    }, []);

    const startGame = () => {
        clearTimeout(startTimeout.current);
        clearTimeout(targetTimeout.current);
        const randomDelay = Math.floor(Math.random() * 2000) + 1000; // Random delay between 1 and 3 seconds
        console.log(randomDelay);
        setStatus("waiting");
        fault.current = false;
        startTimeout.current = setTimeout(() => {
            if(!fault.current) {
                setStatus("ready");
                timeStart.current = Date.now();
                targetTimeout.current = setTimeout(() => {
                    setStatus("timeout");
                }, 5000);
            }
        }, randomDelay);
    }

    const targetFire = () => {
        if (status === "ready") {
            clearTimeout(targetTimeout.current);
            console.log("Target clicked!");
            setStatus("success");
            const reactionTime = Date.now() - timeStart.current;
            console.log(`Reaction time: ${reactionTime} ms`);
            setScore(reactionTime);
            setTimeout(() => {
            setStatus("idle");
            }, 1000);
        }
        else if (status === "waiting") {
            clearTimeout(startTimeout.current);
            //console.log("Clicked too early!");
            setStatus("false-start");
            fault.current = true;
            setTimeout(() => {
            setStatus("idle");
            }, 1000);
        }
    };

    return (
        <div>
            <div className='game-container'>
            <h1>Reflex Game</h1>
            <p>Click the button as fast as you can!</p>
            <button onClick={startGame}>Start Game</button>
            <div className={`target ${status}`} onClick={targetFire}></div>
            <div className="message">
                {status === "false-start" && "Clicked too early!"}
                {status === "success" && "Success!"}
                {status === "timeout" && "Time's up!"}
            </div>
            <div className="score">Reaction Time: {score} ms</div>
            </div>
        </div>
    );
}
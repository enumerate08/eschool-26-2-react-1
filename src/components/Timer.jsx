import { useState, useEffect } from "react";
import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'

export default function Timer(){
    const[seconds, setSeconds] = useState(0)
    const[isRunning, setIsRunning] = useState(false)

    useEffect(() =>{
        if (isRunning === true){
            const interval = setInterval(() =>{
                setSeconds(function(s){
                    return s + 1
                })
            }, 1000)
            
            function cleanUp(){
                clearInterval(interval)
            }
            return cleanUp
            
        }
    }, [isRunning]
    )

    function start(){
        setIsRunning(true)
    }

    function stop(){
        setIsRunning(false)
    }

    function addSecond(summa){
        setSeconds(function(s){
            return Math.max(0, s + summa)
        })
    }

    function resetTimer(){
        setSeconds(0)
        setIsRunning(false)
    }

    return(
        <div>
            <TimerDisplay seconds = {seconds} />
            <TimerControls
                isRunning = {isRunning}
                start = {start}
                stop = {stop}
                addSec = {addSecond}
                resetTime = {resetTimer} />
        </div>
    )

}
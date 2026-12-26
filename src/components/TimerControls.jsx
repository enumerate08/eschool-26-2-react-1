
export default function TimerControls({isRunning, start, stop, addSec, resetTime}){

    let btnText = 'старт'
    let btnClick = start 

    if (isRunning === true){
        btnText = 'стоп'
        btnClick = stop
    }


    return(
        <div>
            <button onClick={btnClick}>{btnText}</button>
            <button onClick={function() {addSec(5)}}> +5 сек</button>
            <button onClick={function() {addSec(-5)}}> −5 сек</button>
            <button onClick={resetTime}>Сброс</button>
        </div>
    )
}
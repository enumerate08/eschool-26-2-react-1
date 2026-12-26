
export default function TimerDisplay({seconds}){
    const min = Math.floor(seconds/60)
    const sec = seconds % 60

    let mm = min 
    let ss = sec 

    if (min < 10){
        mm = '0' + min
    }
    if (sec < 10){
        ss = '0' + sec
    }
    return(
        <h3>{mm}:{ss}</h3>
    )
}
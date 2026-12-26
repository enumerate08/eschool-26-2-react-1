export default function Greeting({name, isChanged}) {
    let helloText
    if (isChanged){
        helloText = `Привет, у тебя поменялось имя, теперь ты ${name}`
        }
        else{
            helloText = `Привет, ${name}!`
        }
    return(
        <div className = "greeting">
            <i>{helloText}</i>
        </div>

    )   
}
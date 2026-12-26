export default function Card({title, description, bgColor, children}) {

    return(
    <div className = "cards-item" style = {{backgroundColor: bgColor}}>
            <h4>{title}</h4>
            <h5><i>{description}</i></h5>
            <div>{children}</div>
    </div>
    )
}
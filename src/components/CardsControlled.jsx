import { useState, useRef } from "react"
import CardList from "./CardList"
import initialCards from '../data2'

export default function CardsControlled(){
    const[query, setQuery] = useState('')
    const ref = useRef()

    const lowQuery = query.toLowerCase()

    const filter = initialCards.filter(card =>{
        const lowerCase = card.title.toLowerCase()
        const lowerDescription = card.description.toLowerCase()
        return lowerCase.includes(lowQuery) || lowerDescription.includes(lowQuery)
    })

    function clear(){
        setQuery('')
        ref.current.focus()
    }

    return(
        <div>
            <h3>инпут контролируемый</h3>
            <input
                ref = {ref}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="найти..."
            />
            <button onClick={clear}>очистить</button>
            <CardList cards = {filter} />
        </div>
    )
}
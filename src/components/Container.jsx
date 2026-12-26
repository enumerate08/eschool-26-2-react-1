import {useState} from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'

const names = ['Саша', 'Петя', 'Коля', 'Настя', 'Даша', 'Лиза']

function randomName() {
    const randomNumber = Math.floor(Math.random()*names.length)
    return names[randomNumber]   
}

export default function Container() {
    const[name, setName] = useState(randomName)

    const[changeCount, setChangeCount] = useState(0)

    function changeName() {

        let newName 
        
        do {
            newName = randomName()
        }
        while (name === newName)

        setName(newName)
        setChangeCount(count => count + 1)
    }
    return (
        <div className = "container">
            <Greeting name = {name} isChanged = {changeCount > 0}/>
            <NameChangeButton onNameChange = {changeName}/>
        </div>
    )
}
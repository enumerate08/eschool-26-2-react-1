import { useState, useEffect } from "react"
import QuoteCard from "./QuoteCard"
import CategorySelect from "./CategorySelect"

export default function Quotes(){
    const[quote, setQuote] = useState(null)
    const[category, setCategory] = useState('')
    const[status, setStatus] = useState('loading')
    const[requestId, setRequestId] = useState(0)

    function randomQuote(){
        setCategory('')
        setRequestId(function(oldId) {
            return oldId + 1
        })
    }
    
    function categoryChange(newCategory){
        setCategory(newCategory)
    }

    let text 
    if (status === 'loading'){
        text = <p>загрузка...</p>
    }
    if (status === 'error'){
        text = <p>произошла ошибочка...</p> 
    }
    if (status === 'ready'){
        text = <QuoteCard quote={quote}/>
    }

    useEffect(function(){
        const control = new AbortController()
        const signal = control.signal

        setStatus("loading")

        let url 
        if (requestId === 0){
            url = '/api/quoteoftheday'
        }
        else{
            url = '/api/randomquotes'
            if (category !== ''){
                url = url + '?categories=' + category
            }
        }

        async function quoteLoading() {
            try{
                const answer = await fetch(url, {signal: signal})

                if (answer.ok === false){
                    throw new Error('ошибка: ' + answer.status)
                }
                const data = await answer.json()
                setQuote(data[0])
                setStatus('ready')
            }
            catch(error){
                if (error.name !== 'AbortError'){
                    setStatus('error')
                }
            
            }
            
        }
        quoteLoading()

        return function cleanup(){
            control.abort()
        }
        
    }, [category, requestId])


    return(
        <div>
            <h3>цитаты дня</h3>
            <div>
                <button onClick={randomQuote}>случайная цитата</button>
                <CategorySelect value={category} onChange={categoryChange}/>
            </div>
            {text}
        </div>
    )


}

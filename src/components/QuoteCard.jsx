export default function QuoteCard({quote}){
    
    if (quote === null){
        return null
    }

    return (
        <div>
            <p>"{quote.quote}"</p>
            <p>"{quote.author}"</p>
        </div>
    )

}
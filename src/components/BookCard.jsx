export default function BookCard({book, onChange}){

    function DecreaseBook(){
        if (book.qty > 0){
            onChange({id: book.id, qty: book.qty - 1})
        }
    }
    function IncreaseBook(){
        onChange({id: book.id, qty: book.qty + 1})
    }
    function ChangeFormat(newType){
        onChange({id: book.id, type: newType})
    }
    function changeCover(newCover){
        onChange({id: book.id, cover: newCover })

    }

    let cover
    if (book.type === "paper"){
        cover = (
            <div>
                <button onClick={() => changeCover('soft')}>мягкая</button>
                <button onClick={() => changeCover('hard')}>жесткая</button>
            </div> 
        )
    }
        else{
            cover = null;
        }

    return(
        <div className = "book">
            <p>{book.title}</p>
            <p>{book.author}</p>
            <p>{book.price}</p>
            <p>{book.qty}</p>

            <div>
                <button onClick ={IncreaseBook}>+</button>
                <button onClick ={DecreaseBook}>-</button>
            </div>

            <div>
                <button onClick={() => ChangeFormat('paper')}>бумажная</button>
                <button onClick={() => ChangeFormat('ebook')}>электронная</button>
            </div>
            {cover}
        </div>
    )
}
import {useState} from 'react'
import initialBooks from '../data'
import BookCard from './BookCard'
import DeliveryOptions from './DeliveryOptions'
import GiftSection from './GiftSection'
import OrderSummary from './OrderSummary'

export default function BookOrder() {
    const[books, setBooks] = useState(initialBooks) 
    const[delivery, setDelivery] = useState('courier')
    const[isGift, setIsGift] = useState(false)
    const[sent, setSent] = useState(false)
    const[address, setAddress] = useState('')
    const[giftWrap, setGiftWrap] = useState(false)
    const[point, setPoint] = useState('ПВЗ1')
    const[giftNote, setGiftNote] = useState("")

    function BookChange(patch){
        const BookList = books.map(book =>{
            if (book.id === patch.id){
                return {...book, ...patch}

            }
            else{
                return book
            }
        })
        setBooks(BookList)
        setSent(false)
    }

    function changeDelivery(patch){
            if ('delivery' in patch){
                setDelivery(patch.delivery)
            }
            if ('giftWrap' in patch){
                setGiftWrap(patch.giftWrap)
            }
            if ('point' in patch){
                setPoint(patch.point)
            }
            if ('address' in patch){
                setAddress(patch.address)
            }
        setSent(false)
    }

    function changeGift(patch){
        if ('isGift' in patch){
            setIsGift(patch.isGift)
        }
        if ('giftNote' in patch){
            setGiftNote(patch.giftNote)
        }
        setSent(false)
    }
    function sentOrder(){
        setSent(true)
    }

    function resetOrder(){
        setBooks(initialBooks)
        setAddress('')
        setIsGift(false)
        setGiftWrap(false)
        setDelivery('courier')
        setPoint('ПВЗ1')
        setGiftNote('')
        setSent(false)
    }

    let total = 0
    let count = 0 
    let sentOrd
    let order = { books, delivery, address, point, giftWrap, isGift, giftNote }
  
    for (let i = 0; i < books.length; i++){
        count += books[i].qty
        total += books[i].price * books[i].qty
        if (books[i].type === 'paper' && books[i].cover === 'hard'){
            total += 200 * books[i].qty
        }
    }
    if (giftWrap === true){
        total += 100 
    }
    if (sent === true){
        sentOrd = <pre>{JSON.stringify(order, null, 2)}</pre>
    }


return(
    <div>Заказ книг
        {books.map(book =>(
            <BookCard
                key ={book.id}
                book = {book}
                onChange={BookChange}
            />

        ))}
        <DeliveryOptions 
            delivery={delivery}
            address={address}
            giftWrap={giftWrap}
            point={point}
            onChange={changeDelivery}
        />
        <GiftSection 
            isGift={isGift}
            giftNote={giftNote}
            onChange={changeGift}
        />

        <OrderSummary 
            books ={books}
            count = {count}
            total ={total}
            address={address}
            point={point}
            giftWrap={giftWrap}
            delivery={delivery}
            isGift={isGift}
            giftNote={giftNote}
            formalize={sentOrder}
            reset={resetOrder}
            sent={sent}
        />
        {sentOrd}
    </div>

)
}
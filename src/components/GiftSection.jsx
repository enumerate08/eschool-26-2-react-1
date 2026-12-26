

export default function GiftSection({isGift, giftNote, onChange}){
    
    let text  
    if (isGift == true){
        text = (
            <input type = "text" value = {giftNote} onChange={(e) => onChange({giftNote: e.target.value})}/>
        )
    }
    else{
        text = (
            null
        )
    }

    return(
        <div>
            <input type = "checkbox" checked = {isGift} onChange={(e) => onChange({isGift: e.target.checked})}/>
            подарок
            {text}
        </div>    
    )
}

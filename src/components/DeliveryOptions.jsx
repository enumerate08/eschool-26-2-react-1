import { useState } from "react";
import BookOrder from "./BookOrder";

export  default function DeliveryOptions({delivery, address, point, giftWrap,  onChange}){

    let cell
    if (delivery === 'courier') {
    cell = (
        <div>
            <input type = "text"placeholder = "адрес" value = {address} onChange = {(e) => onChange({ address: e.target.value })} />
            <label>
                 <input type = "checkbox" checked = {giftWrap} onChange = {(e) => onChange({ giftWrap: e.target.checked })} />
                 Упаковать как подарок 
            </label>
           
        </div>
    );
    }
    else{
        cell = ( 
           <select value={point} onChange={(e) => onChange({ point: e.target.value })}>
                <option value="ПВЗ 1">ПВЗ 1</option>
                <option value="ПВЗ 2">ПВЗ 2</option>
                <option value="ПВЗ 3">ПВЗ 3</option>
            </select>
        )
    }
    return(
        <div>
            <h3>Доставка</h3>
            <button onClick={() => onChange({delivery:'courier'})}>курьер</button>
            <button onClick={() => onChange({delivery: 'pickup'})}>самовывоз</button>
            {cell}
        </div>

    )

}
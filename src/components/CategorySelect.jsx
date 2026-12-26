export default function CategorySelect({value, onChange}){
    
    return(
       <select value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">любая</option>
            <option value="wisdom">мудрость</option>
            <option value="life">жизнь</option>
            <option value="love">любовь</option>
            <option value="humor">юмор</option>
            <option value="success">успех</option>
            <option value="courage">мужество</option>
            <option value="happiness">счастье</option>

       </select> 
    )

}
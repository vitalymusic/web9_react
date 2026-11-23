import { useState } from 'react';
import Card from './Card';


function Grid() {

let [active, setActive] = useState(false)

let handleClick = (id)=>{
    setActive(id)
}




    return ( 
    <div className='p-4 grid grid-cols-3 gap-4'>
        <Card 
            name="Kartiņa1" 
            text="Teksts par kartiņu 1" image="https://picsum.photos/id/5/400" link="https://picsum.photos/id/5/400" 
            active={active === 1} 
            onClick = {() => handleClick(1)}
            />

            
    </div> );
}

export default Grid;
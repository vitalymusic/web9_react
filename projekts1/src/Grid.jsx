import { useState, useEffect } from 'react';

import Card from './Card';
import Loader from './Loading';


function Grid() {

    let [active, setActive] = useState(false)
    let [cardsData, setCardsData] = useState([])
    let [loading, setLoading] = useState(true)


    let handleClick = (id) => {
        setActive(id)
    }

    useEffect(() => {
        //Runs only on the first render
        const url = "https://jsonplaceholder.typicode.com/photos";

        let getData = async () => {
            let json = await fetch(url);
            let data = await json.json();
            setCardsData(data);
            setLoading(false);
        }

        getData();

    }, []);

    if (loading) {
        return (
            <Loader />
        )
    } else {
        return (
            <div className='p-4 grid grid-cols-3 gap-4'>
                {
                    cardsData.map((item, i) => {
                        return (
                            <Card
                                name={item.title}
                                text={item.title}
                                image={item.thumbnailUrl}
                                link={item.url}
                                active={active === i}
                                onClick={() => handleClick(i)}
                                key={i}
                            />
                        )

                    })
                }
            </div>);
    }
}

export default Grid;
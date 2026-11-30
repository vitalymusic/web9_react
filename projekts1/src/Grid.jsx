import { useState, useEffect } from 'react';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { client } from './data/contentfulAPi'; 
import Card from './Card';
import Loader from './Loading';


function Grid() {

    let [active, setActive] = useState(false)
    let [cardsData, setCardsData] = useState([])
    let [loading, setLoading] = useState(true)
    let [assets, setAssets] = useState([])


    let handleClick = (id) => {
        setActive(id)
    }

    let getImage = (id)=>{
        
    }
    useEffect(() => {

        client.getEntries({ content_type: 'web9React' })
      .then((res) => setCardsData(res.items))
      .catch(console.error)
      .finally(() => setLoading(false));
    }, []);

    useEffect(()=>{
        client.getAssets()
        .then((res)=>{setAssets(res)})
    },[])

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
                                name={item.fields.productTitle}
                                // text={item.fields.productDescription}
                                image={item.fields.pictures}
                                link={item.url}
                                active={active === i}
                                assets={assets}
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
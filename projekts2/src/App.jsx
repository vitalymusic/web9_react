import { useEffect, useState } from 'react';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
// import { client } from 'contentfulAPI';
import { createClient } from 'contentful';

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

function App() {
  const [data, setData] = useState([])
  useEffect(()=>{
    const getItems = async ()=>{
        try {
        const response = await client.getEntries({
          content_type: 'product', // Jāsakrīt ar Content Type ID Contentful vidē
          order: '-sys.createdAt',  // Kārto pēc jaunākajiem ierakstiem
        });

        setData(response.items);
      } catch (err) {
        console.error('Kļūda ielādējot datus no Contentful:', err);
        setError('Neizdevās ielādēt rakstus.');
      }
    };

    getItems();

  },[])



  return (
    <>
      <div>
        {console.log(data)}
        {data.map((item,i)=>{
          return (<h1 key={i}>{item.fields.title}</h1>)
        })}

      </div>
    </>
  )
}

export default App

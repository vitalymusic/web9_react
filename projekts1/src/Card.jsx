import { useState } from 'react';


function Card({name,text,image,assets,link,active,onClick }) {

    let assetsData = assets;
    let [showImage, setShowImage] = useState(true);
    let [buttonText, setButtonText] = useState("Paslēpt attēlu");

    let [cardText, setCardText] = useState(text)

    let handleImage = ()=>{
        setShowImage(!showImage)

        showImage?setButtonText("Parādīt attēlu"):setButtonText("Paslēpt attēlu")
    }

   
    const ieliktGroza = (e)=>{
       e.stopPropagation()
        alert(link)
    }


    const handleTextInput = (e)=>{
        setCardText(e.target.value)
    }
    // [image.sys.id]

    // https://images.ctfassets.net/SPACE_ID/ASSET_ID/UNIQUE_ID/photo.jpg?
    return ( 
    <>
       <div className={`border-2 p-3 rounded-md ${active?'bg-blue-200':''}`} onClick={onClick}>
            <h3>{name}</h3>
                {
                showImage==true&&
                    image.map((image,i)=>{
                         return (<img src={assetsData} />)
                    })
                }
            <button onClick={handleImage}>{buttonText}</button><br />
            <input type="text" id="" placeholder='Ievadi tekstu' onInput={handleTextInput}/>
            <p>{cardText}</p>
            <button href={link} onClick={ieliktGroza} >Ielikt grozā</button>
       </div> 
    
    </> );
}

export default Card
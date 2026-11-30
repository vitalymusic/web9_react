import { useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ReactSlick from "react-slick";
const Slider = ReactSlick.default || ReactSlick;




function Card({ name, text, images, assets, link, active, onClick }) {




    let [showImage, setShowImage] = useState(true);
    let [buttonText, setButtonText] = useState("Paslēpt attēlu");

    let [cardText, setCardText] = useState(text)


    // Slick carousel settings

      const settings = {
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay:true,
  };

    const getImage = (id) => {
        const items = Array.isArray(assets?.items) ? assets.items : [];
        const matchedAsset = items.find((item) => item.sys?.id === id);
        const url = matchedAsset?.fields?.file?.url;
        return url ? `https:${url}` : null;
    };


    let handleImage = () => {
        setShowImage(!showImage)

        showImage ? setButtonText("Parādīt attēlu") : setButtonText("Paslēpt attēlu")
    }


    const ieliktGroza = (e) => {
        e.stopPropagation()
        alert(link)
    }


    const handleTextInput = (e) => {
        setCardText(e.target.value)
    }
    // [image.sys.id]

    // https://images.ctfassets.net/SPACE_ID/ASSET_ID/UNIQUE_ID/photo.jpg?
    return (
        <>
            <div className={`border-2 p-3 rounded-md ${active ? 'bg-blue-200' : ''}`} onClick={onClick}>
                <h3>{name}</h3>

                 <Slider {...settings}>
                     {
                    showImage == true &&

                    images.map((image, i) => {
                        return (
                        <div key={i}>
                            <img src={getImage(image.sys.id)}/>
                        </div>    
                     )
                    })
                  }

                 </Slider>
               
                <button onClick={handleImage}>{buttonText}</button><br />
                <input type="text" id="" placeholder='Ievadi tekstu' onInput={handleTextInput} />
                <p>{cardText}</p>
                <button href={link} onClick={ieliktGroza} >Ielikt grozā</button>
            </div>

        </>);
}

export default Card
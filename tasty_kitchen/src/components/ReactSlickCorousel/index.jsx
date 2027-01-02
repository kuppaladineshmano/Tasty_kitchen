import Slider from "react-slick";
import { useEffect,useState } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Cookies from 'js-cookie'

import "./index.css";

const ReactSlickCorousel = () => {
    const[corouserlImages,setCorouselImages]=useState([])
    useEffect(()=>{
        const getCorouselImages = async()=>{
            const apiUrl="https://apis.ccbp.in/restaurants-list/offers"
            const jwtToken = Cookies.get("jwt_token")
            const options={
                method:"GET",
                headers:{
                    'Authorization': `Bearer ${jwtToken}`
                }
            }
            const response = await fetch(apiUrl,options)
            const fetchedData = await response.json()
            if(response.ok===true){
                const formattedData = fetchedData.offers.map(eachItem => ({
                    id:eachItem.id,
                    imageUrl:eachItem.image_url
                }))
                setCorouselImages(formattedData)
            }
        }
        getCorouselImages()
    },[])

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    return (
        <div className="carousel-container h-[188px] w-full overflow-hidden md:h-[280px] md:rounded-lg">
            <Slider {...settings} className="h-full w-full">
                {corouserlImages.map(eachItem => (
                    <div key={eachItem.id} className="h-full">
                        <img
                            className="block h-full w-full object-cover"
                            src={eachItem.imageUrl}
                            alt="restaurant offer"
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default ReactSlickCorousel;
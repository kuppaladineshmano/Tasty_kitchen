import './index.css'
import {useState,useEffect} from 'react'
import Cookies from 'js-cookie'
import { MdSort } from "react-icons/md";
import ProductList from '../ProductList'
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";


const sortByOptions =[
    {
        optionId:"Lowest",
        optionValue:"Lowest"
    },
    {
        optionId:"Highest",
        optionValue:"Highest"
    }
]
const Products=()=>{
    
    const [activeOptionId,setActiveOptionId] = useState(sortByOptions[0].optionId)
    const [activePage,setActivePage] = useState(1)
    const [productsList,setProductsList]=useState([])
    const [totalRestaurants, setTotalRestaurants] = useState(0)
    const [offset,setOffset]= useState(0)
    const limit =9
    
    const totalPages = Math.ceil(totalRestaurants / limit)


    useEffect(()=>{
        const getProducts=async()=>{
            const jwtToken = Cookies.get("jwt_token")
            const apiUrl=`https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${limit}&sort_by_rating=${activeOptionId}`
            const options={
                method:"GET",
                headers:{
                'Authorization': `Bearer ${jwtToken}`
                }
            }
            const response =await fetch(apiUrl,options)
            const fetchedData = await response.json()
            const formattedData= fetchedData.restaurants.map(eachItem=>({
                id: eachItem.id,
                name: eachItem.name,
                imageUrl: eachItem.image_url,
                cuisine: eachItem.cuisine,
                costForTwo: eachItem.cost_for_two,
                location: eachItem.location,
                menuType: eachItem.menu_type,
                opensAt: eachItem.opens_at,
                rating: eachItem.user_rating.rating,
                ratingColor: eachItem.user_rating.rating_color,
                ratingText: eachItem.user_rating.rating_text,
                totalReviews: eachItem.user_rating.total_reviews
            }))
            if(response.ok){
                setProductsList(formattedData)
                setTotalRestaurants(fetchedData.total)
                
            }
            

        }
        getProducts()
    },[activeOptionId,offset])
    
    const onChangeSortby=(event)=>{
        setActiveOptionId(event.target.value)
        setOffset(0)
        setActivePage(1)
    }
    const onClickDecreaseOffset=()=>{
        if (activePage > 1) {
        setOffset(prev => prev - limit)
        setActivePage(prev=> prev-1)
    }
    }
    const onClickIncreaseOffset=()=>{
        if (activePage < totalPages) {
        setOffset(prev => prev + limit)
        setActivePage(prev => prev +1)
    }
    }
    return(
        <>
            <div className='flex items-center gap-2'>
                <MdSort  className='mr-2 self-center'/>
                <p className='self-center font-dm font-medium text-[16px] text-[#475569] leading-[24px] h-[24px] tracking-[0px]'>Sort By</p>
                <select
                    className='font-dm font-medium text-[16px] text-[#475569] leading-[24px] h-[24px] tracking-[0px] bg-transparent border-none outline-none cursor-pointer'
                    value={activeOptionId}
                    onChange={onChangeSortby}
                    >
                    {sortByOptions.map(eachOption => (
                        <option
                        key={eachOption.optionId}
                        value={eachOption.optionId}
                        className=""
                        >
                        {eachOption.optionValue}
                        </option>
                    ))}
                </select>
                

            </div>
            <ul className='mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {
                        productsList.map(eachItem=>{
                            return( <ProductList  key={eachItem.id} productsList={eachItem}/>)
})
                    }
            </ul>
            <div className='flex gap-2 justify-center mt-5'>
                <button className='bg-transparent outline-solid outline-[1px] ' onClick={onClickDecreaseOffset} type='button'><MdOutlineKeyboardArrowLeft /></button>
                <p>{activePage} of {totalPages}</p>
                <button className='bg-transparent outline-solid outline-[1px] ' onClick={onClickIncreaseOffset} type="button"><MdOutlineKeyboardArrowRight  /></button>

            </div>

        
        </>
    )
}
export default Products

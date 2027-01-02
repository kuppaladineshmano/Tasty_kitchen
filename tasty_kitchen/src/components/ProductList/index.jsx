import {FaStar} from 'react-icons/fa'

const ProductList=(props)=>{
    const {productsList}=props
    const {name, imageUrl, cuisine, rating, totalReviews}=productsList
    
    return (
        <li className="flex min-w-0 items-center gap-4">
            
            <img src={imageUrl} alt={name} className="shrink-0 h-[100px] w-[160px] rounded-xl "/>
            <div className="flex min-w-0 flex-col gap-1">
                <h1 className="line-clamp-2 text-[16px] font-dm text-[#334155] font-bold leading-[24px]">{name}</h1>
                <p className="font-dm text-[12px] font-normal leading-[16px] h-[16px]">{cuisine}</p>
                <div className="flex items-center">
                    <FaStar className=' text-[#FFCC00] h-[12px] w-[12px]'/>
                    <p className='text-[13px] font-dm font-bold tracking-normal h-[18px] w-[22px] text-[#1E293B]'>{rating}</p>
                    <p className='text-[12px]  font-dm font-normal tracking-normal h-[18px]  text-[#1E293B]'>(total reviews {totalReviews})</p>
                </div>
            </div>
        </li>
    )
}
export default ProductList
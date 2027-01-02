import './index.css'
import Header from '../Header'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import ReactSlickCorousel from '../ReactSlickCorousel'
import Products from '../Products'


const Home =()=>{
    
    
    return (
        <div className='max-w-[1440px] mx-auto  '>
        <Header />
        <div className='md:mx-10'>
        <ReactSlickCorousel />
        </div>
        <div className='px-6 py-4 md:px-10'>
            <div className='pb-2'>
                <h1 className='font-dm font-bold text-[24px] leading-[32px] text-[#183B56] h-[32px]'>Popular Restaurants</h1> 
                <p className='font-dm font-medium text-[12px] mt-3 h-[48px] leading-[24px]'>Select Your favourite restaurant special dish and make your day happy...</p>
            </div>
            <Products />
        </div>
        
        </div>
    )
} 
export default Home
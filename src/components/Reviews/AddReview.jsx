import { Link } from 'react-router-dom'
import star from '../../assets/star.png'
import { useDarkMode } from '../../Store/store'
export default function AddReview({openModal , setOpenModal}) {
    const { value : isDark} = useDarkMode()
  return (
    <div className='w-full flex justify-center items-center'>
        <div className=' container flex justify-center items-center p-4 lg:p-3 w-full'>
            <div className={`${isDark ? `bg-lark-color dark:hover:shadow-lg dark:hover:shadow-[#ff87d1]` : `bg-linear-to-br/shorter from-lightt from-30% via-100% to-100% via-[#ae5863] to-[#a35a63]`}  
            w-full h-full flex flex-col justify-center items-center gap-3 lg:gap-5 ease-in
             transition delay-150 duration-400 md:w-[800px] p-6 lg:p-0 md:h-[350px] rounded-2xl`}>

                <div className='w-[68px] h-[68px] lg:w-24 lg:h-24'>
                    <img src={star} className='w-full h-full object-contain' alt="starImg" />
                </div>

                <h4 className={`${isDark ? `gradient-short-text ` : `text-whitee`} text-center text-[18px] lg:text-[23px] 
                capitalize text[#752a33] text-whitee font-semibold font-roboto`}>Share your sweet experience and help others choose</h4>


                <p className='w-full lg:w-[500px] text-center text-whitee/80 text-[10px] lg:text-[15px] font-semibold'>
                    {`We'd love to hear about your experience with this Product! Your feedback helps
                     us continue crafting the delicious treats you love`}
                    </p>


                    <button onClick={() => setOpenModal(true)} className='dark:text-dark-color dark:bg-linear-to-r dark:from-[#ff87d1] dark:to-[#ffe168] rounded-xl bg-transparent
                     hover:bg-lightt/95 transition duration-100 delay-100 dark:shadow-[0_0_35px_rgba(255,135,209,0.5)] ease-in text-[13px] p-2 w-full lg:w-[150px]'>
                        <Link className=' w-full h-full font-semibold capitalize text-center '>add review</Link>
                    </button>

            </div>

        </div>
    </div>
  )
}

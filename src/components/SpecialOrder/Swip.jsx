// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import swip1 from '../../assets/SpecialOrderImg/swip1.png'
import swip2 from '../../assets/SpecialOrderImg/swip2.png'
import swip3 from '../../assets/SpecialOrderImg/swip3.png'
import swip4 from '../../assets/SpecialOrderImg/swip4.png'
import swip5 from '../../assets/SpecialOrderImg/swip5.png'

// Import Swiper styles
import 'swiper/css';


// import required modules
import { Mousewheel, Autoplay } from 'swiper/modules';

export default function App() {
  const ClassImg = "w-full h-full object-contain"
  return (
    <Swiper
      direction="vertical"
      slidesPerView={1}
      spaceBetween={30}
      speed={1500}
      mousewheel
      autoplay={{
        delay: 1500,
        disableOnInteraction: true,
      }}
      // pagination={{ clickable: true }}
      modules={[Mousewheel, Autoplay]}
      className=" min-w-[270px] max-h-[270px] md:max-w-[400px] md:max-h-[400px] lg:max-w-[500px] lg:max-h-[500px] xl:max-h-[600px] xl:max-w-[600px]"
    >
      <SwiperSlide><img className={ClassImg} src={swip1} alt="cake img" /></SwiperSlide>
      <SwiperSlide><img className={ClassImg} src={swip2} alt="cake img" /></SwiperSlide>
      <SwiperSlide><img className={ClassImg} src={swip3} alt="cake img" /></SwiperSlide>
      <SwiperSlide><img className={ClassImg} src={swip4} alt="cake img" /></SwiperSlide>
      <SwiperSlide><img className={ClassImg} src={swip5} alt="cake img" /></SwiperSlide>
      
     
    </Swiper>
  );
}

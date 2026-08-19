import React from 'react'
import { useDarkMode } from '../../Store/store'
import aboutOne from '../../assets/aboutOne.jpg'

export default function Section1() {
  const { value: isDark } = useDarkMode()
  return (
    <section className='w-full flex justify-center items-center'>
      <div className='container w-full lg:h-[70vh] flex flex-col-reverse lg:flex-row gap-8 lg:gap-4 p-6 justify-center items-center'>
        <div className='w-full h-full justify-center gap-3 items-start flex flex-col text-center lg:text-left'>
          <h1
            className={`${
              isDark ? 'gradient-short-text' : 'text-text'
            } font-heroSection text-[36px] sm:text-[42px] md:text-[55px] lg:text-[64px] xl:text-8xl leading-tight lg:leading-none`}
          >
            A Legacy of Sweetness
          </h1>
          <h2 className='font-heroSectionFrist text-lightt  dark:text-lark-font text-[22px] sm:text-2xl md:text-2xl lg:text-4xl xl:text-5xl'>
            About Salé Sucré
          </h2>
          <p className='text-lightt dark:text-lark-font font-semibold text-sm md:text-[18px] lg:mx-0'>
            Bringing joy and flavor to every occasion with timeless desserts.
          </p>
        </div>

        <div className='w-full h-[260px] sm:h-80 md:h-[400px] lg:h-full'>
          <img
            src={aboutOne}
            alt='img'
            className='w-full h-full object-cover object-center rounded-2xl'
          />
        </div>
      </div>
    </section>
  )
}
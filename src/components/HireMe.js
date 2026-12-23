import React from 'react'
import { email } from '@/data/site'

const HireMe = () => (
  <div className='absolute left-6 bottom-4 w-44 h-44 flex items-center justify-center lg:hidden'>
    <svg viewBox='0 0 200 200' aria-hidden='true' className='w-full h-full animate-spin-slow fill-dark dark:fill-light'>
      <defs><path id='badge-circle' d='M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1 -156 0' /></defs>
      <text className='font-mont font-medium' fontSize='20'>
        <textPath href='#badge-circle' textLength='482'>Network Engineer · Software Developer · </textPath>
      </text>
    </svg>
    <a
      href={`mailto:${email}`}
      className='absolute flex items-center justify-center w-20 h-20 rounded-full bg-dark text-light font-semibold shadow-md border border-solid border-dark hover:bg-light hover:text-dark dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light hover:dark:border-light'
    >
      Contact
    </a>
  </div>
)

export default HireMe

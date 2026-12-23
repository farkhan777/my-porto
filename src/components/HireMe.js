import React, { useEffect, useState } from 'react'
import { email } from '@/data/site'
import badgeText from './badgeText'

// Large next to the photo, then small enough to fit the page margin once the visitor scrolls.
const HireMe = () => {
  const [small, setSmall] = useState(false)

  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed z-20 flex items-center justify-center transition-all duration-500 ease-out
      ${small ? 'left-2 bottom-2 w-28 h-28 xl:w-20 xl:h-20' : 'left-6 bottom-6 w-44 h-44'}
      lg:left-auto lg:right-4 lg:bottom-4 lg:w-16 lg:h-16`}
    >
      <svg
        viewBox='0 0 200 200' aria-hidden='true'
        className={`absolute inset-0 w-full h-full animate-spin-slow will-change-transform fill-dark dark:fill-light transition-opacity duration-300 lg:hidden ${small ? 'xl:opacity-0' : ''}`}
      >
        <path d={badgeText} />
      </svg>
      <a
        href={`mailto:${email}`}
        className={`relative flex items-center justify-center rounded-full bg-dark text-light font-semibold shadow-md border border-solid border-dark
        transition-all duration-500 ease-out hover:bg-light hover:text-dark
        dark:bg-light dark:text-dark dark:border-light hover:dark:bg-dark hover:dark:text-light
        ${small ? 'w-16 h-16 text-xs' : 'w-20 h-20 text-base'} lg:w-16 lg:h-16 lg:text-xs`}
      >
        Contact
      </a>
    </div>
  )
}

export default HireMe

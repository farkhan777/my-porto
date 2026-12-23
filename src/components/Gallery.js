import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const Arrow = ({ flip }) => (
  <svg viewBox='0 0 24 24' className={`w-6 h-6 ${flip ? 'rotate-180' : ''}`} fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M9 5l7 7-7 7' /></svg>
)

const Gallery = ({ title, shots }) => {
  const dialog = useRef(null)
  const [current, setCurrent] = useState(null)
  const isOpen = current !== null

  const open = (index) => {
    setCurrent(index)
    dialog.current.showModal()
  }
  const move = useCallback((step) => setCurrent((index) => (index + step + shots.length) % shots.length), [shots.length])

  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, move])

  const button = 'w-11 h-11 flex shrink-0 items-center justify-center rounded-full bg-light text-dark'

  return (
    <>
      <ul className='grid grid-cols-3 gap-x-6 gap-y-7 md:grid-cols-2 md:gap-x-4'>
        {shots.map(({ img, caption }, index) => (
          <li key={caption} className={index === 0 ? 'col-span-2 row-span-2' : ''}>
            <button type='button' onClick={() => open(index)} aria-label={`Enlarge: ${caption}`} className='block w-full overflow-hidden rounded-lg border border-solid border-dark/20 dark:border-light/30'>
              <Image
                src={img} alt={`${title}: ${caption}`} className='w-full h-auto transition-transform duration-200 hover:scale-105'
                sizes={index === 0 ? '(max-width: 767px) 100vw, 60vw' : '(max-width: 767px) 50vw, 30vw'}
              />
            </button>
            <p className={`mt-2 font-medium ${index === 0 ? '' : 'text-sm'} text-dark/75 dark:text-light/75`}>{caption}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog} onClose={() => setCurrent(null)} aria-label={`${title} screenshots`}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close() }}
        className='m-auto w-[min(94vw,1200px)] max-w-none max-h-none bg-transparent p-0 outline-none text-light backdrop:bg-black/80'
      >
        {isOpen && (
          <div>
            <div className='mb-3 flex items-center justify-between gap-4'>
              <p className='font-semibold sm:text-sm'>{title}: {shots[current].caption}</p>
              <button type='button' onClick={() => dialog.current.close()} className='rounded-lg bg-light px-4 py-2 font-semibold text-dark'>Close</button>
            </div>
            <Image src={shots[current].img} alt={`${title}: ${shots[current].caption}`} className='mx-auto max-h-[76vh] w-auto h-auto rounded-lg' sizes='94vw' />
            <div className='mt-3 flex items-center justify-center gap-6'>
              <button type='button' onClick={() => move(-1)} aria-label='Previous screenshot' className={button}><Arrow flip /></button>
              <span className='font-medium'>{current + 1} / {shots.length}</span>
              <button type='button' onClick={() => move(1)} aria-label='Next screenshot' className={button}><Arrow /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

export default Gallery

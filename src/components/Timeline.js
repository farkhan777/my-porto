import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import LiIcon from './LiIcon'

export const TimelineItem = ({ title, company, link, time, place, points = [], text }) => {
  const ref = useRef(null)
  return (
    <li ref={ref} className='my-12 first:mt-0 last:mb-0 w-[72%] mx-auto md:w-[80%]'>
      <LiIcon reference={ref} />
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -60px 0px' }} transition={{ duration: 0.45, ease: 'easeOut' }}>
        <h3 className='font-bold text-2xl sm:text-xl xs:text-lg'>
          {title}
          {company && (
            <>{' '}{link
              ? <a href={link} target='_blank' rel='noreferrer' className='text-primary dark:text-primaryDark'>@{company}</a>
              : <span className='text-primary dark:text-primaryDark'>@{company}</span>}</>
          )}
        </h3>
        <span className='font-medium text-dark/75 dark:text-light/75 xs:text-sm'>{time} | {place}</span>
        {text && <p className='mt-2 font-medium md:text-sm'>{text}</p>}
        {points.length > 0 && (
          <ul className='mt-2 list-disc pl-5 space-y-1.5 font-medium md:text-sm'>
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
      </motion.div>
    </li>
  )
}

const Timeline = ({ heading, children }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.8'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <section className='mt-40 md:mt-28'>
      <h2 className='font-bold text-7xl mb-20 w-full text-center lg:text-6xl md:mb-14 xs:text-4xl'>{heading}</h2>
      <div ref={ref} className='w-[85%] mx-auto relative lg:w-[90%] md:w-full text-left'>
        <motion.div style={{ scaleY }} className='absolute left-9 top-0 w-[4px] h-full bg-dark origin-top dark:bg-light md:w-[2px] md:left-[30px] xs:left-[20px]' />
        <ul className='w-full ml-4 xs:ml-2'>{children}</ul>
      </div>
    </section>
  )
}

export default Timeline

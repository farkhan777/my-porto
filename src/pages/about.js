import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import AnimatedText from '@/components/AnimatedText'
import Layout from '@/components/Layout'
import Seo from '@/components/Seo'
import Skills from '@/components/Skills'
import { Education, Experience } from '@/components/Experience'
import { stats } from '@/data/site'
import profilePic from '../../public/images/profile/farkhan777.png'

const AnimatedNumber = ({ value, decimals = 0 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView || reduceMotion) return undefined
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (latest) => { if (ref.current) ref.current.textContent = latest.toFixed(decimals) },
    })
    return () => controls.stop()
  }, [isInView, reduceMotion, value, decimals])

  return <span ref={ref} className='tabular-nums'>{value.toFixed(decimals)}</span>
}

const About = () => (
  <>
    <Seo title='About' path='/about' description='Experience, skills and education of Farkhan Hamzah Firdaus, network and infrastructure engineer in Jakarta.' />
    <main className='w-full text-center dark:text-light'>
      <Layout className='!pt-16'>
        <AnimatedText text='Passion Fuels Purpose!' className='mb-16 lg:!text-6xl sm:!text-5xl xs:!text-4xl sm:mb-8' />
        <div className='grid w-full grid-cols-8 gap-16 xl:gap-12 sm:gap-8'>
          <div className='col-span-3 text-left xl:col-span-4 md:order-2 md:col-span-8'>
            <h2 className='mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75'>Biography</h2>
            <p className='font-medium'>
              Hi, I&apos;m Farkhan. I work as an IT Network Senior Officer in Jakarta, after three years at BCA Finance. My main
              focus is network and infrastructure: firewalls, switches, routers, <span className='whitespace-nowrap'>Wi-Fi</span>, VPN and virtualization.
            </p>
            <p className='my-4 font-medium'>
              I studied Informatics and started out as a back-end developer, and I still write code. At work I built two
              internal apps, Infra Portal for infrastructure requests and LaporIn for incident reports.
            </p>
            <p className='font-medium'>
              Outside daily work I enjoy technical research and competitive programming. If you have a question or want to work
              together, feel free to send me an email.
            </p>
          </div>
          <div className='col-span-3 relative z-0 h-max xl:col-span-4 md:order-1 md:col-span-8 md:max-w-[420px] md:mx-auto'>
            <div className='absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark dark:bg-light' />
            <div className='rounded-2xl border-2 border-solid border-dark bg-light overflow-hidden dark:bg-dark dark:border-light'>
              <Image src={profilePic} alt='Portrait of Farkhan' priority className='w-full h-auto' sizes='(max-width: 767px) 100vw, 40vw' />
            </div>
          </div>
          <div className='col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row xl:items-start md:order-3'>
            {stats.map(({ value, suffix, decimals, label }) => (
              <motion.div key={label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className='flex flex-col items-end xl:items-center xl:flex-1'>
                <span className='text-6xl font-bold md:text-5xl sm:text-4xl xs:text-3xl'><AnimatedNumber value={value} decimals={decimals} />{suffix}</span>
                <span className='text-lg font-medium text-dark/75 dark:text-light/75 text-right xl:text-center md:text-base sm:text-sm'>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <Skills />
        <Experience />
        <Education />
      </Layout>
    </main>
  </>
)

export default About

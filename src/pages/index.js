import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Layout from '@/components/Layout'
import AnimatedText from '@/components/AnimatedText'
import HireMe from '@/components/HireMe'
import ProjectCard from '@/components/ProjectCard'
import Seo from '@/components/Seo'
import Tags from '@/components/Tags'
import { DownloadIcon } from '@/components/Icons'
import { cv, email, personalProjects, services, workApps } from '@/data/site'
import profilePic from '../../public/images/profile/farkhan777.png'
import lightBulb from '../../public/images/svgs/miscellaneous_icons_1.svg'

const featured = [workApps[0], workApps[1], personalProjects[0], personalProjects[1]]

export default function Home() {
  return (
    <>
      <Seo description='Farkhan Hamzah Firdaus is a network and infrastructure engineer in Jakarta who also builds web apps.' />
      <main className='w-full text-dark dark:text-light'>
        <div className='relative'>
          <Layout className='!py-16 md:!pt-8'>
            <div className='flex items-center justify-between gap-16 lg:flex-col lg:gap-10'>
              <div className='w-[44%] flex justify-center lg:w-full'>
                <div className='w-full max-w-[460px] aspect-square rounded-full overflow-hidden flex items-end bg-dark/[0.07] dark:bg-light/10 lg:max-w-[340px] xs:max-w-[260px]'>
                  <Image src={profilePic} alt='Portrait of Farkhan' priority className='w-full h-auto' sizes='(max-width: 1023px) 340px, 460px' />
                </div>
              </div>
              <div className='w-[56%] flex flex-col lg:w-full lg:items-center lg:text-center'>
                <AnimatedText text='Turning Vision Into Reality With Networks And Code.' className='!text-6xl xl:!text-5xl lg:!text-center sm:!text-4xl xs:!text-3xl' />
                <p className='my-4 text-lg font-medium max-w-xl md:text-base'>
                  Hi, I&apos;m Farkhan, a network and infrastructure engineer in Jakarta. I look after networks, firewalls and
                  servers, and I build web apps that make that work easier.
                </p>
                <div className='mt-2 flex items-center gap-5 flex-wrap lg:justify-center'>
                  <a href={cv} target='_blank' rel='noreferrer' className='flex items-center bg-dark text-light py-2.5 px-6 rounded-lg text-lg font-semibold border-2 border-solid border-transparent hover:bg-light hover:text-dark hover:border-dark dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light hover:dark:border-light md:py-2 md:px-4 md:text-base'>
                    Download&nbsp;CV <DownloadIcon className='w-6 ml-1' />
                  </a>
                  <a href={`mailto:${email}`} className='text-lg font-medium underline underline-offset-2 md:text-base'>Let&apos;s Collaborate!</a>
                </div>
              </div>
            </div>
          </Layout>
          <HireMe />
          <Image src={lightBulb} alt='' className='absolute right-8 bottom-8 w-24 h-auto xl:hidden' />
        </div>

        <Layout className='!pt-16 !pb-8'>
          <h2 className='font-bold text-5xl text-center mb-14 md:text-4xl md:mb-10 xs:text-3xl'>What I Do</h2>
          <div className='grid grid-cols-3 gap-10 xl:gap-8 lg:grid-cols-1'>
            {services.map(({ title, text, tools }, i) => (
              <motion.div
                key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.08 }}
                className='rounded-2xl border border-solid border-dark p-8 border-r-8 border-b-8 dark:border-light xl:p-6'
              >
                <h3 className='font-bold text-2xl mb-3 xl:text-xl'>{title}</h3>
                <p className='font-medium mb-5'>{text}</p>
                <Tags items={tools} />
              </motion.div>
            ))}
          </div>
        </Layout>

        <Layout className='!pt-20'>
          <h2 className='font-bold text-5xl text-center mb-14 md:text-4xl md:mb-10 xs:text-3xl'>Selected Projects</h2>
          <div className='grid grid-cols-2 gap-x-16 gap-y-20 lg:gap-x-10 md:grid-cols-1 md:gap-y-14'>
            {featured.map((project) => <ProjectCard key={project.title} {...project} tools={project.tools.slice(0, 4)} />)}
          </div>
          <div className='mt-20 text-center'>
            <Link href='/projects' className='text-lg font-semibold underline underline-offset-4'>See all projects</Link>
          </div>
        </Layout>
      </main>
    </>
  )
}

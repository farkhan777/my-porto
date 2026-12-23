import React from 'react'
import Image from 'next/image'
import AnimatedText from '@/components/AnimatedText'
import Gallery from '@/components/Gallery'
import Layout from '@/components/Layout'
import ProjectCard from '@/components/ProjectCard'
import Seo from '@/components/Seo'
import Tags from '@/components/Tags'
import { personalProjects, workApps, workInfrastructure } from '@/data/site'

const heading = 'font-bold text-4xl md:text-3xl xs:text-2xl'

const Projects = () => (
  <>
    <Seo title='Projects' path='/projects' description='Internal apps, infrastructure projects and personal work by Farkhan Hamzah Firdaus.' />
    <main className='w-full dark:text-light'>
      <Layout className='!pt-16'>
        <AnimatedText text='Imagination Trumps Knowledge!' className='text-center mb-16 lg:!text-6xl sm:mb-8 sm:!text-5xl xs:!text-4xl' />

        <section>
          <h2 className={heading}>Apps at Equity Life</h2>
          <p className='mt-3 mb-14 max-w-2xl font-medium'>
            I built both apps for internal use, so the code is private. The screenshots use made-up names and data.
          </p>
          {workApps.map(({ title, summary, tools, shots }) => (
            <article key={title} className='mb-20 md:mb-16'>
              <h3 className='font-bold text-3xl text-primary dark:text-primaryDark md:text-2xl'>{title}</h3>
              <p className='mt-2 mb-3 max-w-3xl font-medium'>{summary}</p>
              <Tags items={tools} className='mb-6' />
              <Gallery title={title} shots={shots} />
            </article>
          ))}
        </section>

        <section className='mt-28 md:mt-20'>
          <h2 className={heading}>Infrastructure at Equity Life</h2>
          <p className='mt-3 mb-10 max-w-2xl font-medium'>The pictures are illustrations. They do not show the real network.</p>
          <div className='grid grid-cols-2 gap-x-12 gap-y-14 lg:gap-x-8 md:grid-cols-1 md:gap-y-12'>
            {workInfrastructure.map(({ title, img, summary, tools, status }) => (
              <article key={title}>
                <Image src={img} alt='' className='w-full h-auto rounded-xl' />
                <h3 className='mt-5 flex flex-wrap items-center gap-3 font-bold text-2xl md:text-xl'>
                  {title}
                  {status && <span className='rounded-full bg-primary px-3 py-0.5 text-sm font-semibold text-light dark:bg-primaryDark dark:text-dark'>{status}</span>}
                </h3>
                <p className='mt-2 mb-3 font-medium'>{summary}</p>
                <Tags items={tools} />
              </article>
            ))}
          </div>
        </section>

        <section className='mt-28 md:mt-20'>
          <h2 className={`${heading} mb-10`}>Personal and Earlier Projects</h2>
          <div className='grid grid-cols-2 gap-x-16 gap-y-20 lg:gap-x-10 md:grid-cols-1 md:gap-y-14'>
            {personalProjects.map((project) => <ProjectCard key={project.title} {...project} />)}
          </div>
        </section>
      </Layout>
    </main>
  </>
)

export default Projects

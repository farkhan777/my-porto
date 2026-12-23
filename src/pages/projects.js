import React from 'react'
import AnimatedText from '@/components/AnimatedText'
import Layout from '@/components/Layout'
import ProjectCard from '@/components/ProjectCard'
import Seo from '@/components/Seo'
import { personalProjects, workProjects } from '@/data/site'

const Group = ({ title, projects }) => (
  <section className='mb-28 last:mb-8 md:mb-20'>
    <h2 className='font-bold text-4xl mb-10 md:text-3xl'>{title}</h2>
    <div className='grid grid-cols-2 gap-x-16 gap-y-20 lg:gap-x-10 md:grid-cols-1 md:gap-y-14'>
      {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
    </div>
  </section>
)

const Projects = () => (
  <>
    <Seo title='Projects' path='/projects' description='Internal tools, web apps and APIs built by Farkhan Hamzah Firdaus.' />
    <main className='w-full dark:text-light'>
      <Layout className='!pt-16'>
        <AnimatedText text='Imagination Trumps Knowledge!' className='text-center mb-16 lg:!text-6xl sm:mb-8 sm:!text-5xl xs:!text-4xl' />
        <Group title='At Work' projects={workProjects} />
        <Group title='Personal Projects' projects={personalProjects} />
      </Layout>
    </main>
  </>
)

export default Projects

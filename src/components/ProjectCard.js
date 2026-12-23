import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { GithubIcon } from './Icons'
import Tags from './Tags'

const FramerImage = motion(Image)

const ProjectCard = ({ title, summary, img, tools, link, linkText, github, note, crop = 'object-top' }) => {
  const picture = (
    <FramerImage
      src={img} alt={`Screenshot of ${title}`} className={`w-full aspect-[16/10] object-cover ${crop}`}
      whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}
      sizes='(max-width: 639px) 100vw, 50vw'
    />
  )
  const frame = 'block w-full overflow-hidden rounded-lg border border-solid border-dark/10 dark:border-light/20'
  return (
    <article className='relative z-0 w-full h-full flex flex-col rounded-2xl border border-solid border-dark bg-light p-6 dark:bg-dark dark:border-light xs:p-4'>
      <div className='absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] rounded-br-3xl bg-dark dark:bg-light md:-right-2 xs:h-[102%] xs:rounded-[1.5rem]' />
      <div className='absolute inset-0 -z-10 rounded-2xl bg-light dark:bg-dark' />
      {link ? <a href={link} target='_blank' rel='noreferrer' className={frame}>{picture}</a> : <div className={frame}>{picture}</div>}
      <h3 className='mt-5 font-bold text-2xl text-primary dark:text-primaryDark md:text-xl'>{title}</h3>
      <p className='my-2 font-medium sm:text-sm'>{summary}</p>
      <Tags items={tools} className='mt-1' />
      <div className='mt-auto pt-5 flex items-center gap-4'>
        {github && (
          <a href={github} target='_blank' rel='noreferrer' aria-label={`${title} on GitHub`} className='w-10'><GithubIcon /></a>
        )}
        {link && (
          <a href={link} target='_blank' rel='noreferrer' className='rounded-lg bg-dark text-light py-2 px-6 text-lg font-semibold dark:bg-light dark:text-dark sm:px-4 sm:text-base'>
            {linkText}
          </a>
        )}
        {note && <span className='text-sm font-medium text-dark/75 dark:text-light/75'>{note}</span>}
      </div>
    </article>
  )
}

export default ProjectCard

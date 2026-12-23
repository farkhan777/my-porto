import React from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '@/data/site'

const styles = [
  'bg-dark text-light border-dark dark:bg-light dark:text-dark dark:border-light',
  'bg-light text-dark border-dark dark:bg-dark dark:text-light dark:border-light',
  'bg-primary text-light border-primary dark:bg-primaryDark dark:text-dark dark:border-primaryDark',
]
// Distance of each ring from the centre, in percent of the circle, and where its first skill starts.
const rings = [{ rx: 17, ry: 15.5, start: -90 }, { rx: 31, ry: 30, start: -72 }, { rx: 43, ry: 44.5, start: -90 }]

const Skills = () => (
  <section>
    <h2 className='font-bold text-7xl mt-40 mb-8 w-full text-center lg:text-6xl md:mt-28 xs:text-4xl'>Skills</h2>

    <ul className='flex justify-center gap-8 mb-10 font-medium lg:hidden'>
      {skillGroups.map((group, g) => (
        <li key={group.name} className='flex items-center gap-2'>
          <span className={`w-4 h-4 rounded-full border border-solid ${styles[g]}`} />{group.name}
        </li>
      ))}
    </ul>

    <motion.div
      className='relative mx-auto w-full max-w-[860px] aspect-square rounded-full bg-circularLight dark:bg-circularDark lg:hidden'
      initial='hidden' whileInView='shown' viewport={{ once: true, amount: 0.25 }}
    >
      {skillGroups.map((group, g) => group.skills.map((name, i) => {
        const angle = ((rings[g].start + (360 / group.skills.length) * i) * Math.PI) / 180
        const left = rings[g].rx * Math.cos(angle)
        const top = rings[g].ry * Math.sin(angle)
        return (
          // The outer box covers the whole circle, so moving it by a percentage follows the circle's size.
          <motion.div
            key={name} className='absolute inset-0 pointer-events-none'
            variants={{ hidden: { opacity: 0, x: '0%', y: '0%' }, shown: { opacity: 1, x: `${left.toFixed(2)}%`, y: `${top.toFixed(2)}%` } }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: g * 0.12 }}
          >
            <span className={`pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-solid py-2 px-4 font-semibold ${styles[g]}`}>{name}</span>
          </motion.div>
        )
      }))}
      <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center rounded-full font-semibold bg-dark text-light dark:bg-light dark:text-dark'>FHF</div>
    </motion.div>

    <div className='hidden lg:flex flex-col gap-10'>
      {skillGroups.map((group, g) => (
        <div key={group.name}>
          <h3 className='font-bold text-xl mb-4'>{group.name}</h3>
          <ul className='flex flex-wrap justify-center gap-2'>
            {group.skills.map((name) => (
              <li key={name} className={`rounded-full border border-solid py-1.5 px-4 text-sm font-semibold ${styles[g]}`}>{name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)

export default Skills

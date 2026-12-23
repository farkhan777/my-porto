import React from 'react'
import Link from 'next/link'
import Layout from './Layout'
import { email } from '@/data/site'

const Footer = () => (
  <footer className='w-full border-t-2 border-solid border-dark font-medium text-lg dark:text-light dark:border-light sm:text-base'>
    <Layout className='!py-8 flex items-center justify-between lg:flex-col lg:!py-6 lg:gap-2'>
      <span className='sm:text-sm'>{new Date().getFullYear()} &copy; All Rights Reserved.</span>
      <div className='flex items-center sm:text-sm'>
        Built With <span className='text-primary dark:text-primaryDark text-2xl px-1'>&#9825;</span> by&nbsp;
        <Link href='/' className='underline underline-offset-2'>Farkhan Hamzah Firdaus</Link>
      </div>
      <a href={`mailto:${email}`} className='underline underline-offset-2 sm:text-sm'>Say Hello</a>
    </Layout>
  </footer>
)

export default Footer

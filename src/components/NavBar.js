import React, { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'
import { useRouter } from 'next/router'
import { GithubIcon, LinkedInIcon, DribbbleIcon, InstaIcon, SunIcon, MoonIcon } from './Icons'
import { AnimatePresence, motion } from "framer-motion"
import useThemeSwitcher from "./hooks/useThemeSwitcher"

const CustomLink = ({href, title, className=""}) => {
    const router = useRouter();
    
    return(
        <Link href={href} className={`${className} relative group`}>
            {title}

            <span className={`h-[1px] inline-block bg-dark
            absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${router.asPath === href ? 'w-full' : 'w-0'} dark:bg-light`}>&nbsp;</span>
        </Link>
    )
}

const CustomMobileLink = ({href, title, className="", toggle}) => {
    const router = useRouter();

    const handleClick = () => {
        toggle()
        router.push(href)
    }
    
    return(
        <button href={href} className={`${className} relative group text-light dark:text-dark my-2`} onClick={handleClick}>
            {title}

            <span className={`h-[2px] inline-block bg-light
            absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${router.asPath === href ? 'w-full' : 'w-0'} dark:bg-dark`}>&nbsp;</span>
        </button>
    )
}

const NavBar = () => {

    const [mode, setMode] = useThemeSwitcher()
    const [isOpen, setIsOpen] = useState(false)

    const handleClick = () => {
        setIsOpen(!isOpen)
    }

    return (
        <header className='w-full px-32 py-8 font-medium flex items-center justify-between dark:text-light relative z-30 lg:px-16 md:px-12 sm:px-8'>
            
            <button className='flex-col justify-center items-center hidden lg:flex w-10 h-10 -ml-2' onClick={handleClick} aria-label='Menu' aria-expanded={isOpen}>
                <span className={`bg-dark dark:bg-light transition-all duration-300 ease-out block h-0.5 w-6 rounded-sm ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
                <span className={`bg-dark dark:bg-light transition-all duration-300 ease-out block h-0.5 w-6 rounded-sm my-0.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-dark dark:bg-light transition-all duration-300 ease-out block h-0.5 w-6 rounded-sm ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </button>
            
            <div className='w-full flex justify-between items-center lg:hidden'>
                <nav>
                    <CustomLink href="/" title="Home" className='mr-4'/>
                    <CustomLink href="/about" title="About" className='mx-4' />
                    <CustomLink href="/projects" title="Projects" className='mx-4' />
                </nav>
                <nav className='flex items-center justify-center flex-wrap'>
                    <motion.a aria-label="LinkedIn" rel="noreferrer" href="https://www.linkedin.com/in/farkhanhf/" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-6 mx-3' ><LinkedInIcon /></motion.a>
                    <motion.a aria-label="GitHub" rel="noreferrer" href="https://github.com/farkhan777" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-7 mx-3' ><GithubIcon /></motion.a>
                    <motion.a aria-label="Dribbble" rel="noreferrer" href="https://dribbble.com/farkhan77" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-6 mx-3' ><DribbbleIcon /></motion.a>
                    <motion.a aria-label="Instagram" rel="noreferrer" href="https://www.instagram.com/fkhaaaaan/" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-8 mx-3' ><InstaIcon /></motion.a>
                    <button aria-label='Switch between light and dark mode' onClick={setMode} className={`w-7 ml-3 flex items-center justify-center rounded-full p-1 ${mode === 'light' ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
                    {
                        mode === 'dark' ?
                        <MoonIcon className={'fill-dark'} /> : <SunIcon className={'fill-dark'} />
                    }
                    </button>
                </nav>
            </div>

            <AnimatePresence>
                {isOpen && (
                <motion.div initial={{scale: 0.92, opacity: 0, x: "-50%", y: "-50%"}} animate={{scale: 1, opacity: 1, x: "-50%", y: "-50%"}} exit={{scale: 0.92, opacity: 0, x: "-50%", y: "-50%"}} transition={{duration: 0.2, ease: 'easeOut'}} className='min-w-[90vw] flex flex-col justify-between z-30 items-center fixed top-1/2 left-1/2 bg-dark/90 dark:bg-light/75 rounded-lg backdrop-blur-md py-32'>
                    <nav className='flex items-center flex-col justify-center'>
                        <CustomMobileLink href="/" title="Home" className='' toggle={handleClick}/>
                        <CustomMobileLink href="/about" title="About" className='' toggle={handleClick} />
                        <CustomMobileLink href="/projects" title="Projects" className='' toggle={handleClick} />
                    </nav>
                    <nav className='flex items-center justify-center flex-wrap mt-2'>
                        <motion.a aria-label="GitHub" rel="noreferrer" href="https://github.com/farkhan777" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-6 mx-3 bg-light rounded-full dark:bg-dark sm:mx-1' ><GithubIcon /></motion.a>
                        <motion.a aria-label="LinkedIn" rel="noreferrer" href="https://www.linkedin.com/in/farkhanhf/" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-6 mx-3 sm:mx-2' ><LinkedInIcon /></motion.a>
                        <motion.a aria-label="Dribbble" rel="noreferrer" href="https://dribbble.com/farkhan77" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-6 mx-3 sm:mx-1' ><DribbbleIcon /></motion.a>
                        <motion.a aria-label="Instagram" rel="noreferrer" href="https://www.instagram.com/fkhaaaaan/" target={"_blank"} whileHover={{y:-2}} whileTap={{scale:0.9}} className='w-10 mx-3 sm:mx-0' ><InstaIcon /></motion.a>
                        <button aria-label='Switch between light and dark mode' onClick={setMode} className={`w-7 ml-1 flex items-center justify-center rounded-full p-1 ${mode === 'light' ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
                        {
                            mode === 'dark' ?
                            <MoonIcon className={'fill-dark'} /> : <SunIcon className={'fill-dark'} />
                        }
                        </button>
                    </nav>
                </motion.div>
                )}
            </AnimatePresence>

            <div className='absolute left-[50%] top-2 translate-x-[-50%]'>
                <Logo />
            </div>
        </header>
    )
}

export default NavBar
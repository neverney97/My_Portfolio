import React from 'react'
import Home from './Home'
import Projects from './Projects'
import Skills from './Skills'
import About from './About'
import Contact from './Contact'

const NavBar = () => {
  return (
    <div>
        <nav className='container mx-auto flex items-center justify-between'>
            <div className='ml-5'>
                <a href="#home" class="text-xl font-bold text-blue-400 hover:text-blue-300 transition-colors">Emmanuel Nani</a>
            </div>
            <div className='flex space-x-6'>
                <a href="#home" class="text-gray-300 hover:text-white transition-colors">
                    Home
                </a>
                <a href="#projects" class="text-gray-300 hover:text-white transition-colors">
                    Projects
                </a>
                <a href="#skills" class="text-gray-300 hover:text-white transition-colors">
                    Skills
                </a>
                <a href="#about" class="text-gray-300 hover:text-white transition-colors">
                    About
                </a>
                <a href="#contact" class="text-gray-300 hover:text-white transition-colors">
                    Contact
                </a>
            </div>
            <div>
                <button className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300'>
                    Download Resume
                </button>
            </div>

        </nav>
    </div>
  )
}

export default NavBar
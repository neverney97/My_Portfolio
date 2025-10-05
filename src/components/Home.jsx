import React from 'react'
import image1 from '../assets/devImage.jpg'
import NavBar from './NavBar'

const Home = () => {
  return (
    <div>
        <div className='fixed top-0 left-0 right-0 z-50 bg-gray-900 bg-opacity-80 backdrop-filter-blur p-4 shadow-lg'>
            <NavBar />
        </div>
        <div className='relative overflow-hidden py-24 md:py-32 lg:py-48 bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen flex items-center'>
            <div className='container mx-auto md:flex-col sm:flex-col items-center justify-between px-6'>
                <h1 className='text-3xl md:text-2xl lg:text-3xl sm:text-2xl font-extrabold leading-tight text-white mb-4 animate-fade-in-up'>
                    Polyglot Full-Stack Developer<br />
                    Building High-Performance UIs and Robust Backend Systems
                </h1>
                <p className='text-lg md:text-xl text-gray-300 mb-8 max-w-lg mx-auto md:mx-0 animate-fade-in-up delay-200'>
                    Crafting fast, responsive web applications with React, Java, Python, Firebase, etc.
                </p>
                <div className='flex gap-4 mt-4 mb-4 animate-fade-in-up delay-400'>
                    <button className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-xl transition-all duration-300 transform hover:-translate-y-1'>
                        View My Work
                    </button>
                    <button className='inline-block border-2 border-blue-600 text-blue-400 hover:text-blue-200 hover:border-blue-400 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1'>
                        Let's Connect
                    </button>
                </div>
            </div>
            <div className='md:w-1/2 flex justify-center animate-fade-in-right delay-500'>
                <img src={image1} alt="Developer at work" className="rounded-full shadow-2xl max-w-xs md:max-w-sm lg:max-w-md"/>
            </div>
            
        </div>
    </div>
  )
}

export default Home
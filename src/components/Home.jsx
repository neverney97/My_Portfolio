import React from 'react';
import NavBar from './NavBar';
import devImage from '../assets/me.jpeg'


// Lucide SVG component for LinkedIn icon (used for consistency across components)
const LinkedinIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// Lucide SVG component for GitHub icon (used for consistency across components)
const GithubIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
    <path d="M15 22V6H9v16"></path>
    <path d="M3 11a9 9 0 0 1 18 0"></path>
    <path d="M12 2v2"></path>
  </svg>
);

const Home = () => {
  // Placeholder URL for the developer image
  const developerImageUrl = "https://placehold.co/400x400/1e293b/cbd5e1?text=Developer+Image";

  return (
    // Changed to React Fragment to correctly include the NavBar component
    <>
        {/* The NavBar component is placed first */}
        <NavBar />
        
        {/* Set background for the entire section and use padding/margin for spacing */}
        <section id="home" className="bg-gray-900 min-h-[80vh] flex items-center pt-24 md:pt-12 pb-16">
            <div className='container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6'>
                
                {/* Left Column: Text Content and Buttons */}
                <div className='md:w-1/2 mt-12 md:mt-0 text-center md:text-left'>
                    
                    {/* Main Heading (Using gradient and large size) */}
                    <h1 className='text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up'>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                            Polyglot Full-Stack Developer
                        </span>
                        <br />
                        <span className="text-gray-100">
                            Building High-Performance UIs and Robust Systems
                        </span>
                    </h1>
                    
                    {/* Subtitle */}
                    <p className='text-lg md:text-xl text-gray-400 mb-8 max-w-xl mx-auto md:mx-0 animate-fade-in-up delay-200'>
                        Crafting fast, responsive web applications with React, Java, Python, Firebase, and modern cloud technologies.
                    </p>
                    
                    {/* Action Buttons */}
                    <div className='flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start animate-fade-in-up delay-400'>
                        <button className='w-full sm:w-auto inline-block bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 
                            text-white font-semibold py-3 px-8 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1'
                        >
                            View My Work
                        </button>
                        <button className='w-full sm:w-auto inline-block border-2 border-blue-600 text-blue-400 hover:text-white hover:border-cyan-400 
                            font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:bg-blue-600/20 hover:-translate-y-1'
                        >
                            Let's Connect
                        </button>
                    </div>
                    
                    {/* Social Icons */}
                    <div className='flex space-x-6 mt-8 justify-center md:justify-start animate-fade-in-up delay-600'>
                        <a 
                            href='https://www.linkedin.com/in/emmanuel-nani-41602865/' 
                            target='_blank' 
                            rel="noopener noreferrer"
                            className='text-gray-500 hover:text-blue-400 transition-all duration-300 transform hover:scale-125'
                            aria-label="LinkedIn Profile"
                        >
                            <LinkedinIcon />
                        </a>
                        <a 
                            href='https://github.com/neverney97' 
                            target='_blank' 
                            rel="noopener noreferrer"
                            className='text-gray-500 hover:text-white transition-all duration-300 transform hover:scale-125'
                            aria-label="GitHub Profile"
                        >
                            <GithubIcon />
                        </a>
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className='md:w-1/2 flex justify-center md:justify-end animate-fade-in-right delay-500'>
                    <img 
                        src={devImage} 
                        alt="Developer at work" 
                        className="rounded-xl object-cover shadow-2xl w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 
                                    border-4 border-cyan-500/50 transform hover:scale-[1.02] transition-transform duration-500"
                        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x400/374151/d1d5db?text=Image+Unavailable" }}
                    />
                </div>
                
            </div>
        </section>
    </>
  );
}

export default Home;

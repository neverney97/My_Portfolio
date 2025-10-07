import React from 'react';

// Lucide SVG component for LinkedIn icon
const LinkedinIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// Lucide SVG component for GitHub icon
const GithubIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
    <path d="M15 22V6H9v16"></path>
    <path d="M3 11a9 9 0 0 1 18 0"></path>
    <path d="M12 2v2"></path>
  </svg>
);


const Footer = () => {
  // List of navigation items (mirroring the NavBar)
  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className='bg-gray-900 border-t border-gray-700 font-sans'>
        {/* The main container for content */}
        <div className='container mx-auto flex flex-col md:flex-row items-center justify-between py-8 px-4 space-y-4 md:space-y-0'>
            
            {/* Navigation Links - Stacked on mobile, row on desktop */}
            <div className='flex flex-wrap justify-center space-x-4 sm:space-x-6'>
                {navItems.map((item) => (
                    <a 
                        key={item.href}
                        href={item.href} 
                        className="text-sm font-medium text-gray-400 hover:text-white transition-all duration-300 transform hover:-translate-y-0.5 whitespace-nowrap"
                    >
                        {item.label}
                    </a>
                ))}
            </div>

            {/* Copyright / Brand - Centered on mobile */}
            <div className='text-sm text-gray-500 order-first md:order-none'>
                &copy; {new Date().getFullYear()} Emmanuel Nani. All rights reserved.
            </div>

            {/* Social Icons */}
            <div className='flex items-center space-x-6'>
                {/* LinkedIn Icon Link */}
                <a 
                    href='https://www.linkedin.com/in/emmanuel-nani-41602865/' 
                    target='_blank' 
                    rel="noopener noreferrer"
                    className='text-gray-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-110'
                    aria-label="LinkedIn Profile"
                >
                    <LinkedinIcon size={24} />
                </a>
                
                {/* GitHub Icon Link */}
                <a 
                    href='https://github.com/neverney97' 
                    target='_blank' 
                    rel="noopener noreferrer"
                    className='text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110'
                    aria-label="GitHub Profile"
                >
                    <GithubIcon size={24} />
                </a>
            </div>
        </div>
    </footer>
  );
}

export default Footer;

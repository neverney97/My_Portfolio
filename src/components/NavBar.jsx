import React, { useState } from 'react';

// Custom Hamburger Icon SVG Component for mobile toggle
const MenuIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu">
    <line x1="4" x2="20" y1="12" y2="12"></line>
    <line x1="4" x2="20" y1="6" y2="6"></line>
    <line x1="4" x2="20" y1="18" y2="18"></line>
  </svg>
);

// Custom Close Icon SVG Component for mobile toggle
const XIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>
);

// Helper component for styled navigation links
const NavLink = ({ href, children, onClick }) => (
    <a 
        href={href} 
        onClick={onClick}
        className="text-gray-300 hover:text-white transition-all duration-300 transform hover:-translate-y-1 block md:inline-block p-2 rounded-md hover:bg-gray-700/50"
    >
        {children}
    </a>
);

// The main navigation component
const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    // List of navigation items
    const navItems = [
        { href: "#home", label: "Home" },
        { href: "#projects", label: "Projects" },
        { href: "#skills", label: "Skills" },
        { href: "#about", label: "About" },
        { href: "#contact", label: "Contact" },
    ];

    return (
        // Using a React fragment to return multiple root elements (header and mobile overlay)
        <>
            <header className="top-0 left-0 right-0 z-50 bg-gray-900 bg-opacity-90 backdrop-filter-blur shadow-lg">
                <nav className="container mx-auto flex items-center justify-between p-4">
                    {/* Logo/Brand Name */}
                    <div className="flex-shrink-0">
                        <a 
                            href="#home" 
                            className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 
                                hover:from-blue-300 hover:to-cyan-300 transition-all duration-300 transform hover:scale-[1.02]"
                            onClick={closeMenu}
                        >
                            Emmanuel Nani
                        </a>
                    </div>

                    {/* Desktop Menu Links (Hidden on small screens) */}
                    <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
                        {navItems.map((item) => (
                            <NavLink key={item.href} href={item.href} onClick={closeMenu}>
                                {item.label}
                            </NavLink>
                        ))}
                    </div>
                    
                    {/* Desktop Download Button & Mobile Toggle Button Container */}
                    <div className="flex items-center space-x-4">
                        {/* Download Resume Button (Always visible on desktop) */}
                        <button 
                            className='hidden md:block bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 
                                text-white font-semibold py-2 px-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1'
                        >
                            Download Resume
                        </button>

                        {/* Mobile Menu Button (Hidden on desktop) */}
                        <button 
                            onClick={toggleMenu} 
                            className="text-white md:hidden p-2 rounded-lg transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            aria-label="Toggle navigation"
                        >
                            {isMenuOpen ? <XIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu Overlay (Toggled based on state) */}
            <div 
                className={`fixed top-16 left-0 w-full bg-gray-800 border-t border-gray-700 shadow-2xl transition-all duration-300 ease-in-out z-40 md:hidden 
                    ${isMenuOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'}`
                }
            >
                <div className="flex flex-col p-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink key={item.href} href={item.href} onClick={closeMenu}>
                            {item.label}
                        </NavLink>
                    ))}
                    
                    {/* Mobile Download Button */}
                    <button 
                        className='mt-4 w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 
                            text-white font-semibold py-3 px-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-[1.02]'
                        onClick={closeMenu}
                    >
                        Download Resume
                    </button>
                </div>
            </div>
        </>
    );
};

export default NavBar;

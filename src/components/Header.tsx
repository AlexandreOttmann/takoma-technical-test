import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import AnimatedButton from './AnimatedButton';
import AnimatedLink from './AnimatedLink';

const Header = () => {

  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
     
    
      
      // Show header when at top
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      // Hide when scrolling down, show when scrolling up
      else if (currentScrollY > lastScrollY) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Fixed Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white`}
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center">
            {/* <span className="text-2xl font-bold text-gray-900">skillex<span className="text-green-600">.</span></span> */}
            <img src="https://assets.website-files.com/617fa48948c7ab24b715140e/617fa55008f302348b1f7703_logo.svg" alt="logo" className="w-30 h-10" />
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <AnimatedLink href="#find-passion">
              Find passion
            </AnimatedLink>
            <AnimatedLink href="#categories">
              Categories
            </AnimatedLink>
            <AnimatedLink href="#skills">
              Skills
            </AnimatedLink>
            <AnimatedLink href="#customer">
              Customer
            </AnimatedLink>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
          <AnimatedLink href="#login">
              Login
            </AnimatedLink>
            <AnimatedButton href="#">
              Free Trial
            </AnimatedButton>
          </div>
        </div>
      </motion.header>

     
    </>
  );
};

export default Header;

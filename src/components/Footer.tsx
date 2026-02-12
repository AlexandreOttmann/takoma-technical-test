import { motion } from 'framer-motion';
import { useState } from 'react';
import AnimatedLink from './AnimatedLink';

const Footer = () => {
  const [email, setEmail] = useState('');

  const socialLinks = [
    { name: 'Facebook', icon: 'F', url: 'https://www.facebook.com/halolabteam/' },
    { name: 'Behance', icon: 'Be', url: 'https://www.behance.net/halolab' },
    { name: 'LinkedIn', icon: 'in', url: 'https://www.linkedin.com/company/halolabteam/' },
    { name: 'Instagram', icon: 'Ig', url: 'https://www.instagram.com/halolabteam/' },
    { name: 'Dribbble', icon: 'Dr', url: 'https://dribbble.com/halolab' },
  ];

  return (
    <footer className="text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3  mb-12">
          {/* Logo & Nav */}
         
          <a href="#" >
            {/* <span className="text-2xl font-bold text-gray-900">skillex<span className="text-green-600">.</span></span> */}
            <img src="https://assets.website-files.com/617fa48948c7ab24b715140e/617fa55008f302348b1f7703_logo.svg" alt="logo" className="w-30 h-10" />
          </a>

            <nav className="grid grid-cols-2 gap-x-8 gap-y-10">
              <div>
                <AnimatedLink href="#find-passion">
                  Find passion
                </AnimatedLink>
              </div>
              <div>
                <AnimatedLink href="#skills">
                  Skills
                </AnimatedLink>
              </div>
              <div>
                <AnimatedLink href="#categories">
                  Categories
                </AnimatedLink>
              </div>
              <div>
                <AnimatedLink href="#customer">
                  Customer
                </AnimatedLink>
              </div>
            </nav>
          

       

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Join our community</h3>
            <motion.form
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              onSubmit={(e) => {
                e.preventDefault();
                console.log('Email submitted:', email);
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 pr-32 bg-white border-0 outline-none shadow-sm placeholder:text-gray-800 text-base hover:shadow-xl transition-all duration-300"
              />
              <div className="absolute right-0 top-0 bottom-0 z-10">
                <button
                  type="submit"
                  className="px-8 text-black font-semibold transition-all text-base relative overflow-hidden group h-full "
                  style={{
                    backgroundColor: '#97c680'
                  }}
                >
                  {/* Animated orange background from bottom */}
                  <span className="absolute bottom-0 left-0 right-0 h-0 bg-[#feba88] transition-all duration-500 ease-out group-hover:h-[100%] z-0" />
                  
                  {/* Text content */}
                  <span className="relative z-10">GO</span>
                </button>
              </div>
            </motion.form>
          </div>
          </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm">2025 Alexandre Ottmann. All rights reserved</p>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all text-sm font-bold"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        </div>
    </footer>
  );
};

export default Footer;

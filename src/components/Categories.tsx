import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Categories = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const tabs = [
    { id: 'all', label: 'All categories' },
    { id: 'entertainment', label: 'Entertainment' },
    { id: 'lifestyle', label: 'Lifestyle' },
    { id: 'writing', label: 'Writing' },
    { id: 'business', label: 'Business' },
    { id: 'food', label: 'Food' },
  ];

  const courses = [
    { 
      title: 'Sales Marketing', 
      duration: '4 month', 
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop',
      color: 'bg-[#e8dac7]',
      size: 'normal',
      customSize: 'h-[296px]',
      stickyTop: '250px'
    },
    { 
      title: 'Data analytics', 
      duration: '3 month', 
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop',
      color: 'bg-[#c5d9a4]',
      size: 'normal',
      customSize: 'h-[342px]',
      stickyTop: '250px'
    },
    { 
      title: 'Copywriting Pro', 
      duration: '2 month', 
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop',
      color: 'bg-[#dde0e5]',
      size: 'tall',
      customSize: 'h-[420px]',
      stickyTop: null
    },
    { 
      title: 'Design art', 
      duration: '4 month', 
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=400&fit=crop',
      color: 'bg-[#e8d6e8]',
      size: 'normal',
      customSize: 'h-[296px]',
      stickyTop: '250px'
    },
  ];

  return (
    <section id="categories" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="section-title font-bold text-center mb-8 text-gray-900"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Unlimited access to 100+ instructors<span className="text-green-600 ">.</span>
        </motion.h2>

        {/* Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onMouseEnter={() => setHoveredTab(tab.id)}
              onMouseLeave={() => setHoveredTab(null)}
              className="relative px-2 py-2 font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              {tab.label}
              
              {/* Hover effect - grey border from bottom */}
              {hoveredTab === tab.id && activeTab !== tab.id && (
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-400"
                  initial={{ scaleY: 0, originY: 1 }}
                  animate={{ scaleY: 1 }}
                  exit={{ scaleY: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}
              
              {/* Active state - black border */}
              {activeTab === tab.id && (
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-900"
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Courses Grid with AnimatePresence for smooth transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="flex gap-2 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {courses.map((course, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                className="w-1/4"
                style={course.stickyTop ? { 
                  position: 'sticky', 
                  top: course.stickyTop,
                  alignSelf: 'flex-start'
                } : {
                  alignSelf: 'flex-start'
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <a
                  href="#"
                  className="group block px-4"
                >
                  {/* Card Image */}
                  <motion.div 
                    className={`${course.color} ${
                      course.customSize || (course.size === 'tall' ? 'h-[500px]' : 'h-64')
                    } relative overflow-hidden rounded-3xl shadow-lg mb-4`}
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Background image */}
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Color overlay */}
                    <div className={`absolute inset-0 ${course.color} opacity-40 mix-blend-multiply`} />
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all" />

                    {/* Arrow icon - appears from top on hover */}
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md  -translate-y-20 group-hover:translate-y-0 transition-all duration-300">
                      <svg 
                        className="w-5 h-5 text-gray-900" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M7 17L17 7M17 7H7M17 7v10" 
                        />
                      </svg>
                    </div>
                  </motion.div>
                  
                  {/* Text outside the card */}
                  <div className="px-2">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-300 mb-1">{course.title}</h3>
                    <p className="text-gray-600 text-sm">{course.duration}</p>
                  </div>
                </a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Categories;

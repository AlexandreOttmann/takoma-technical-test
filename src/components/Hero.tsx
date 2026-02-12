import { motion } from 'framer-motion';
import { useState } from 'react';

const Hero = () => {
  const [searchValue, setSearchValue] = useState('');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = [
    { 
      title: 'Writing', 
      subtitle: 'Course', 
      topics: 100, 
      bgImage: 'https://assets.website-files.com/617fa48948c7ab24b715140e/6183bce7320d030e82c15028_hero_person-1.webp',
      size: 'large'
    },
    { 
      title: 'Writing', 
      subtitle: 'Course', 
      topics: 100, 
      bgImage: 'https://assets.website-files.com/617fa48948c7ab24b715140e/6183bce3e584104be2e330e0_hero_person-2.webp',
      size: 'small',
      label: 'Writing'
    },
    { 
      title: 'Business', 
      subtitle: 'Course', 
      topics: 100, 
      bgImage: 'https://assets.website-files.com/617fa48948c7ab24b715140e/6183bb01e5841050e8e31f3b_hero_person-3.webp',
      size: 'small',
      label: 'Business'
    },
  ];

  return (
    <section id="find-passion" className="relative  flex items-center justify-center  py-20 px-6 overflow-hidden content-wrapper ">
      <div className="relative z-10  flex items-center gap-8 ">
        {/* Left Content - STATIC */}
        <div className="flex-shrink-0 space-y-6 " >
          <motion.h1
            className="text-7xl font-bold leading-tight text-gray-900"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div >Watch.</div>
            <div>Learn.</div>
            <div>Grow.</div>
          </motion.h1>

          <motion.form
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onSubmit={(e) => e.preventDefault()}
            style={{ marginRight: '-100px', position: 'relative', zIndex: 20 }}
          >
            <input
              type="text"
              placeholder="Find your passion"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full px-6 py-12 pr-32 bg-white border-0  outline-none shadow-sm placeholder:text-gray-800 text-2xl hover:shadow-xl transition-all duration-300 "
            />
            <div className="absolute right-0 top-0 bottom-0 z-10">
            <button
              type="submit"
              className="bg-primary px-10 text-black font-semibold transition-all text-3xl relative overflow-hidden group h-full"
              
            >
              {/* Animated orange background from bottom */}
              <span className="absolute bottom-0 left-0 right-0 h-0 bg-secondary transition-all duration-500 ease-out group-hover:h-[100%] z-0" />
              
              {/* Text content */}
              <span className="relative z-10">Go</span>
            </button>
            </div>
          </motion.form>
        </div>

        {/* Right Content - FIXED WIDTH Cards Container */}
        <div className="flex gap-10"  >
          {/* Large Card - shrinks when small cards are hovered */}
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-xl cursor-pointer transition-all duration-800 px-10"
            style={{
              width: hoveredCard === null || hoveredCard === 0 ? '500px' : '156px',
              height: '590px',
              minWidth: '156px'
            }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${cards[0].bgImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900/80" />
            <div 
              className="absolute bottom-27 left-0 right-0 pl-[20%] pr-[10%] text-white transition-opacity duration-800"
              style={{
                opacity: hoveredCard === null || hoveredCard === 0 ? 1 : 0
              }}
            >
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-3xl">{cards[0].title}</div>
                  <div className="text-3xl">{cards[0].subtitle}</div>
                </div>
                <div className="text-right flex flex-col items-center gap-2">
                  <div className="text-5xl font-bold">{cards[0].topics}</div>
                  <div className="text-xs tracking-wider">TOPICS</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Small Vertical Cards - expand on hover */}
          <div className="flex gap-10">
            {cards.slice(1).map((card, index) => {
              const cardIndex = index + 1;
              const isHovered = hoveredCard === cardIndex;
              const cardWidth = isHovered ? '500px' : '156px';
              
              return (
                <motion.div
                  key={index}
                  className="relative rounded-3xl overflow-hidden shadow-xl cursor-pointer transition-all duration-800"
                  style={{
                    width: cardWidth,
                    height: '590px'
                  }}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                  onMouseEnter={() => setHoveredCard(cardIndex)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${card.bgImage})` }}
                  />
                 
                  
                  {/* Vertical text with slide-out animation */}
                  <motion.div 
                    className="absolute bottom-6 left-4"
              
                  >
                    <div className="relative inline-block">
                      {/* Vertical text */}
                      <motion.div 
                        className="text-white bottom-15 text-4xl relative z-10 px-3 py-3"
                        style={{ 
                          writingMode: 'vertical-rl',
                          textOrientation: 'mixed',
                          transform: 'rotate(180deg)'
                        }}
                        initial={{ x: 0, opacity: 1 }}
                        animate={{ 
                          x: isHovered ? -150 : 0,
                          opacity: isHovered ? 0 : 1
                        }}
                        transition={{ 
                          duration: 0.4,
                          ease: "easeInOut"
                        }}
                      >
                        {card.label}
                      </motion.div>
                      
                      {/* Background square with delayed animation */}
                      <motion.div 
                        className="bg-square"
                        initial={{ x: 0, opacity: 1 }}
                        animate={{ 
                          x: isHovered ? -150 : 0,
                          opacity: isHovered ? 0 : 1
                        }}
                        transition={{ 
                          duration: 0.2,
                          delay: 0.2,
                          ease: "easeInOut"
                        }}
                        
                        style={{
                          position: 'absolute',
                          zIndex: 1,
                          display: 'block',
                          width: '120px',
                          height: '150px',
                          bottom: '0',
                          marginLeft: '-24px',
                          backgroundColor: '#1e1e2f',
                        }}
                      />
                    </div>
                  </motion.div>
                  
                  {/* Horizontal text when hovered */}
                  <div 
                    className="absolute bottom-27 left-0 right-0 px-[10%] text-white transition-opacity duration-500"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      pointerEvents: isHovered ? 'auto' : 'none'
                    }}
                  >
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-3xl">{card.title}</div>
                        <div className="text-3xl">{card.subtitle}</div>
                      </div>
                      <div className="text-right flex flex-col items-center gap-2">
                        <div className="text-5xl font-bold">{card.topics}</div>
                        <div className="text-xs tracking-wider">TOPICS</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

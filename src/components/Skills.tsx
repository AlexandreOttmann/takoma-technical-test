import { motion } from 'framer-motion';

const Skills = () => {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Leadership',
      description: 'Fully committed to the success company',
      color: 'text-amber-600',
    },
    {
      icon: (
        <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Responsibility',
      description: 'Employees will always be my top priority',
      color: 'text-blue-600',
    },
    {
      icon: (
        <svg className="w-6 h-6 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Flexibility',
      description: 'The ability to switch is an important skill',
      color: 'text-purple-600',
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 ">
      <div className="max-w-7xl mx-auto">
        {/* Title, Subtitle, and Banner Container */}
        <div  className="flex justify-between">
          <motion.h2
            className="section-title font-bold leading-tight mb-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-gray-900">Get the skills you <br/>need for a job that <br/>is in demand.</span>
        
          </motion.h2>

          <div className="max-w-[544px] mr-[80px]">
            <motion.p
              className="text-gray-600 text-[20px] mb-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              The modern labor market dictates its own terms. Today, to be a competitive specialist
              requires more than professional skills.
            </motion.p>

            {/* Green Stats Banner */}
            <motion.div
              className="bg-primary  px-8 py-6 shadow-lg relative z-20"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center justify-between text-gray-900">
                <div className="flex items-center gap-3">
                  <div className="text-5xl font-bold">10</div>
                  <div className="text-xs uppercase leading-tight">
                    <div className="font-semibold">YEARS</div>
                    <div className="font-semibold">EXPERIENCES</div>
                  </div>
                </div>
                
                <div className="w-px h-12 bg-gray-900/20" />
                
                <div className="flex items-center gap-3">
                  <div className="text-5xl font-bold">250</div>
                  <div className="text-xs uppercase leading-tight">
                    <div className="font-semibold">TYPES OF</div>
                    <div className="font-semibold">COURSES</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Skills List and Video Container */}
        <div className="flex gap-8  items-center -mt-16">
          {/* Left Content - Skills List */}
          <div className="flex-shrink-0" style={{ maxWidth: '244px' }}>
            <motion.div
              className="pt-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 relative"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  {/* Icon with vertical line */}
                  <div className="relative flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 relative z-10 ${feature.color}`}>
                      {feature.icon}
                    </div>
                    {/* Vertical dotted line - only show if not last item */}
                    {index < features.length - 1 && (
                      <div className="absolute top-[55px] left-1/2 -translate-x-1/2 h-10 border-l-2 border-dotted border-gray-300" />
                    )}
                  </div>
                  
                  {/* Text content */}
                  <div className="pt-2 pb-12">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Video */}
          <motion.div
            className="relative flex-1"
            style={{ width: '100%', maxWidth: '950px', minHeight: '470px' }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ minHeight: '470px' }}>
              {/* Vimeo Video */}
              <div className="relative w-full" style={{ minHeight: '470px', maxWidth: '950px', overflow: 'hidden' }}>
                <div style={{ width: '100%',
                    height: '110%',
                    minHeight: '550px',
                    }}>
                <iframe
                  id="vimeo-player"
                  className="absolute"
                  src="https://player.vimeo.com/video/641585003?h=a359e6a27b&background=1&autoplay=1&loop=1&byline=0&title=0&quality=480p"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  style={{
                    width: '100%',
                    height: '110%',
                    minHeight: '550px',
                  }}
                />
                </div>
              </div>

              {/* Custom Play Button */}
              <motion.div
                className="absolute bottom-8 right-8 w-16 h-16 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-gray-900 border-b-[10px] border-b-transparent ml-1" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

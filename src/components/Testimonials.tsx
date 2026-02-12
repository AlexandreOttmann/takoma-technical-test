import { motion} from 'framer-motion';
import { useState } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: 'The explanations are clear, the teachers are responsible and friendly, and the homework is real practice',
      name: 'Rob Zuber',
      role: 'CEO',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    {
      text: 'I learned a lot of new things, I immediately apply my knowledge in my work, found myself a new client',
      name: 'Melanle Pickett',
      role: 'IT Manager',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    {
      text: 'I really like the speakers of the course and the quality of the lectures. There is always feedback',
      name: 'Regis Wilson',
      role: 'Engineer',
      avatar: 'https://i.pravatar.cc/150?img=13',
    },
    {
      text: 'A new profession is a lot of vivid impressions. Today I was at the presentation of the regional business award',
      name: 'Emma Watson',
      role: 'Cook',
      avatar: 'https://i.pravatar.cc/150?img=9',
    },
    {
      text: 'The course shows all the stages of the work of an SMM marketer. And also excellent practice',
      name: 'Emma Watson',
      role: 'Cook',
      avatar: 'https://i.pravatar.cc/150?img=10',
    },
    {
      text: 'On the course "Data Analyst in Python" everything is very interesting and informative, very detailed material',
      name: 'Chris Hemsworth',
      role: 'Analyst',
      avatar: 'https://i.pravatar.cc/150?img=14',
    },
    {
      text: 'For several months I studied one of the most popular programming languages on the course "Java developer"',
      name: 'Elizabeth Stone',
      role: 'Developer',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
  ];

  const visibleTestimonials = 4.5;
  const maxIndex = Math.ceil(testimonials.length - visibleTestimonials);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section id="customer" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="section-title font-bold text-center  text-gray-900"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What our customer say<span className="text-green-600 ">.</span>
        </motion.h2>

        <div className="relative">
          {/* Testimonials Container */}
          <div className="overflow-hidden py-20">
            <motion.div
              className="flex gap-6 "
              animate={{ x: -currentIndex * (100 / visibleTestimonials) + '%' }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="min-w-[calc(22.22%-19px)] bg-white p-6 rounded-2xl shadow-md"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * (index % 5) }}
                >
                  <p className="text-gray-600 text-sm mb-8 leading-relaxed min-h-[120px]">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-bold text-gray-900 text-sm">{testimonial.name}</div>
                      <div className="text-primary text-xs">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-10 ">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentIndex === 0
                  ? 'text-gray-200 cursor-not-allowed'
                  : 'text-gray-500 hover:border hover:border-gray-500'
              }`}
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 12H5M5 12l7 7M5 12l7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === maxIndex}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentIndex === maxIndex
                  ? 'text-gray-200 cursor-not-allowed'
                  : 'text-gray-500 hover:border hover:border-gray-500'
              }`}
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

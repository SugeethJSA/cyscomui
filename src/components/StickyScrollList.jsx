import React, { useEffect, useState } from 'react';

const StickyScrollList = ({
  title = "OUR PARTNERS",
  subtitle = "BACKERS",
  description = (
    <>
      <span className="text-white font-medium">Our backers</span> include top-tier VCs, funds,
      and companies, providing expertise,
      network and resources to fuel our
      project's success.
    </>
  ),
  items = [],
  highlightColor = "text-yellow-400",
  progressColor = "bg-yellow-400",
  shadowColor = "rgba(250, 204, 21, 0.5)"
}) => {
  const [activeIndex, setActiveIndex] = useState(0); 
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('sticky-scroll-list-section');
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const elementHeight = element.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const start = -rect.top;
      const range = elementHeight - windowHeight;
      const progress = Math.min(Math.max(start / range, 0), 1);
      
      setScrollProgress(progress);
      
      if (items.length > 0) {
        const itemIndex = Math.floor(progress * items.length);
        const clampedIndex = Math.min(Math.max(itemIndex, 0), items.length - 1);
        setActiveIndex(clampedIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items.length]);

  if (!items.length) return null;

  return (
    <div id="sticky-scroll-list-section" className="min-h-[300vh] bg-black relative">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-8 lg:px-16">
          <div className="relative w-full h-full flex">
            <div className="absolute left-8 lg:left-16 top-1/2 transform -translate-y-1/2 max-w-md z-10 hidden md:block">
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                {description}
              </p>
            </div>

            <div className="flex-1 flex items-center justify-center lg:justify-end">
              <div className="relative max-w-4xl w-full">
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 space-y-2 z-0 hidden md:block">
                  <div className={`w-8 h-16 ${progressColor} opacity-80`}></div>
                  <div className={`w-4 h-12 ${progressColor} opacity-60`}></div>
                  <div className={`w-6 h-8 ${progressColor} opacity-40`}></div>
                </div>

                <div className="relative z-10 h-screen flex flex-col justify-center overflow-hidden">
                  <div className="mb-8 text-center md:text-right flex flex-col items-center md:items-end">
                    <div className="flex items-center space-x-4 mb-2">
                      <span className="text-xs font-medium text-gray-500 tracking-wider">
                        {subtitle}
                      </span>
                      <div className="w-6 h-px bg-gray-700"></div>
                    </div>
                    <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-tight">
                      {title}
                    </h2>
                  </div>

                  <div className="flex items-center justify-center md:justify-end min-h-[400px]">
                    <div 
                      className="transition-transform duration-700 ease-out space-y-4"
                      style={{
                        transform: `translateY(${(4 - activeIndex) * 80}px)`
                      }}
                    >
                      {items.map((item, index) => (
                        <div
                          key={index}
                          className={`transition-all duration-500 ease-out transform text-center md:text-right ${
                            activeIndex === index
                              ? 'scale-110 md:translate-x-4'
                              : 'scale-100 translate-x-0'
                          }`}
                        >
                          <div className="flex items-center justify-center md:justify-end space-x-4">
                            <div className="hidden md:flex items-center space-x-3">
                              <span className="text-xs font-medium text-gray-500 tracking-wider">
                                {item.subtitle || subtitle}
                              </span>
                              <div className="w-6 h-px bg-gray-700"></div>
                            </div>
                            <h3
                              className={`text-2xl lg:text-3xl xl:text-4xl font-black transition-all duration-500 whitespace-nowrap ${
                                activeIndex === index
                                  ? `${highlightColor} drop-shadow-lg`
                                  : item.highlight
                                  ? highlightColor
                                  : 'text-white opacity-60'
                              }`}
                              style={{
                                textShadow: activeIndex === index 
                                  ? `0 0 20px ${shadowColor}` 
                                  : 'none'
                              }}
                            >
                              {item.name}
                            </h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className={`h-full ${progressColor} transition-all duration-300 ease-out`}
              style={{ width: `${scrollProgress * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyScrollList;

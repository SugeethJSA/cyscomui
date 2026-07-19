import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export const PhotoCarousel = ({
  content,
  gridCols = 3,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsFlipped(false);
  }, [activeIndex]);

  useEffect(() => {
    if (isHovering || isFlipped || !content?.length) return;
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % content.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering, content?.length]);

  const handlePrevious = () => {
    if (!content?.length) return;
    setActiveIndex(prev => (prev - 1 + content.length) % content.length);
  };

  const handleNext = () => {
    if (!content?.length) return;
    setActiveIndex(prev => (prev + 1) % content.length);
  };

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  const getVisibleIndices = () => {
    if (!content?.length) return [];
    const indices = [];
    for (let i = 0; i < gridCols; i++) {
      const offset = i - Math.floor(gridCols / 2);
      indices.push((activeIndex + offset + content.length) % content.length);
    }
    return indices;
  };

  const visibleIndices = getVisibleIndices();

  if (!content?.length) return null;

  return (
    <div
      ref={containerRef}
      className="relative w-full py-12 px-4 md:px-8"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onTouchStart={() => setIsHovering(true)}
      onTouchEnd={() => setIsHovering(false)}
    >
      <div className="relative h-[450px] md:h-[600px] mb-8 rounded-xl overflow-hidden" style={{ perspective: "1000px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
            style={{ perspective: "1000px" }}
          >
            <motion.div 
              className="relative w-full h-full transition-transform duration-700 cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* Front of the card */}
              <div 
                className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-900/20 via-indigo-900/20 to-black/40 rounded-xl overflow-hidden"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <div className="absolute inset-0">
                  {content[activeIndex].content}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="font-zentry text-2xl md:text-3xl font-black uppercase text-white mb-2">
                      {content[activeIndex].title}
                    </h3>
                    <p className="font-general text-sm md:text-base text-white/80 line-clamp-2">
                      {content[activeIndex].description}
                    </p>
                    <div className="mt-4 text-blue-300 font-general text-sm flex items-center gap-2">
                      <span>Click to reveal details</span>
                      <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Back of the card */}
              <div 
                className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-black rounded-xl overflow-hidden border-2 border-blue-500/30 p-6 md:p-12 flex flex-col justify-center items-center"
                style={{ 
                  backfaceVisibility: 'hidden', 
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                <h3 className="font-zentry text-3xl md:text-4xl font-black uppercase text-blue-400 mb-6 text-center">
                  {content[activeIndex].title}
                </h3>
                <div className="font-general text-base md:text-lg text-white/90 leading-relaxed text-center max-w-3xl mx-auto overflow-y-auto">
                  {content[activeIndex].description}
                </div>
                <div className="mt-8 text-white/50 font-general text-sm flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path></svg>
                  <span>Click to flip back</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-3 md:gap-4 mb-8">
        {visibleIndices.map((idx, i) => {
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={`${idx}-${i}`}
              onClick={() => handleDotClick(idx)}
              initial={{ scale: isActive ? 1 : 0.8 }}
              animate={{
                scale: isActive ? 1 : 0.8,
                opacity: isActive ? 1 : 0.6,
              }}
              whileHover={{ scale: 0.9 }}
              className={clsx(
                "relative rounded-lg overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400",
                isActive
                  ? "ring-2 ring-blue-400 scale-100"
                  : "hover:ring-1 hover:ring-white/30"
              )}
              style={{
                width: isActive ? "120px" : "80px",
                height: "80px",
              }}
            >
              <div className="w-full h-full bg-white/5 rounded-lg overflow-hidden">
                {content[idx].content}
              </div>
              {isActive && (
                <motion.div
                  className="absolute inset-0 border-2 border-blue-400 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="flex justify-center items-center gap-6 md:gap-8 mb-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePrevious}
          className="relative group p-3 rounded-full bg-white/10 hover:bg-blue-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Previous photo"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </motion.button>

        <div className="text-white/60 font-general text-sm md:text-base">
          <span className="font-bold text-white">{activeIndex + 1}</span> / {content.length}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="relative group p-3 rounded-full bg-white/10 hover:bg-blue-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Next photo"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.button>
      </div>

      <div className="flex justify-center gap-2 px-4">
        {content.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => handleDotClick(i)}
            className="relative h-1 rounded-full overflow-hidden bg-white/20 focus:outline-none transition-all duration-300"
            initial={{ width: i === activeIndex ? 48 : 24 }}
            animate={{ width: i === activeIndex ? 48 : 24 }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.3)" }}
            aria-label={`Go to photo ${i + 1}`}
          >
            {i === activeIndex && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovering ? 0 : 1 }}
                transition={
                  isHovering
                    ? { duration: 0 }
                    : { duration: 4, ease: "linear" }
                }
                style={{ transformOrigin: "left" }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default PhotoCarousel;

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const AnimatedLogo = ({ logoSrc = "/img/logo.png", triggerSelector = "#hero" }) => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(() => {
    const imgEl = imgRef.current;

    setTimeout(() => {
      const triggerEl = document.querySelector(triggerSelector);
      
      if (!triggerEl) {
        gsap.set(containerRef.current, { scale: 1, x: 0, y: 0, opacity: 1 });
        return;
      }

      const calculateOffset = () => {
        if (!imgEl) return { x: 0, y: 0 };
        const rect = imgEl.getBoundingClientRect();
        const x = (window.innerWidth / 2) - (rect.left + rect.width / 2);
        const y = (window.innerHeight / 2) - (rect.top + rect.height / 2);
        return { x, y };
      };

      const offset = calculateOffset();

      gsap.set(containerRef.current, {
        x: offset.x,
        y: offset.y,
        scale: 15,
      });

      gsap.to(containerRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: "bottom top", 
          scrub: 1, 
          invalidateOnRefresh: true,
        },
      });
    }, 50);

  }, { scope: containerRef });

  const isVideo = logoSrc?.endsWith('.webm') || logoSrc?.endsWith('.mp4');

  return (
    <div ref={containerRef} className="z-[100] relative origin-center will-change-transform">
      {isVideo ? (
        <video
          ref={imgRef}
          src={logoSrc}
          className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img
          ref={imgRef}
          src={logoSrc}
          alt="Logo"
          className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
};

export default AnimatedLogo;

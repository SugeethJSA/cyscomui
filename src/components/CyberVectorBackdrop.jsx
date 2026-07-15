import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CyberVectorBackdrop = ({ vectorSrc = "/img/cyscomlogo_vector.svg" }) => {
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState("");

  useEffect(() => {
    fetch(vectorSrc)
      .then((res) => res.text())
      .then((data) => {
        setSvgContent(data);
      });
  }, [vectorSrc]);

  useEffect(() => {
    if (svgContent && containerRef.current) {
      setTimeout(() => {
        const lines = containerRef.current.querySelectorAll("polyline, path, line");
        
        gsap.set(lines, {
          strokeDasharray: "40 120", 
          strokeDashoffset: 0,
          strokeWidth: 4,
        });

        gsap.to(lines, {
          strokeDashoffset: -160,
          duration: 3,
          ease: "none",
          repeat: -1,
        });
      }, 50);
      
      gsap.to(containerRef.current, {
        opacity: 1.0,
        scale: 1.02,
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }
  }, [svgContent]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
      style={{
        filter: "drop-shadow(0 0 30px rgba(10, 107, 255, 1)) drop-shadow(0 0 10px rgba(0, 255, 255, 0.8))",
        mixBlendMode: "screen",
        opacity: 0.75
      }}
    >
      <style>{`
        .cyber-svg-wrapper svg {
          height: 90vh !important;
          width: auto !important;
          max-width: 100vw;
          object-fit: contain;
        }
      `}</style>
      <div 
        className="cyber-svg-wrapper w-full h-full flex items-center justify-center"
        dangerouslySetInnerHTML={{ __html: svgContent }} 
      />
    </div>
  );
};

export default CyberVectorBackdrop;

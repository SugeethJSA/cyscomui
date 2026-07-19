import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";

import Button from "./Button";

/**
 * Reusable Navbar Component
 * @param {string} logoSrc - URL for the logo image
 * @param {Array} navItems - Array of navigation links { label: string, url: string }
 * @param {Array} actionButtons - Array of buttons to display { id, label, onClick, icon, variant }
 * @param {string} audioSrc - Optional URL for background audio
 * @param {Function} onLogoClick - Optional callback when logo is clicked
 */
const Navbar = ({
  logoSrc = "/img/logo.png",
  navItems = [],
  actionButtons = [],
  audioSrc = "",
  onLogoClick,
}) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollY = useRef(0);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current?.play();
    } else {
      audioElementRef.current?.pause();
    }
  }, [isAudioPlaying]);

  // Initialize lastScrollY on first render to avoid hiding navbar when returning to a scrolled page
  useEffect(() => {
    lastScrollY.current = window.scrollY;
  }, []);

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY.current && currentScrollY > window.innerHeight) {
      setIsNavVisible(false);
      navContainerRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY.current) {
      setIsNavVisible(true);
      navContainerRef.current?.classList.add("floating-nav");
    }

    lastScrollY.current = currentScrollY;
  }, [currentScrollY]);

  useEffect(() => {
    if (navContainerRef.current) {
      gsap.to(navContainerRef.current, {
        y: isNavVisible ? 0 : -100,
        opacity: isNavVisible ? 1 : 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    }
  }, [isNavVisible]);

  return (
    <>
      <div
        ref={navContainerRef}
        className="fixed inset-x-0 top-4 h-16 border-none transition-colors duration-700 sm:inset-x-6"
        style={{ zIndex: 9999 }}
      >
        <header className="absolute top-1/2 w-full -translate-y-1/2">
          <nav className="flex size-full items-center justify-between p-4">
            <div className="flex items-center gap-4 md:gap-7">
              {logoSrc && (
                <img 
                  src={logoSrc} 
                  alt="Logo" 
                  className="w-10 h-10 object-contain cursor-pointer" 
                  onClick={onLogoClick}
                />
              )}

              <div className="hidden md:flex items-center gap-3">
                {actionButtons.map((btn, idx) => (
                  <Button
                    key={btn.id || idx}
                    id={btn.id}
                    title={btn.label}
                    rightIcon={btn.icon}
                    variant={btn.variant || 'primary'}
                    containerClass={btn.containerClass || "flex items-center justify-center gap-1"}
                    onClick={btn.onClick}
                  />
                ))}
              </div>
            </div>

            <button
              className="md:hidden z-50 flex flex-col gap-1.5 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>

            <div className="hidden md:flex h-full items-center">
              <div className="md:flex md:items-center md:gap-1">
                {navItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.url}
                    className="nav-hover-btn scroll-smooth"
                    onClick={(e) => {
                      if (item.onClick) {
                        e.preventDefault();
                        item.onClick();
                      }
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {audioSrc && (
                <button
                  onClick={toggleAudioIndicator}
                  className="ml-10 flex items-center space-x-0.5"
                >
                  <audio
                    ref={audioElementRef}
                    src={audioSrc}
                    loop
                    preload="none"
                  />
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      className={clsx("indicator-line", {
                        active: isIndicatorActive,
                      })}
                      style={{
                        animationDelay: `${bar * 0.1}s`,
                      }}
                    />
                  ))}
                </button>
              )}
            </div>
          </nav>
        </header>
      </div>

      <div className={`md:hidden fixed inset-0 bg-black z-40 transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-start min-h-full pt-32 pb-8 px-6 text-center overflow-y-auto">
          
          <div className={`flex flex-col gap-3 w-full max-w-xs mb-8 transition-all duration-500 delay-100 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}>
            {actionButtons.map((btn, idx) => (
              <Button
                key={`mobile-${btn.id || idx}`}
                id={`mobile-${btn.id}`}
                title={btn.label}
                rightIcon={btn.icon}
                variant={btn.variant || 'primary'}
                containerClass={btn.containerClass || "!w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs"}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (btn.onClick) btn.onClick(e);
                }}
              />
            ))}
          </div>

          <div className={`w-12 h-[1px] bg-zinc-800 mb-8 transition-all duration-500 delay-200 ${isMobileMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}></div>

          <div className="flex flex-col gap-6 items-center w-full">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.url}
                className={`text-2xl font-black font-zentry uppercase tracking-widest text-zinc-300 hover:text-white transition-all transform ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                style={{ transitionDelay: `${200 + index * 50}ms`, transitionDuration: '500ms' }}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (item.onClick) {
                    e.preventDefault();
                    item.onClick(e);
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className={`w-12 h-[1px] bg-zinc-800 mt-8 mb-8 transition-all duration-500 delay-[500ms] ${isMobileMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}></div>

          {audioSrc && (
            <button
              onClick={toggleAudioIndicator}
              className={`flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 px-6 py-2.5 rounded-full uppercase text-[10px] font-bold tracking-widest text-zinc-400 transition-all duration-500 delay-[600ms] ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            >
              Toggle Audio
              <div className="flex items-center space-x-0.5">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={clsx("indicator-line", {
                      active: isIndicatorActive,
                    })}
                    style={{
                      animationDelay: `${bar * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;

"use client";
import { useState, useEffect } from "react";
import Menu from "./Menu";
import Burger from "../ui/Burger";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed md:static overflow-hidden top-0 left-0 w-full pointer-events-none z-10 mx-auto">
      <div
        data-animation="header__wrapper"
        className="flex items-start justify-between grow px-4 pt-5 pb-4 md:px-10 lg:pt-0 lg:pb-5">
        <div>
          <h1
            data-animation="header__name"
            className="text-3xl leading-9 uppercase justify-self-start font-metana-outline lg:text-7xl lg:leading-18 relative overflow-hidden">
            <span style={!isScrolled ? { opacity: 1 } : { opacity: 0 }}>
              Astrologer
            </span>
          </h1>
        </div>

        <div className="text-3xl text-white uppercase hidden md:block">/</div>
        <div
          className="pointer-events-auto"
          onClick={() => setIsMenuOpen((prev) => !prev)}>
          <Burger />
        </div>
      </div>
      {isMenuOpen && <Menu />}
    </header>
  );
};

export default Header;

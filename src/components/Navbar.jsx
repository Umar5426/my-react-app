import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          <div className="logo">Musalla Al Eman</div>
          <ul className="nav-links">
            <li><a href="#prayer">Prayer Times</a></li>
            <li><a href="#jummah">Jummah</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <style>{`
        /* Base navbar */
        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 50;
          transition: all 0.4s ease;
          background: transparent;
          backdrop-filter: none;
        }

        .navbar.scrolled {
          background: #124C2B;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        /* Container */
        .navbar-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1.2rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: padding 0.4s ease;
        }

        .navbar.scrolled .navbar-container {
          padding: 0.8rem 3rem;
        }

        /* Logo */
        .logo {
          font-size: 1.8rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          color: white;
          transition: color 0.4s ease, transform 0.3s ease, text-shadow 0.3s ease, margin-left 0.3s ease;
          text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.3);
          margin-left: -1rem; /* shifted slightly left */
        }

        .navbar.scrolled .logo {
          color: #ffffff;
          transform: scale(0.98);
          text-shadow: 0px 2px 8px rgba(0, 0, 0, 0.5);
          margin-left: -1.2rem; /* slightly more left when scrolled */
        }

        /* Links */
        .nav-links {
          list-style: none;
          display: flex;
          gap: 2.5rem;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          position: relative;
          text-decoration: none;
          font-weight: 500;
          letter-spacing: 0.3px;
          color: white;
          transition: color 0.3s ease, text-shadow 0.3s ease;
          font-size: 1rem;
          text-shadow: 0px 1px 4px rgba(0, 0, 0, 0.25);
        }

        .navbar.scrolled .nav-links a {
          color: #ffffff;
          text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.4);
        }

        /* Hover underline animation */
        .nav-links a::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0%;
          height: 2px;
          background-color: #F4D03F;
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-links a:hover {
          color: #F4D03F;
          text-shadow: 0px 3px 6px rgba(0, 0, 0, 0.4);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          .logo {
            font-size: 1.5rem;
            margin-left: 0;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;

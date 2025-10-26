// app.js
import React from 'react';
import Navbar from './components/Navbar';
import Events from './components/Events';
import Contact from './components/ContactForm';
import Footer from './components/Footer';
import Map from './components/MapLocation';
import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from "./context/LanguageContext";
import './App.css'; // Import the CSS for basic styles
import Carousel from './components/Carousel';
import PrayerHeader from './components/PrayerHeader';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
        <div className="app-wrapper">
          <Navbar />
          <div className="app-container">
            <div className="app-header-space"></div>
            <Carousel />
            <PrayerHeader />
            <Events />
            <Map />
            <Contact />
          </div>
          <Footer />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;

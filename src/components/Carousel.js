// Carousel.js
import React, { useState, useEffect } from 'react';

const images = [
  '/images/image1.webp',
  '/images/image2.webp',
  '/images/image3.webp',
  '/images/image4.jpg',
  '/images/image5.jpg',
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // rotate every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.carousel}>
      {/* Images */}
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Slide ${index + 1}`}
          style={{
            ...styles.image,
            opacity: current === index ? 1 : 0,
          }}
        />
      ))}

      {/* Slider line indicator */}
      <div style={styles.sliderContainer}>
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            style={{
              ...styles.sliderTab,
              backgroundColor: current === index ? '#124C2B' : '#e5e7eb', // active = blue, inactive = light gray
            }}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  carousel: {
    height: '70vh',
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
    transition: 'opacity 1s ease-in-out',
    opacity: 0,
  },
  sliderContainer: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '4px',
    width: '60%', // total width of slider tabs
    justifyContent: 'space-between',
  },
  sliderTab: {
    flex: 1,
    height: '4px',
    borderRadius: '2px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default Carousel;

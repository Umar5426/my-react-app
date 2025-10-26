import React from 'react';

const MapLocation = () => {
  const address = '205 8 Ave SE, Calgary, AB T2G 0K9';
  const encodedAddress = encodeURIComponent(address);
  const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&z=15&output=embed`;
  const googleMapsUrl = `https://www.google.com/maps?q=${encodedAddress}&z=15`;

  // Inline styles as JS objects
  const sectionStyle = {
    marginTop: '3rem',  // my-12 (top and bottom margin)
    marginBottom: '3rem',
  };

  const headingStyle = {
    fontSize: '1.5rem', // text-2xl
    fontWeight: '600',  // font-semibold
    textAlign: 'center',
    marginBottom: '1rem', // mb-4
  };

  const mapWrapperStyle = {
    width: '100%',
    height: '18rem',    // h-72 (~288px)
    maxHeight: '24rem', // md:h-96 (~384px)
    borderRadius: '1rem', // rounded-2xl (~16px)
    overflow: 'hidden',
    boxShadow: '0 1px 2px rgba(0,0,0,0.1)', // shadow-sm
    marginBottom: '1rem',
  };

  const iframeStyle = {
    border: '0',
    width: '100%',
    height: '100%',
  };

  const buttonWrapperStyle = {
    textAlign: 'center',
  };

  const buttonStyle = {
    display: 'inline-block',
    padding: '0.75rem 1.5rem', // px-6 py-3
    backgroundColor: '#2563eb', // bg-blue-600
    color: 'white',
    borderRadius: '1rem', // rounded-xl (~16px)
    boxShadow: '0 1px 2px rgba(0,0,0,0.1)', // shadow-sm
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'background-color 0.3s ease',
  };

  // Add simple hover effect with React inline styles (using onMouse events)
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <section id="location" style={sectionStyle}>
      <h2 style={headingStyle}>Visit Us</h2>

      <div style={mapWrapperStyle}>
        <iframe
          title="Mosque Location"
          src={googleMapsEmbedUrl}
          loading="lazy"
          allowFullScreen
          style={iframeStyle}
        ></iframe>
      </div>

      <div style={buttonWrapperStyle}>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...buttonStyle,
            backgroundColor: isHovered ? '#1e40af' : '#2563eb', // hover:bg-blue-700
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Open in Google Maps
        </a>
      </div>
    </section>
  );
};

export default MapLocation;

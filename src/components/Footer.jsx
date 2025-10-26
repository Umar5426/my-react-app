import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#f9fafb', // bg-gray-50 light mode
    color: '#374151', // text-gray-700
    borderTopLeftRadius: '1.5rem', // rounded-t-3xl (~24px)
    borderTopRightRadius: '1.5rem',
    marginTop: '4rem', // mt-16 (~64px)
    paddingTop: '2rem', // py-8 (32px total vertical)
    paddingBottom: '2rem',
    paddingLeft: '1.5rem', // px-6
    paddingRight: '1.5rem',
    boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)', // shadow-inner
    maxWidth: '100%',
  };

  const containerStyle = {
    maxWidth: '72rem', // max-w-6xl (1152px)
    marginLeft: 'auto',
    marginRight: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1.5rem', // gap-6
  };

  // Responsive style simulation for small screens: column, large screens: row
  // Since inline styles can't do media queries directly,
  // you might add CSS media queries externally or use JS if needed.
  // For simplicity, assume column layout.

  const leftSectionStyle = {
    textAlign: 'center',
    // On larger screens would be 'left', but inline styles can't do media queries
    // So you could add conditional logic in React if needed
  };

  const headingStyle = {
    fontSize: '1.25rem', // text-xl (~20px)
    fontWeight: '600',
    marginBottom: '0.25rem', // mb-1 (4px)
  };

  const subtitleStyle = {
    fontSize: '0.875rem', // text-sm (14px)
    opacity: 0.7,
  };

  const addressStyle = {
    fontSize: '0.75rem', // text-xs (12px)
    opacity: 0.5,
    marginTop: '0.25rem',
  };

  const navStyle = {
    display: 'flex',
    gap: '1.5rem', // gap-6
    fontSize: '0.875rem', // text-sm
    fontWeight: '500', // font-medium
  };

  const linkStyle = {
    padding: '0.25rem 0.5rem', // px-2 py-1
    borderRadius: '0.375rem', // rounded-md (6px)
    textDecoration: 'none',
    color: 'inherit',
    transition: 'color 0.3s ease',
    cursor: 'pointer',
  };

  // Hover styles can't be done inline. 
  // You could handle with onMouseEnter/onMouseLeave or external CSS for hover.

  const socialContainerStyle = {
    display: 'flex',
    gap: '1rem', // gap-4 (16px)
    fontSize: '1.25rem', // text-xl (20px)
  };

  const bottomTextStyle = {
    marginTop: '2rem', // mt-8 (32px)
    textAlign: 'center',
    fontSize: '0.75rem', // text-xs (12px)
    opacity: 0.5,
    userSelect: 'none',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* Left: Mosque info */}
        <div style={leftSectionStyle}>
          <h3 style={headingStyle}>Musalla Al-Eman</h3>
          <p style={subtitleStyle}>Your spiritual home in Calgary, Alberta</p>
          <p style={addressStyle}>205 8 Ave SE, Calgary, AB T2G 0K9 (Located inside Arts Commons)</p>
        </div>

        {/* Middle: Quick Links */}
        <nav style={navStyle}>
          {['Prayer Times', 'Jummah Schedule', 'Events', 'Contact'].map((text) => (
            <a
              key={text}
              href={`#${text.toLowerCase().replace(/ /g, '-')}`}
              style={linkStyle}
              onMouseEnter={e => (e.currentTarget.style.color = '#16a34a')} // green-600
              onMouseLeave={e => (e.currentTarget.style.color = 'inherit')}
            >
              {text}
            </a>
          ))}
        </nav>

        {/* Right: Social (simple placeholders) */}
        <div style={socialContainerStyle}>
          <a
            href="https://www.facebook.com/MADC.info"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            style={{ color: 'inherit', cursor: 'pointer', transition: 'color 0.3s ease' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#16a34a')}
            onMouseLeave={e => (e.currentTarget.style.color = 'inherit')}
          >
            📘
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            style={{ color: 'inherit', cursor: 'pointer', transition: 'color 0.3s ease' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#16a34a')}
            onMouseLeave={e => (e.currentTarget.style.color = 'inherit')}
          >
            🐦
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{ color: 'inherit', cursor: 'pointer', transition: 'color 0.3s ease' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#16a34a')}
            onMouseLeave={e => (e.currentTarget.style.color = 'inherit')}
          >
            📸
          </a>
        </div>
      </div>

      {/* Bottom copyright */}
      <div style={bottomTextStyle}>
        &copy; {new Date().getFullYear()} Musalla Al-Eman. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

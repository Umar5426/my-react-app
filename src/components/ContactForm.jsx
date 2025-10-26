import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    setTimeout(() => {
      const isSuccess = true;

      if (isSuccess) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        setStatus('error');
      }
    }, 1500);
  };

  // Shared styles
  const containerStyle = {
    maxWidth: '36rem', // approx max-w-xl
    margin: '4rem auto',
    padding: '1.5rem',
    backgroundColor: '#f9fafb', // light gray (like bg-gray-50)
    borderRadius: '1.5rem',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    color: '#111827', // dark text
  };

  const headingStyle = {
    fontSize: '1.875rem',
    fontWeight: 600,
    marginBottom: '1.5rem',
    textAlign: 'center',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.25rem',
    fontWeight: 500,
    color: '#374151', // text-gray-700
  };

  const inputBaseStyle = {
    width: '100%',
    padding: '0.5rem 1rem',
    borderRadius: '1rem',
    borderWidth: '1px',
    outline: 'none',
    fontSize: '1rem',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const inputErrorStyle = {
    borderColor: '#ef4444', // red-500
    boxShadow: '0 0 0 2px rgba(239, 68, 68, 0.5)', // focus:ring-red-500
  };

  const inputNormalStyle = {
    borderColor: '#d1d5db', // gray-300
    boxShadow: '0 0 0 2px rgba(34,197,94,0)', // focus:ring-green-500 (will show on focus)
  };

  const errorTextStyle = {
    color: '#ef4444',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
  };

  const textareaStyle = {
    ...inputBaseStyle,
    resize: 'none',
    minHeight: '6rem',
  };

  const buttonStyle = {
    width: '100%',
    backgroundColor: status === 'sending' ? '#86efac' : '#16a34a', // disabled green-400 or bg-green-600
    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
    color: '#ffffff',
    padding: '0.75rem',
    borderRadius: '1.25rem',
    fontWeight: 600,
    fontSize: '1rem',
    border: 'none',
    transition: 'background-color 0.3s ease',
  };

  const buttonHoverStyle = {
    backgroundColor: '#15803d', // hover green-700
  };

  // To handle hover, we'll do a little trick with React state:
  const [isHover, setIsHover] = useState(false);

  return (
    <section id="contact" style={containerStyle}>
      <h2 style={headingStyle}>Contact Us</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="name" style={labelStyle}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            style={{
              ...inputBaseStyle,
              ...(errors.name ? inputErrorStyle : inputNormalStyle),
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = errors.name
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 2px rgba(34,197,94,0.7)';
              e.target.style.borderColor = errors.name ? '#ef4444' : '#22c55e';
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = errors.name
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 0 rgba(34,197,94,0)';
              e.target.style.borderColor = errors.name ? '#ef4444' : '#d1d5db';
            }}
          />
          {errors.name && <p style={errorTextStyle}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email" style={labelStyle}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            style={{
              ...inputBaseStyle,
              ...(errors.email ? inputErrorStyle : inputNormalStyle),
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = errors.email
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 2px rgba(34,197,94,0.7)';
              e.target.style.borderColor = errors.email ? '#ef4444' : '#22c55e';
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = errors.email
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 0 rgba(34,197,94,0)';
              e.target.style.borderColor = errors.email ? '#ef4444' : '#d1d5db';
            }}
          />
          {errors.email && <p style={errorTextStyle}>{errors.email}</p>}
        </div>

        {/* Subject */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="subject" style={labelStyle}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            style={{
              ...inputBaseStyle,
              ...(errors.subject ? inputErrorStyle : inputNormalStyle),
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = errors.subject
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 2px rgba(34,197,94,0.7)';
              e.target.style.borderColor = errors.subject ? '#ef4444' : '#22c55e';
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = errors.subject
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 0 rgba(34,197,94,0)';
              e.target.style.borderColor = errors.subject ? '#ef4444' : '#d1d5db';
            }}
          />
          {errors.subject && <p style={errorTextStyle}>{errors.subject}</p>}
        </div>

        {/* Message */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="message" style={labelStyle}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            style={{
              ...textareaStyle,
              ...(errors.message ? inputErrorStyle : inputNormalStyle),
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = errors.message
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 2px rgba(34,197,94,0.7)';
              e.target.style.borderColor = errors.message ? '#ef4444' : '#22c55e';
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = errors.message
                ? '0 0 0 2px rgba(239, 68, 68, 0.5)'
                : '0 0 0 0 rgba(34,197,94,0)';
              e.target.style.borderColor = errors.message ? '#ef4444' : '#d1d5db';
            }}
          />
          {errors.message && <p style={errorTextStyle}>{errors.message}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'sending'}
          style={{
            ...buttonStyle,
            ...(isHover && status !== 'sending' ? buttonHoverStyle : {}),
          }}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          {status === 'sending'
            ? 'Sending...'
            : status === 'success'
            ? 'Message Sent!'
            : status === 'error'
            ? 'Error! Try again.'
            : 'Send Message'}
        </button>
      </form>
    </section>
  );
};

export default ContactForm;

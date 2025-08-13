import React, { useState } from 'react';
import '../styles/ContactSection.css';
import bgImage from '../assets/track.jpg';

const services = [
  "Google Search",
  "Search Engine Optimization ( SEO )",
  "Google Shopping",
  "Google Remarketing",
  "Google Ads Optimization",
  "Google Ads Consulting",
  "Youtube Advertising",
  "Other"
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: ''
  });

  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const scriptURL = 'https://script.google.com/macros/s/AKfycbz9ijbmEM_-IOvGBuX8b-XkgnSzcIwLKMhXWriyWxbaBx0jONVOmdqh3Lj8gX_NEm7c/exec';
    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    data.append('company', formData.company);
    data.append('service', formData.service);

    try {
      const res = await fetch(scriptURL, {
        method: 'POST',
        body: data
      });
      const result = await res.json();
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: ''
      });
    } catch (err) {
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 3000); // reset status after 3 seconds
  };

const getButtonText = () => {
  switch (status) {
    case 'loading':
      return 'Submitting...';
    case 'success':
      return (
        <>
          Submitted
        </>
      );
    case 'error':
      return (
        <>
          Try Again
        </>
      );
    default:
      return 'Let’s Talk';
  }
};


  return (
    <section id="contact"
      className="contact-section"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay">
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Ready to Achieve Your Goals?</h2>
          <p>I’ll help you reach new heights and stay ahead of the competition.</p>

          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="select-wrapper">
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a service</option>
              {services.map((service, idx) => (
                <option key={idx} value={service}>{service}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className={`submit-btn ${status}`}
            disabled={status === 'loading'}
          >
            {getButtonText()}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;

import React, { useEffect, useRef, useState } from 'react';
import '../styles/ServicesSection.css';
import arrowIcon from '../assets/arrow-icon.svg';
import googleshopping from '../assets/google-shopping-ads.png';
import googlesearch from '../assets/google-search-ads.png';
import googleremarketing from '../assets/google-remarketing.png';
import seo from '../assets/seo.png';
import googleadscons from '../assets/google-ads-cons.png';
import youtubeads from '../assets/youtube-ads.png';
import googleadsopt from '../assets/google-ads-opt.png';

const services = [
  { title: "Search Engine Optimization ( SEO )", desc: "we provide expert-level Search Engine Optimization (SEO) services designed to elevate your website’s visibility, drive high-quality organic traffic, and ensure long-term online success.", image: seo },
  { title: "Google Search Campaigns", desc: "Want to grow your business and drive targeted traffic? Our Google Search Campaigns connect you with customers right when they’re searching. With smart keywords, compelling ads, and ongoing optimization, we boost your visibility, clicks, and conversions.", image: googlesearch },
  { title: "Google Shopping", desc: "Your products show up with images and prices directly in Google search. Customers see, like, and buy — instantly. We position your products for max exposure and sales, at the lowest cost.", image: googleshopping },
  { title: "Google Remarketing", desc: "A visitor came to your site but didn’t buy? We bring them back — with smart ads that follow them around the web. We remind. We re-engage. You recover what you almost lost.", image: googleremarketing },
  { title: "Google Ads Optimization", desc: "We track, analyze, and upgrade your campaigns nonstop. We kill the weak, boost the strong. No excuses. Just sharp performance and sky-high conversions.", image: googleadsopt },
  { title: "Google Ads Consulting", desc: "Got ads running but not converting? We step in, diagnose the problems, and hand you a bulletproof game plan. Our experience becomes your secret weapon.", image: googleadscons },
  { title: "Youtube Advertising", desc: "Your customers are watching YouTube — and now your ad shows up right before their favorite video. We grab their attention and plant your brand deep in their memory. Visual content that sells loud and clear.", image: youtubeads },
];

const ServicesSection = () => {
  const [visibleCards, setVisibleCards] = useState({});
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.getAttribute('data-index'));
          setVisibleCards(prev => ({ ...prev, [index]: true }));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="services-section">
      <h2 className="services-heading">Services</h2>
      <div className="services-wrapper">
        {services.map((service, index) => {
          const isVisible = visibleCards[index];
          const animationClass = index % 2 === 0 ? 'slide-in-left' : 'slide-in-right';
          return (
            <div
              key={index}
              data-index={index}
              ref={el => cardsRef.current[index] = el}
              className={`service-card ${isVisible ? animationClass : 'hidden'}`}
            >
              <div className="card-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="card-content">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <button 
                  className="consult-btn"
                  style={{ float: 'none' }}
                  id="Setmore_button_iframe"
                  href="https://cupraagency.setmore.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a free consultation
                  <span className="arrow">
                    <img src={arrowIcon} alt="arrow" />
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;

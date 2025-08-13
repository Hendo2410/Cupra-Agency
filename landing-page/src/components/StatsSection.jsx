import React, { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';
import '../styles/StatsSection.css';
import statsImage from '../assets/about-image.jpg';

const StatsSection = () => {
  const stats = [
    { number: 15, label: 'Years of experience' },
    { number: 4, label: 'Countries' },
    { number: 20, label: 'Clients' },
    { number: 15, label: 'Sales in millions' },
  ];

  const [countersVisible, setCountersVisible] = useState(false);
  const countersRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCountersVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (countersRef.current) {
      observer.observe(countersRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stats-text">
          <p>
            We combine intelligence and creativity to deliver impactful,
            results-driven campaigns that turn every step into a winning
            investment—because we play for results, not promises.
          </p>
        </div>
        <div className="stats-image">
          <img src={statsImage} alt="Marketing Concept" />
        </div>
      </div>

      <div className="stats-grid" ref={countersRef}>
        {stats.map((stat, index) => (
          <div
            className={`stat ${countersVisible ? 'fade-in' : ''}`}
            key={index}
          >
            <h3>
              {countersVisible ? (
                <CountUp
                  end={stat.number}
                  duration={2}
                  delay={0.3 * index}
                />
              ) : (
                '0'
              )}
              +
            </h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;

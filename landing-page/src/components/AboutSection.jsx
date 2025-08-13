import React from 'react';
import '../styles/AboutSection.css';
import aboutImage from '../assets/about-cupra.jpg'; // Replace with your image

const processSteps = [
  {
    number: 1,
    title: 'Diagnose',
    description: 'We uncover hidden opportunities through deep analytical insight.'
  },
  {
    number: 2,
    title: 'Design',
    description: 'We architect bespoke strategies tailored to your exact audience.'
  },
  {
    number: 3,
    title: 'Deploy',
    description: 'We flawlessly execute across every digital touchpoint.'
  },
  {
    number: 4,
    title: 'Dominate',
    description: 'We continuously optimize for long-term performance and scale.'
  }
];

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <div className="text">
            <h2 className="about-heading">
              Precision-Crafted Marketing Intelligence
            </h2>
            <p className="about-description">
              At Cupra, we engineer growth through a powerful synergy of analytical intelligence and creative mastery.
              We don’t guess — we analyze. We don’t just execute — we optimize. Every campaign is a blueprint built for scale.
            </p>

            <div className="steps-visual">
              {processSteps.map((step, index) => (
                <div key={index} className="step-box">
                  <div className="step-circle">{index + 1}</div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>

            <div className="about-description">
              <p>For brands that demand more than “good enough,” Cupra delivers nothing less than marketing perfection. </p>
            </div>
          </div>

          {/* <div className="image">
            <img src={aboutImage} alt="About CUPRA" />
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import React from 'react';
import '../styles/TeamSection.css';
import team1 from '../assets/team1.jpg';
import team2 from '../assets/team2.jpg';
import team3 from '../assets/team3.jpg';

const teamData = [
  {
    image: team1,
    text: "I started my triathlon journey struggling with balance and technique. Now, I guide others to achieve their full potential."
  },
  {
    image: team2,
    text: "My coaching blends physical training and mental strategies, helping athletes build strength and confidence to overcome their limits."
  },
  {
    image: team3,
    text: "Together, we’ll break barriers and unlock your potential, turning every milestone into a victory through personalized coaching."
  }
];

const TeamSection = () => {
  return (
    <section className="team-section">
      <h2 className="team-heading">Meet Our Team</h2>
      <div className="team-grid">
        {teamData.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="team-image">
              <img src={member.image} alt={`Team member ${index + 1}`} />
            </div>
            <div className="team-text">
              <p>{member.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;

// src/components/sections/Skills.jsx
import SectionWrapper from '../ui/SectionWrapper';
import skills from '../../data/skills';

function SkillCard({ skill, index }) {
  return (
    <a
      className="skill-item"
      href={skill.link}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        animation: `fadeInUp 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${index * 0.1}s both`,
      }}
    >
      <div className="skill-content">

        <div className="skill-logo">
          <img
            src={skill.logo}
            alt={skill.name}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
          <i className="fas fa-code" style={{ display: 'none' }} />
        </div>

        <div className="skill-info">
          <div className="skill-name">{skill.name}</div>
          <div className="skill-category">{skill.category}</div>
        </div>

      </div>

      <i className="fas fa-external-link-alt skill-link-icon" />

      <div className="skill-particles">
        <div className="particle" />
        <div className="particle" />
        <div className="particle" />
      </div>

    </a>
  );
}

function Skills() {
  return (
    <SectionWrapper className="skills-section">
      <h2 className="section-title">Skills &amp; Expertise</h2>
      <div className="skills-container">

        <div className="skills-background">
          <div className="floating-orb orb-1" />
          <div className="floating-orb orb-2" />
          <div className="floating-orb orb-3" />
        </div>

        <div className="skills-grid" id="skillsGrid">
          {skills.map((skill, index) => (
            <SkillCard
              key={`${skill.name}-${index}`}
              skill={skill}
              index={index}
            />
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}

export default Skills;
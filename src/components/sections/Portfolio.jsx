// src/components/sections/Portfolio.jsx
import SectionWrapper from '../ui/SectionWrapper';
import projects from '../../data/projects';

function PortfolioCard({ project, setNotification }) {
  const handleClick = () => {
    if (project.link && project.link !== '#') {
      window.open(project.link, '_blank', 'noopener noreferrer');
    } else {
      setNotification(`${project.title} would open in a new tab!`);
    }
  };

  return (
    <div className={`portfolio-item ${project.cssClass}`}>
      <div className="portfolio-image">
        <div className="portfolio-overlay">
          <i className={project.icon} />
        </div>
      </div>
      <div className="portfolio-content">
        <h3 className="portfolio-title">{project.title}</h3>
        <p className="portfolio-description">{project.description}</p>
        <button className="portfolio-btn" onClick={handleClick}>
          View Project
        </button>
      </div>
    </div>
  );
}

function Portfolio({ setNotification }) {
  return (
    <SectionWrapper className="section portfolio-section">
      <h2 className="section-title">Portfolio</h2>
      <div className="portfolio-grid">
        {projects.map(project => (
          <PortfolioCard
            key={project.id}
            project={project}
            setNotification={setNotification}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Portfolio;
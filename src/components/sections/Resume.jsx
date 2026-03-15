// src/components/sections/Resume.jsx
import SectionWrapper from '../ui/SectionWrapper';
import experience from '../../data/experience';
import education from '../../data/education';

function Resume() {
  return (
    <SectionWrapper className="section resume-section" id="resume">
      <div className="resume-container">
        <h2 className="section-title-resume">Resume</h2>

        {/* Work Experience */}
        <div className="resume-section">
          <h3>Work Experience</h3>
          {experience.map(job => (
            <div key={job.id} className="resume-item">
              <div className="resume-left">
                <div className="resume-title">{job.company}</div>
                <div className="resume-company">{job.role}</div>
                <ul className="resume-description">
                  {job.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="resume-right">{job.period}</div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="resume-section">
          <h3>Education</h3>
          {education.map(edu => (
            <div key={edu.id} className="resume-item">
              <div className="resume-left">
                <div className="resume-title">{edu.institution}</div>
                <div className="resume-company"><i>{edu.degree}</i></div>
                <div className="resume-company">{edu.score}</div>
              </div>
              <div className="resume-right">{edu.period}</div>
            </div>
          ))}
        </div>

        {/* Skills summary */}
        <div className="resume-section">
          <h3>Skills</h3>
          <div className="resume-item">
            <div className="resume-left">
              <div className="resume-title">Technical Skills</div>
              <div className="resume-company">
                Python, C, C++, HTML, CSS, DBMS, MySQL, Microsoft Office
              </div>
            </div>
          </div>
          <div className="resume-item">
            <div className="resume-left">
              <div className="resume-title">Soft Skills</div>
              <div className="resume-company">
                Communication, Teamwork, Public Relation, Time Management, Strategy Building
              </div>
            </div>
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
}

export default Resume;
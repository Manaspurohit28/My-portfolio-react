// src/components/sections/About.jsx
import SectionWrapper from '../ui/SectionWrapper';

function About() {
  return (
    <SectionWrapper className="section about-section">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">

        <div className="profile-image">
          <img
            src="/images/IMG_4202.jpg"
            alt="Manas Purohit Profile Picture"
            onError={e => (e.target.style.display = 'none')}
          />
        </div>

        <div className="about-text">
          <p>
            I am an aspiring Software Engineer with a strong foundation in Python,
            C++, HTML, and CSS. I thrive in collaborative, fast-paced environments
            and bring a problem-solving mindset fueled by adaptability and clear
            communication.
          </p>
          <br />
          <p>
            I'm passionate about applying academic knowledge to real-world challenges,
            managing my time effectively, and continuously learning new technologies.
            My goal is to contribute meaningfully while growing both personally and
            professionally in the ever-evolving tech industry.
          </p>
        </div>

      </div>
    </SectionWrapper>
  );
}

export default About;
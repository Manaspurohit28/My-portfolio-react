// src/components/sections/Certificates.jsx
import { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import certificates from '../../data/certificates';

function CertificateCard({ cert }) {
  return (
    <div className="certificate-item">
      <div className="certificate-header">
        <div className="certificate-icon">
          {cert.logo
            ? <img src={cert.logo} alt={cert.issuer} />
            : <i className="fas fa-certificate" />
          }
        </div>
        <div className="certificate-badge">{cert.year}</div>
      </div>
      <div className="certificate-content">
        <h3 className="certificate-title">{cert.title}</h3>
        <p className="certificate-issuer">{cert.issuer}</p>
        <p className="certificate-description">{cert.description}</p>
        <a
          className="certificate-btn"
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-external-link-alt" /> View Certificate
        </a>
      </div>
    </div>
  );
}

function Certificates() {
  const [showAll, setShowAll] = useState(false);

  const visible = certificates.filter(c => c.visible);
  const extra   = certificates.filter(c => !c.visible);

  return (
    <SectionWrapper className="section certificates-section">
      <h2 className="section-title">Certificates</h2>

      <div className="certificates-grid">
        {/* Always visible */}
        {visible.map(cert => (
          <CertificateCard key={cert.id} cert={cert} />
        ))}

        {/* Hidden until Show More */}
        {showAll && extra.map(cert => (
          <CertificateCard key={cert.id} cert={cert} />
        ))}
      </div>

      {/* Only show the button if there are hidden certificates */}
      {extra.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button
            className="certificate-toggle-btn"
            onClick={() => setShowAll(prev => !prev)}
          >
            {showAll ? 'Show Less' : 'Show More'}
          </button>
        </div>
      )}

    </SectionWrapper>
  );
}

export default Certificates;
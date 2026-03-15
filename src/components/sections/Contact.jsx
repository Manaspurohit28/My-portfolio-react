// src/components/sections/Contact.jsx
import contact from '../../data/contact';

function Contact({ setNotification }) {
  const items = [
    {
      icon: 'fas fa-phone',
      label: contact.phone,
      href: contact.phoneLink,
      external: false,
    },
    {
      icon: 'fas fa-envelope',
      label: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
    },
    {
      icon: 'fab fa-linkedin',
      label: contact.linkedin,
      href: contact.linkedinLink,
      external: true,
    },
    {
      icon: 'fab fa-github',
      label: contact.github,
      href: contact.githubLink,
      external: true,
    },
    {
      icon: 'fab fa-instagram',
      label: contact.instagram,
      href: contact.instagramLink,
      external: true,
    },
  ];

  return (
    <section className="contact-section">
      <div className="contact-container">

        <div className="contact-left">
          <h2 className="contact-title">
            Let's Innovate Together – Reach Out!
          </h2>

          {items.map(item => (
            <div key={item.icon} className="contact-item">
              <div className="contact-icon">
                <i className={item.icon} />
              </div>

              <div className="contact-info">
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  {item.label}
                </a>
              </div>
            </div>
          ))}

          <div className="contact-item resume-download">
            <a
              href={contact.resumePath}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="resume-button"
              onClick={() => setNotification('Resume download starting!')}
            >
              <i className="fas fa-file-download" />
              <span>Download My Resume</span>
            </a>
          </div>

        </div>

        <div className="contact-right" />

      </div>
    </section>
  );
}

export default Contact;
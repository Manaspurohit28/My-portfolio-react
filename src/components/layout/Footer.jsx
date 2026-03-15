// src/components/layout/Footer.jsx
function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '20px', fontSize: '0.9rem', opacity: 0.6 }}>
      <p>© {new Date().getFullYear()} Manas Purohit. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
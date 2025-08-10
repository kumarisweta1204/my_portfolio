import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src="/logo.png" alt="Logo" className="footer-logo" />
        <p>© 2025 YourName. All rights reserved.</p>
      </div>

      <div className="footer-menu">
        <h3>Menu</h3>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#contact">Contact Me</a></li>
        </ul>
      </div>

      <div className="footer-contact">
        <h3>Contact</h3>
        <p>Email: yourname@example.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Jharkhand, India</p>
      </div>
    </footer>
  );
};

export default Footer;

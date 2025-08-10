import "./Hero.css";
import heroImage from '../Assests/img.png'; // ✅ Corrected

const Hero = () => {
  return (
    <section className="hero-container">
      <div className="hero-left">
        <h1>Hello, I'm Sweta 👋</h1>
        <p>I'm a passionate web developer crafting responsive and user-friendly websites. With a strong foundation in JavaScript, React, and modern design principles, I build intuitive digital experiences that engage users and drive results. Let's create something amazing together. Explore my work or get in touch to collaborate!</p>
        <div className="hero-buttons">
          <a
            href="https://drive.google.com/file/d/1tRYDv6Yfjhqab0fVXXC_8ebzs6DcCnD3/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary-btn"
          >
            Download CV
          </a>
          <a
            href="mailto:kumariswetaa1204@gmail.com"
            className="btn secondary-btn"
          >
            View Email
          </a>
        </div>
      </div>
      <div className="hero-right">
        <img src={heroImage} alt="Sweta" />
      </div>
    </section>
  );
};

export default Hero;

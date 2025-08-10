import "./About.css";
import { FaCode, FaMobileAlt, FaServer } from "react-icons/fa";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Left Side: Services */}
        <div className="services">
          <div className="service">
            <span className="timeline-dot" />
            <FaCode className="service-icon" />
            <p>Website Development</p>
          </div>
          <div className="service">
            <span className="timeline-dot" />
            <FaMobileAlt className="service-icon" />
            <p>App Development</p>
          </div>
          <div className="service">
            <span className="timeline-dot" />
            <FaServer className="service-icon" />
            <p>Website Hosting</p>
          </div>
        </div>

        {/* Right Side: About Content */}
        <div className="about-content">
          <h2>About me</h2>
          <p>
            I started my software journey from photography. Through that, I
            learned to love the process of creating from scratch. Since then,
            this has led me to software development as it fulfills my love for
            learning and building things.
          </p>

          <div className="stats">
            <div className="stat-box">
              <h3>120 <span className="highlight">+</span></h3>
              <p>Completed Projects</p>
            </div>
            <div className="stat-box">
              <h3>95 <span className="highlight">%</span></h3>
              <p>Client satisfaction</p>
            </div>
            <div className="stat-box">
              <h3>10 <span className="highlight">+</span></h3>
              <p>Years of experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


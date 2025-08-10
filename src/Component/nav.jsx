
import './nav.css';

function nav() {
  return (
    <header className="header">
      <div className="logo">MyPortfolio</div>
      <nav className="nav-menu">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#contact">Contact Me</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default nav;

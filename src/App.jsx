
import './App.css'
import Nav from './Component/nav.jsx'
import Hero from './Home/Hero.jsx'
import About from './Home/About.jsx'
import Projects from './Home/Projects.jsx'
import Contact from './Home/Contact.jsx'
import Footer from './Component/Footer.jsx'
import SkillSection from "./Home/SkillSection";


function App() {
 
  return (
    <>
      <Nav/>
      <Hero/>
      <About/>
      <Projects/>
      <SkillSection/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App

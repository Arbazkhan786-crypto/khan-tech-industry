import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import akLogo from './assets/ak-logo.jpeg'
import slideLogo from './assets/slide-logo.jpeg'
import slideFounder from './assets/slide-founder.jpeg'
import slideTeam from './assets/slide-team.jpeg'

import future1 from './assets/future1.jpeg'
import future2 from './assets/future2.jpeg'
import future3 from './assets/future3.jpeg'
import future4 from './assets/future4.jpeg'
import future5 from './assets/future5.jpeg'
import future6 from './assets/future6.jpeg'
import future7 from './assets/future7.jpeg'

import vision1 from './assets/vision1.jpeg'
import vision2 from './assets/vision2.jpeg'
import vision3 from './assets/vision3.jpeg'
import vision4 from './assets/vision4.jpeg'
import vision5 from './assets/vision5.jpeg'
import vision6 from './assets/vision6.jpeg'
import vision7 from './assets/vision7.jpeg'
import vision8 from './assets/vision8.jpeg'
import vision9 from './assets/vision9.jpeg'
import vision10 from './assets/vision10.jpeg'

import aos1 from './assets/aos1.jpeg'
import aos2 from './assets/aos2.jpeg'
import aos3 from './assets/aos3.jpeg'
import aos4 from './assets/aos4.jpeg'
import aos5 from './assets/aos5.jpeg'
import aos6 from './assets/aos6.jpeg'
import aos7 from './assets/aos7.jpeg'
import aos8 from './assets/aos8.jpeg'
import aos9 from './assets/aos9.jpeg'
import aos10 from './assets/aos10.jpeg'

import founder from './assets/founder.jpeg'
import hassan from './assets/hassan.jpeg'

function Layout({ children }) {
  return (
    <main className="website">
      <header className="navbar">
        <div className="brand-text">UNIVERSAL OS • FUTURE SYSTEMS</div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/vision">Vision</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/technology">Technology</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      {children}
    </main>
  )
}

function Home() {
  const slides = [akLogo, slideLogo, slideFounder, slideTeam]
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  const scrollSlider = (sliderClass, direction) => {
    const slider = document.querySelector(sliderClass)

    if (slider) {
      slider.scrollBy({
        left: direction === 'next' ? 560 : -560,
        behavior: 'smooth',
      })
    }
  }

  return (
    <Layout>
      <section className="home-hero">
        <div className="hero-left">
          <div className="company-title">
            <h1>Khan Tech Industry</h1>
            <span></span>
            <span></span>
          </div>

          <p className="hero-desc">
            Khan Tech Industry is developing next-generation AI-powered operating
            systems, hardware communication layers, and universal device ecosystems
            designed to connect every device into one intelligent future platform.
          </p>
        </div>

        <div className="hero-right">
          <div className="logo-box">
            <img
              key={currentSlide}
              src={slides[currentSlide]}
              alt="Khan Tech Industry Slide"
              className="slide-image"
            />
          </div>
        </div>
      </section>

      <section className="future-slider-section">
        <div className="slider-header">
          <p className="ecosystem-tag">OUR ECOSYSTEM</p>
          <h2 className="ecosystem-heading">
            Building The Future Of Intelligent Technology
          </h2>
          <p className="ecosystem-text">
            Khan Tech Industry focuses on advanced operating systems, Generative AI,
            Super AI, robotics, automation, and future-ready digital infrastructures
            built for the next era.
          </p>
        </div>

        <div className="slider-wrapper">
          <button className="slider-btn" onClick={() => scrollSlider('.future-slider', 'prev')}>←</button>

          <div className="image-slider future-slider">
            {[future1, future2, future3, future4, future5, future6, future7].map((img, index) => (
              <div className="future-card" key={index}>
                <img src={img} alt={`Future Technology ${index + 1}`} />
              </div>
            ))}
          </div>

          <button className="slider-btn" onClick={() => scrollSlider('.future-slider', 'next')}>→</button>
        </div>
      </section>

      <section className="future-slider-section second-slider">
        <div className="slider-header">
          <p className="ecosystem-tag">FUTURE TECHNOLOGIES</p>
          <h2 className="ecosystem-heading">The Future We Are Building</h2>
          <p className="ecosystem-text">
            Engineering advanced AI systems, universal operating systems, robotics,
            automation, and intelligent technologies designed to shape the next era
            of humanity.
          </p>
        </div>

        <div className="slider-wrapper">
          <button className="slider-btn" onClick={() => scrollSlider('.vision-slider', 'prev')}>←</button>

          <div className="image-slider vision-slider">
            {[vision1, vision2, vision3, vision4, vision5, vision6, vision7, vision8, vision9, vision10].map((img, index) => (
              <div className="future-card" key={index}>
                <img src={img} alt={`Future Vision ${index + 1}`} />
              </div>
            ))}
          </div>

          <button className="slider-btn" onClick={() => scrollSlider('.vision-slider', 'next')}>→</button>
        </div>
      </section>

      <section className="future-slider-section aos-section">
        <div className="slider-header">
          <p className="ecosystem-tag">FIRST CORE PROJECT</p>
          <h2 className="ecosystem-heading">
            AOS — Universal Operating System For The Intelligent Future
          </h2>
          <p className="ecosystem-text">
            AOS is Khan Tech Industry’s next-generation universal operating system
            designed to connect every device, every platform, and every intelligent
            system into one seamless ecosystem. Built with advanced AI, automation,
            adaptive interfaces, and real-time device communication, AOS is engineered
            to power the future of humanity through one intelligent operating system.
          </p>
        </div>

        <div className="slider-wrapper">
          <button className="slider-btn" onClick={() => scrollSlider('.aos-slider', 'prev')}>←</button>

          <div className="image-slider aos-slider">
            {[aos1, aos2, aos3, aos4, aos5, aos6, aos7, aos8, aos9, aos10].map((img, index) => (
              <div className="future-card" key={index}>
                <img src={img} alt={`AOS Project ${index + 1}`} />
              </div>
            ))}
          </div>

          <button className="slider-btn" onClick={() => scrollSlider('.aos-slider', 'next')}>→</button>
        </div>
      </section>

      <section className="founder-section">
        <div className="founder-header">
          <p className="ecosystem-tag">FOUNDER & OWNER</p>
          <h2 className="ecosystem-heading">The Vision Behind Khan Tech Industry</h2>
        </div>

        <div className="founder-content">
          <div className="founder-text">
            <h3>ARBAZ KHAN</h3>
            <h4>Founder • Owner • Visionary</h4>
            <h5>Khan Tech Industry</h5>

            <p>
              Driven by a vision far beyond traditional technology, Arbaz Khan founded
              Khan Tech Industry with the goal of building intelligent systems capable
              of transforming the future of humanity.
            </p>

            <p>
              Focused on Universal AI, advanced operating systems, robotics, automation,
              and next-generation technologies, his vision is centered around creating
              a connected world powered by intelligence, innovation, and limitless
              possibilities.
            </p>

            <h3>KHAN TECH INDUSTRY</h3>
            <h4>Universal AI • Generative AI • Super AI • Robotics • Intelligent Automation</h4>

            <p>
              Khan Tech Industry is a next-generation AI technology company dedicated
              to building the future of intelligent computing and universal digital
              ecosystems.
            </p>

            <p>
              We are developing powerful technologies designed to connect devices,
              systems, industries, and people through one intelligent AI-driven
              infrastructure.
            </p>

            <p>
              From Universal AI Operating Systems and Generative AI to Super AI,
              Robotics, and Autonomous Automation — our mission is to create technologies
              capable of solving global-scale challenges and reshaping the digital future
              of civilization.
            </p>

            <p className="strong-line">
              This is not just software. This is the beginning of a new technological era.
            </p>

            <h3>OUR VISION</h3>

            <p>
              We believe the future should not be divided by devices, platforms, or
              technological limitations.
            </p>

            <p>
              Our vision is to create a world where every device, every system, and every
              intelligent machine works together through one adaptive AI ecosystem.
            </p>

            <p>
              A future where operating systems become intelligent, automation becomes
              limitless, and artificial intelligence becomes a powerful force for
              innovation, progress, and human advancement.
            </p>

            <p>
              At Khan Tech Industry, we are building technologies designed not only to
              evolve machines — but to evolve civilization itself.
            </p>

            <h3>OUR MISSION</h3>

            <ul>
              <li>Build the world’s first true Universal AI Operating System</li>
              <li>Create advanced AI ecosystems capable of connecting all devices</li>
              <li>Develop powerful Generative AI and future Super AI systems</li>
              <li>Revolutionize industries through intelligent automation and robotics</li>
              <li>Engineer technologies that redefine the relationship between humans and machines</li>
              <li>Build the foundation of the next digital civilization</li>
            </ul>

            <h3>THE FUTURE</h3>

            <p>
              The future is not something we are waiting for. The future is something
              we are creating.
            </p>

            <p>
              Together, we will build technologies that redefine intelligence, transform
              industries, and shape the next era of humanity.
            </p>

            <p className="final-line">
              One Vision. One Intelligence. One Future.
            </p>
          </div>

          <div className="founder-image">
            <img src={founder} alt="Arbaz Khan Founder of Khan Tech Industry" />
          </div>
        </div>
      </section>

      <section className="founder-section cofounder-section">
        <div className="founder-header">
          <p className="ecosystem-tag">CO-FOUNDER & PARTNER</p>
          <h2 className="ecosystem-heading">
            The Creative Vision Behind Khan Tech Industry
          </h2>
        </div>

        <div className="founder-content reverse-founder">
          <div className="founder-text">
            <h3>HASSAN ALI</h3>
            <h4>Co-Founder & Creative Visionary</h4>
            <h5>Khan Tech Industry</h5>

            <p>
              A passionate young innovator focused on creativity, modern technology,
              and the future of intelligent systems.
            </p>

            <p>
              Hassan Ali plays a key role in shaping the creative direction, future
              vision, and next-generation ideas behind Khan Tech Industry.
            </p>

            <p>
              With a strong interest in advanced technology, design, AI ecosystems,
              and futuristic innovation, his goal is to help build technologies that
              inspire change and redefine the future digital world.
            </p>

            <h3>ABOUT KHAN TECH INDUSTRY</h3>

            <p>
              Khan Tech Industry is a next-generation AI technology company focused
              on building intelligent ecosystems, Universal AI Operating Systems,
              Generative AI, Super AI, Robotics, and advanced automation systems.
            </p>

            <p>
              Our mission is to create powerful technologies capable of connecting
              devices, industries, and people through one intelligent AI-driven
              infrastructure designed for the future civilization.
            </p>

            <h3>OUR VISION</h3>

            <p>
              We envision a future where technology is no longer limited by devices,
              platforms, or boundaries.
            </p>

            <p>
              A future where artificial intelligence, universal systems, robotics,
              and automation work together as one connected ecosystem — transforming
              industries, empowering humanity, and driving the next era of
              technological evolution.
            </p>

            <h3>OUR GOALS</h3>

            <ul>
              <li>Build the world’s first true Universal AI Operating System</li>
              <li>Create advanced Generative AI and Super AI systems</li>
              <li>Develop intelligent automation and robotics technologies</li>
              <li>Connect devices and ecosystems through one AI infrastructure</li>
              <li>Build technologies capable of solving global-scale challenges</li>
              <li>Shape the future of digital civilization through innovation</li>
            </ul>

            <h3>THE FUTURE</h3>

            <p>
              The future will not come on its own. We will bring it — together.
            </p>

            <p className="final-line">
              One Vision. One Intelligence. One Future.
            </p>
          </div>

          <div className="founder-image">
            <img src={hassan} alt="Hassan Ali Co Founder of Khan Tech Industry" />
          </div>
        </div>
      </section>
    </Layout>
  )
}

function Vision() {
  return (
    <Layout>
      <section className="simple-page">
        <h1>Our Vision</h1>
        <p>One System. Every Device. One Future.</p>
      </section>
    </Layout>
  )
}

function Projects() {
  return (
    <Layout>
      <section className="simple-page">
        <h1>Core Projects</h1>
        <p>Universal OS • HDE • HCL • AI Ecosystem</p>
      </section>
    </Layout>
  )
}

function Technology() {
  return (
    <Layout>
      <section className="simple-page">
        <h1>Technology</h1>
        <p>AI + Hardware + Operating System.</p>
      </section>
    </Layout>
  )
}

function Contact() {
  return (
    <Layout>
      <section className="simple-page">
        <h1>Contact</h1>
        <p>pakarbazkhan786@gmail.com</p>
      </section>
    </Layout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
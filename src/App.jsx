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

import image1 from './assets/image1.jpeg'
import image2 from './assets/image2.jpeg'
import image3 from './assets/image3.jpeg'
import image4 from './assets/image4.jpeg'
import image5 from './assets/image5.jpeg'
import image6 from './assets/image6.jpeg'
import image7 from './assets/image7.jpeg'
import image8 from './assets/image8.jpeg'
import image9 from './assets/image9.jpeg'
import image10 from './assets/image10.jpeg'
import image11 from './assets/image11.jpeg'
import image12 from './assets/image12.jpeg'
import image13 from './assets/image13.jpeg'
import image14 from './assets/image14.jpeg'
import image15 from './assets/image15.jpeg'
import solution1 from './assets/solution1.jpeg'
import solution2 from './assets/solution2.jpeg'
import solution3 from './assets/solution3.jpeg'
import solution4 from './assets/solution4.jpeg'
import solution5 from './assets/solution5.jpeg'
import solution6 from './assets/solution6.jpeg'
import solution7 from './assets/solution7.jpeg'
import solution8 from './assets/solution8.jpeg'
import solution9 from './assets/solution9.jpeg'
import solution10 from './assets/solution10.jpeg'
import core1 from './assets/core1.jpeg'
import core2 from './assets/core2.jpeg'
import core3 from './assets/core3.jpeg'
import core4 from './assets/core4.jpeg'
import core5 from './assets/core5.jpeg'
import core6 from './assets/core6.jpeg'
import core7 from './assets/core7.jpeg'
import core8 from './assets/core8.jpeg'
import core9 from './assets/core9.jpeg'
import core10 from './assets/core10.jpeg'
import core11 from './assets/core11.jpeg'
import core12 from './assets/core12.jpeg'
import core13 from './assets/core13.jpeg'
import core14 from './assets/core14.jpeg'
import core15 from './assets/core15.jpeg'

function Layout({ children }) {
  return (
    <main className="website">
      <header className="navbar">
       <div className="nav-company">
  <img src={akLogo} alt="Khan Tech Industry Logo" />
  <div>
    <h2>KHAN TECH</h2>
    <p>INDUSTRY</p>
  </div>
</div>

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
  const slides = [akLogo, slideLogo, slideFounder, slideTeam, 'countdown']

  const [currentSlide, setCurrentSlide] = useState(0)

  const [homeTimeLeft, setHomeTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  useEffect(() => {
    const releaseDate = new Date('2026-06-26T00:00:00').getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = releaseDate - now

      setHomeTimeLeft({
        days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
        hours: Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24)),
        minutes: Math.max(0, Math.floor((distance / (1000 * 60)) % 60)),
        seconds: Math.max(0, Math.floor((distance / 1000) % 60)),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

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
      {slides[currentSlide] === 'countdown' ? (
        <div key={currentSlide} className="home-countdown-slide">
          <p>AOS FIRST VERSION</p>
          <h3>RELEASING ON</h3>
          <h2>26 JUNE 2026</h2>

          <div className="home-countdown-boxes">
            <div>
              <strong>{String(homeTimeLeft.days).padStart(3, '0')}</strong>
              <span>DAYS</span>
            </div>

            <div>
              <strong>{String(homeTimeLeft.hours).padStart(2, '0')}</strong>
              <span>HOURS</span>
            </div>

            <div>
              <strong>{String(homeTimeLeft.minutes).padStart(2, '0')}</strong>
              <span>MIN</span>
            </div>

            <div>
              <strong>{String(homeTimeLeft.seconds).padStart(2, '0')}</strong>
              <span>SEC</span>
            </div>
          </div>
        </div>
      ) : (
        <img
          key={currentSlide}
          src={slides[currentSlide]}
          alt="Khan Tech Industry Slide"
          className="slide-image"
        />
      )}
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
  const aosSlides = [
    aos1,
    aos2,
    aos3,
    aos4,
    aos5,
    aos6,
    aos7,
    aos8,
    aos9,
    aos10,
  ]
  const problemSlides = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
]
const solutionSlides = [
  solution1,
  solution2,
  solution3,
  solution4,
  solution5,
  solution6,
  solution7,
  solution8,
  solution9,
  solution10,
]
const coreSlides = [
  core1,
  core2,
  core3,
  core4,
  core5,
  core6,
  core7,
  core8,
  core9,
  core10,
  core11,
  core12,
  core13,
  core14,
  core15,
]
const releaseDate = new Date('2026-06-26T00:00:00').getTime()
const [timeLeft, setTimeLeft] = useState({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
})

useEffect(() => {
  const timer = setInterval(() => {
    const now = new Date().getTime()
    const distance = releaseDate - now

    setTimeLeft({
      days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
      hours: Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24)),
      minutes: Math.max(0, Math.floor((distance / (1000 * 60)) % 60)),
      seconds: Math.max(0, Math.floor((distance / 1000) % 60)),
    })
  }, 1000)

  return () => clearInterval(timer)
}, [])
  return (
    <Layout>
     <section className="project-hero dark-aos-hero">
  <div className="project-left">
    <p className="project-tag">FIRST CORE PROJECT</p>

    <h1 className="project-title">
      AOS
    </h1>

    <p className="aos-hero-line">
      ONE OS. ONE INTELLIGENCE. ONE FUTURE.
    </p>

    <p className="project-description">
      A universal AI-powered operating system designed to adapt,
      connect, and evolve with every device, creating a smarter
      and more unified digital future.
    </p>

    <div className="release-card">

      <div className="release-date">
        <span>AOS FIRST VERSION</span>

        <h3>RELEASING ON</h3>

        <h2>26 JUNE 2026</h2>
      </div>

      <div className="countdown-boxes">

        <div>
          <strong>{String(timeLeft.days).padStart(3, '0')}</strong>
          <span>DAYS</span>
        </div>

        <div>
          <strong>{String(timeLeft.hours).padStart(2, '0')}</strong>
          <span>HOURS</span>
        </div>

        <div>
          <strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>
          <span>MINUTES</span>
        </div>

        <div>
          <strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>
          <span>SECONDS</span>
        </div>

      </div>

      <p className="countdown-line">
        COUNTDOWN TO A NEW ERA
      </p>

    </div>
  </div>

  <div className="project-right">
    <div className="project-image-box">
      <img
        src={aos1}
        alt="AOS Universal Operating System"
      />
    </div>
  </div>
</section>

      <section className="aos-gallery-section">
        <div className="section-heading">
          <p className="section-tag">AOS ECOSYSTEM</p>

          <h2>
            The Future Of Universal AI Operating Systems
          </h2>

          <p>
            AOS is designed to create one intelligent ecosystem capable of
            connecting devices, AI systems, automation, and future technologies
            into a single adaptive platform.
          </p>
        </div>

        <div className="horizontal-gallery">
          <div className="gallery-track">
            {aosSlides.map((image, index) => (
              <div className="gallery-card" key={index}>
                <img src={image} alt={`AOS ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="problems-section">
  <div className="problems-container">
    <p className="problems-tag">WHY AOS EXISTS</p>

    <h2 className="problems-heading">
      THE PROBLEMS WITH MODERN ECOSYSTEMS
    </h2>

    <div className="problem-block">
      <h3>The Reality of Modern Operating Systems</h3>
      <p>
        Technology has evolved rapidly over the last decade, yet the digital world remains deeply disconnected.
      </p>
      <p>
        Despite faster processors, advanced devices, cloud computing, and artificial intelligence, users still experience limitations that prevent technology from working as one truly intelligent ecosystem.
      </p>
      <p>
        Modern operating systems were designed for specific generations of hardware and specific categories of devices. As technology expanded, these systems evolved separately instead of evolving together. The result is a fragmented digital environment where devices can communicate, but rarely understand each other completely.
      </p>
      <p>
        AOS was born from recognizing these limitations.
      </p>
    </div>

    <div className="problem-block">
      <h3>Fragmented Ecosystems</h3>
      <p>
        Today’s digital world is divided into isolated ecosystems.
      </p>
      <p>
        Smartphones operate differently from desktops. Desktops operate differently from laptops. Smart devices rely on separate platforms, applications, and communication layers.
      </p>
      <p>
        Every ecosystem introduces its own rules, restrictions, interfaces, and dependencies.
      </p>
      <p>
        Instead of creating one connected technological experience, modern systems force users to constantly adapt themselves to different environments.
      </p>
      <p>
        Technology should feel unified. Instead, it feels separated.
      </p>
    </div>

    <div className="problem-block">
      <h3>Devices Still Do Not Truly Work Together</h3>
      <p>
        Modern devices can connect — but connection is not the same as understanding.
      </p>
      <p>
        A phone can send files to a laptop. A tablet can synchronize photos with cloud storage. A smartwatch can receive notifications.
      </p>
      <p>
        But these interactions remain surface-level. Devices still cannot function together as one intelligent environment.
      </p>
      <p>
        Users continue facing interruptions when switching between devices, applications, and workflows. Sessions break. Processes restart. Data becomes fragmented. Productivity slows down.
      </p>
      <p>
        In a truly advanced ecosystem, technology should move naturally with the user instead of forcing the user to rebuild their workflow again and again.
      </p>
    </div>

    <div className="problem-block">
      <h3>The Dependency on Hardware-Specific Drivers</h3>
      <p>
        One of the biggest weaknesses in modern operating systems is hardware dependency.
      </p>
      <p>
        Most systems rely heavily on device-specific drivers and manufacturer-level support. If support ends, functionality begins to disappear — even when the hardware itself remains fully capable.
      </p>
      <p>
        A single missing or outdated driver can reduce stability, performance, compatibility, and device lifespan.
      </p>
      <p>
        This dependency creates a technology cycle where devices become obsolete through software limitations rather than actual hardware failure.
      </p>
      <p>
        As a result, millions of functional devices lose long-term usability every year.
      </p>
    </div>

    <div className="problem-block">
      <h3>Operating Systems Are Still Rigid</h3>
      <p>
        Most modern operating systems follow fixed structures.
      </p>
      <p>
        They provide predefined interfaces, predefined workflows, and predefined behaviors regardless of who the user is or how the device is being used.
      </p>
      <p>
        A student, developer, gamer, creator, engineer, and business user often receive nearly the same operating experience despite having completely different needs.
      </p>
      <p>
        Technology should adapt itself intelligently according to device capability, user behavior, performance conditions, workflow patterns, environmental context, and real-time usage scenarios.
      </p>
      <p>
        But most systems still expect the user to adapt to the operating system instead.
      </p>
    </div>

    <div className="problem-block">
      <h3>Artificial Intelligence Remains Superficial</h3>
      <p>
        Artificial intelligence has become a feature. But it has not yet become the foundation.
      </p>
      <p>
        Most AI systems today exist as assistants, chatbots, or external tools connected to applications rather than deeply integrated system intelligence.
      </p>
      <p>
        They can answer questions. They can open apps. They can perform commands.
      </p>
      <p>
        But they still lack deep awareness of the complete operating environment.
      </p>
      <p>
        Technology today can respond. But it still struggles to truly understand.
      </p>
      <p>
        The future requires operating systems capable of intelligent adaptation, contextual awareness, and deeper system-level coordination.
      </p>
    </div>

    <div className="problem-block">
      <h3>Digital Lock-In Is Limiting Innovation</h3>
      <p>
        Many modern ecosystems are intentionally restrictive.
      </p>
      <p>
        Applications, services, and advanced integrations often work best only within specific brands or closed environments.
      </p>
      <p>
        This creates dependency instead of freedom.
      </p>
      <p>
        Users become locked into ecosystems where moving data, workflows, and experiences becomes increasingly difficult over time.
      </p>
      <p>
        Innovation should expand possibilities. Not restrict them.
      </p>
      <p>
        The future of technology should prioritize openness, adaptability, and seamless interoperability across devices and environments.
      </p>
    </div>

    <div className="problem-block">
      <h3>Workflow Continuity Is Still Broken</h3>
      <p>
        Modern workflows remain incomplete.
      </p>
      <p>
        Users regularly begin tasks on one device and continue them on another, yet the transition rarely feels seamless.
      </p>
      <p>
        Applications reload. Sessions reset. Files must be manually synchronized. Processes become interrupted.
      </p>
      <p>
        The digital experience breaks repeatedly across platforms.
      </p>
      <p>
        Technology should provide continuity, not interruption.
      </p>
      <p>
        Users should not need to rebuild their workspace every time they switch devices.
      </p>
    </div>

    <div className="problem-block">
      <h3>Technology Is Becoming More Complex</h3>
      <p>
        As systems become more advanced, they also become more difficult to manage.
      </p>
      <p>
        Different interfaces. Different settings. Different permissions. Different ecosystems. Different compatibility standards.
      </p>
      <p>
        Users are forced to learn multiple environments simply to perform everyday digital tasks.
      </p>
      <p>
        The more technology expands, the more fragmented the experience becomes.
      </p>
      <p>
        True innovation should reduce complexity — not increase it.
      </p>
    </div>

    <div className="problem-block">
      <h3>Personalization Is Still Surface-Level</h3>
      <p>
        Most operating systems define personalization as visual customization.
      </p>
      <p>
        Themes. Wallpapers. Layouts. Colors.
      </p>
      <p>
        But true personalization goes far beyond appearance.
      </p>
      <p>
        Future systems should intelligently understand user habits, productivity patterns, preferred workflows, device usage behavior, and long-term interaction trends.
      </p>
      <p>
        Technology should evolve around the individual user experience instead of forcing every user into the same system structure.
      </p>
    </div>

    <div className="problem-block">
      <h3>Software Lifecycles Are Shorter Than Hardware Lifecycles</h3>
      <p>
        Modern hardware is becoming more powerful, but software support continues to shorten device lifespan.
      </p>
      <p>
        Many devices stop receiving updates while remaining technically capable of functioning for years.
      </p>
      <p>
        Applications lose compatibility. Security support ends. Performance optimization disappears.
      </p>
      <p>
        This creates unnecessary electronic waste and forces users into repeated upgrade cycles.
      </p>
      <p>
        The future requires systems designed for long-term adaptability and sustainable device usability.
      </p>
    </div>

    <div className="problem-block">
      <h3>Development Across Platforms Remains Inefficient</h3>
      <p>
        Developers today face constant fragmentation.
      </p>
      <p>
        Different operating systems require different frameworks, architectures, optimizations, and workflows.
      </p>
      <p>
        Applications often need separate development approaches for mobile systems, desktop systems, embedded systems, smart devices, and web environments.
      </p>
      <p>
        This increases complexity, slows innovation, and divides software ecosystems further.
      </p>
      <p>
        A more unified technological foundation could dramatically simplify cross-platform development and future software integration.
      </p>
    </div>

    <div className="problem-block final-problem">
      <h3>The Need For A New Foundation</h3>
      <p>
        The next generation of computing cannot rely on isolated ecosystems, rigid operating systems, and disconnected devices.
      </p>
      <p>
        The future requires technology capable of adapting intelligently, understanding user environments, connecting devices seamlessly, reducing complexity, extending device usability, and creating one unified digital ecosystem.
      </p>
      <p>
        AOS is built around this vision.
      </p>
      <p>
        Not simply as another operating system. But as a long-term foundation for a more adaptive, intelligent, and connected future.
      </p>
    </div>
  </div>

  <div className="problem-slider-section">

  <button
    className="slider-btn left-btn"
    onClick={() => {
      document.querySelector('.problem-slider-track')
        .scrollBy({ left: -500, behavior: 'smooth' })
    }}
  >
    ←
  </button>

  <div className="problem-slider-track">

    {problemSlides.map((image, index) => (
      <div className="problem-image-card" key={index}>
        <img
          src={image}
          alt={`Problem ${index + 1}`}
        />
      </div>
    ))}

  </div>

  <button
    className="slider-btn right-btn"
    onClick={() => {
      document.querySelector('.problem-slider-track')
        .scrollBy({ left: 500, behavior: 'smooth' })
    }}
  >
    →
  </button>

</div>

</section>
<section className="solution-section">

  <div className="solution-container">

    <p className="solution-tag">
      THE FUTURE FOUNDATION
    </p>

    <h2 className="solution-heading">
      THE AOS SOLUTION
    </h2>

    <div className="solution-block">
      <h3>A New Direction For Modern Computing</h3>

      <p>
        AOS is designed as a response to the growing limitations of modern operating systems and fragmented digital ecosystems.
      </p>

      <p>
        Instead of creating another isolated platform, AOS is built around the vision of a unified, adaptive, and intelligent operating environment capable of evolving with both users and technology.
      </p>

      <p>
        The goal is not simply to improve existing experiences — but to rethink how operating systems should function in the future.
      </p>
    </div>

    <div className="solution-block">
      <h3>Solving Ecosystem Fragmentation</h3>

      <p>
        Modern technology is divided across disconnected platforms and isolated environments.
      </p>

      <p>
        AOS is designed to reduce this fragmentation by creating a more connected and unified ecosystem experience across multiple categories of devices.
      </p>

      <p>
        Instead of forcing users to adapt to different systems, AOS focuses on building consistency, continuity, and seamless interaction between devices and environments.
      </p>

      <p>
        The vision is to create technology that works together naturally instead of operating separately.
      </p>
    </div>

    <div className="solution-block">
      <h3>Creating True Cross-Device Continuity</h3>

      <p>
        Modern workflows often break when users switch devices.
      </p>

      <p>
        AOS is designed around continuity.
      </p>

      <p>
        The system focuses on creating a connected environment where workflows, interactions, and digital experiences can move more naturally across devices without unnecessary interruptions.
      </p>

      <p>
        The objective is to reduce friction between platforms and allow technology to follow the user instead of forcing the user to rebuild their workspace repeatedly.
      </p>
    </div>

    <div className="solution-block">
      <h3>Moving Beyond Hardware Restrictions</h3>

      <p>
        Traditional operating systems depend heavily on hardware-specific support structures and limited compatibility layers.
      </p>

      <p>
        AOS is being designed with a more adaptive architecture approach focused on improving flexibility between hardware and software environments.
      </p>

      <p>
        The vision is to reduce unnecessary dependency barriers, improve compatibility handling, and create a more scalable foundation for future technologies and device categories.
      </p>
    </div>

    <div className="solution-block">
      <h3>Building An Adaptive Operating System</h3>

      <p>
        Most operating systems provide fixed experiences.
      </p>

      <p>
        AOS is built around adaptability.
      </p>

      <p>
        The system vision focuses on creating an operating environment capable of adjusting according to:
      </p>

      <p>
        Device type<br/>
        Hardware capability<br/>
        User behavior<br/>
        Performance conditions<br/>
        Workflow patterns<br/>
        Future usage environments
      </p>

      <p>
        Instead of offering one static experience, AOS aims to create a system that evolves dynamically with the user and the device itself.
      </p>
    </div>

    <div className="solution-block">
      <h3>Deep AI Integration</h3>

      <p>
        Artificial intelligence should not exist only as an external assistant.
      </p>

      <p>
        AOS is designed with the long-term vision of deeper AI integration directly into the operating environment.
      </p>

      <p>
        The goal is to create a system capable of intelligent assistance, contextual understanding, adaptive optimization, and smarter interaction models.
      </p>

      <p>
        Rather than simply responding to commands, future operating systems should understand workflows, usage patterns, and system-level behavior more intelligently.
      </p>
    </div>

    <div className="solution-block">
      <h3>Reducing Digital Complexity</h3>

      <p>
        Modern systems often overwhelm users with disconnected interfaces, settings, and platform-specific structures.
      </p>

      <p>
        AOS focuses on simplifying the overall digital experience.
      </p>

      <p>
        The vision is to create a cleaner, more connected, and more intuitive environment where technology becomes easier to manage, understand, and control across different device categories.
      </p>

      <p>
        Advanced technology should feel simpler — not more complicated.
      </p>
    </div>

    <div className="solution-block">
      <h3>Enhancing Personalization Through Intelligence</h3>

      <p>
        Current personalization systems remain limited to visual customization.
      </p>

      <p>
        AOS aims to move beyond surface-level personalization by focusing on intelligent adaptation.
      </p>

      <p>
        The future vision includes systems capable of learning interaction patterns, workflow habits, productivity styles, and user preferences in order to create a more natural and personalized operating experience.
      </p>

      <p>
        Technology should adapt to the individual user — not force every user into the same rigid environment.
      </p>
    </div>

    <div className="solution-block">
      <h3>Improving Long-Term Device Usability</h3>

      <p>
        Many devices become obsolete because software support ends before hardware capability does.
      </p>

      <p>
        AOS is designed with a long-term adaptability mindset focused on improving software flexibility, compatibility evolution, and sustainable device usability.
      </p>

      <p>
        The vision is to help reduce unnecessary technological waste by supporting broader adaptability across changing hardware generations.
      </p>
    </div>

    <div className="solution-block">
      <h3>Simplifying Cross-Platform Development</h3>

      <p>
        Modern software development remains fragmented across multiple ecosystems and device categories.
      </p>

      <p>
        AOS aims to support a more unified development vision where future applications and services can interact more consistently across different environments.
      </p>

      <p>
        Reducing fragmentation can improve development efficiency, encourage innovation, and simplify future software scalability.
      </p>
    </div>

    <div className="solution-block">
      <h3>Strengthening Security & System Coordination</h3>

      <p>
        As digital ecosystems grow more complex, security and data management challenges continue to increase.
      </p>

      <p>
        AOS is designed with a future-focused approach toward intelligent system coordination, simplified ecosystem management, and stronger integration between devices, users, and services.
      </p>

      <p>
        The objective is to create a more organized, secure, and connected operating environment for future digital ecosystems.
      </p>
    </div>

    <div className="solution-block final-solution">
      <h3>The Vision Behind AOS</h3>

      <p>
        AOS is not being built simply as another operating system.
      </p>

      <p>
        It is being envisioned as a long-term technological foundation for a future where devices become more connected, adaptive, intelligent, and unified.
      </p>

      <p>
        A future where technology understands users more naturally.
      </p>

      <p>
        A future where ecosystems work together instead of competing against each other.
      </p>

      <p>
        A future where digital experiences become seamless instead of fragmented.
      </p>

      <p>
        A future where operating systems evolve alongside humanity itself.
      </p>

      <p>
        This is the vision behind AOS.
      </p>
    </div>

  </div>
<div className="solution-slider-section">

  <button
    className="solution-slider-btn"
    onClick={() => {
      document.querySelector('.solution-slider-track')
        .scrollBy({ left: -500, behavior: 'smooth' })
    }}
  >
    ←
  </button>

  <div className="solution-slider-track">
    {solutionSlides.map((image, index) => (
      <div className="solution-image-card" key={index}>
        <img src={image} alt={`Solution ${index + 1}`} />
      </div>
    ))}
  </div>

  <button
    className="solution-slider-btn"
    onClick={() => {
      document.querySelector('.solution-slider-track')
        .scrollBy({ left: 500, behavior: 'smooth' })
    }}
  >
    →
  </button>

</div>
</section>
<section className="core-features-section">

  <div className="core-features-header">

    <h2>CORE FEATURES OF AOS</h2>

    <p>
      The Foundation Of A Universal AI-Powered Intelligent Ecosystem
    </p>

  </div>

  <div className="core-features-grid">

    <div className="feature-card">
      <h3>Universal Multi-Device Ecosystem</h3>
      <p>
        AOS is designed to create one connected operating environment across mobiles,
        desktops, laptops, tablets, smart systems, and future intelligent technologies.
        Instead of separating users into isolated ecosystems, AOS focuses on creating
        one adaptive digital infrastructure where devices communicate, coordinate,
        and operate together more naturally and intelligently.
      </p>
    </div>

    <div className="feature-card">
      <h3>Adaptive Operating Intelligence</h3>
      <p>
        AOS is built around adaptive system behavior capable of dynamically adjusting
        according to hardware capability, workload conditions, user interaction patterns,
        environmental factors, and real-time performance requirements. The system is
        designed to evolve continuously around the user experience instead of forcing
        users into one static environment.
      </p>
    </div>

    <div className="feature-card">
      <h3>Deep AI-Powered Integration</h3>
      <p>
        Artificial intelligence is envisioned as a deeply integrated foundation of AOS
        rather than a separate assistant or external software layer. The operating
        environment is designed to provide contextual understanding, intelligent
        optimization, adaptive automation, workflow assistance, and real-time decision
        support directly inside the system architecture itself.
      </p>
    </div>

    <div className="feature-card">
      <h3>Intelligent User Learning</h3>
      <p>
        AOS is designed with long-term intelligent learning capabilities focused on
        understanding user habits, interaction behavior, workflow routines, preferences,
        and productivity patterns. Over time, the ecosystem aims to create a highly
        personalized experience capable of adapting naturally according to how each
        individual works and interacts with technology.
      </p>
    </div>

    <div className="feature-card">
      <h3>Seamless Cross-Device Continuity</h3>
      <p>
        AOS focuses on uninterrupted workflow continuity across connected devices.
        Applications, files, sessions, environments, and system states are designed
        to move intelligently between devices with minimal interruption, creating a
        more fluid and unified digital experience across the ecosystem.
      </p>
    </div>

    <div className="feature-card">
      <h3>Multi-Device Control Environment</h3>
      <p>
        The AOS ecosystem vision includes intelligent coordination and simultaneous
        management of multiple connected devices through one operational environment.
        Instead of controlling every device independently, users can experience one
        unified AI-powered ecosystem where systems work together collectively.
      </p>
    </div>

    <div className="feature-card">
      <h3>AI-Assisted Automation</h3>
      <p>
        AOS is designed to support advanced automation driven through intelligent
        system awareness and contextual understanding. The ecosystem aims to reduce
        repetitive tasks, improve workflow efficiency, simplify digital management,
        and proactively assist users through intelligent automation capabilities.
      </p>
    </div>

    <div className="feature-card">
      <h3>Dynamic Performance Optimization</h3>
      <p>
        The system is envisioned to optimize itself dynamically according to available
        hardware resources, thermal conditions, battery state, workload demand,
        connected ecosystem activity, and real-time system behavior. This adaptive
        optimization model is designed to improve long-term efficiency and system
        responsiveness across diverse hardware categories.
      </p>
    </div>

    <div className="feature-card">
      <h3>Unified Digital Experience</h3>
      <p>
        AOS focuses on reducing fragmentation between devices, platforms, interfaces,
        and digital workflows. The long-term goal is to provide users with one smooth,
        intelligent, and connected ecosystem experience rather than multiple isolated
        systems competing against each other.
      </p>
    </div>

    <div className="feature-card">
      <h3>Smart Resource Coordination</h3>
      <p>
        Future AOS environments are envisioned to intelligently coordinate processing
        power, storage systems, connected devices, computational workloads, and
        ecosystem resources in a more adaptive and efficient manner capable of
        maximizing overall ecosystem performance.
      </p>
    </div>

    <div className="feature-card">
      <h3>Modular & Scalable Architecture</h3>
      <p>
        AOS is being developed around a modular and scalable architectural vision
        designed for long-term expansion across future technologies, intelligent
        systems, connected infrastructures, robotics environments, and evolving
        device categories.
      </p>
    </div>

    <div className="feature-card">
      <h3>Future-Ready System Design</h3>
      <p>
        The operating system is envisioned as a future-focused technology foundation
        capable of evolving alongside artificial intelligence, advanced automation,
        connected ecosystems, smart environments, and next-generation computing
        technologies shaping the future of digital civilization.
      </p>
    </div>

    <div className="feature-card">
      <h3>Secure Intelligent Ecosystem</h3>
      <p>
        AOS focuses on creating a more connected yet secure digital ecosystem through
        intelligent system coordination, smarter permission handling, adaptive access
        control, future-focused security architecture, and ecosystem-wide operational
        awareness.
      </p>
    </div>

    <div className="feature-card">
      <h3>Human-Centered Computing</h3>
      <p>
        AOS is designed around the philosophy that technology should understand and
        adapt to humans instead of forcing humans to adapt to rigid digital systems.
        The ecosystem vision focuses on creating a more natural, intelligent, and
        human-centered relationship between users and computing environments.
      </p>
    </div>

    <div className="feature-card">
      <h3>More Than An Operating System</h3>
      <p>
        AOS is not being designed as just another software platform or traditional
        operating system. It is envisioned as a unified, adaptive, AI-powered
        intelligent ecosystem focused on building the future foundation of connected,
        intelligent, and next-generation computing technologies.
      </p>
    </div>

  </div>
<div className="core-slider-section">

  <button
    className="core-slider-btn"
    onClick={() => {
      document.querySelector('.core-slider-track')
        .scrollBy({ left: -500, behavior: 'smooth' })
    }}
  >
    ←
  </button>

  <div className="core-slider-track">

    {coreSlides.map((image, index) => (

      <div className="core-image-card" key={index}>
        <img src={image} alt={`Core ${index + 1}`} />
      </div>

    ))}

  </div>

  <button
    className="core-slider-btn"
    onClick={() => {
      document.querySelector('.core-slider-track')
        .scrollBy({ left: 500, behavior: 'smooth' })
    }}
  >
    →
  </button>

</div>
</section>
<section className="roadmap-section">

  <div className="roadmap-header">

    <h2>DEVELOPMENT STATUS & ROADMAP</h2>

    <p>
      Building The Foundation Of A New Operating System Era
    </p>

  </div>

  <div className="roadmap-intro">

    <p>
      AOS is currently in the active development phase where the core operating
      architecture, adaptive ecosystem foundations, intelligent workflow systems,
      and long-term operating environment vision are being designed and refined.
      The project is focused on creating a future-ready operating ecosystem capable
      of evolving beyond the limitations of traditional systems and fragmented
      digital platforms.
    </p>

    <p>
      Development is actively progressing toward the first operational version of AOS,
      which is intended to establish the foundation for the broader ecosystem vision,
      future scalability, adaptive intelligence, and long-term technological evolution.
    </p>

  </div>

  <div className="roadmap-grid">

    <div className="roadmap-card">
      <h3>The First Version Of AOS</h3>

      <p>
        The first version of AOS is being designed to introduce the core concepts
        behind the project including adaptive operating behavior, AI-assisted
        interaction, smarter workflow continuity, multi-device ecosystem thinking,
        and unified system experience foundations.
      </p>

      <p>
        While the long-term ecosystem vision is significantly larger, the first
        release focuses on creating a scalable and intelligent foundation capable
        of supporting future expansion and advanced operating evolution.
      </p>
    </div>

    <div className="roadmap-card">
      <h3>Continuous Evolution & Future Expansion</h3>

      <p>
        AOS is envisioned as a continuously evolving ecosystem rather than a fixed
        software platform. Future development phases are planned to introduce deeper
        intelligence, broader adaptability, stronger ecosystem coordination,
        enhanced automation, expanded device integration, and more advanced
        operating capabilities.
      </p>

      <p>
        As technology evolves, AOS is designed to evolve alongside it through
        long-term scalability, intelligent infrastructure expansion, and adaptive
        ecosystem growth across multiple generations of devices and computing
        environments.
      </p>
    </div>

    <div className="roadmap-card">
      <h3>Current Project Status</h3>

      <p>
        AOS is currently progressing through active research, ecosystem architecture
        planning, adaptive system design, intelligent workflow modeling, and early
        operating environment development stages.
      </p>

      <p>
        Multiple core concepts, infrastructure layers, and future operating models
        are actively being refined as part of the broader long-term ecosystem vision.
      </p>
    </div>

    <div className="roadmap-card">
      <h3>A Long-Term Vision</h3>

      <p>
        AOS is not being developed as a short-term software project.
        It is envisioned as a long-term technology foundation focused on building
        a more unified, adaptive, intelligent, and future-ready digital ecosystem.
      </p>

      <p>
        The first version represents only the beginning of a much larger journey
        toward intelligent computing evolution and connected digital civilization.
      </p>
    </div>

  </div>

  <div className="timeline-wrapper">

    <h3 className="timeline-heading">
      DEVELOPMENT ROADMAP
    </h3>

    <div className="timeline-grid">

      <div className="timeline-card">
        <span>PHASE 01</span>
        <h4>Foundation Development</h4>
        <p>
          Building the core operating architecture, adaptive ecosystem structure,
          intelligent foundations, and future-ready system environment.
        </p>
      </div>

      <div className="timeline-card">
        <span>PHASE 02</span>
        <h4>Intelligent System Integration</h4>
        <p>
          Expanding AI-assisted interaction, adaptive operating behavior,
          contextual workflow understanding, and intelligent coordination systems.
        </p>
      </div>

      <div className="timeline-card">
        <span>PHASE 03</span>
        <h4>Ecosystem Expansion</h4>
        <p>
          Improving multi-device communication, seamless continuity,
          unified digital experiences, and connected operating environments.
        </p>
      </div>

      <div className="timeline-card">
        <span>PHASE 04</span>
        <h4>Advanced Automation & Intelligence</h4>
        <p>
          Introducing deeper automation systems, adaptive optimization,
          intelligent coordination, and smarter ecosystem behavior.
        </p>
      </div>

      <div className="timeline-card">
        <span>PHASE 05</span>
        <h4>Future Technology Integration</h4>
        <p>
          Expanding support for future intelligent environments,
          advanced computing technologies, and next-generation digital ecosystems.
        </p>
      </div>

    </div>

  </div>

</section>
<section className="future-projects-section">

  <div className="future-projects-header">
    <p>LONG-TERM VISION</p>

    <h2>
      FUTURE PROJECTS & LONG-TERM VISION
    </h2>

    <h3>
      Expanding Beyond AOS
    </h3>
  </div>

  <div className="future-projects-intro">
    <p>
      AOS represents the foundation of a much larger technological vision.
    </p>

    <p>
      The long-term objective of Khan Tech Industry is not limited to building
      a next-generation operating system. The vision extends toward creating
      intelligent technologies, adaptive ecosystems, advanced automation systems,
      and future-ready digital infrastructures designed to solve real-world
      challenges on a global scale.
    </p>

    <p>
      Future projects are planned around the idea of creating a more connected,
      intelligent, and technologically advanced future for humanity.
    </p>
  </div>

  <div className="future-projects-grid">

    <div className="future-project-card">
      <span>01</span>
      <h3>Generative Artificial Intelligence</h3>

      <p>
        Future development initiatives include advanced generative AI systems
        focused on intelligent content creation, automation, adaptive interaction,
        and creative digital technologies.
      </p>

      <p>
        The long-term vision includes AI systems capable of intelligent text
        generation, advanced image generation, video generation technologies,
        AI-assisted code generation, 3D digital creation systems, and adaptive
        creative intelligence.
      </p>

      <p>
        The goal is to create AI technologies that enhance productivity,
        creativity, and human innovation across multiple industries and
        environments.
      </p>
    </div>

    <div className="future-project-card">
      <span>02</span>
      <h3>Super Artificial Intelligence</h3>

      <p>
        Future research directions also focus on highly advanced intelligence
        systems capable of deeper reasoning, autonomous learning, adaptive
        decision-making, and advanced problem-solving capabilities.
      </p>

      <p>
        The long-term vision is centered around building intelligent systems
        capable of assisting humanity in solving increasingly complex
        technological and real-world challenges.
      </p>
    </div>

    <div className="future-project-card">
      <span>03</span>
      <h3>AI & Robotics</h3>

      <p>
        Future robotics projects are envisioned around intelligent automation,
        adaptive machines, industrial robotics, humanoid systems, and
        self-learning robotic technologies.
      </p>

      <p>
        The vision includes creating machines capable of interacting more
        intelligently with environments, systems, and human workflows.
      </p>

      <p>
        Potential future areas include intelligent industrial robotics, adaptive
        humanoid systems, smart automation technologies, AI-assisted robotic
        coordination, and self-learning machine systems.
      </p>

      <p>
        The objective is to build technologies that improve efficiency,
        scalability, and future industrial evolution.
      </p>
    </div>

    <div className="future-project-card">
      <span>04</span>
      <h3>Smart Automation Systems</h3>

      <p>
        Future projects also focus on intelligent automation ecosystems designed
        to simplify complex operations, optimize workflows, and support
        large-scale digital coordination.
      </p>

      <p>
        The long-term goal is to create smarter systems capable of operating
        more efficiently with reduced manual dependency and greater adaptive
        intelligence.
      </p>

      <p>
        These technologies may support workflow optimization, intelligent
        operational automation, AI-assisted system management, autonomous
        process coordination, smart infrastructure integration, and future-ready
        digital control systems.
      </p>
    </div>

    <div className="future-project-card">
      <span>05</span>
      <h3>Intelligent Future Ecosystems</h3>

      <p>
        Khan Tech Industry’s broader vision extends toward future intelligent
        ecosystems where devices, systems, artificial intelligence, automation,
        and digital environments operate together more seamlessly.
      </p>

      <p>
        The long-term objective is to help build smarter digital environments,
        intelligent connected infrastructures, adaptive technology ecosystems,
        AI-powered future systems, and more sustainable and scalable digital
        technologies.
      </p>

      <p>
        The focus remains centered on creating technologies that are not only
        more advanced, but also more useful, adaptive, and human-centered.
      </p>
    </div>

    <div className="future-project-card">
      <span>06</span>
      <h3>Technology Built For The Future</h3>

      <p>
        Every future project under development is connected by one core
        philosophy: technology should evolve beyond isolated systems and become
        more intelligent, adaptive, connected, and capable of supporting humanity
        on a much larger scale.
      </p>

      <p>
        The goal is not simply to create products. The goal is to help shape the
        next generation of intelligent technology ecosystems.
      </p>
    </div>

  </div>

  <div className="future-final-statement">
    <h3>
      One Vision. Infinite Possibilities.
    </h3>

    <p>
      Khan Tech Industry is focused on building long-term technologies designed
      for the future of intelligent computing, artificial intelligence,
      automation, and connected digital ecosystems.
    </p>

    <h4>
      AOS is only the beginning.
    </h4>
  </div>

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
import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import { Background } from './components/Background';
import { MobileMenu } from './components/MobileMenu';
import { Navbar } from './components/Navbar';
import Particles from './components/Particles';
import { ScrollToHash } from './components/ScrollToHash';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { ProjectsPage } from './components/sections/ProjectsPage';
import './index.css';

function App() {
  // declaring a use state for the menu
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <ScrollToHash />
      <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            overflow: 'hidden',
          }}
        >
          <Particles
            particleColors={['#ffffff', '#ffffff']}
            particleCount={2000}
            particleSpread={25}
            speed={0.4}
            particleBaseSize={60}
            moveParticlesOnHover={false}
            alphaParticles={false}
            disableRotation={true}
            className="w-full h-full min-h-screen"
          />
          {/* <Background /> */}
        </div>

        <div
          className="transition-opacity duration-700 max-w-3xl mx-auto"
          style={{ position: 'relative', zIndex: 10 }}
        >
          {/* calling navbar component */}
          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />{' '}
          {/* calling mobile navbar component */}
          {/* <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />{" "} */}
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Experience />
                  <Projects />
                  <Contact />
                </>
              }
            />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;

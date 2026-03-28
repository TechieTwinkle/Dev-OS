import { useEffect } from 'react';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Insights from './sections/Insights';
import Terminal from './sections/Terminal';
import Contact from './sections/Contact';
import Nav from './components/Nav';
import MatrixRain from './components/MatrixRain';

function App() {
  return (
    <main className="bg-black min-h-screen relative">
      {/* Matrix rain background */}
      <MatrixRain />

      {/* Scanline effects */}
      <div className="scanlines" />
      <div className="scanline-sweep" />

      {/* Fixed nav */}
      <Nav />

      {/* Story sections — in narrative order */}
      <Hero />
      <About />
      <Projects />
      <Insights />
      <Terminal />
      <Contact />

      {/* Footer */}
      <footer className="relative z-10 border-t border-green-900 py-6 text-center"
        style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: '#00b32c', letterSpacing: '2px' }}>
        [ GAURI_BANSAL_OS ] &nbsp;·&nbsp; LIFE OF A DEVELOPER &nbsp;·&nbsp; 2025
      </footer>
    </main>
  );
}

export default App;

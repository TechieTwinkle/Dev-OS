import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const lines = [
  'Building systems that think and sense.',
  'Full-stack developer. IoT architect.',
  'Computer vision. Embedded hardware.',
  'Turning coffee into working prototypes.',
];

const bootLines = [
  '> INITIALIZING DEV_OS V2.0...',
  '> LOADING KERNEL MODULES...',
  '> CHECKING INTERNET PROTOCOLS...',
  '> MOUNTING PROJECTS_DRIVE...',
  '> ACCESS GRANTED: WELCOME, USER.',
];

export default function Hero() {
  const [bootDone, setBootDone]   = useState(false);
  const [shownBoot, setShownBoot] = useState([]);
  const [typed, setTyped]         = useState('');
  const [lineIdx, setLineIdx]     = useState(0);
  const [charIdx, setCharIdx]     = useState(0);
  const [deleting, setDeleting]   = useState(false);

  // Boot sequence
  useEffect(() => {
    if (shownBoot.length < bootLines.length) {
      const t = setTimeout(() => {
        setShownBoot(p => [...p, bootLines[p.length]]);
      }, 400);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setBootDone(true), 600);
      return () => clearTimeout(t);
    }
  }, [shownBoot]);

  // Typewriter
  useEffect(() => {
    if (!bootDone) return;
    const cur = lines[lineIdx];
    if (!deleting) {
      if (charIdx < cur.length) {
        const t = setTimeout(() => setCharIdx(c => c + 1), 65);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setDeleting(true), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => setCharIdx(c => c - 1), 35);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setLineIdx(i => (i + 1) % lines.length);
      }
    }
  }, [bootDone, charIdx, deleting, lineIdx]);

  useEffect(() => {
    setTyped(lines[lineIdx]?.slice(0, charIdx) || '');
  }, [charIdx, lineIdx]);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        textAlign: 'center', padding: '6rem 2rem 4rem',
        position: 'relative', zIndex: 1, gap: '1.2rem',
        fontFamily: 'var(--mono)',
      }}
    >
      {/* Boot lines */}
      <div style={{ marginBottom: '1rem' }}>
        {shownBoot.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            style={{ fontSize: '0.78rem', color: '#00b32c', letterSpacing: '2px', marginBottom: '0.3rem' }}
          >
            {line}
          </motion.div>
        ))}
      </div>

      {/* Name */}
      {bootDone && (
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--title)',
            fontSize: 'clamp(2rem, 8vw, 5rem)',
            fontWeight: 900,
            color: 'var(--green)',
            letterSpacing: '6px',
            textShadow: '0 0 30px rgba(0,255,65,0.6), 0 0 60px rgba(0,255,65,0.2)',
            lineHeight: 1.1,
          }}
        >
          GAURI_BANSAL
        </motion.h1>
      )}

      {/* Role */}
      {bootDone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{ fontSize: '0.82rem', letterSpacing: '4px', color: '#c8ffc8' }}
        >
          SYSTEM_ARCHITECT &nbsp;·&nbsp;{' '}
          <span style={{ color: 'var(--green)' }}>FULL-STACK + IoT</span>
        </motion.div>
      )}

      {/* Story tagline */}
      {bootDone && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ fontSize: '0.72rem', color: '#00b32c', letterSpacing: '2px', fontStyle: 'italic', opacity: 0.7 }}
        >
          "Every developer's story begins with a blinking cursor..."
        </motion.p>
      )}

      {/* Typewriter */}
      {bootDone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ fontSize: '0.9rem', color: '#00b32c', minHeight: '1.5rem', letterSpacing: '1px' }}
        >
          {typed}<span style={{ animation: 'blink 0.8s infinite', color: 'var(--green)' }}>█</span>
        </motion.div>
      )}

      {/* CTA buttons */}
      {bootDone && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1rem' }}
        >
          {[
            { label: './explore_repos', href: '#projects' },
            { label: './ping_me', href: '#contact', ghost: true },
          ].map(({ label, href, ghost }) => (
            <a
              key={label}
              href={href}
              style={{
                fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '2px',
                textTransform: 'uppercase', padding: '0.7rem 1.8rem',
                border: `1px solid ${ghost ? '#00b32c' : 'var(--green)'}`,
                background: 'transparent',
                color: ghost ? '#c8ffc8' : 'var(--green)',
                cursor: 'pointer', textDecoration: 'none',
                transition: 'all 0.25s',
                display: 'inline-block',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = ghost ? 'rgba(0,255,65,0.08)' : 'var(--green)';
                e.currentTarget.style.color = ghost ? 'var(--green)' : '#000';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,65,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = ghost ? '#c8ffc8' : 'var(--green)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {label}
            </a>
          ))}
        </motion.div>
      )}

      {/* Scroll hint */}
      {bootDone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '2rem', fontSize: '0.65rem', color: '#00b32c', letterSpacing: '3px' }}
        >
          [ SCROLL TO CONTINUE THE STORY ↓ ]
        </motion.div>
      )}
    </section>
  );
}

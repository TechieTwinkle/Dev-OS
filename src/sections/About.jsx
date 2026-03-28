import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const hardware = ['ESP32', 'Arduino', 'IoT Sensors', 'Actuators', 'Embedded Systems'];
const software = ['React.js', 'Node.js', 'Java', 'Python', 'YOLOv8', 'Computer Vision', 'Tailwind'];

const skills = [
  { name: 'React.js / Node.js',      pct: 88 },
  { name: 'Python',                   pct: 82 },
  { name: 'Arduino / ESP32',          pct: 85 },
  { name: 'Java',                     pct: 75 },
  { name: 'YOLOv8 / Computer Vision', pct: 78 },
  { name: 'IoT Systems Design',       pct: 72 },
];

function SkillBar({ name, pct, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: i * 0.1, duration: 0.5 }}
      style={{ marginBottom: '1.2rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.78rem', letterSpacing: '1px' }}>
        <span style={{ color: '#c8ffc8' }}>{name}</span>
        <span style={{ color: 'var(--green)' }}>{pct}%</span>
      </div>
      <div style={{
        height: '4px', background: 'rgba(0,255,65,0.1)',
        border: '1px solid rgba(0,255,65,0.2)', overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ delay: i * 0.1 + 0.2, duration: 1.2, ease: [0.16,1,0.3,1] }}
          style={{
            height: '100%', background: 'var(--green)',
            boxShadow: '0 0 10px rgba(0,255,65,0.5)',
          }}
        />
      </div>
    </motion.div>
  );
}

function Tag({ label }) {
  return (
    <span style={{
      fontSize: '0.7rem', padding: '0.25rem 0.65rem',
      border: '1px solid #00b32c', color: '#c8ffc8',
      letterSpacing: '1px', background: 'rgba(0,255,65,0.04)',
      cursor: 'default', transition: 'all 0.2s',
      fontFamily: 'var(--mono)',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(0,255,65,0.12)';
        e.currentTarget.style.borderColor = 'var(--green)';
        e.currentTarget.style.color = 'var(--green)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(0,255,65,0.04)';
        e.currentTarget.style.borderColor = '#00b32c';
        e.currentTarget.style.color = '#c8ffc8';
      }}
    >
      {label}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        minHeight: '100vh', position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '6rem 2rem', background: 'rgba(0,20,5,0.4)',
        fontFamily: 'var(--mono)',
      }}
    >
      <motion.h2
        className="sec-title"
        initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        CHAPTER_01: ORIGIN_STORY
      </motion.h2>

      <motion.p
        className="sec-subtitle"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{ marginBottom: '3rem' }}
      >
        "It started with a blinking cursor and a question: what can I build?"
      </motion.p>

      {/* Stack cards */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.5rem', maxWidth: '860px', width: '100%', marginBottom: '3.5rem',
      }}>
        {[
          { label: 'HARDWARE_STACK', items: hardware },
          { label: 'SOFTWARE_CORE',  items: software },
        ].map(({ label, items }, ci) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: ci * 0.15 + 0.3, duration: 0.6 }}
            style={{
              border: '1px solid #00b32c', padding: '1.8rem',
              background: 'rgba(0,40,10,0.3)', transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--green)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,65,0.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#00b32c';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '0.7rem', letterSpacing: '3px', color: 'var(--green)', marginBottom: '1rem' }}>
              {'> ' + label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {items.map(t => <Tag key={t} label={t} />)}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Skill bars */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        style={{ maxWidth: '700px', width: '100%' }}
      >
        <div style={{ fontSize: '0.7rem', letterSpacing: '3px', color: 'var(--green)', marginBottom: '1.5rem' }}>
          {'> SKILL_METRICS.json'}
        </div>
        {skills.map((s, i) => <SkillBar key={s.name} {...s} i={i} />)}
      </motion.div>
    </section>
  );
}

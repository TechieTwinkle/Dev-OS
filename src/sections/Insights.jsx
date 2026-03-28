import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const bugs = [
  { code: 'ERR_01', title: 'The Ghost Sensor',   fix: 'Implemented debounce logic to stop false IoT triggers.' },
  { code: 'ERR_02', title: 'State Deadlock',      fix: 'Shifted to Zustand for cleaner global state synchronization.' },
  { code: 'ERR_03', title: 'Memory Leak',         fix: 'Cleaned up useEffect subscriptions in the vision model.' },
];

export default function Insights() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="insights"
      ref={ref}
      style={{
        minHeight: '80vh', position: 'relative', zIndex: 1,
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
        CHAPTER_04: BUGS_SLAIN
      </motion.h2>

      <motion.p
        className="sec-subtitle"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
        style={{ marginBottom: '3.5rem' }}
      >
        "Every hero has battles. Here are mine, logged and fixed."
      </motion.p>

      <div style={{ maxWidth: '720px', width: '100%' }}>
        {bugs.map((b, i) => (
          <motion.div
            key={b.code}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.15 + 0.3, duration: 0.5 }}
            style={{
              borderLeft: '2px solid #00b32c', padding: '1.2rem 1.5rem',
              marginBottom: '2rem', background: 'rgba(0,40,10,0.2)',
              transition: 'border-color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--green)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#00b32c'}
          >
            <div style={{ fontSize: '0.65rem', letterSpacing: '3px', color: '#00b32c', marginBottom: '0.4rem' }}>
              {b.code}
            </div>
            <div style={{ fontSize: '1rem', color: '#c8ffc8', fontStyle: 'italic', marginBottom: '0.5rem', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
              {b.title}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#c8ffc8', opacity: 0.75, lineHeight: 1.6 }}>
              <span style={{ color: 'var(--green)' }}>&gt; FIX:</span> {b.fix}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

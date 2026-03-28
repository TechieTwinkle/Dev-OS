import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const cmds = {
  help: [
    { c: 'dim',   v: '// Available commands:' },
    { c: 'green', v: '  about      — load system profile' },
    { c: 'green', v: '  skills     — display skill matrix' },
    { c: 'green', v: '  repos      — list repositories' },
    { c: 'green', v: '  contact    — get contact info' },
    { c: 'green', v: '  whoami     — identify operator' },
    { c: 'green', v: '  matrix     — ???' },
    { c: 'green', v: '  clear      — clear terminal' },
  ],
  about: [
    { c: 'green', v: '> SYSTEM_ARCHITECT_PROFILE loaded' },
    { c: '',      v: '  Name    : Gauri Bansal' },
    { c: '',      v: '  Role    : Full-Stack Developer + IoT Engineer' },
    { c: '',      v: '  Stack   : React, Node, Python, YOLOv8, ESP32' },
    { c: '',      v: '  Status  : Online & Open to Opportunities' },
  ],
  skills: [
    { c: 'green', v: '> SKILL_METRICS.json:' },
    { c: '',      v: '  React/Node     [████████░░] 88%' },
    { c: '',      v: '  Python         [████████░░] 82%' },
    { c: '',      v: '  Arduino/ESP32  [████████░░] 85%' },
    { c: '',      v: '  Java           [███████░░░] 75%' },
    { c: '',      v: '  YOLOv8         [███████░░░] 78%' },
  ],
  repos: [
    { c: 'green', v: '> REPOS found: 3' },
    { c: '',      v: '  [1] IoT Smart Home      — Arduino/ESP32' },
    { c: '',      v: '  [2] Object Detection    — Python/YOLOv8' },
    { c: '',      v: '  [3] DevOS Portfolio     — React/Tailwind' },
  ],
  contact: [
    { c: 'green', v: '> CONNECTION_ENDPOINTS:' },
    { c: '',      v: '  Email    : gauribansal@example.com' },
    { c: '',      v: '  GitHub   : github.com/gauribansal' },
    { c: '',      v: '  LinkedIn : linkedin.com/in/gauribansal' },
  ],
  whoami: [{ c: 'green', v: '> guest — access level: READ_ONLY. Gauri is the SYSADMIN.' }],
  matrix: [{ c: 'green', v: '> Wake up, Neo... The Matrix has you.' }],
};

export default function Terminal() {
  const [lines, setLines]   = useState([{ c: 'dim', v: "// Type 'help' to see available commands..." }]);
  const [input, setInput]   = useState('');
  const outputRef           = useRef(null);
  const sectionRef          = useRef(null);
  const inView              = useInView(sectionRef, { once: true });

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [lines]);

  function handleKey(e) {
    if (e.key !== 'Enter') return;
    const val = input.trim().toLowerCase();
    setInput('');
    setLines(p => [...p, { c: 'green', v: '→ ' + val }]);
    if (val === 'clear') { setLines([]); return; }
    if (cmds[val]) {
      setLines(p => [...p, ...cmds[val]]);
    } else if (val) {
      setLines(p => [...p, { c: 'err', v: `  command not found: ${val}. type 'help'` }]);
    }
  }

  const colorMap = { green: 'var(--green)', dim: '#00b32c', err: '#ff4444', '': '#c8ffc8' };

  return (
    <section
      id="terminal"
      ref={sectionRef}
      style={{
        minHeight: '80vh', position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '6rem 2rem', fontFamily: 'var(--mono)',
      }}
    >
      <motion.h2
        className="sec-title"
        initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        CHAPTER_05: INTERACTIVE_TERMINAL
      </motion.h2>

      <motion.p
        className="sec-subtitle"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
        style={{ marginBottom: '3rem' }}
      >
        "The terminal never lies. Ask it anything."
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
        style={{
          maxWidth: '680px', width: '100%',
          background: '#0a0a0a', border: '1px solid #00b32c',
          boxShadow: '0 0 40px rgba(0,255,65,0.08)',
        }}
      >
        {/* Title bar */}
        <div style={{
          background: '#111', padding: '0.6rem 1rem',
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          borderBottom: '1px solid #003b0f',
        }}>
          {['#ff5f57','#ffbd2e','#28c840'].map(c => (
            <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
          ))}
          <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: '#00b32c', letterSpacing: '2px' }}>
            guest@gb-os: ~
          </span>
        </div>

        {/* Output */}
        <div
          ref={outputRef}
          style={{
            padding: '1.5rem', minHeight: '200px', maxHeight: '300px',
            overflowY: 'auto', fontSize: '0.82rem', lineHeight: 1.8,
          }}
        >
          {lines.map((l, i) => (
            <div key={i} style={{ color: colorMap[l.c] || '#c8ffc8' }}>{l.v}</div>
          ))}
        </div>

        {/* Input */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.6rem 1.5rem 1rem',
          borderTop: '1px solid rgba(0,255,65,0.1)',
        }}>
          <span style={{ color: 'var(--green)', fontSize: '0.82rem' }}>→</span>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              color: '#c8ffc8', fontFamily: 'var(--mono)', fontSize: '0.82rem',
              flex: 1, caretColor: 'var(--green)',
            }}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </motion.div>
    </section>
  );
}

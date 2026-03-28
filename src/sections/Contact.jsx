import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const links = [
  { icon: '[✉]', label: 'EMAIL',    val: 'bansalgauri08@gmail.com',      href: 'bansalgauri08@gmail.com' },
  { icon: '[GH]', label: 'GITHUB',  val: 'github.com/TechieTwinkle',        href: 'https://github.com/TechieTwinkle' },
  { icon: '[IN]', label: 'LINKEDIN',val: 'linkedin.com/in/gauri-bansal-cse2028',   href: 'www.linkedin.com/in/gauri-bansal-cse2028' },
//   { icon: '[CV]', label: 'RESUME',  val: 'download_resume.pdf',           href: '#' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="contact"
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
        CHAPTER_06: NEXT_CHAPTER
      </motion.h2>

      <motion.p
        className="sec-subtitle"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
        style={{ marginBottom: '3rem' }}
      >
        "The story continues... let's write the next part together."
      </motion.p>

      {/* Contact links */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1rem', maxWidth: '640px', width: '100%', marginBottom: '2.5rem',
      }}>
        {links.map((l, i) => (
          <motion.a
            key={l.label}
            href={l.href}
            target={l.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
            style={{
              border: '1px solid rgba(0,179,44,0.35)', padding: '1.2rem 1.5rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              cursor: 'pointer', textDecoration: 'none', color: 'inherit',
              transition: 'all 0.25s',
            }}
            whileHover={{ borderColor: 'var(--green)', backgroundColor: 'rgba(0,255,65,0.05)', boxShadow: '0 0 15px rgba(0,255,65,0.08)' }}
          >
            <div style={{ fontSize: '0.9rem', color: 'var(--green)', minWidth: 20, textAlign: 'center' }}>{l.icon}</div>
            <div>
              <div style={{ fontSize: '0.65rem', letterSpacing: '2px', color: '#00b32c' }}>{l.label}</div>
              <div style={{ fontSize: '0.8rem', color: '#c8ffc8', marginTop: 2 }}>{l.val}</div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Message form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{ maxWidth: '640px', width: '100%' }}
      >
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '1rem', marginBottom: '1rem',
        }}>
          {['NAME_INPUT', 'EMAIL_INPUT'].map((label, i) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.65rem', letterSpacing: '2px', color: '#00b32c' }}>{label}</label>
              <input
                type={i === 1 ? 'email' : 'text'}
                placeholder={i === 0 ? 'your name...' : 'your email...'}
                style={{
                  background: 'rgba(0,40,10,0.3)', border: '1px solid rgba(0,179,44,0.35)',
                  color: '#c8ffc8', fontFamily: 'var(--mono)', fontSize: '0.8rem',
                  padding: '0.7rem 1rem', outline: 'none',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--green)'; e.target.style.boxShadow = '0 0 10px rgba(0,255,65,0.1)'; }}
                onBlur={e  => { e.target.style.borderColor = 'rgba(0,179,44,0.35)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.65rem', letterSpacing: '2px', color: '#00b32c' }}>MESSAGE_PAYLOAD</label>
          <textarea
            placeholder="write your message..."
            rows={4}
            style={{
              background: 'rgba(0,40,10,0.3)', border: '1px solid rgba(0,179,44,0.35)',
              color: '#c8ffc8', fontFamily: 'var(--mono)', fontSize: '0.8rem',
              padding: '0.7rem 1rem', outline: 'none', resize: 'none',
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--green)'; e.target.style.boxShadow = '0 0 10px rgba(0,255,65,0.1)'; }}
            onBlur={e  => { e.target.style.borderColor = 'rgba(0,179,44,0.35)'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <button
          style={{
            fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '3px',
            textTransform: 'uppercase', padding: '0.8rem 2.5rem',
            border: '1px solid var(--green)', background: 'transparent',
            color: 'var(--green)', cursor: 'pointer', transition: 'all 0.25s',
          }}
          onMouseEnter={e => { e.target.style.background = 'var(--green)'; e.target.style.color = '#000'; e.target.style.boxShadow = '0 0 20px rgba(0,255,65,0.3)'; }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--green)'; e.target.style.boxShadow = 'none'; }}
        >
          ./send_message
        </button>
      </motion.div>
    </section>
  );
}

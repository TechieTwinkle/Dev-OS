export default function Nav() {
  const links = ['about','projects','insights','terminal','contact'];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.85)',
      borderBottom: '1px solid #00b32c',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0.75rem 2.5rem',
      backdropFilter: 'blur(4px)',
      fontFamily: 'var(--mono)',
    }}>
      <span style={{
        fontFamily: 'var(--title)', fontSize: '1rem',
        color: 'var(--green)', letterSpacing: '2px',
        textShadow: '0 0 10px var(--green)',
      }}>
        GB_OS
      </span>

      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
        {links.map(l => (
          <li key={l}>
            <a
              href={`#${l}`}
              style={{
                color: '#c8ffc8', textDecoration: 'none',
                fontSize: '0.7rem', letterSpacing: '2px',
                textTransform: 'uppercase', transition: 'color 0.2s',
              }}
              onMouseEnter={e => {
                e.target.style.color = 'var(--green)';
                e.target.style.textShadow = '0 0 8px var(--green)';
              }}
              onMouseLeave={e => {
                e.target.style.color = '#c8ffc8';
                e.target.style.textShadow = 'none';
              }}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

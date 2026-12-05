/** Shared SVG symbols, rendered once in the layout and referenced with <use href="#id" />. */
export function IconSprite() {
  const petals = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="flower" viewBox="0 0 100 100">
        <g fill="currentColor">
          {petals.map((r) => (
            <ellipse key={r} cx="50" cy="23" rx="10.5" ry="22" transform={r ? `rotate(${r} 50 50)` : undefined} />
          ))}
          <circle cx="50" cy="50" r="17" />
        </g>
      </symbol>
      <symbol id="bag" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8" />
      </symbol>
      <symbol id="menu" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 8h16M4 16h10" />
      </symbol>
      <symbol id="x" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
      </symbol>
      <symbol id="ig" viewBox="0 0 24 24">
        <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
        </g>
      </symbol>
    </svg>
  );
}

export function Icon({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" className={className} style={style}>
      <use href={`#${id}`} />
    </svg>
  );
}

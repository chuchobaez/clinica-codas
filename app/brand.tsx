export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Clínica Codas, inicio">
      <span className="mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
        </svg>
      </span>
      <span><small>CLÍNICA</small>codas<span className="dot">.</span></span>
    </a>
  );
}

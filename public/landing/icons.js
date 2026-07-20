const ArrowUpRight = ({ className = "h-6 w-6" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7" /><path d="M7 7h10v10" />
  </svg>
);
const Play = ({ className = "h-6 w-6" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 28 28" aria-hidden="true" className="h-7 w-7 text-white" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="14" cy="14" r="10" /><path d="M14 8v6l4 2" />
  </svg>
);
const GlobeIcon = () => (
  <svg viewBox="0 0 28 28" aria-hidden="true" className="h-7 w-7 text-white" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="14" cy="14" r="10" /><path d="M4 14h20M14 4c3 3 4.3 6.3 4.3 10S17 21 14 24c-3-3-4.3-6.3-4.3-10S11 7 14 4Z" />
  </svg>
);
const MaterialIcon = ({ path }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 text-white" fill="currentColor"><path d={path} /></svg>
);
window.ArrowUpRight = ArrowUpRight;
window.Play = Play;
window.ClockIcon = ClockIcon;
window.GlobeIcon = GlobeIcon;
window.MaterialIcon = MaterialIcon;

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#" className="brand" aria-label="Draftly home">
          Draft<span className="brand-mark">ly</span>
        </a>
        <a href="#waitlist" className="button button-pulse">
          Join Waitlist
        </a>
      </div>
    </header>
  );
}

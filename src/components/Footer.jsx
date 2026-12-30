import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <Link to="/" className="footer-logo">
          Ani<span>Verse</span>
        </Link>

        <p>Enter Your Anime Universe.</p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/anime">Anime</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/watchlist">Watchlist</Link>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} AniVerse.
            All rights reserved.
          </p>

          <p>Movie and TV data powered by TMDB.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
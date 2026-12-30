import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  Search,
  Bookmark,
  Compass,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();

    const value = query.trim();

    if (!value) return;

    navigate(`/search?q=${encodeURIComponent(value)}`);
    closeMenu();
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          Ani<span>Verse</span>
        </NavLink>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/anime" onClick={closeMenu}>
            Anime
          </NavLink>

          <NavLink to="/movies" onClick={closeMenu}>
            Movies
          </NavLink>

          <NavLink to="/watchlist" onClick={closeMenu}>
            <Bookmark size={15} />
            Watchlist
          </NavLink>

        </nav>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search anime or movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search anime or movies"
          />

          <button type="submit" aria-label="Search">
            <Search size={19} />
          </button>
        </form>

        <NavLink
          to="/anime"
          className="navbar-explore"
          onClick={closeMenu}
        >
          <Compass size={17} />
          Explore
        </NavLink>

      </div>
    </header>
  );
}

export default Navbar;
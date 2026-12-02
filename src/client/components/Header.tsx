import { Link, NavLink } from "react-router";
import { SearchForm } from "./SearchForm";
import { SizeChip } from "./SizeChip";
import s from "./Header.module.css";

export function Header() {
  return (
    <header className={s.header}>
      <div className={`container ${s.inner}`}>
        <Link to="/" className={s.wordmark}>
          Footprint
        </Link>

        <nav className={s.nav} aria-label="Main">
          <NavLink to="/catalog">Catalog</NavLink>
          <NavLink to="/issues">Issues</NavLink>
          <NavLink to="/stores">Stores</NavLink>
          <NavLink to="/search" className={s.searchLink}>
            Search
          </NavLink>
        </nav>

        <SearchForm id="header-search" className={s.search} />
        <SizeChip />
      </div>
    </header>
  );
}

import { NavLink } from "react-router";
import s from "./TabBar.module.css";

/** Phone navigation, within thumb reach. Hidden from 768px. */
export function TabBar() {
  return (
    <nav className={s.bar} aria-label="Main">
      <NavLink to="/catalog">Catalog</NavLink>
      <NavLink to="/search">Search</NavLink>
      <NavLink to="/issues">Issues</NavLink>
      <NavLink to="/stores">Stores</NavLink>
    </nav>
  );
}

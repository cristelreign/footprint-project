import { Link } from "react-router";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.inner}`}>
        <p className={s.notice}>
          Independent project. Not affiliated with or endorsed by Nike, Inc.
        </p>
        <nav className={s.links} aria-label="Footer">
          <Link to="/about">About &amp; data notice</Link>
          <Link to="/admin" className={s.admin}>
            Admin sign-in
          </Link>
        </nav>
        <p className={s.meta}>Footprint · Central Luzon · Build 0.1</p>
      </div>
    </footer>
  );
}

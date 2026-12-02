import { Link } from "react-router";
import s from "./About.module.css";

export function NotFound() {
  return (
    <div className={`container ${s.page}`}>
      <title>Page not found · Footprint</title>
      <meta name="robots" content="noindex" />
      <h1 className="display">Page not found</h1>
      <div className={s.body}>
        <p>
          There&rsquo;s no page at this address. <Link to="/">Go to the homepage</Link> or{" "}
          <Link to="/catalog">browse the catalog</Link>.
        </p>
      </div>
    </div>
  );
}

import { Form, useLocation, useSearchParams } from "react-router";
import s from "./SearchForm.module.css";

interface SearchFormProps {
  id: string;
  variant?: "compact" | "large";
  className?: string;
  autoFocus?: boolean;
}

/** GET form to /search?q=…, so a search is just a link that can be shared. */
export function SearchForm({ id, variant = "compact", className, autoFocus }: SearchFormProps) {
  const location = useLocation();
  const [params] = useSearchParams();
  const query = location.pathname === "/search" ? (params.get("q") ?? "") : "";

  return (
    <Form
      method="get"
      action="/search"
      role="search"
      className={[s.form, s[variant], className].filter(Boolean).join(" ")}
    >
      <label htmlFor={id} className="visually-hidden">
        Search shoes
      </label>
      <input
        key={query}
        id={id}
        name="q"
        type="search"
        defaultValue={query}
        placeholder={variant === "large" ? "Shoe name or style code" : "Search shoes"}
        autoComplete="off"
        enterKeyHint="search"
        autoFocus={autoFocus}
        className={s.input}
      />
      <button type="submit" className={variant === "large" ? s.submit : "visually-hidden"}>
        Search
      </button>
    </Form>
  );
}

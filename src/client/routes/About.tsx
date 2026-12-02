import { Link } from "react-router";
import s from "./About.module.css";

export function About() {
  return (
    <article className={`container ${s.page}`}>
      <title>About &amp; data notice · Footprint</title>
      <h1 className="display">About &amp; data notice</h1>

      <div className={s.body}>
        <section>
          <h2>What Footprint is</h2>
          <p>
            Footprint is an independent, editorial-style guide to Nike footwear in Central Luzon
            (Region III). It answers one question: which Nike store in the region might have
            this shoe in my size, before I drive there?
          </p>
        </section>

        <section>
          <h2>Not affiliated with Nike</h2>
          <p>
            Independent project. Not affiliated with or endorsed by Nike, Inc. Product names are
            used only to describe the shoes they refer to. Footprint does not sell anything and
            has no checkout, reservations or payments.
          </p>
        </section>

        <section>
          <h2>About the stock data</h2>
          <p>
            Footprint has no access to Nike&rsquo;s live inventory. Stock levels on this site are
            demonstration data that show how the service would work if a store kept them
            updated. Every availability result shows when it was last updated and gives the
            store&rsquo;s phone number, so you can call to confirm before you travel.
          </p>
        </section>

        <section>
          <h2>About the store data</h2>
          <p>
            Store names, addresses, phone numbers and opening hours come from Nike&rsquo;s official
            Philippine store directory and are entered by hand. Each store will show the date
            its details were last checked. Details that couldn&rsquo;t be confirmed are left
            blank rather than guessed.
          </p>
        </section>

        <section>
          <h2>Credits</h2>
          <p>
            Typefaces: Archivo by Omnibus-Type and IBM Plex Mono by IBM, both under the SIL Open
            Font License.
          </p>
        </section>

        <p>
          <Link to="/">Back to the homepage</Link>
        </p>
      </div>
    </article>
  );
}

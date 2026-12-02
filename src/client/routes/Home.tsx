import { LabelBlock } from "../components/LabelBlock";
import { SearchForm } from "../components/SearchForm";
import { useSizeSheet } from "../components/SizeSheet";
import { formatSize, useYourSize } from "../lib/your-size";
import s from "./Home.module.css";

export function Home() {
  const size = useYourSize();
  const { open } = useSizeSheet();

  return (
    <>
      <title>Footprint · Nike stores in Central Luzon, by your size</title>

      <section className={s.searchBand} aria-label="Search">
        <div className={`container ${s.searchRow}`}>
          <SearchForm id="home-search" variant="large" className={s.search} />
          <button type="button" className={s.sizeButton} onClick={open} aria-haspopup="dialog">
            {size ? (
              <>
                <span className={s.sizeKey}>Size</span>
                <span className="mono">{formatSize(size)}</span>
              </>
            ) : (
              "Set your size"
            )}
          </button>
        </div>
      </section>

      <section className={`container ${s.hero}`}>
        <div className={s.copy}>
          <h1 className={s.headline}>Know before you go.</h1>
          <p className={s.dek}>
            An independent guide to Nike footwear in Central Luzon. Pick a shoe and your size,
            and see which of the region&rsquo;s Nike stores may have it before you make the drive.
          </p>
        </div>

        <div className={s.side}>
          <LabelBlock
            title="Footprint · build 0.1"
            rows={[
              { term: "Region", value: "III · Central Luzon" },
              { term: "Stores", value: "3 verified · all in Pampanga" },
              { term: "Status", value: "Step 01 of 12: page frame" },
              { term: "Next", value: "Database and demo stock" },
            ]}
          />
          <p className={s.note}>
            The catalog, store availability and Issues are being built. Stock shown here will be
            demonstration data, so every result will say to call the store to confirm.
          </p>
        </div>
      </section>
    </>
  );
}

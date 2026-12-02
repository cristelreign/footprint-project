import { formatSize, useYourSize } from "../lib/your-size";
import { useSizeSheet } from "./SizeSheet";
import s from "./SizeChip.module.css";

/** Always-visible "Your size" control in the header. */
export function SizeChip() {
  const size = useYourSize();
  const { open } = useSizeSheet();

  return (
    <button
      type="button"
      className={s.chip}
      data-set={size ? "true" : "false"}
      onClick={open}
      aria-haspopup="dialog"
    >
      {size ? (
        <>
          <span className={s.key}>Your size</span>
          <span className={s.value}>{formatSize(size)}</span>
          <span className="visually-hidden">, change</span>
        </>
      ) : (
        <span>Set your size</span>
      )}
    </button>
  );
}

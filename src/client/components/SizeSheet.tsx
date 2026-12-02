import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  SIZE_LABELS,
  SIZE_SYSTEMS,
  formatSize,
  setYourSize,
  useYourSize,
  type SizeSystem,
} from "../lib/your-size";
import s from "./SizeSheet.module.css";

interface SizeSheetApi {
  open: () => void;
}

const SizeSheetContext = createContext<SizeSheetApi>({ open: () => {} });

export function useSizeSheet(): SizeSheetApi {
  return useContext(SizeSheetContext);
}

/** Provides one shared size picker that any "Your size" control can open. */
export function SizeSheetProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openCount, setOpenCount] = useState(0);

  const open = useCallback(() => {
    // Remounting the sheet makes it start on the saved size chart each time.
    setOpenCount((n) => n + 1);
  }, []);

  const api = useMemo(() => ({ open }), [open]);

  return (
    <SizeSheetContext.Provider value={api}>
      {children}
      {openCount > 0 ? <SizeSheet key={openCount} dialogRef={dialogRef} /> : null}
    </SizeSheetContext.Provider>
  );
}

function SizeSheet({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement | null> }) {
  const current = useYourSize();
  const [system, setSystem] = useState<SizeSystem>(current?.system ?? "US_M");

  // Open once, when this sheet mounts (the provider mounts a fresh one per open).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, [dialogRef]);

  const close = () => dialogRef.current?.close();

  const choose = (label: string) => {
    setYourSize({ system, label });
    close();
  };

  return (
    <dialog
      ref={dialogRef}
      className={s.sheet}
      aria-labelledby="size-sheet-title"
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> itself.
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className={s.body}>
        <div className={s.head}>
          <h2 id="size-sheet-title" className={s.title}>
            Your size
          </h2>
          <button type="button" className={s.close} onClick={close}>
            Close
          </button>
        </div>

        <div className={s.systems} role="group" aria-label="Size chart">
          {SIZE_SYSTEMS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={s.system}
              aria-pressed={system === option.id}
              onClick={() => setSystem(option.id)}
            >
              US {option.name}
            </button>
          ))}
        </div>

        <ul
          className={s.grid}
          aria-label={`US ${SIZE_SYSTEMS.find((o) => o.id === system)?.name} sizes`}
        >
          {SIZE_LABELS[system].map((label) => {
            const selected = current?.system === system && current.label === label;
            return (
              <li key={label}>
                <button
                  type="button"
                  className={s.size}
                  aria-pressed={selected}
                  onClick={() => choose(label)}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className={s.foot}>
          <p className={s.note}>
            {current ? (
              <>
                Saved: <span className="mono">{formatSize(current)}</span>.{" "}
              </>
            ) : null}
            Remembered on this device only. No account needed.
          </p>
          {current ? (
            <button
              type="button"
              className={s.clear}
              onClick={() => {
                setYourSize(null);
                close();
              }}
            >
              Clear size
            </button>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

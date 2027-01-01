import { useEffect, useRef, type ReactNode } from "react";
import { button, lime, privateText, quiet } from "./styles";

/** Asks before something is lost. Shown for as long as it's rendered. */
export function ConfirmDialog(props: {
  title: ReactNode;
  children: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="confirm-title"
      onCancel={(event) => {
        event.preventDefault();
        props.onClose();
      }}
      onClick={(event) => {
        // The dialog itself is only hit outside its content.
        if (event.target === event.currentTarget) props.onClose();
      }}
      className="m-auto w-[min(440px,calc(100%-32px))] rounded-[22px] border border-white/12 bg-linear-to-b from-panel-raised to-panel text-pale shadow-[0_40px_90px_-30px_rgba(0,0,0,.9),0_0_80px_-40px_rgba(71,224,123,.5)] backdrop:bg-[rgba(2,8,4,.62)] backdrop:backdrop-blur-[6px]"
    >
      <div className="p-7">
        <h2
          id="confirm-title"
          className={`${privateText} mb-1.5 font-serif text-[30px] leading-tight tracking-[-.015em] wrap-anywhere`}
        >
          {props.title}
        </h2>
        <p className="mb-6 text-[14px] text-pale-muted">{props.children}</p>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus onClick={props.onClose} className={`${button} ${quiet}`}>
            Cancel
          </button>
          <button type="button" onClick={props.onConfirm} className={`${button} ${lime}`}>
            {props.confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}

import { useCallback, useEffect, useState } from "react";
import { NOTES } from "../data/notes";
import { ENGINES } from "../data/engines";
import { LoveBurst } from "./LoveBurst";

const seenKey = (who: string) => `zub-love-note:${who}`;

function seen(who: string): boolean {
  try {
    return !!localStorage.getItem(seenKey(who));
  } catch {
    return true;
  }
}

function markSeen(who: string) {
  try {
    localStorage.setItem(seenKey(who), "1");
  } catch {
    return;
  }
}

export function LoveNote({ who }: { who: "feli" | "aera" }) {
  const note = NOTES[who];
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    if (seen(who)) return;
    let wait = 0;
    const id = window.setInterval(() => {
      if (document.documentElement.classList.contains("fx-booting")) return;
      window.clearInterval(id);
      wait = window.setTimeout(() => setShow(true), 1600);
    }, 250);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(wait);
    };
  }, [who]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("th-tip-on", (show && !leaving) || !!reply);
    return () => root.classList.remove("th-tip-on");
  }, [show, leaving, reply]);

  const endBurst = useCallback(() => setReply(null), []);

  const close = (after?: () => void) => {
    markSeen(who);
    setLeaving(true);
    window.setTimeout(() => {
      setShow(false);
      after?.();
    }, 350);
  };

  return (
    <>
      {show && (
        <div
          className={`th-tip th-love${leaving ? " out" : ""}`}
          role="dialog"
          aria-label={`A note for ${who}`}
        >
          <button
            className="th-tip-x"
            onClick={() => close()}
            aria-label="Close"
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <p className="th-tip-kicker mono">{note.kicker}</p>
          <p className="th-tip-title">{note.title}</p>
          <p className="th-tip-body">{note.body}</p>
          <form
            className="th-love-form"
            onSubmit={(e) => {
              e.preventDefault();
              const said = text.trim();
              if (!said) return;
              close(() => setReply(`"${said}"`));
            }}
          >
            <label className="th-love-q" htmlFor="th-love-input">
              {note.prompt}
            </label>
            <div className="th-love-row">
              <input
                id="th-love-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={note.placeholder}
                maxLength={120}
                autoComplete="off"
              />
              <button type="submit" disabled={!text.trim()} aria-label="Send">
                <i className="fa-solid fa-heart" />
              </button>
            </div>
          </form>
        </div>
      )}
      {reply && (
        <LoveBurst
          big={note.big}
          small={reply}
          shapes={ENGINES[who].shapes ?? []}
          onDone={endBurst}
        />
      )}
    </>
  );
}

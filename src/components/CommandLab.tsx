import { useState } from "react";
import { runCommand, type CommandResult } from "../utils/commandSimulator";

type CommandLabProps = {
  onComplete: () => void;
};

export function CommandLab({ onComplete }: CommandLabProps) {
  const [input, setInput] = useState("DIR");
  const [history, setHistory] = useState<CommandResult[]>([]);

  function submitCommand() {
    const result = runCommand(input);
    setHistory((items) => [result, ...items].slice(0, 6));

    if (result.kind === "success") {
      onComplete();
    }
  }

  return (
    <section className="command-lab">
      <div className="command-row">
        <input
          aria-label="Command input"
          className="command-input"
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              submitCommand();
            }
          }}
          value={input}
        />
        <button className="primary-button" onClick={submitCommand} type="button">
          Run
        </button>
      </div>
      <div aria-live="polite" className="terminal-output">
        {history.length === 0 ? (
          <p>Try DIR, VER, DATE, ls, pwd, or cp.</p>
        ) : (
          history.map((item, index) => (
            <article className={item.kind} key={`${item.command}-${index}`}>
              <strong>&gt; {item.command}</strong>
              <pre>{item.output}</pre>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

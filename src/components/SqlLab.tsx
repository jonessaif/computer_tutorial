/// <reference types="vite/client" />

import { useState } from "react";
import initSqlJs, { type Database } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

type QueryResult = {
  columns: string[];
  values: unknown[][];
};

const seedSql = `
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  course TEXT NOT NULL
);

INSERT INTO students (name, course) VALUES
  ('Asha', 'DBMS'),
  ('Ravi', 'Networking'),
  ('Meena', 'Operating Systems');
`;

const starterQuery = "SELECT * FROM students;";

type SqlLabProps = {
  onComplete: () => void;
};

export function SqlLab({ onComplete }: SqlLabProps) {
  const [query, setQuery] = useState(starterQuery);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [message, setMessage] = useState("Run the starter query to see sample rows.");
  const [isRunning, setIsRunning] = useState(false);

  async function createDatabase(): Promise<Database> {
    const SQL = await initSqlJs({ locateFile: () => wasmUrl });
    const db = new SQL.Database();
    db.run(seedSql);
    return db;
  }

  async function runQuery() {
    setIsRunning(true);
    let db: Database | null = null;

    try {
      db = await createDatabase();
      const results = db.exec(query);
      const first = results[0];

      setResult(
        first
          ? { columns: first.columns, values: first.values }
          : { columns: ["Result"], values: [["Command completed."]] }
      );
      setMessage("SQL ran successfully.");
      onComplete();
    } catch (error) {
      setResult(null);
      setMessage(error instanceof Error ? error.message : "The SQL command could not run.");
    } finally {
      db?.close();
      setIsRunning(false);
    }
  }

  function resetQuery() {
    setQuery(starterQuery);
    setResult(null);
    setMessage("Starter query restored.");
  }

  return (
    <section className="sql-lab">
      <textarea
        aria-label="SQL editor"
        onChange={(event) => setQuery(event.target.value)}
        rows={7}
        value={query}
      />
      <div className="button-row">
        <button className="primary-button" disabled={isRunning} onClick={runQuery} type="button">
          {isRunning ? "Running..." : "Run SQL"}
        </button>
        <button className="secondary-button" onClick={resetQuery} type="button">
          Reset
        </button>
      </div>
      <p className="lab-message" role="status">
        {message}
      </p>
      {result && (
        <div className="result-table">
          <table>
            <thead>
              <tr>
                {result.columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.values.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((value, cellIndex) => (
                    <td key={cellIndex}>{String(value)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/// <reference types="vite/client" />

import { useEffect, useRef, useState } from "react";
import initSqlJs, { type Database } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

type QueryResult = {
  columns: string[];
  values: unknown[][];
};

type SqlModule = {
  Database: new () => Database;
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

let sqlModulePromise: Promise<SqlModule> | null = null;

function loadSqlModule(): Promise<SqlModule> {
  sqlModulePromise ??= initSqlJs({ locateFile: () => wasmUrl });
  return sqlModulePromise;
}

async function createSeededDatabase(): Promise<Database> {
  const SQL = await loadSqlModule();
  const db = new SQL.Database();
  db.run(seedSql);
  return db;
}

type SqlLabProps = {
  onComplete: () => void;
};

export function SqlLab({ onComplete }: SqlLabProps) {
  const [query, setQuery] = useState(starterQuery);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [message, setMessage] = useState("Run the starter query to see sample rows.");
  const [isRunning, setIsRunning] = useState(false);
  const dbRef = useRef<Database | null>(null);
  const isMountedRef = useRef(true);
  const generationRef = useRef(0);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      generationRef.current += 1;
      dbRef.current?.close();
      dbRef.current = null;
    };
  }, []);

  async function getDatabase(runGeneration: number): Promise<Database | null> {
    if (dbRef.current) {
      return dbRef.current;
    }

    const db = await createSeededDatabase();
    if (!isMountedRef.current || generationRef.current !== runGeneration) {
      db.close();
      return null;
    }

    dbRef.current = db;
    return db;
  }

  async function runQuery() {
    setIsRunning(true);
    const runGeneration = generationRef.current;

    try {
      const db = await getDatabase(runGeneration);
      if (!db || generationRef.current !== runGeneration) {
        return;
      }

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
      if (generationRef.current === runGeneration) {
        setResult(null);
        setMessage(error instanceof Error ? error.message : "The SQL command could not run.");
      }
    } finally {
      if (isMountedRef.current && generationRef.current === runGeneration) {
        setIsRunning(false);
      }
    }
  }

  function resetQuery() {
    generationRef.current += 1;
    setQuery(starterQuery);
    setResult(null);
    setIsRunning(false);
    dbRef.current?.close();
    dbRef.current = null;
    setMessage("Starter query and sample database restored.");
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
                {result.columns.map((column, columnIndex) => (
                  <th key={`${column}-${columnIndex}`}>{column}</th>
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

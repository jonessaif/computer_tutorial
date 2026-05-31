import { useEffect, useRef, useState } from "react";

type QueryResult = {
  columns: string[];
  values: unknown[][];
};

type SqlExecResult = {
  columns: string[];
  values: unknown[][];
};

type SqlDatabase = {
  close: () => void;
  exec: (sql: string) => SqlExecResult[];
  run: (sql: string) => unknown;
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

class LearningSqlDatabase implements SqlDatabase {
  private rows: Array<[number, string, string]> = [];

  close() {}

  run(sql: string) {
    this.applyStatements(sql);
  }

  exec(sql: string): SqlExecResult[] {
    return this.applyStatements(sql);
  }

  private applyStatements(sql: string): SqlExecResult[] {
    const normalized = sql.trim().replace(/;$/, "").trim();

    if (!normalized) {
      return [];
    }

    if (/CREATE\s+TABLE\s+students/i.test(sql)) {
      this.rows = [];
    }

    const insertedRows = [...sql.matchAll(/\('([^']+)'\s*,\s*'([^']+)'\)/g)];
    if (insertedRows.length > 0) {
      insertedRows.forEach(([, name, course]) => {
        this.rows.push([this.rows.length + 1, name, course]);
      });
      return [];
    }

    const selectMatch = normalized.match(
      /^SELECT\s+\*\s+FROM\s+students(?:\s+WHERE\s+(id|name|course)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\d+)))?$/i
    );

    if (selectMatch) {
      const [, column, doubleQuotedValue, singleQuotedValue, numericValue] = selectMatch;
      const value = doubleQuotedValue ?? singleQuotedValue ?? numericValue;
      const columnIndexes = { id: 0, name: 1, course: 2 } as const;
      const columnKey = column?.toLowerCase() as keyof typeof columnIndexes | undefined;
      const values = column
        ? this.rows.filter((row) => String(row[columnIndexes[columnKey!]]) === value)
        : this.rows;

      return [{ columns: ["id", "name", "course"], values }];
    }

    if (/^SELECT\s+FROM\b/i.test(normalized)) {
      throw new Error("near FROM: syntax error");
    }

    if (/^(CREATE|ALTER|DROP|UPDATE|DELETE)\b/i.test(normalized)) {
      throw new Error(
        "This learning lab explains DDL and DML, but only runs SELECT * FROM students with optional WHERE filters and simple INSERT examples."
      );
    }

    throw new Error(
      "This learning lab supports SELECT * FROM students, optional WHERE filters on id/name/course, and simple INSERT examples."
    );
  }
}

function createSeededDatabase(): SqlDatabase {
  const db = new LearningSqlDatabase();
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
  const dbRef = useRef<SqlDatabase | null>(null);

  useEffect(() => {
    return () => {
      dbRef.current?.close();
      dbRef.current = null;
    };
  }, []);

  function getDatabase(): SqlDatabase {
    if (dbRef.current) {
      return dbRef.current;
    }

    const db = createSeededDatabase();
    dbRef.current = db;
    return db;
  }

  function runQuery() {
    setIsRunning(true);

    try {
      const db = getDatabase();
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
      setIsRunning(false);
    }
  }

  function resetQuery() {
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

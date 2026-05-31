import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const sqlMock = vi.hoisted(() => {
  type StudentRow = [number, string, string];
  type SqlModule = { Database: typeof MockDatabase };

  const createdDatabases: MockDatabase[] = [];
  const initSqlJs = vi.fn();
  let moduleValue: SqlModule;

  class MockDatabase {
    rows: StudentRow[] = [];
    close = vi.fn();

    constructor() {
      createdDatabases.push(this);
    }

    run(sql: string) {
      if (sql.includes("CREATE TABLE students")) {
        this.rows = [
          [1, "Asha", "DBMS"],
          [2, "Ravi", "Networking"],
          [3, "Meena", "Operating Systems"]
        ];
      }
    }

    exec(sql: string) {
      const normalized = sql.trim();

      if (normalized === "BAD SQL") {
        throw new Error("near BAD: syntax error");
      }

      if (/^INSERT INTO students/i.test(normalized)) {
        this.rows.push([this.rows.length + 1, "Nila", "DBMS"]);
        return [];
      }

      if (/^SELECT \* FROM students/i.test(normalized)) {
        return [{ columns: ["id", "name", "course"], values: this.rows }];
      }

      return [];
    }
  }

  moduleValue = { Database: MockDatabase };
  initSqlJs.mockResolvedValue(moduleValue);

  return {
    createdDatabases,
    initSqlJs,
    moduleValue,
    reset() {
      createdDatabases.length = 0;
      initSqlJs.mockClear();
      initSqlJs.mockResolvedValue(moduleValue);
    },
    useDeferredInit() {
      let resolveInit!: (module: SqlModule) => void;
      initSqlJs.mockReturnValueOnce(
        new Promise<SqlModule>((resolve) => {
          resolveInit = resolve;
        })
      );
      return {
        resolve() {
          resolveInit(moduleValue);
        }
      };
    }
  };
});

vi.mock("sql.js", () => ({
  default: sqlMock.initSqlJs
}));

vi.mock("sql.js/dist/sql-wasm.wasm?url", () => ({
  default: "mock-sql-wasm.wasm"
}));

let SqlLab: typeof import("./SqlLab").SqlLab;

describe("SqlLab", () => {
  beforeEach(async () => {
    vi.resetModules();
    sqlMock.reset();
    ({ SqlLab } = await import("./SqlLab"));
  });

  it("persists database changes between successful runs and caches sql.js initialization", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "INSERT INTO students (name, course) VALUES ('Nila', 'DBMS');" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(await screen.findByText("Command completed.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "SELECT * FROM students;" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(await screen.findByText("Nila")).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledTimes(2);
    expect(sqlMock.initSqlJs).toHaveBeenCalledTimes(1);
    expect(sqlMock.createdDatabases).toHaveLength(1);
  });

  it("shows readable SQL errors without completing practice", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "BAD SQL" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(await screen.findByRole("status")).toHaveTextContent("near BAD: syntax error");
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("resets the editor and database back to seed data", async () => {
    render(<SqlLab onComplete={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "INSERT INTO students (name, course) VALUES ('Nila', 'DBMS');" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "SELECT * FROM students;" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));
    expect(await screen.findByText("Nila")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByLabelText("SQL editor")).toHaveValue("SELECT * FROM students;");
    expect(screen.getByRole("status")).toHaveTextContent("Starter query and sample database restored.");

    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    await waitFor(() => expect(screen.queryByText("Nila")).not.toBeInTheDocument());
    expect(screen.getByText("Asha")).toBeInTheDocument();
  });

  it("closes the live database on unmount", async () => {
    const { unmount } = render(<SqlLab onComplete={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));
    await screen.findByText("Asha");

    expect(sqlMock.createdDatabases[0].close).not.toHaveBeenCalled();

    unmount();

    expect(sqlMock.createdDatabases[0].close).toHaveBeenCalledTimes(1);
  });

  it("ignores a pending first run after reset invalidates it", async () => {
    const deferredInit = sqlMock.useDeferredInit();
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByRole("status")).toHaveTextContent("Starter query and sample database restored.");

    deferredInit.resolve();

    await waitFor(() => expect(screen.getByRole("button", { name: "Run SQL" })).toBeEnabled());

    expect(screen.getByRole("status")).toHaveTextContent("Starter query and sample database restored.");
    expect(screen.queryByText("Asha")).not.toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();
    expect(sqlMock.createdDatabases[0].close).toHaveBeenCalledTimes(1);
  });
});

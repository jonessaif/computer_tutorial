import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SqlLab } from "./SqlLab";

describe("SqlLab", () => {
  it("runs the starter query against the sample student database", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.getByText("Asha")).toBeInTheDocument();
    expect(screen.getByText("Ravi")).toBeInTheDocument();
    expect(screen.getByText("Meena")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("SQL ran successfully.");
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("filters students with a simple WHERE name condition", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: 'SELECT * FROM students where name = "Asha";' }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.getByText("Asha")).toBeInTheDocument();
    expect(screen.queryByText("Ravi")).not.toBeInTheDocument();
    expect(screen.queryByText("Meena")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("SQL ran successfully.");
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("persists inserted rows between successful runs", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "INSERT INTO students (name, course) VALUES ('Nila', 'DBMS');" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.getByText("Command completed.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "SELECT * FROM students;" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.getByText("Nila")).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it("shows readable SQL errors without completing practice", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "SELECT FROM;" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.getByRole("status")).toHaveTextContent("near FROM: syntax error");
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("does not claim unsupported DDL and DML commands were executed", async () => {
    const onComplete = vi.fn();
    render(<SqlLab onComplete={onComplete} />);

    fireEvent.change(screen.getByLabelText("SQL editor"), {
      target: { value: "DELETE FROM students;" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.getByRole("status")).toHaveTextContent("only runs SELECT");
    expect(screen.queryByText("Command completed.")).not.toBeInTheDocument();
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
    expect(screen.getByText("Nila")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByLabelText("SQL editor")).toHaveValue("SELECT * FROM students;");
    expect(screen.getByRole("status")).toHaveTextContent("Starter query and sample database restored.");

    await userEvent.click(screen.getByRole("button", { name: "Run SQL" }));

    expect(screen.queryByText("Nila")).not.toBeInTheDocument();
    expect(screen.getByText("Asha")).toBeInTheDocument();
  });
});

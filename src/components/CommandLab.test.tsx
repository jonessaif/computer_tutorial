import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CommandLab } from "./CommandLab";

describe("CommandLab", () => {
  it("runs safe simulated commands and completes only on success", async () => {
    const onComplete = vi.fn();
    render(<CommandLab onComplete={onComplete} />);

    expect(screen.getByText("Try DIR, VER, DATE, ls, pwd, or cp.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Command input"), {
      target: { value: "shutdown" }
    });
    await userEvent.click(screen.getByRole("button", { name: "Run" }));

    expect(screen.getByText("> shutdown")).toBeInTheDocument();
    expect(screen.getByText(/not available/i)).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Command input"), {
      target: { value: "pwd" }
    });
    fireEvent.keyDown(screen.getByLabelText("Command input"), { key: "Enter" });

    expect(screen.getByText("> pwd")).toBeInTheDocument();
    expect(screen.getByText("/home/student")).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

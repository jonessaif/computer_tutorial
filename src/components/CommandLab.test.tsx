import { createEvent, fireEvent, render, screen } from "@testing-library/react";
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

  it("lets students reuse history commands", async () => {
    const onComplete = vi.fn();
    render(<CommandLab onComplete={onComplete} />);

    await userEvent.clear(screen.getByLabelText("Command input"));
    await userEvent.type(screen.getByLabelText("Command input"), "DIR");
    await userEvent.click(screen.getByRole("button", { name: "Run" }));

    await userEvent.clear(screen.getByLabelText("Command input"));
    expect(screen.getByLabelText("Command input")).toHaveValue("");

    await userEvent.click(screen.getByRole("button", { name: "Reuse DIR" }));
    expect(screen.getByLabelText("Command input")).toHaveValue("DIR");
  });

  it("prevents default Enter behavior before running a command", () => {
    const onComplete = vi.fn();
    render(<CommandLab onComplete={onComplete} />);

    const input = screen.getByLabelText("Command input");
    const enterEvent = createEvent.keyDown(input, { key: "Enter" });

    fireEvent(input, enterEvent);

    expect(enterEvent.defaultPrevented).toBe(true);
    expect(screen.getByText("> DIR")).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

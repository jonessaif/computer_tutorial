import { describe, expect, it } from "vitest";
import { runCommand } from "./commandSimulator";

describe("runCommand", () => {
  it("returns educational output for known DOS commands", () => {
    expect(runCommand("DIR").output).toContain("STUDENTS");
    expect(runCommand("ver").output).toContain("MS-DOS");
  });

  it("returns educational output for known Linux commands", () => {
    expect(runCommand("pwd").output).toBe("/home/student");
    expect(runCommand("ls").output).toContain("notes.txt");
  });

  it("rejects unsupported commands safely", () => {
    expect(runCommand("shutdown").output).toContain("not available");
    expect(runCommand("shutdown").kind).toBe("error");
  });
});

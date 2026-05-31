import { describe, expect, it } from "vitest";
import { runCommand } from "./commandSimulator";

const dosCases = [
  ["DIR", "STUDENTS"],
  ["CLS", "Screen cleared"],
  ["COPY", "duplicates"],
  ["CD", "current directory"],
  ["MD", "new directory"],
  ["RD", "empty directory"],
  ["DEL", "deletes files"],
  ["TYPE", "displays"],
  ["VER", "MS-DOS"],
  ["TIME", "simulated time"],
  ["DATE", "31-05-2026"],
  ["FORMAT", "theory only"],
  ["CHKDSK", "status report"],
  ["ATTRIB", "file attributes"],
  ["XCOPY", "directory trees"],
  ["UNDELETE", "recover deleted files"]
] as const;

const linuxCases = [
  ["ls", "notes.txt"],
  ["clear", "Screen cleared"],
  ["cp", "copies files"],
  ["mv", "moves or renames"],
  ["cd", "changes directory"],
  ["mkdir", "creates a directory"],
  ["rmdir", "removes an empty directory"],
  ["rm", "removes files"],
  ["cat", "file contents"],
  ["pwd", "/home/student"],
  ["date", "IST 2026"],
  ["time", "measures how long"]
] as const;

describe("runCommand", () => {
  it.each(dosCases)("returns educational output for DOS command %s", (command, expected) => {
    const result = runCommand(command);

    expect(result.kind).toBe("success");
    expect(result.output).toContain(expected);
  });

  it.each(linuxCases)("returns educational output for Linux/Unix command %s", (command, expected) => {
    const result = runCommand(command);

    expect(result.kind).toBe("success");
    expect(result.output).toContain(expected);
  });

  it("rejects unsupported commands safely", () => {
    expect(runCommand("shutdown").output).toContain("not available");
    expect(runCommand("shutdown").kind).toBe("error");
  });

  it("returns info for empty input", () => {
    const result = runCommand("   ");

    expect(result.command).toBe("");
    expect(result.kind).toBe("info");
    expect(result.output).toContain("Type a DOS");
  });

  it("treats DOS command casing as case-insensitive", () => {
    const result = runCommand("ver");

    expect(result.kind).toBe("success");
    expect(result.output).toContain("MS-DOS");
  });

  it("treats Linux/Unix command casing as case-sensitive", () => {
    const result = runCommand("LS");

    expect(result.kind).toBe("error");
    expect(result.output).toContain("not available");
    expect(result.output).not.toContain("notes.txt");
  });

  it("keeps DOS and Linux/Unix collision commands distinct", () => {
    expect(runCommand("CD").output).toContain("current directory");
    expect(runCommand("cd").output).toContain("Example: cd exam");
    expect(runCommand("CD").output).not.toBe(runCommand("cd").output);

    expect(runCommand("DATE").output).toContain("31-05-2026");
    expect(runCommand("date").output).toContain("IST 2026");
    expect(runCommand("DATE").output).not.toBe(runCommand("date").output);

    expect(runCommand("TIME").output).toContain("simulated time");
    expect(runCommand("time").output).toContain("measures how long");
    expect(runCommand("TIME").output).not.toBe(runCommand("time").output);
  });

  it("preserves trimmed user input in the returned command", () => {
    expect(runCommand("  mv  ").command).toBe("mv");
  });

  it.each(["rm -rf /", "ls; shutdown", "$(date)"])("rejects unsafe-looking input %s", (input) => {
    const result = runCommand(input);

    expect(result.kind).toBe("error");
    expect(result.output).toContain("not available");
  });

  it("formats DIR output with real newlines instead of escaped newline text", () => {
    const result = runCommand("DIR");

    expect(result.output).toContain("C:\\STUDENTS");
    expect(result.output).toContain("\n\nNOTES");
    expect(result.output).not.toContain("\\n");
  });
});

export type CommandResult = {
  command: string;
  output: string;
  kind: "success" | "info" | "error";
};

const dosOutputs: Record<string, string> = {
  DIR: " Directory of C:\\STUDENTS\n\nNOTES    TXT\nDBMS     TXT\nNETWORK  TXT",
  CLS: "Screen cleared in the simulator.",
  COPY: "COPY duplicates one or more files. Example: COPY NOTES.TXT BACKUP.TXT",
  CD: "CD changes the current directory. Example: CD STUDENTS",
  MD: "MD creates a new directory. Example: MD EXAM",
  RD: "RD removes an empty directory. Example: RD OLD",
  DEL: "DEL deletes files. Example: DEL TEMP.TXT",
  TYPE: "TYPE displays a text file. Example: TYPE NOTES.TXT",
  VER: "MS-DOS Version 6.22 (simulated)",
  TIME: "Current simulated time: 10:30:00",
  DATE: "Current simulated date: 31-05-2026",
  FORMAT: "FORMAT prepares a disk for use. It is shown here as theory only.",
  CHKDSK: "CHKDSK checks a disk and displays a status report.",
  ATTRIB: "ATTRIB displays or changes file attributes.",
  XCOPY: "XCOPY copies files and directory trees.",
  UNDELETE: "UNDELETE attempts to recover deleted files in older DOS systems."
};

const unixOutputs: Record<string, string> = {
  ls: "notes.txt  dbms.txt  network.txt",
  clear: "Screen cleared in the simulator.",
  cp: "cp copies files. Example: cp notes.txt backup.txt",
  mv: "mv moves or renames files. Example: mv notes.txt revision.txt",
  cd: "cd changes directory. Example: cd exam",
  mkdir: "mkdir creates a directory. Example: mkdir revision",
  rmdir: "rmdir removes an empty directory. Example: rmdir old",
  rm: "rm removes files. Example: rm temp.txt",
  cat: "cat displays file contents. Example: cat notes.txt",
  pwd: "/home/student",
  date: "Sun May 31 10:30:00 IST 2026",
  time: "time measures how long a command takes to run. Example: time ls"
};

export function runCommand(input: string): CommandResult {
  const command = input.trim();
  if (!command) {
    return {
      command,
      output: "Type a DOS, Linux, or Unix command to practice.",
      kind: "info"
    };
  }

  const output = unixOutputs[command] ?? dosOutputs[command.toUpperCase()];

  if (!output) {
    return {
      command,
      output: `"${command}" is not available in this learning simulator. Try DIR, VER, DATE, ls, pwd, or cp.`,
      kind: "error"
    };
  }

  return {
    command,
    output,
    kind: "success"
  };
}

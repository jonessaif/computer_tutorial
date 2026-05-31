import type { TopicUnit } from "../types";

export const topicUnits: TopicUnit[] = [
  {
    id: "networking",
    title: "Data Communication & Networking",
    summary: "Network categories, transmission modes, topologies, and line configuration.",
    concepts: [
      {
        id: "network-categories",
        title: "LAN, MAN, WAN",
        summary: "Networks are grouped by the area they cover.",
        keyPoints: [
          "LAN covers a small area such as a room, lab, or building.",
          "MAN covers a city or large campus area.",
          "WAN covers large geographic areas using public or leased communication links."
        ],
        visualType: "cards",
        example: "A college lab uses LAN, city cable internet can use MAN, and the internet is a WAN.",
        practice: {
          type: "matching",
          prompt: "Match each network category with its coverage area.",
          items: [
            { label: "LAN", value: "Small local area" },
            { label: "MAN", value: "City area" },
            { label: "WAN", value: "Country or world scale" }
          ]
        },
        quiz: [
          {
            id: "lan-area",
            prompt: "Which network category usually covers a building or computer lab?",
            options: ["LAN", "MAN", "WAN", "Internet backbone"],
            answer: "LAN",
            explanation: "A LAN is a Local Area Network, normally used in a limited area."
          }
        ]
      },
      {
        id: "topologies",
        title: "Network Topologies",
        summary: "Topology describes how computers and devices are connected.",
        keyPoints: [
          "Mesh connects every device to every other device and is robust.",
          "Star uses a central hub or switch and is easy to manage.",
          "Bus uses one backbone cable with terminators at both ends.",
          "Ring passes data around a closed loop and often uses token passing.",
          "Tree arranges devices in a hierarchy using active or passive hubs.",
          "Hybrid combines two or more topology types."
        ],
        visualType: "diagram",
        example: "For 5 nodes in mesh topology, links = 5(5-1)/2 = 10.",
        practice: {
          type: "calculator",
          prompt: "Use the mesh formula n(n-1)/2 to calculate links."
        },
        quiz: [
          {
            id: "star-center",
            prompt: "Which topology depends on a central hub or switch?",
            options: ["Bus", "Ring", "Star", "Mesh"],
            answer: "Star",
            explanation: "In star topology, devices connect through one central device."
          }
        ]
      },
      {
        id: "line-configuration",
        title: "Line Configuration",
        summary: "Line configuration describes how communication links connect devices.",
        keyPoints: [
          "Point-to-point connects exactly two devices using a dedicated link.",
          "Multi-point lets more than two devices share one link.",
          "Point-to-point is simple and reliable for direct communication.",
          "Multi-point is useful when several devices share the same communication path."
        ],
        visualType: "cards",
        example: "A direct cable between two computers is point-to-point; a shared bus is multi-point.",
        practice: {
          type: "classification",
          prompt: "Classify examples as point-to-point or multi-point."
        },
        quiz: [
          {
            id: "point-to-point",
            prompt: "Which line configuration uses a dedicated link between two devices?",
            options: ["Point-to-point", "Multi-point", "Hybrid", "Broadcast only"],
            answer: "Point-to-point",
            explanation: "Point-to-point communication connects exactly two devices through a dedicated link."
          }
        ]
      },
      {
        id: "transmission-modes",
        title: "Transmission Modes",
        summary: "Transmission mode describes the direction of communication.",
        keyPoints: [
          "Simplex sends data in one direction only.",
          "Half-duplex allows both directions, but not at the same time.",
          "Full-duplex allows sending and receiving at the same time."
        ],
        visualType: "cards",
        example: "Keyboard input is simplex, walkie-talkie is half-duplex, and a phone call is full-duplex.",
        practice: {
          type: "flashcards",
          prompt: "Review examples of simplex, half-duplex, and full-duplex communication."
        },
        quiz: [
          {
            id: "walkie-talkie",
            prompt: "A walkie-talkie is commonly used as an example of which mode?",
            options: ["Simplex", "Half-duplex", "Full-duplex", "Broadcast"],
            answer: "Half-duplex",
            explanation: "Both people can communicate, but only one should speak at a time."
          }
        ]
      }
    ]
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    summary: "OS basics, history, types, kernel, and core services.",
    concepts: [
      {
        id: "os-basics",
        title: "OS And Kernel",
        summary: "An operating system controls hardware and provides services to programs.",
        keyPoints: [
          "The OS works as a control program.",
          "The kernel is the core part of the OS.",
          "The OS manages processes, memory, files, and devices.",
          "OS evolution moved from serial processing to batch systems, multiprogramming, time-sharing, and modern networked systems.",
          "File systems such as FAT and NTFS organize files on storage devices."
        ],
        visualType: "cards",
        example: "When an app opens a file, the OS coordinates storage access through a file system such as FAT or NTFS.",
        practice: {
          type: "classification",
          prompt: "Classify OS responsibilities such as process, memory, and file management."
        },
        quiz: [
          {
            id: "kernel-core",
            prompt: "What is the core part of an operating system called?",
            options: ["Shell", "Kernel", "Folder", "Compiler"],
            answer: "Kernel",
            explanation: "The kernel is the central component that manages system resources."
          }
        ]
      },
      {
        id: "os-types",
        title: "Types Of Operating Systems",
        summary: "Different OS types solve different scheduling and response needs.",
        keyPoints: [
          "Batch systems run jobs with little user interaction.",
          "Multiprogramming keeps several programs in memory so the CPU can switch work when one program waits.",
          "Spooling stores input or output jobs in a queue, commonly for printers and batch processing devices.",
          "Time-sharing systems provide interactive multitasking.",
          "Hard real-time systems must meet strict deadlines; missing one can cause system failure.",
          "Soft real-time systems prefer quick response, but an occasional delay mainly reduces quality.",
          "Parallel systems use tightly coupled processors.",
          "Distributed systems use loosely coupled computers connected by a network."
        ],
        visualType: "timeline",
        example: "Airbag control is hard real-time; video streaming is soft real-time because delay affects quality but is not usually dangerous.",
        practice: {
          type: "matching",
          prompt: "Match OS types with their defining features.",
          items: [
            { label: "Batch", value: "Runs queued jobs with little user interaction" },
            { label: "Time-sharing", value: "Lets many users or programs share CPU time interactively" },
            { label: "Real-time", value: "Responds within strict time limits" }
          ]
        },
        quiz: [
          {
            id: "spooling",
            prompt: "What does spooling help with in batch processing?",
            options: ["Printing and peripheral job handling", "Only graphics rendering", "Only file deletion", "Password encryption"],
            answer: "Printing and peripheral job handling",
            explanation: "Spooling queues jobs for peripheral devices such as printers."
          }
        ]
      }
    ]
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    summary: "Database basics, ACID, data models, schema, metadata, and keys.",
    concepts: [
      {
        id: "database-dbms",
        title: "Database vs DBMS",
        summary: "A database stores organized data, while a DBMS manages it.",
        keyPoints: [
          "A database is a collection of related data.",
          "A DBMS is software used to create, manage, and query databases.",
          "DBMS applications include banking, college records, ticket booking, and inventory."
        ],
        visualType: "cards",
        example: "Student records are data; MySQL or SQLite can be used as DBMS software.",
        practice: {
          type: "classification",
          prompt: "Classify examples as database, DBMS, or application."
        },
        quiz: [
          {
            id: "dbms-software",
            prompt: "Which option is DBMS software?",
            options: ["A student table", "SQLite", "A roll number", "A printed report"],
            answer: "SQLite",
            explanation: "SQLite is software that manages relational database data."
          }
        ]
      },
      {
        id: "acid-properties",
        title: "ACID Properties",
        summary: "ACID explains reliable database transaction behavior.",
        keyPoints: [
          "Atomicity means all operations complete or none do.",
          "Consistency keeps the database valid after a transaction.",
          "Isolation keeps concurrent transactions from interfering with each other.",
          "Durability means committed changes survive failures."
        ],
        visualType: "cards",
        example: "In a money transfer, debit and credit should both happen or both fail.",
        practice: {
          type: "flashcards",
          prompt: "Review each ACID property with a transaction example."
        },
        quiz: [
          {
            id: "acid-durability",
            prompt: "Which ACID property says committed data should not disappear after a power failure?",
            options: ["Atomicity", "Consistency", "Isolation", "Durability"],
            answer: "Durability",
            explanation: "Durability protects committed changes after system failure."
          }
        ]
      },
      {
        id: "keys-schema",
        title: "Schema, Metadata, And Keys",
        summary: "Schemas describe structure; keys identify rows.",
        keyPoints: [
          "A schema defines tables, columns, data types, and relationships.",
          "Metadata is data about data.",
          "A primary key uniquely identifies each row and cannot be null.",
          "A unique key prevents duplicate values in a column."
        ],
        visualType: "table",
        example: "In Students(id, name, email), id can be the primary key and email can be unique.",
        practice: {
          type: "classification",
          prompt: "Identify primary key, unique key, schema, and metadata examples."
        },
        quiz: [
          {
            id: "primary-key",
            prompt: "Which key is usually chosen to uniquely identify every row?",
            options: ["Foreign key", "Primary key", "Sort key", "Display key"],
            answer: "Primary key",
            explanation: "A primary key is the main unique identifier for table rows."
          }
        ]
      },
      {
        id: "data-models",
        title: "DBMS Data Models",
        summary: "A data model defines how data is logically organized.",
        keyPoints: [
          "The relational model stores data in tables with rows and columns.",
          "The hierarchical model organizes records as a tree.",
          "The network model connects records using record and set structures.",
          "The object-oriented model stores data as objects with persistence and encapsulation."
        ],
        visualType: "cards",
        example: "A student table is relational; a family tree is a simple hierarchical example.",
        practice: {
          type: "matching",
          prompt: "Match each DBMS data model with its structure.",
          items: [
            { label: "Relational", value: "Tables with rows and columns" },
            { label: "Hierarchical", value: "Tree of records" },
            { label: "Network", value: "Records connected by set relationships" }
          ]
        },
        quiz: [
          {
            id: "relational-model",
            prompt: "Which data model organizes data as tables, rows, and columns?",
            options: ["Relational", "Hierarchical", "Network", "Object-oriented"],
            answer: "Relational",
            explanation: "The relational model represents data using tables made of rows and columns."
          }
        ]
      }
    ]
  },
  {
    id: "sql-dos",
    title: "SQL & MS-DOS",
    summary: "SQL DDL/DML and common internal/external DOS commands.",
    concepts: [
      {
        id: "sql-basics",
        title: "SQL, DDL, And DML",
        summary: "SQL is used to define and manipulate relational database data.",
        keyPoints: [
          "DDL commands define database objects such as tables.",
          "DML commands insert, update, delete, and select data.",
          "CREATE, ALTER, and DROP are common DDL commands.",
          "SELECT, INSERT, UPDATE, and DELETE are common DML commands."
        ],
        visualType: "sql",
        example: "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);",
        practice: {
          type: "sql",
          prompt: "Run SQL commands against a sample student database."
        },
        quiz: [
          {
            id: "ddl-create",
            prompt: "Which command is part of DDL?",
            options: ["CREATE", "INSERT", "UPDATE", "SELECT"],
            answer: "CREATE",
            explanation: "CREATE defines a database object, so it belongs to DDL."
          }
        ]
      },
      {
        id: "dos-commands",
        title: "MS-DOS Commands",
        summary: "DOS commands help manage files, folders, and system information.",
        keyPoints: [
          "Internal commands are built into the command interpreter.",
          "Common internal commands include DIR, CLS, COPY, CD, MD, RD, DEL, TYPE, VER, TIME, and DATE.",
          "DIR lists files and folders, CLS clears the screen, VER shows the DOS version, TIME shows or sets time, and DATE shows or sets date.",
          "COPY copies files, CD changes directories, MD creates directories, RD removes directories, DEL deletes files, and TYPE displays file contents.",
          "External commands are separate executable utilities.",
          "Common external commands include FORMAT, CHKDSK, ATTRIB, XCOPY, and UNDELETE."
        ],
        visualType: "simulator",
        example: "DIR shows directory contents; TIME and DATE show system time/date; XCOPY copies directory trees.",
        practice: {
          type: "command",
          prompt: "Try safe DOS commands and classify them as internal or external."
        },
        quiz: [
          {
            id: "dir-command",
            prompt: "Which DOS command lists files and folders?",
            options: ["DIR", "CLS", "VER", "TYPE"],
            answer: "DIR",
            explanation: "DIR displays the contents of the current directory."
          },
          {
            id: "format-command",
            prompt: "Which DOS command prepares a disk for use?",
            options: ["FORMAT", "CLS", "TYPE", "VER"],
            answer: "FORMAT",
            explanation: "FORMAT is an external DOS command used to prepare a disk."
          }
        ]
      }
    ]
  },
  {
    id: "windows-office",
    title: "MS Windows & Office Tools",
    summary: "Windows features, desktop objects, standard tools, and file types.",
    concepts: [
      {
        id: "windows-features",
        title: "Windows Features",
        summary: "Windows provides a graphical environment for working with files and apps.",
        keyPoints: [
          "GUI means users interact through windows, icons, menus, and pointers.",
          "Multitasking means running multiple programs at the same time.",
          "Clipboard supports cut, copy, and paste.",
          "WYSIWYG means what you see is what you get.",
          "OLE allows objects from one application to be embedded or linked in another."
        ],
        visualType: "cards",
        example: "Copy text in WordPad and paste it into Notepad using the clipboard.",
        practice: {
          type: "flashcards",
          prompt: "Review Windows feature terms and examples."
        },
        quiz: [
          {
            id: "wysiwyg",
            prompt: "What does WYSIWYG mean?",
            options: ["What You See Is What You Get", "Windows System Graph", "Write Your System In Word", "Web Yielding System"],
            answer: "What You See Is What You Get",
            explanation: "WYSIWYG means the on-screen result resembles the final output."
          }
        ]
      },
      {
        id: "standard-tools",
        title: "Standard Tools",
        summary: "Windows includes simple tools for text, images, and calculations.",
        keyPoints: [
          "My Computer gives access to drives and files.",
          "Recycle Bin stores deleted files before permanent removal.",
          "Taskbar shows open programs and quick access controls.",
          "Start Menu gives access to programs and system options.",
          "Notepad is used for plain text files.",
          "WordPad supports richer text formatting than Notepad.",
          "MS Paint creates and edits bitmap images.",
          "Calculator performs basic and scientific calculations."
        ],
        visualType: "table",
        example: "RTF supports formatting; TXT stores plain text.",
        practice: {
          type: "matching",
          prompt: "Match each Windows tool with its use.",
          items: [
            { label: "Notepad", value: "Plain text editing" },
            { label: "MS Paint", value: "Bitmap image editing" },
            { label: "Calculator", value: "Arithmetic and scientific calculations" }
          ]
        },
        quiz: [
          {
            id: "paint-bmp",
            prompt: "Which tool is commonly associated with BMP image files?",
            options: ["Notepad", "MS Paint", "Calculator", "Recycle Bin"],
            answer: "MS Paint",
            explanation: "MS Paint is used to create and edit bitmap image files."
          }
        ]
      }
    ]
  },
  {
    id: "io-linux-unix",
    title: "I/O Devices, Linux & Unix",
    summary: "Input/output device classification and basic command-line commands.",
    concepts: [
      {
        id: "io-devices",
        title: "I/O Devices",
        summary: "Input devices send data to the computer; output devices show results.",
        keyPoints: [
          "Keyboard, mouse, scanner, and microphone are input devices.",
          "Monitor, printer, speaker, and projector are output devices.",
          "Some devices, such as touchscreens, can perform both input and output."
        ],
        visualType: "table",
        example: "A printer is output because it produces information from the computer.",
        practice: {
          type: "classification",
          prompt: "Classify devices as input, output, or both."
        },
        quiz: [
          {
            id: "input-device",
            prompt: "Which device is mainly an input device?",
            options: ["Keyboard", "Monitor", "Printer", "Speaker"],
            answer: "Keyboard",
            explanation: "A keyboard sends typed data into the computer."
          }
        ]
      },
      {
        id: "linux-unix-commands",
        title: "Linux And Unix Commands",
        summary: "Linux and Unix commands manage files, folders, and system information.",
        keyPoints: [
          "pwd shows the current directory.",
          "ls lists files and folders.",
          "cd changes directory.",
          "cp copies files.",
          "mv moves or renames files and folders.",
          "rm removes files, so it should be used carefully.",
          "date displays or sets the system date, and time reports timing information or shell command duration.",
          "Comparable DOS commands include COPY for copying files, VER for the DOS version, TIME for system time, and DATE for system date."
        ],
        visualType: "simulator",
        example: "Use ls to list files, mv to rename a file, rm to delete a file, and DOS VER or DATE to compare system information commands.",
        practice: {
          type: "command",
          prompt: "Try safe Linux and Unix commands and compare them with DOS COPY, VER, TIME, and DATE."
        },
        quiz: [
          {
            id: "pwd-command",
            prompt: "Which Linux/Unix command prints the current directory?",
            options: ["pwd", "ls", "cp", "rm"],
            answer: "pwd",
            explanation: "pwd means print working directory."
          },
          {
            id: "mv-command",
            prompt: "Which Linux/Unix command moves or renames files?",
            options: ["mv", "pwd", "date", "time"],
            answer: "mv",
            explanation: "mv moves a file to another path or renames it in place."
          }
        ]
      }
    ]
  }
];

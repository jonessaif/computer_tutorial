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
        studyGuide: {
          definition: "A network category describes the geographic area covered by connected computers.",
          remember: "LAN is small, MAN is city-sized, WAN is very wide.",
          examTip: "If the question says building, lab, or office, choose LAN.",
          commonMistake: "Do not call the internet a LAN just because you access it from one room.",
          diagram: {
            kind: "comparison",
            title: "LAN vs MAN vs WAN",
            items: [
              { label: "LAN", detail: "Room, lab, office, or building." },
              { label: "MAN", detail: "City or large campus area." },
              { label: "WAN", detail: "Country, world, or internet-scale connection." }
            ]
          }
        },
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
        studyGuide: {
          definition: "A topology is the physical or logical arrangement of devices in a network.",
          remember: "Star has a center, bus has a backbone, ring has a loop, mesh has many links.",
          examTip: "For mesh links, use n(n-1)/2 when every device connects to every other device.",
          commonMistake:
            "Do not confuse star and mesh; star depends on one central hub, mesh has direct links between devices.",
          diagram: {
            kind: "formula",
            title: "Mesh Link Formula",
            items: [
              { label: "Mesh", detail: "Every device connects to every other device." },
              { label: "Star", detail: "All devices connect through a central hub or switch." },
              { label: "Bus", detail: "Devices share one backbone cable with terminators." },
              { label: "Ring", detail: "Devices form a loop and may pass a token." },
              { label: "Tree", detail: "Devices are arranged in hierarchy." },
              { label: "Hybrid", detail: "Two or more topology types are combined." }
            ],
            formula: "n(n-1)/2",
            example: "For 5 nodes: 5(5-1)/2 = 10 links"
          }
        },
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
        studyGuide: {
          definition: "Line configuration describes how communication links are shared between devices.",
          remember: "Point-to-point means two devices; multi-point means many share one link.",
          examTip: "Dedicated link usually means point-to-point.",
          commonMistake:
            "Do not confuse line configuration with topology; it describes link sharing, not the full network shape.",
          diagram: {
            kind: "comparison",
            title: "Point-to-Point vs Multi-Point",
            items: [
              { label: "Point-to-point", detail: "Exactly two devices use a dedicated link." },
              { label: "Multi-point", detail: "More than two devices share the same link." }
            ]
          }
        },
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
        studyGuide: {
          definition: "Transmission mode describes the direction in which data can travel.",
          remember: "Simplex is one-way, half-duplex is two-way one-at-a-time, full-duplex is two-way together.",
          examTip: "Walkie-talkie usually means half-duplex; phone call usually means full-duplex.",
          commonMistake: "Do not say half-duplex cannot send both ways; it can, just not simultaneously.",
          diagram: {
            kind: "flow",
            title: "Direction Of Communication",
            items: [
              { label: "Simplex", detail: "Data moves from sender to receiver only." },
              { label: "Half-duplex", detail: "Both sides can send, but one side sends at a time." },
              { label: "Full-duplex", detail: "Both sides can send and receive at the same time." }
            ]
          }
        },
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
        studyGuide: {
          definition: "An operating system is system software that controls hardware and provides services to programs.",
          remember: "User apps ask the OS; the kernel manages the hardware.",
          examTip: "Kernel is the core part of the OS and is a common one-mark answer.",
          commonMistake: "Do not call every visible window the kernel; the kernel is the internal core.",
          diagram: {
            kind: "stack",
            title: "OS Control Layers",
            items: [
              { label: "User", detail: "Works with applications through the interface." },
              { label: "Application", detail: "Requests services such as files, memory, and devices." },
              { label: "OS Services", detail: "Manage processes, memory, files, and devices." },
              { label: "Kernel", detail: "Core control program that talks to hardware." },
              { label: "Hardware", detail: "CPU, memory, storage, and I/O devices." }
            ]
          }
        },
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
        studyGuide: {
          definition: "OS types describe how a system schedules work and responds to users or events.",
          remember:
            "Batch queues jobs, multiprogramming keeps CPU busy, time-sharing feels interactive, real-time has deadlines.",
          examTip:
            "Hard real-time means missing a deadline can be system failure; soft real-time means quality reduces.",
          commonMistake: "Do not treat all real-time systems as equally strict.",
          diagram: {
            kind: "flow",
            title: "OS Evolution And Types",
            items: [
              { label: "No OS", detail: "Users controlled hardware directly." },
              { label: "Batch", detail: "Jobs were collected and run in groups." },
              { label: "Multiprogramming", detail: "Several programs stayed in memory to improve CPU use." },
              { label: "Time-sharing", detail: "CPU time was shared for interactive response." },
              { label: "Real-time", detail: "Responses must happen within deadline limits." },
              { label: "Distributed/Parallel", detail: "Multiple computers or processors work together." }
            ]
          }
        },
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
        studyGuide: {
          definition: "A database stores related data; a DBMS is software that creates, manages, and queries it.",
          remember: "Data is the stored facts; DBMS is the manager.",
          examTip: "Banking, college records, booking, and inventory are common DBMS application examples.",
          commonMistake: "Do not call a single table the DBMS; the DBMS is software.",
          diagram: {
            kind: "relationship",
            title: "Application, DBMS, And Database",
            items: [
              { label: "Application", detail: "Screen or program used by people." },
              { label: "DBMS", detail: "Software that manages database operations." },
              { label: "Database", detail: "Organized collection of related data." },
              { label: "Tables", detail: "Rows and columns that store records in a relational database." }
            ]
          }
        },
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
        studyGuide: {
          definition: "ACID properties explain how database transactions remain reliable.",
          remember: "Atomicity all-or-none, Consistency valid, Isolation separate, Durability saved.",
          examTip: "Power failure after commit points to Durability.",
          commonMistake:
            "Do not confuse Atomicity with Durability; one is all-or-none, the other is saved-after-commit.",
          diagram: {
            kind: "flow",
            title: "Transaction Reliability Flow",
            items: [
              { label: "Begin transaction", detail: "A group of related operations starts as one unit of work." },
              { label: "Run operations", detail: "Atomicity means all required operations complete or none are applied." },
              { label: "Check valid state", detail: "Consistency keeps rules and database validity intact." },
              { label: "Protect concurrent work", detail: "Isolation keeps simultaneous transactions from interfering." },
              { label: "Commit changes", detail: "Durability keeps committed data saved after failure." }
            ]
          }
        },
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
        studyGuide: {
          definition: "Schema and metadata describe structure; keys identify or constrain rows.",
          remember:
            "Schema is structure, metadata is data about data, primary key identifies, unique key prevents duplicates.",
          examTip: "Primary key cannot be null and uniquely identifies each row.",
          commonMistake:
            "Do not assume every unique key is the primary key; a table can have multiple unique keys.",
          diagram: {
            kind: "relationship",
            title: "Structure And Row Identity",
            items: [
              { label: "Schema", detail: "Defines tables, columns, data types, and relationships." },
              { label: "Metadata", detail: "Information about data, such as column names and types." },
              { label: "Primary key", detail: "Main unique, non-null row identifier." },
              { label: "Unique key", detail: "Prevents duplicate values in a column or column set." }
            ]
          }
        },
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
        studyGuide: {
          definition: "A data model describes the logical structure used to organize data.",
          remember: "Relational tables, hierarchical tree, network graph, object-oriented objects.",
          examTip: "Tables with rows and columns means relational model.",
          commonMistake: "Do not mix the network data model with computer networking.",
          diagram: {
            kind: "comparison",
            title: "DBMS Data Model Shapes",
            items: [
              { label: "Relational", detail: "Tables made of rows and columns." },
              { label: "Hierarchical", detail: "Parent-child tree of records." },
              { label: "Network", detail: "Records connected through set relationships." },
              { label: "Object-oriented", detail: "Persistent objects with data and behavior." }
            ]
          }
        },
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
        studyGuide: {
          definition: "SQL is the language used to define and manipulate relational database data.",
          remember: "DDL changes structure; DML changes or reads data.",
          examTip: "CREATE, ALTER, and DROP are DDL; SELECT, INSERT, UPDATE, and DELETE are DML.",
          commonMistake: "Do not put SELECT in DDL; SELECT is DML because it works with data.",
          diagram: {
            kind: "comparison",
            title: "DDL vs DML",
            items: [
              { label: "DDL", detail: "CREATE, ALTER, and DROP define or change database objects." },
              { label: "DML", detail: "SELECT, INSERT, UPDATE, and DELETE work with table data." }
            ]
          }
        },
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
        studyGuide: {
          definition: "MS-DOS commands are text commands used to manage files, folders, and system information.",
          remember: "Internal commands are built in; external commands are separate utilities.",
          examTip: "DIR lists files; FORMAT prepares a disk; VER shows version.",
          commonMistake: "Do not treat FORMAT as internal just because it is common.",
          diagram: {
            kind: "command-map",
            title: "DOS Command Groups",
            items: [
              { label: "File and folder", detail: "DIR, COPY, CD, MD, RD, DEL, and TYPE manage files and directories." },
              { label: "System information", detail: "VER, TIME, and DATE show version, time, and date." },
              {
                label: "External utilities",
                detail: "FORMAT, CHKDSK, ATTRIB, XCOPY, and UNDELETE are separate utility commands."
              }
            ]
          }
        },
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
        studyGuide: {
          definition:
            "Windows features provide a graphical way to run apps, manage data, and combine work between programs.",
          remember: "GUI is visual control, multitasking runs many apps, clipboard moves data, OLE links objects.",
          examTip: "WYSIWYG means screen output resembles final output.",
          commonMistake:
            "Do not confuse clipboard with Recycle Bin; clipboard is temporary copied or cut data.",
          diagram: {
            kind: "relationship",
            title: "Windows Feature Map",
            items: [
              { label: "GUI", detail: "Uses windows, icons, menus, and pointer controls." },
              { label: "Multitasking", detail: "Runs multiple programs at the same time." },
              { label: "Clipboard", detail: "Temporarily stores cut or copied data." },
              { label: "OLE", detail: "Links or embeds objects between applications." },
              { label: "WYSIWYG", detail: "Screen view resembles final output." }
            ]
          }
        },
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
        studyGuide: {
          definition: "Standard Windows tools are built-in utilities for text, drawing, files, and calculations.",
          remember: "Notepad plain text, WordPad rich text, Paint bitmap, Calculator arithmetic.",
          examTip: "TXT is plain text; RTF supports formatting; BMP is bitmap image.",
          commonMistake: "Do not say Notepad supports rich formatting like WordPad.",
          diagram: {
            kind: "comparison",
            title: "Windows Tools And Uses",
            items: [
              { label: "My Computer", detail: "Access drives and files." },
              { label: "Recycle Bin", detail: "Temporarily stores deleted files." },
              { label: "Taskbar", detail: "Shows open apps and quick access controls." },
              { label: "Start Menu", detail: "Opens programs and system options." },
              { label: "Notepad", detail: "Edits plain TXT files." },
              { label: "WordPad", detail: "Edits richer RTF text." },
              { label: "MS Paint", detail: "Creates and edits bitmap images." },
              { label: "Calculator", detail: "Performs calculations." }
            ]
          }
        },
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
        studyGuide: {
          definition: "I/O devices let a computer receive input, produce output, or do both.",
          remember: "Input goes into the computer; output comes out from it.",
          examTip: "Touchscreen is both input and output.",
          commonMistake: "Do not classify a monitor as input just because users look at it.",
          diagram: {
            kind: "comparison",
            title: "Input, Output, And Both",
            items: [
              { label: "Input", detail: "Keyboard, mouse, scanner, and microphone send data in." },
              { label: "Output", detail: "Monitor, printer, speaker, and projector show or produce results." },
              { label: "Both", detail: "Touchscreen can display output and accept touch input." }
            ]
          }
        },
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
        studyGuide: {
          definition:
            "Linux and Unix commands are shell commands for navigating, viewing, copying, moving, and removing files.",
          remember: "pwd where am I, ls what is here, cd go there, cp copy, mv move, rm remove.",
          examTip: "pwd means print working directory.",
          commonMistake: "Do not use rm casually; it removes files.",
          diagram: {
            kind: "command-map",
            title: "Linux, Unix, And DOS Command Map",
            items: [
              {
                label: "Navigation",
                detail: "pwd shows the current directory, cd changes directory, and ls lists files."
              },
              { label: "File operations", detail: "cp copies, mv moves or renames, and rm removes files." },
              {
                label: "System information",
                detail: "date displays date and time can measure command duration."
              },
              { label: "DOS comparison", detail: "COPY, VER, TIME, and DATE are comparable DOS commands." }
            ]
          }
        },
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

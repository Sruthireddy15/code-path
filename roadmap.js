/* =========================================
   CODEPATH — ROADMAP.JS
   Python | C | Java | JavaScript
   ========================================= */


/* =========================================
   ROADMAP DATA
   ========================================= */

const roadmaps = {

    /* =====================================
       PYTHON
       ===================================== */

    python: {

        beginner: [
            {
                id: "beginner-1",
                title: "Programming Basics",
                description: "Understand programming and basic syntax."
            },
            {
                id: "beginner-2",
                title: "Variables & Data Types",
                description: "Learn how Python stores different types of data."
            },
            {
                id: "beginner-3",
                title: "Input & Output",
                description: "Learn how to receive and display information."
            },
            {
                id: "beginner-4",
                title: "Operators",
                description: "Perform calculations and comparisons."
            },
            {
                id: "beginner-5",
                title: "Conditions",
                description: "Make decisions using if, elif and else."
            },
            {
                id: "beginner-6",
                title: "Loops",
                description: "Repeat instructions using for and while."
            },
            {
                id: "beginner-7",
                title: "Functions",
                description: "Create reusable blocks of code."
            }
        ],

        intermediate: [
            {
                id: "intermediate-1",
                title: "Lists & Tuples",
                description: "Store and work with collections of data."
            },
            {
                id: "intermediate-2",
                title: "Dictionaries & Sets",
                description: "Work with key-value data and unique values."
            },
            {
                id: "intermediate-3",
                title: "Strings",
                description: "Manipulate and process text."
            },
            {
                id: "intermediate-4",
                title: "Modules",
                description: "Organize Python programs into reusable modules."
            },
            {
                id: "intermediate-5",
                title: "File Handling",
                description: "Read and write files using Python."
            },
            {
                id: "intermediate-6",
                title: "Exceptions",
                description: "Handle errors safely in programs."
            }
        ],

        advanced: [
            {
                id: "advanced-1",
                title: "Object-Oriented Programming",
                description: "Learn classes, objects and inheritance."
            },
            {
                id: "advanced-2",
                title: "Decorators",
                description: "Modify and extend function behavior."
            },
            {
                id: "advanced-3",
                title: "Generators",
                description: "Work efficiently with sequences of values."
            },
            {
                id: "advanced-4",
                title: "Data Structures",
                description: "Build efficient structures for storing data."
            },
            {
                id: "advanced-5",
                title: "Algorithms",
                description: "Solve programming problems efficiently."
            },
            {
                id: "advanced-6",
                title: "Python Projects",
                description: "Apply your skills by building real projects."
            }
        ]
    },


    /* =====================================
       C PROGRAMMING
       ===================================== */

    c: {

        beginner: [
            {
                id: "beginner-1",
                title: "Structure of a C Program",
                description: "Understand the basic structure of C."
            },
            {
                id: "beginner-2",
                title: "Variables & Data Types",
                description: "Learn how C stores different types of values."
            },
            {
                id: "beginner-3",
                title: "Input & Output",
                description: "Learn printf and scanf."
            },
            {
                id: "beginner-4",
                title: "Operators",
                description: "Perform calculations and comparisons."
            },
            {
                id: "beginner-5",
                title: "Conditional Statements",
                description: "Make decisions using if and else."
            },
            {
                id: "beginner-6",
                title: "Loops",
                description: "Repeat instructions using loops."
            },
            {
                id: "beginner-7",
                title: "Functions",
                description: "Create reusable C functions."
            }
        ],

        intermediate: [
            {
                id: "intermediate-1",
                title: "Arrays",
                description: "Store multiple values in a single structure."
            },
            {
                id: "intermediate-2",
                title: "Strings",
                description: "Work with character arrays and strings."
            },
            {
                id: "intermediate-3",
                title: "Pointers",
                description: "Understand memory addresses and pointers."
            },
            {
                id: "intermediate-4",
                title: "Pointer Arithmetic",
                description: "Move through memory using pointers."
            },
            {
                id: "intermediate-5",
                title: "Dynamic Memory",
                description: "Allocate and release memory dynamically."
            },
            {
                id: "intermediate-6",
                title: "File Handling",
                description: "Read and write files using C."
            }
        ],

        advanced: [
            {
                id: "advanced-1",
                title: "Structures",
                description: "Group related data using structures."
            },
            {
                id: "advanced-2",
                title: "Linked Lists",
                description: "Build dynamic linked data structures."
            },
            {
                id: "advanced-3",
                title: "Stacks & Queues",
                description: "Learn important linear data structures."
            },
            {
                id: "advanced-4",
                title: "Trees",
                description: "Understand hierarchical data structures."
            },
            {
                id: "advanced-5",
                title: "Graphs",
                description: "Work with vertices and connections."
            },
            {
                id: "advanced-6",
                title: "Sorting & Searching",
                description: "Learn important algorithms."
            }
        ]
    },


    /* =====================================
       JAVA
       ===================================== */

    java: {

        beginner: [
            {
                id: "beginner-1",
                title: "Java Basics",
                description: "Understand the structure of a Java program."
            },
            {
                id: "beginner-2",
                title: "Variables & Data Types",
                description: "Learn Java variables and primitive types."
            },
            {
                id: "beginner-3",
                title: "Input & Output",
                description: "Learn how Java receives and displays data."
            },
            {
                id: "beginner-4",
                title: "Operators",
                description: "Perform calculations and comparisons."
            },
            {
                id: "beginner-5",
                title: "Conditional Statements",
                description: "Make decisions using if and switch."
            },
            {
                id: "beginner-6",
                title: "Loops",
                description: "Repeat instructions using Java loops."
            },
            {
                id: "beginner-7",
                title: "Methods",
                description: "Create reusable blocks of Java code."
            }
        ],

        intermediate: [
            {
                id: "intermediate-1",
                title: "Arrays",
                description: "Store multiple values in Java arrays."
            },
            {
                id: "intermediate-2",
                title: "Strings",
                description: "Work with text using String."
            },
            {
                id: "intermediate-3",
                title: "Classes & Objects",
                description: "Learn the foundation of object-oriented programming."
            },
            {
                id: "intermediate-4",
                title: "Constructors",
                description: "Initialize objects using constructors."
            },
            {
                id: "intermediate-5",
                title: "Inheritance",
                description: "Reuse functionality between classes."
            },
            {
                id: "intermediate-6",
                title: "Polymorphism",
                description: "Use one interface with different implementations."
            },
            {
                id: "intermediate-7",
                title: "Encapsulation",
                description: "Protect data using access control."
            }
        ],

        advanced: [
            {
                id: "advanced-1",
                title: "Abstraction",
                description: "Hide implementation details and expose essential behavior."
            },
            {
                id: "advanced-2",
                title: "Interfaces",
                description: "Define contracts that classes can implement."
            },
            {
                id: "advanced-3",
                title: "Exception Handling",
                description: "Handle runtime problems safely."
            },
            {
                id: "advanced-4",
                title: "Collections",
                description: "Work with lists, sets, maps and queues."
            },
            {
                id: "advanced-5",
                title: "Generics",
                description: "Create type-safe reusable code."
            },
            {
                id: "advanced-6",
                title: "File Handling",
                description: "Read and write files using Java."
            },
            {
                id: "advanced-7",
                title: "Multithreading",
                description: "Run multiple tasks concurrently."
            },
            {
                id: "advanced-8",
                title: "Data Structures & Algorithms",
                description: "Solve problems efficiently using DSA."
            },
            {
                id: "advanced-9",
                title: "Java Projects",
                description: "Build projects using your Java skills."
            }
        ]
    },


    /* =====================================
       JAVASCRIPT
       ===================================== */

    javascript: {

        beginner: [
            {
                id: "beginner-1",
                title: "JavaScript Basics",
                description: "Understand JavaScript and how it works."
            },
            {
                id: "beginner-2",
                title: "Variables & Data Types",
                description: "Learn let, const and JavaScript data types."
            },
            {
                id: "beginner-3",
                title: "Operators",
                description: "Perform calculations and comparisons."
            },
            {
                id: "beginner-4",
                title: "Conditions",
                description: "Make decisions using JavaScript."
            },
            {
                id: "beginner-5",
                title: "Loops",
                description: "Repeat instructions using loops."
            },
            {
                id: "beginner-6",
                title: "Functions",
                description: "Create reusable JavaScript functions."
            },
            {
                id: "beginner-7",
                title: "Arrays",
                description: "Store collections of values."
            }
        ],

        intermediate: [
            {
                id: "intermediate-1",
                title: "Objects",
                description: "Store related data using objects."
            },
            {
                id: "intermediate-2",
                title: "Array Methods",
                description: "Use map, filter, reduce and more."
            },
            {
                id: "intermediate-3",
                title: "DOM Manipulation",
                description: "Change webpage content using JavaScript."
            },
            {
                id: "intermediate-4",
                title: "Events",
                description: "Respond to user interactions."
            },
            {
                id: "intermediate-5",
                title: "ES6 Features",
                description: "Learn modern JavaScript syntax."
            },
            {
                id: "intermediate-6",
                title: "JSON",
                description: "Work with structured data."
            }
        ],

        advanced: [
            {
                id: "advanced-1",
                title: "Asynchronous JavaScript",
                description: "Understand callbacks, promises and async/await."
            },
            {
                id: "advanced-2",
                title: "Fetch API",
                description: "Communicate with external APIs."
            },
            {
                id: "advanced-3",
                title: "Modules",
                description: "Organize JavaScript into reusable modules."
            },
            {
                id: "advanced-4",
                title: "Classes & OOP",
                description: "Use object-oriented programming in JavaScript."
            },
            {
                id: "advanced-5",
                title: "Data Structures & Algorithms",
                description: "Solve programming problems efficiently."
            },
            {
                id: "advanced-6",
                title: "JavaScript Projects",
                description: "Build real-world web projects."
            }
        ]
    }

};


/* =========================================
   LANGUAGE SELECTOR
   ========================================= */

const languageButtons =
    document.querySelectorAll(
        "[data-language]"
    );


const roadmapContent =
    document.getElementById(
        "roadmapContent"
    );


/* =========================================
   GET LANGUAGE FROM URL
   ========================================= */

const urlParams =
    new URLSearchParams(
        window.location.search
    );


let currentLanguage =
    urlParams.get("language") ||
    "python";


/* =========================================
   LANGUAGE BUTTON EVENTS
   ========================================= */

languageButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const language =
                    button.dataset.language;


                showRoadmap(
                    language
                );


                /* Update URL */

                const newUrl =
                    `${window.location.pathname}?language=${language}`;


                window.history.pushState(
                    {},
                    "",
                    newUrl
                );

            }
        );

    }
);


/* =========================================
   SHOW ROADMAP
   ========================================= */

function showRoadmap(language) {

    const roadmap =
        roadmaps[language];


    if (!roadmap) {

        console.error(
            "Roadmap not found:",
            language
        );

        return;

    }


    currentLanguage =
        language;


    /* Highlight selected language */

    languageButtons.forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.language ===
                language
            );

        }
    );


    if (!roadmapContent) {
        return;
    }


    roadmapContent.innerHTML = "";


    /* Create levels */

    createLevel(
        "01",
        "Beginner",
        "Build your programming foundation.",
        roadmap.beginner
    );


    createLevel(
        "02",
        "Intermediate",
        "Strengthen your programming skills.",
        roadmap.intermediate
    );


    createLevel(
        "03",
        "Advanced",
        "Master advanced concepts and problem solving.",
        roadmap.advanced
    );

}


/* =========================================
   CREATE LEVEL
   ========================================= */

function createLevel(
    number,
    title,
    description,
    topics
) {

    const section =
        document.createElement(
            "section"
        );


    section.className =
        "roadmap-level";


    section.innerHTML = `

        <div class="level-heading">

            <div class="level-number">
                ${number}
            </div>

            <div>

                <h2>
                    ${title}
                </h2>

                <p>
                    ${description}
                </p>

            </div>

        </div>


        <div class="roadmap-list"></div>

    `;


    const list =
        section.querySelector(
            ".roadmap-list"
        );


    topics.forEach(
        (topic, index) => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "topic-card";


            card.innerHTML = `

                <span class="topic-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <div>

                    <h3>
                        ${topic.title}
                    </h3>

                    <p>
                        ${topic.description}
                    </p>

                </div>

                <span class="topic-arrow">
                    →
                </span>

            `;


            /* Open topic */

            card.addEventListener(
                "click",
                () => {

                    window.location.href =
                        `topic.html?language=${currentLanguage}&topic=${topic.id}`;

                }
            );


            list.appendChild(
                card
            );

        }
    );


    roadmapContent.appendChild(
        section
    );

}


/* =========================================
   START ROADMAP
   ========================================= */

showRoadmap(
    currentLanguage
);


/* =========================================
   BACK/FORWARD BROWSER SUPPORT
   ========================================= */

window.addEventListener(
    "popstate",
    () => {

        const params =
            new URLSearchParams(
                window.location.search
            );


        const language =
            params.get("language") ||
            "python";


        showRoadmap(
            language
        );

    }
);


/* =========================================
   DEBUG
   ========================================= */

console.log(
    "CodePath Roadmap Loaded:",
    currentLanguage
);
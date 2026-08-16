/* =========================================================
   CODEPATH — LANGUAGES.JS
   Language selection and navigation
   Python | C | Java | JavaScript
   ========================================================= */

"use strict";


/* =========================================================
   1. LANGUAGE DATA
   ========================================================= */

const programmingLanguages = {

    python: {
        name: "Python",
        description:
            "Learn Python from programming basics to object-oriented programming.",
        firstTopic: "beginner-1"
    },

    c: {
        name: "C",
        description:
            "Learn C programming, from basic syntax to pointers and structures.",
        firstTopic: "beginner-1"
    },

    java: {
        name: "Java",
        description:
            "Learn Java from basic syntax to object-oriented programming.",
        firstTopic: "beginner-1"
    },

    javascript: {
        name: "JavaScript",
        description:
            "Learn JavaScript from programming fundamentals to modern web development.",
        firstTopic: "beginner-1"
    }

};


/* =========================================================
   2. LANGUAGE URL HELPER
   ========================================================= */

function openLanguage(language) {

    if (!programmingLanguages[language]) {

        console.warn(
            `Unknown language: ${language}`
        );

        return;
    }

    const topic =
        programmingLanguages[language].firstTopic;

    window.location.href =
        `topics.html?language=${encodeURIComponent(
            language
        )}&topic=${encodeURIComponent(
            topic
        )}`;
}


/* =========================================================
   3. LANGUAGE CARDS
   ========================================================= */

function initializeLanguageCards() {

    const cards =
        document.querySelectorAll(
            "[data-language]"
        );

    cards.forEach(card => {

        const language =
            card.dataset.language;

        if (!programmingLanguages[language]) {
            return;
        }

        card.addEventListener(
            "click",
            () => {

                openLanguage(language);

            }
        );

        card.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    openLanguage(language);

                }

            }
        );

    });

}


/* =========================================================
   4. LANGUAGE BUTTONS
   ========================================================= */

function initializeLanguageButtons() {

    const buttons =
        document.querySelectorAll(
            ".language-button"
        );

    buttons.forEach(button => {

        const language =
            button.dataset.language;

        if (!programmingLanguages[language]) {
            return;
        }

        button.addEventListener(
            "click",
            () => {

                openLanguage(language);

            }
        );

    });

}


/* =========================================================
   5. DISPLAY LANGUAGE INFORMATION
   ========================================================= */

function displayLanguageInformation() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const language =
        (
            params.get("language") ||
            ""
        ).toLowerCase();

    const data =
        programmingLanguages[language];

    if (!data) {
        return;
    }


    const nameElement =
        document.getElementById(
            "selectedLanguageName"
        );

    const descriptionElement =
        document.getElementById(
            "selectedLanguageDescription"
        );


    if (nameElement) {

        nameElement.textContent =
            data.name;

    }


    if (descriptionElement) {

        descriptionElement.textContent =
            data.description;

    }

}


/* =========================================================
   6. HIGHLIGHT SELECTED LANGUAGE
   ========================================================= */

function highlightSelectedLanguage() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const selectedLanguage =
        (
            params.get("language") ||
            ""
        ).toLowerCase();


    const elements =
        document.querySelectorAll(
            "[data-language]"
        );


    elements.forEach(element => {

        element.classList.remove(
            "selected"
        );


        if (
            element.dataset.language ===
            selectedLanguage
        ) {

            element.classList.add(
                "selected"
            );

        }

    });

}


/* =========================================================
   7. START LEARNING BUTTONS
   ========================================================= */

function initializeStartLearningButtons() {

    const buttons =
        document.querySelectorAll(
            "[data-start-learning]"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const language =
                    button.dataset.startLearning;

                if (
                    programmingLanguages[
                        language
                    ]
                ) {

                    openLanguage(language);

                }

            }
        );

    });

}


/* =========================================================
   8. INITIALIZE
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeLanguageCards();

        initializeLanguageButtons();

        initializeStartLearningButtons();

        displayLanguageInformation();

        highlightSelectedLanguage();

    }
);


/* =========================================================
   9. EXPORT DATA FOR OTHER SCRIPTS
   ========================================================= */

window.CodePathLanguages =
    programmingLanguages;
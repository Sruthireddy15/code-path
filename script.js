/* =========================================================
   CODEPATH — script.js
   Homepage JavaScript
   ========================================================= */


/* =========================================================
   LANGUAGE DATA
   ========================================================= */

const languages = {
    python: {
        name: "Python",
        icon: "PY",
        page: "roadmap.html?language=python"
    },

    c: {
        name: "C",
        icon: "C",
        page: "roadmap.html?language=c"
    },

    java: {
        name: "Java",
        icon: "JAVA",
        page: "roadmap.html?language=java"
    },

    javascript: {
        name: "JavaScript",
        icon: "JS",
        page: "roadmap.html?language=javascript"
    }
};


/* =========================================================
   START LEARNING BUTTONS
   ========================================================= */

const startButtons =
    document.querySelectorAll(
        ".start-learning, .start-journey, [data-language]"
    );


startButtons.forEach(button => {

    button.addEventListener("click", function (event) {

        const selectedLanguage =
            this.dataset.language;

        if (selectedLanguage &&
            languages[selectedLanguage]) {

            window.location.href =
                languages[selectedLanguage].page;

            return;
        }

        /*
         * If the button doesn't have a language,
         * take the student to the language section.
         */

        const languageSection =
            document.querySelector("#languages");

        if (languageSection) {

            event.preventDefault();

            languageSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================================
   LANGUAGE CARDS
   ========================================================= */

const languageCards =
    document.querySelectorAll(".language-card");


languageCards.forEach(card => {

    card.style.cursor = "pointer";


    card.addEventListener("click", function () {

        const language =
            this.dataset.language;

        if (language &&
            languages[language]) {

            window.location.href =
                languages[language].page;

        }

    });

});


/* =========================================================
   KEYBOARD ACCESSIBILITY
   ========================================================= */

languageCards.forEach(card => {

    card.setAttribute(
        "tabindex",
        "0"
    );


    card.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                this.click();

            }

        }
    );

});


/* =========================================================
   NAVBAR SCROLL EFFECT
   ========================================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    function () {

        if (!navbar) return;


        if (window.scrollY > 30) {

            navbar.classList.add(
                "navbar-scrolled"
            );

        } else {

            navbar.classList.remove(
                "navbar-scrolled"
            );

        }

    }
);


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements =
    document.querySelectorAll(
        ".feature-card, " +
        ".language-card, " +
        ".cycle-card, " +
        ".journey-box"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    element.classList.add(
        "reveal"
    );

    revealObserver.observe(element);

});


/* =========================================================
   CURRENT YEAR
   ========================================================= */

const yearElement =
    document.querySelector("#currentYear");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   CONSOLE MESSAGE
   ========================================================= */

console.log(
    "%cCODEPATH",
    "color:#00ff88;font-size:20px;font-weight:bold;"
);

console.log(
    "%cLearn • Practice • Build",
    "color:#9aa59f;font-size:12px;"
);
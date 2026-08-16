/* =========================================
   CODEPATH — PROGRESS.JS
   ========================================= */


/* =========================================
   TOPIC COUNTS
   ========================================= */

const topicCounts = {
    python: 7,
    c: 19,
    java: 2,
    javascript: 2
};


/* =========================================
   LANGUAGE NAMES
   ========================================= */

const languageNames = {
    python: "Python",
    c: "C Programming",
    java: "Java",
    javascript: "JavaScript"
};


/* =========================================
   GET COMPLETED TOPICS
   ========================================= */

function getCompletedTopics(language) {

    let completed = [];

    const total =
        topicCounts[language] || 0;


    /*
     * topic.js stores progress like:
     *
     * codepath-c-beginner-1
     * codepath-c-intermediate-1
     * codepath-c-advanced-1
     *
     * We check all possible topic IDs.
     */

    const levels = [
        "beginner",
        "intermediate",
        "advanced"
    ];


    for (const level of levels) {

        for (let i = 1; i <= total; i++) {

            const key =
                `codepath-${language}-${level}-${i}`;


            if (
                localStorage.getItem(key) ===
                "completed"
            ) {

                completed.push({
                    key: key,
                    language: language,
                    topic: `${level}-${i}`
                });

            }

        }

    }


    return completed;
}


/* =========================================
   GET ALL COMPLETED TOPICS
   ========================================= */

function getAllCompletedTopics() {

    let allCompleted = [];

    Object.keys(topicCounts).forEach(
        language => {

            const completed =
                getCompletedTopics(language);

            allCompleted =
                allCompleted.concat(
                    completed
                );

        }
    );


    return allCompleted;
}


/* =========================================
   CALCULATE LANGUAGE PROGRESS
   ========================================= */

function getLanguageProgress(language) {

    const total =
        topicCounts[language] || 0;

    const completed =
        getCompletedTopics(language).length;


    if (total === 0) {
        return 0;
    }


    return Math.round(
        (completed / total) * 100
    );

}


/* =========================================
   UPDATE LANGUAGE CARD
   ========================================= */

function updateLanguageProgress(language) {

    const percentage =
        getLanguageProgress(language);

    const completed =
        getCompletedTopics(language).length;


    const percentageElement =
        document.getElementById(
            `${language}Percentage`
        );

    const progressElement =
        document.getElementById(
            `${language}Progress`
        );

    const topicsElement =
        document.getElementById(
            `${language}Topics`
        );


    if (percentageElement) {

        percentageElement.textContent =
            `${percentage}%`;

    }


    if (progressElement) {

        progressElement.style.width =
            `${percentage}%`;

    }


    if (topicsElement) {

        const total =
            topicCounts[language];

        topicsElement.textContent =
            `${completed} / ${total} topics completed`;

    }

}


/* =========================================
   UPDATE ALL LANGUAGES
   ========================================= */

function updateAllLanguages() {

    Object.keys(topicCounts).forEach(
        language => {

            updateLanguageProgress(
                language
            );

        }
    );

}


/* =========================================
   UPDATE OVERALL PROGRESS
   ========================================= */

function updateOverallProgress() {

    let totalTopics = 0;

    let completedTopics = 0;


    Object.keys(topicCounts).forEach(
        language => {

            totalTopics +=
                topicCounts[language];

            completedTopics +=
                getCompletedTopics(
                    language
                ).length;

        }
    );


    let percentage = 0;


    if (totalTopics > 0) {

        percentage =
            Math.round(
                (completedTopics /
                    totalTopics) *
                100
            );

    }


    const percentageElement =
        document.getElementById(
            "overallPercentage"
        );

    const progressElement =
        document.getElementById(
            "overallProgressFill"
        );

    const completedElement =
        document.getElementById(
            "completedTopics"
        );

    const totalElement =
        document.getElementById(
            "totalTopics"
        );


    if (percentageElement) {

        percentageElement.textContent =
            `${percentage}%`;

    }


    if (progressElement) {

        progressElement.style.width =
            `${percentage}%`;

    }


    if (completedElement) {

        completedElement.textContent =
            completedTopics;

    }


    if (totalElement) {

        totalElement.textContent =
            totalTopics;

    }

}


/* =========================================
   TOPIC NAME CONVERTER
   ========================================= */

function formatTopicName(topic) {

    return topic
        .replace(
            "beginner-",
            "Beginner "
        )
        .replace(
            "intermediate-",
            "Intermediate "
        )
        .replace(
            "advanced-",
            "Advanced "
        );

}


/* =========================================
   SHOW COMPLETED TOPICS
   ========================================= */

function displayCompletedTopics() {

    const container =
        document.getElementById(
            "completedList"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    const completed =
        getAllCompletedTopics();


    /* No completed topics */

    if (completed.length === 0) {

        container.innerHTML = `
            <div class="empty-progress">
                <p>
                    You haven't completed any topics yet.
                </p>

                <p>
                    Start learning and your completed
                    topics will appear here.
                </p>
            </div>
        `;

        return;

    }


    /* Display completed topics */

    completed.forEach(
        item => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "completed-topic";


            card.innerHTML = `
                <div class="completed-check">
                    ✓
                </div>

                <div>
                    <h3>
                        ${formatTopicName(
                            item.topic
                        )}
                    </h3>

                    <p>
                        ${languageNames[
                            item.language
                        ]}
                    </p>
                </div>
            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================
   CONTINUE LEARNING
   ========================================= */

function getNextTopic() {

    const languages =
        Object.keys(topicCounts);


    for (
        const language
        of languages
    ) {

        const total =
            topicCounts[language];


        const levels = [
            "beginner",
            "intermediate",
            "advanced"
        ];


        for (
            const level
            of levels
        ) {

            for (
                let i = 1;
                i <= total;
                i++
            ) {

                const key =
                    `codepath-${language}-${level}-${i}`;


                if (
                    localStorage.getItem(key)
                    !== "completed"
                ) {

                    return {
                        language:
                            language,

                        topic:
                            `${level}-${i}`
                    };

                }

            }

        }

    }


    return null;

}


/* =========================================
   UPDATE CONTINUE BUTTON
   ========================================= */

function updateContinueButton() {

    const button =
        document.querySelector(
            ".continue-button"
        );


    if (!button) {
        return;
    }


    const nextTopic =
        getNextTopic();


    if (!nextTopic) {

        button.textContent =
            "All Topics Completed ✓";

        button.href =
            "roadmap.html";

        return;

    }


    button.textContent =
        "Continue Learning →";


    button.href =
        `topic.html?language=${nextTopic.language}&topic=${nextTopic.topic}`;

}


/* =========================================
   REFRESH DASHBOARD
   ========================================= */

function updateDashboard() {

    updateAllLanguages();

    updateOverallProgress();

    displayCompletedTopics();

    updateContinueButton();

}


/* =========================================
   START
   ========================================= */

updateDashboard();


/* =========================================
   UPDATE WHEN PAGE BECOMES ACTIVE AGAIN
   ========================================= */

window.addEventListener(
    "focus",
    () => {

        updateDashboard();

    }
);


/* =========================================
   DEBUG MESSAGE
   ========================================= */

console.log(
    "CodePath Progress Dashboard Loaded"
);
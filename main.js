/* =========================================================
   CODEPATH — MAIN.JS
   Global website functionality
   ========================================================= */

"use strict";


/* =========================================================
   1. PAGE LOAD
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("CodePath loaded successfully.");

    initializeMobileMenu();
    initializeSmoothScrolling();
    initializeBackToTop();
    initializeCurrentYear();

});


/* =========================================================
   2. MOBILE MENU
   ========================================================= */

function initializeMobileMenu() {

    const menuButton =
        document.getElementById("menuButton");

    const navigation =
        document.querySelector(".main-navigation");

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", () => {

        const isOpen =
            navigation.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


/* =========================================================
   3. SMOOTH SCROLLING
   ========================================================= */

function initializeSmoothScrolling() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );

    links.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}


/* =========================================================
   4. BACK TO TOP BUTTON
   ========================================================= */

function initializeBackToTop() {

    const button =
        document.getElementById("backToTop");

    if (!button) {
        return;
    }

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 400) {

                button.classList.add("show");

            } else {

                button.classList.remove("show");

            }

        },
        { passive: true }
    );


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   5. CURRENT YEAR
   ========================================================= */

function initializeCurrentYear() {

    const yearElements =
        document.querySelectorAll(
            ".current-year"
        );

    const currentYear =
        new Date().getFullYear();

    yearElements.forEach(element => {

        element.textContent =
            currentYear;

    });

}


/* =========================================================
   6. ACTIVE NAVIGATION LINK
   ========================================================= */

function setActiveNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop() || "index.html";

    const navigationLinks =
        document.querySelectorAll(
            ".main-navigation a"
        );

    navigationLinks.forEach(link => {

        const href =
            link.getAttribute("href");

        if (!href) {
            return;
        }

        const linkPage =
            href.split("#")[0]
               .split("?")[0]
               .split("/")
               .pop();

        link.classList.remove("active");

        if (
            linkPage &&
            linkPage === currentPage
        ) {
            link.classList.add("active");
        }

    });

}


/* =========================================================
   7. CLOSE MOBILE MENU AFTER CLICK
   ========================================================= */

function closeMobileMenuAfterClick() {

    const navigation =
        document.querySelector(".main-navigation");

    const menuButton =
        document.getElementById("menuButton");

    if (!navigation) {
        return;
    }

    const links =
        navigation.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navigation.classList.remove(
                    "open"
                );

                if (menuButton) {

                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    });

}


/* =========================================================
   8. INITIALIZE ACTIVE NAVIGATION
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setActiveNavigation();
        closeMobileMenuAfterClick();

    }
);


/* =========================================================
   9. HANDLE ESCAPE KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Escape") {
            return;
        }

        const navigation =
            document.querySelector(
                ".main-navigation"
            );

        const menuButton =
            document.getElementById(
                "menuButton"
            );

        if (!navigation) {
            return;
        }

        navigation.classList.remove(
            "open"
        );

        if (menuButton) {

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/* =========================================================
   10. PREVENT EMPTY BUTTON ACTIONS
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "button[data-action]"
            );

        if (!button) {
            return;
        }

        const action =
            button.dataset.action;

        if (action === "scroll-top") {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    }
);
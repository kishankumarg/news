
/* ==========================================
   MONEYWISE NEWS HUB
   MAIN APPLICATION CONTROLLER
========================================== */

// IMPORT REQUIRED MODULES

import { loadNews } from "./news.js";

import { filterArticles } from "./filter.js";

import { renderArticles } from "./render.js";


// APPLICATION STATE

let newsData = {
    current_affairs: [],
    historical_articles: []
};

let activeView = "current";

let activeSector = "All";


// DOM ELEMENTS

const searchInput =
    document.getElementById("searchInput");

const articleContainer =
    document.getElementById("article-container");

const articlesHeading =
    document.getElementById("articles-heading");

const articlesSubheading =
    document.getElementById("articles-subheading");

const sectorButtons =
    document.querySelectorAll(".sector-btn");

const newsTabs =
    document.querySelectorAll(".news-tab");


// UPDATE PAGE HEADING

function updateHeading() {

    if (activeView === "current") {

        articlesHeading.textContent =
            "Latest Financial News";

        articlesSubheading.textContent =
            "Explore recent financial developments.";

    } else {

        articlesHeading.textContent =
            "Historical Financial Articles";

        articlesSubheading.textContent =
            "Learn from important financial events.";

    }
}


// GET ARTICLES BASED ON SELECTED TAB

function getActiveArticles() {

    return activeView === "current"
        ? newsData.current_affairs
        : newsData.historical_articles;

}


// DISPLAY ARTICLES

function displayArticles() {

    const articles = getActiveArticles();

    const searchText =
        searchInput.value.trim();

    const filteredArticles = filterArticles(
        articles,
        activeSector,
        searchText
    );

    renderArticles(filteredArticles);

    updateHeading();

}


// SWITCH BETWEEN CURRENT AND HISTORICAL NEWS

newsTabs.forEach(button => {

    button.addEventListener("click", () => {

        activeView = button.dataset.view;

        newsTabs.forEach(tab => {
            tab.classList.remove("active");
        });

        button.classList.add("active");

        displayArticles();

    });

});


// SECTOR FILTER FUNCTIONALITY

sectorButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeSector = button.dataset.sector;

        sectorButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayArticles();

    });

});


// SEARCH FUNCTIONALITY

searchInput.addEventListener("input", () => {

    displayArticles();

});


// LOAD NEWS DATA FROM JSON

async function initializeNewsHub() {

    try {

        articleContainer.textContent =
            "Loading financial articles...";

        newsData = await loadNews();

        if (
            !Array.isArray(newsData.current_affairs) ||
            !Array.isArray(newsData.historical_articles)
        ) {
            throw new Error("Invalid news data structure.");
        }

        displayArticles();

        console.log("MoneyWise News Hub loaded successfully!");

    } catch (error) {

        console.error(
            "News Hub loading error:",
            error
        );

        articleContainer.textContent =
            "Unable to load articles. Please check your JSON data and file paths.";

    }

}


// START APPLICATION

initializeNewsHub();

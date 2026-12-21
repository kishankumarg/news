
/* ==========================================
   MONEYWISE NEWS HUB
   NEWS DATA LOADER
========================================== */

// LOAD NEWS DATA FROM JSON FILE

export async function loadNews() {

    try {

        const response = await fetch(
            "./data/news_data.json"
        );

        // CHECK RESPONSE

        if (!response.ok) {

            throw new Error(
                "Unable to load news_data.json"
            );

        }

        // CONVERT JSON INTO JAVASCRIPT DATA

        const newsData = await response.json();

        // VALIDATE DATA STRUCTURE

        if (
            !Array.isArray(newsData.current_affairs) ||
            !Array.isArray(newsData.historical_articles)
        ) {

            throw new Error(
                "Invalid news data structure"
            );

        }

        console.log("News data loaded successfully!");

        return newsData;

    } catch (error) {

        console.error("News loading error:", error);

        throw error;

    }

}

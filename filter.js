
/* ==========================================
   MONEYWISE NEWS HUB
   ARTICLE FILTERING SYSTEM
========================================== */

export function filterArticles(
    articles,
    selectedSector,
    searchText
) {

    // CHECK EACH ARTICLE

    return articles.filter(article => {

        // SECTOR FILTER

        const matchesSector =
            selectedSector === "All" ||
            article.sector === selectedSector;


        // SEARCH FILTER

        const searchableText = [

            article.title || "",
            article.summary || "",
            article.publisher || "",
            article.sector || "",
            article.background || "",
            article.causes || "",
            article.impact || "",
            article.lessons || ""

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchableText.includes(
                searchText.toLowerCase()
            );


        // RETURN MATCHING ARTICLES

        return matchesSector && matchesSearch;

    });

}

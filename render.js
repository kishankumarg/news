
/* ==========================================
   MONEYWISE NEWS HUB
   ARTICLE CARD RENDERING SYSTEM
========================================== */

export function renderArticles(articles) {

    const container =
        document.getElementById("article-container");

    // CLEAR PREVIOUS ARTICLES

    container.replaceChildren();

    // CHECK IF ARTICLES ARE AVAILABLE

    if (!articles || articles.length === 0) {

        const emptyMessage = document.createElement("div");

        emptyMessage.className = "empty-state";

        emptyMessage.textContent =
            "No articles found. Try another sector or search.";

        container.appendChild(emptyMessage);

        return;
    }

    // CREATE ARTICLE CARDS

    articles.forEach(article => {

        const isHistorical =
            article.type === "historical" ||
            article.year !== undefined;

        // MAIN CARD

        const card = document.createElement("article");

        card.className = isHistorical
            ? "historical-card"
            : "news-card";


        // SECTOR LABEL

        const sector = document.createElement("span");

        sector.textContent = article.sector || "General";


        // ARTICLE TITLE

        const title = document.createElement("h3");

        title.textContent =
            article.title || "Untitled Article";


        // PUBLISHER AND DATE

        const meta = document.createElement("div");

        meta.className = "article-meta";

        if (isHistorical) {

            meta.textContent =
                `Historical Event | ${article.year || "Year unavailable"}`;

        } else {

            meta.textContent =
                `${article.publisher || "Publisher unavailable"} | ${article.date || "Date unavailable"}`;

        }


        // ARTICLE IMAGE (OPTIONAL)

        if (article.image) {

            const image = document.createElement("img");

            image.src = article.image;

            image.alt = article.title || "News article image";

            image.loading = "lazy";

            image.onerror = () => {
                image.remove();
            };

            card.appendChild(image);

        }


        // ARTICLE SUMMARY

        const summary = document.createElement("p");

        summary.textContent =
            article.summary || "No summary available.";


        // ARTICLE DETAILS

        card.append(
            sector,
            title,
            meta,
            summary
        );


        // HISTORICAL INFORMATION

        if (isHistorical) {

            const detailFields = [
                ["Background", article.background],
                ["Causes", article.causes],
                ["Impact", article.impact],
                ["Lessons", article.lessons]
            ];

            detailFields.forEach(([label, value]) => {

                if (value) {

                    const paragraph =
                        document.createElement("p");

                    const strong =
                        document.createElement("strong");

                    strong.textContent = label + ": ";

                    paragraph.append(
                        strong,
                        document.createTextNode(value)
                    );

                    card.appendChild(paragraph);

                }

            });

        }


        // SOURCE LINK


        // MONEYWISE READ MORE LINK

        const link = document.createElement("a");

        link.href =
            `article.html?id=${encodeURIComponent(article.id)}`;

        link.textContent = "Read More →";

        link.className = "read-more";

        card.appendChild(link);


        // ADD CARD TO PAGE

        container.appendChild(card);

    });

}

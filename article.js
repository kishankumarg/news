
async function loadArticle() {
    const articleContainer = document.getElementById("full-article");
    const articleId = new URLSearchParams(window.location.search).get("id");

    try {
        const response = await fetch("./data/news_data.json");

        if (!response.ok) {
            throw new Error("Unable to load article data.");
        }

        const data = await response.json();

        const allArticles = [
            ...data.current_affairs,
            ...data.historical_articles
        ];

        const article = allArticles.find(
            item => String(item.id) === articleId
        );
        const articleText = [
            article?.title || "",
            article?.summary || "",
            article?.content || "",
            article?.background || "",
            article?.causes || "",
            article?.impact || "",
            article?.lessons || ""
        ].join(" ");

        const wordCount = articleText.trim().split(/\s+/).filter(Boolean).length;

        const readingTime = Math.max(1, Math.ceil(wordCount / 200));

        if (!article) {
            articleContainer.textContent = "Article not found.";
            return;
        }

        articleContainer.innerHTML = `
            <p class="article-sector">${article.sector || ""}</p>
            <h1>${article.title}</h1>
            <p class="article-meta">
             ${article.publisher || "MoneyWise"}
             ${article.date ? " | " + article.date : ""}
             ${article.year ? " | " + article.year : ""}
    |        ${readingTime} min read
            </p>

            <p class="article-summary">${article.summary || ""}</p>

            ${article.content ? `
                <div class="article-content">
                    ${article.content
                    .split("\n\n")
                    .map(paragraph => `<p>${paragraph}</p>`)
                    .join("")}
                </div>
            ` : ""}


            ${article.background ? `
                <h2>Background</h2>
                <p>${article.background}</p>
            ` : ""}

            ${article.causes ? `
                <h2>Causes</h2>
                <p>${article.causes}</p>
            ` : ""}

            ${article.impact ? `
                <h2>Impact</h2>
                <p>${article.impact}</p>
            ` : ""}

            ${article.lessons ? `
                <h2>Key Lessons</h2>
                <p>${article.lessons}</p>
            ` : ""}

            ${article.source_url ? `
                <p class="article-source">
                    Reference:
                    <a href="${article.source_url}"
                       target="_blank"
                       rel="noopener noreferrer">
                       Visit original source
                    </a>
                </p>
            ` : ""}
        `;

        // PREVIOUS AND NEXT ARTICLE NAVIGATION

        const currentIndex = allArticles.findIndex(
            item => String(item.id) === articleId
        );

        const navigation = document.createElement("nav");
        navigation.className = "article-navigation";

        if (currentIndex > 0) {
            const previousLink = document.createElement("a");

            previousLink.href =
                `article.html?id=${encodeURIComponent(allArticles[currentIndex - 1].id)}`;

            previousLink.textContent = "← Previous Article";

            navigation.appendChild(previousLink);
        }

        if (currentIndex < allArticles.length - 1) {
            const nextLink = document.createElement("a");

            nextLink.href =
                `article.html?id=${encodeURIComponent(allArticles[currentIndex + 1].id)}`;

            nextLink.textContent = "Next Article →";

            navigation.appendChild(nextLink);
        }

        articleContainer.appendChild(navigation);

        // SHARE ARTICLE BUTTON

        const shareButton = document.createElement("button");

        shareButton.textContent = "↗ Share Article";

        shareButton.className = "share-article-btn";

        shareButton.addEventListener("click", async () => {
            const shareData = {
                title: article.title,
                text: article.summary || "Read this article on MoneyWise.",
                url: window.location.href
            };

            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else if (navigator.clipboard) {
                    await navigator.clipboard.writeText(
                        window.location.href
                    );

                    shareButton.textContent = "Link Copied!";
                } else {
                    window.prompt("Copy this article link:", window.location.href);
                }
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Sharing failed:", error);
                }
            }
        });

        articleContainer.appendChild(shareButton);



        document.title = article.title + " | MoneyWise";

    } catch (error) {
        console.error(error);
        articleContainer.textContent =
            "Unable to load this article. Please try again.";
    }
}

loadArticle();

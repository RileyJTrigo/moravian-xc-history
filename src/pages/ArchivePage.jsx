import { useState } from "react";
import seasons from "../data/seasons/index.js";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";
function ArchivePage() {
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("all");
    const articles = seasons.flatMap((season) =>
    season.articles.map((article) => ({
        ...article,
        year: season.year,
    }))
    );
    const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesYear =
        selectedYear === "all" ||
        article.year === Number(selectedYear);

    return matchesSearch && matchesYear;
    });
    return (
    <section className="season-page">
        <div className="season-heading">
        <p className="eyebrow">THE NEWSPAPER COLLECTION</p>
        <h2>Article Archive</h2>
        <p>
            Browse newspaper coverage documenting the history of Moravian
            cross country.
        </p>
        </div>

        <div className="archive-controls">
        <input
            type="text"
            placeholder="Search article titles..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
            value={selectedYear}
            onChange={(event) => setSelectedYear(event.target.value)}
        >
            <option value="all">All Years</option>

            {seasons.map((season) => (
            <option key={season.year} value={season.year}>
                {season.year}
            </option>
            ))}
        </select>
        </div>

        <p className="archive-count">
        Showing {filteredArticles.length} articles
        </p>

        <div className="article-list">
        {filteredArticles.map((article) => (
        <ArticleCard
            key={`${article.year}-${article.id}`}
            article={article}
            onRead={() => setSelectedArticle(article)}
        />
        ))}
        </div>
        <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        />

        {filteredArticles.length === 0 && (
        <p className="archive-empty">
            No articles found. Try a different search or year.
        </p>
        )}
    </section>
    );
}

export default ArchivePage;

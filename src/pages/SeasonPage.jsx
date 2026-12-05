
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";
import seasons from "../data/seasons/index.js";

function SeasonPage() {
  const { year } = useParams();

  const season = seasons.find(
    (item) => item.year === Number(year)
  );
  const currentIndex = seasons.findIndex(
  (item) => item.year === Number(year)
  );

const previousSeason = seasons[currentIndex - 1];
const nextSeason = seasons[currentIndex + 1];

  const [selectedArticle, setSelectedArticle] = useState(null);

  if (!season) {
    return (
      <section className="season-page">
        <h2>Season not found.</h2>
      </section>
      
    );
  }

  return (
    <section className="season-page">
        <Link to="/seasons" className="back-link">
          ← Back to All Seasons
        </Link>
      <div className="season-heading">
        <p className="eyebrow">EXPLORE THE SEASONS</p>
        <h2>{season.year}: {season.title}</h2>
        <h3>{season.subtitle}</h3>
        <p>{season.introduction}</p>
      </div>

      <div className="article-list">
        {season.articles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            onRead={() => setSelectedArticle(article)}
          />
        ))}
      </div>

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
      <div className="season-navigation">
        {previousSeason ? (
          <Link to={`/seasons/${previousSeason.year}`}>
            ← {previousSeason.year}: {previousSeason.title}
          </Link>
        ) : (
          <span></span>
        )}

        {nextSeason && (
          <Link to={`/seasons/${nextSeason.year}`}>
            {nextSeason.year}: {nextSeason.title} →
          </Link>
        )}
      </div>
    </section>
  );
}

export default SeasonPage;


import ArticleCard from "../components/ArticleCard";

function SeasonPage({ season }) {
  return (
    <section className="season-page">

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
          />
        ))}
      </div>

    </section>
  );
}

export default SeasonPage;

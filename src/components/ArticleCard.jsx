
function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <div className="article-image">
        Newspaper clipping
      </div>

      <div className="article-content">
        <p className="article-date">
          {article.date || "Date to be added"}
        </p>

        <h3>{article.title}</h3>

        <p>{article.description}</p>

        <button>Read Article</button>
      </div>
    </article>
  );
}

export default ArticleCard;

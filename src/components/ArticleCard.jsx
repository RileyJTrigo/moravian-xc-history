
function ArticleCard({ article, onRead }) {
  return (
    <article className="article-card">
      <div className="article-image">
        <img
          src={article.images[0]}
          alt={`Newspaper clipping: ${article.title}`}
        />
      </div>

      <div className="article-content">
        <p className="article-date">
          {article.date || "Date to be added"}
        </p>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <button onClick={onRead}>Read Article</button>
      </div>
    </article>
  );
}

export default ArticleCard;

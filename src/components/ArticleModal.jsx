
function ArticleModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="article-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          Close ✕
        </button>

        <p className="article-date">
          {article.date || "Date to be added"}
        </p>

        <h2>{article.title}</h2>

        <img
          src={article.image}
          alt={`Newspaper clipping: ${article.title}`}
        />

        {article.transcription && (
          <div className="transcription">
            <h3>Article Transcription</h3>
            <p>{article.transcription}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleModal;

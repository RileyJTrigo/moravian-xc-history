
import { useEffect, useState } from "react";

function ArticleModal({ article, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Reset to the first image whenever a new article is opened.
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [article]);

  // Close the modal when Escape is pressed.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!article) return null;

  const images = article.images;

  function handlePrevious() {
    setCurrentImageIndex((current) => current - 1);
  }

  function handleNext() {
    setCurrentImageIndex((current) => current + 1);
  }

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
          src={images[currentImageIndex]}
          alt={`Newspaper clipping: ${article.title}, page ${
            currentImageIndex + 1
          }`}
        />

        {images.length > 1 && (
          <div className="image-navigation">
            <button
              onClick={handlePrevious}
              disabled={currentImageIndex === 0}
            >
              ← Previous
            </button>

            <p>
              Page {currentImageIndex + 1} of {images.length}
            </p>

            <button
              onClick={handleNext}
              disabled={currentImageIndex === images.length - 1}
            >
              Next →
            </button>
          </div>
        )}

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

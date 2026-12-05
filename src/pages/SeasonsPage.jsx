
import { Link } from "react-router-dom";
import seasons from "../data/seasons/index.js";

function SeasonsPage() {
  return (
    <section className="season-page">
      <div className="season-heading">
        <p className="eyebrow">EXPLORE THE YEARS</p>
        <h2>Browse by Season</h2>
        <p>
          Explore individual seasons of Moravian cross country,
          from the program's beginnings to more recent years.
        </p>
      </div>

      <div className="season-grid">
        {seasons.map((season) => (
          <Link
            to={`/seasons/${season.year}`}
            className="season-link"
            key={season.year}
          >
            <div className="season-card">
              <p>{season.year}</p>
              <h3>{season.title}</h3>
              <span>Explore Season →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default SeasonsPage;

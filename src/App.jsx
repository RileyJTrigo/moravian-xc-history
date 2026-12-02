
import Navbar from "./components/Navbar";
import SeasonPage from "./pages/SeasonPage";
import seasons from "./data/seasons";

function App() {
  const firstSeason = seasons[0];

  return (
    <div>
      <header>
        <Navbar />
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">
            THE HISTORY OF MORAVIAN CROSS COUNTRY
          </p>

          <h1>The Running Years</h1>

          <p className="subtitle">
            More than six decades of miles, meets, and memories.
          </p>

          <p className="intro">
            Explore the history of Moravian cross country
            through the newspaper coverage that documented
            generations of runners, coaches, and competition.
          </p>
        </section>

        <SeasonPage season={firstSeason} />
      </main>
    </div>
  );
}

export default App;

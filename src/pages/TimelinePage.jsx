import timeline from "../data/timeline";
import { Link } from "react-router-dom";
function TimelinePage() {
    const timelineEntries = timeline;
    return (
    <section className="season-page">
        <div className="season-heading">
        <p className="eyebrow">THE PROGRAM THROUGH THE YEARS</p>
        <h2>Program Timeline</h2>
        <p>
            Explore the major eras, milestones, and developments in Moravian
            cross country history.
        </p>
        </div>

        <div className="timeline-list">
        {timelineEntries.map((entry) => (
            <article className="timeline-entry" key={entry.id}>
            <p className="timeline-period">{entry.period}</p>

            <h3>{entry.title}</h3>

            <p className="timeline-description">
                {entry.description}
            </p>

            <ul>
                {entry.milestones.map((milestone, index) => (
                <li key={index}>{milestone}</li>
                ))}
            </ul>
            <Link
            to={`/seasons/${entry.year}`}
            className="timeline-link"
            >
            Explore the {entry.year} Season →
            </Link>
            </article>
        ))}
        </div>
    </section>
    );
}

export default TimelinePage;


import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>
        <Link to="/">The Running Years</Link>
      </h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/timeline">Timeline</Link>
        <Link to="/seasons">Seasons</Link>
        <Link to="/archive">Archive</Link>
      </div>
    </nav>
  );
}

export default Navbar;

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>AirAware AI</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/citizen">Citizen</Link>
        <Link to="/policy">Policy</Link>
      </div>
    </nav>
  );
}

export default Navbar;

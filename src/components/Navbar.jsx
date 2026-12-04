import { Calculator, ArrowUpRight } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <a href="https://creditsamadhaan.com/" className="brand">

        <div className="brand-icon">
          <Calculator size={24} />
        </div>

        <span>Credit Samadhaan</span>

      </a>

      <nav className="nav-links">

        <a href="https://creditsamadhaan.com/">
          Home
        </a>

        <a href="https://creditsamadhaan.com/services/">
          Services
        </a>

        <a
          className="nav-button"
          href="https://creditsamadhaan.com/guides/how-to-improve-cibil-score/"
        >
          Credit Score Guide
          <ArrowUpRight size={16} />
        </a>

      </nav>

    </header>
  );
}

export default Navbar;
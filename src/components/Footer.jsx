import { Calculator } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">
        <Calculator size={24} />
        <h3>Credit Samadhaan</h3>
      </div>

      <p>
        Promoting financial awareness and
        responsible borrowing.
      </p>

      <div className="footer-links">

        <a href="https://creditsamadhaan.com/">
          Home
        </a>

        <a href="https://creditsamadhaan.com/our-network/about/">
          About Us
        </a>

        <a href="https://creditsamadhaan.com/services/">
          Services
        </a>

      </div>

      <div className="footer-bottom">
        EMI Calculator — Developer Assignment
      </div>

    </footer>
  );
}

export default Footer;
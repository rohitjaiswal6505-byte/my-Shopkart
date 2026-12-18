import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        

        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
          <Link to="/cart">Cart</Link>
        </div>


        <div className="footer-section">
          <h3>Contact Us</h3>
          <p> Mumbai, India</p>
          <p> support@shopkart.com</p>
          <p> 9876543210</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>YouTube</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Shopkart.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
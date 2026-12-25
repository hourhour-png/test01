import "./Footer.css" 
function Footer({ onNavigate }) {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div>
          <h2>My<span>Store</span></h2>
          <p>Your best online shopping destination.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <button onClick={() => onNavigate("home")}>Home</button>
          <button onClick={() => onNavigate("products")}>Products</button>
          <button onClick={() => onNavigate("cart")}>Cart</button>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>Email: mystore@gmail.com</p>
          <p>Phone: 012 345 678</p>
          <p>Phnom Penh, Cambodia</p>
        </div>

        <div>
          <h3>Follow Us</h3>
          <a href="">Facebook</a>
          <a href="">telegram</a>
          <a href="">instagram</a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MyStore. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;

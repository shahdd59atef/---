import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="logo-section">
          <img src="https://adasa-psi.vercel.app/assets/logo-GdqARQRt.png" alt="عدسة" className="logo-img" />
          <div className="logo-text">
            <h3 className="logo-title">عدسة</h3>
            <p className="logo-subtitle">عالم التصوير الفوتوغرافي</p>
          </div>
        </Link>

        <div className="nav-links-container">
          <Link to="/" className="nav-link">الرئيسية</Link>
          <Link to="/blog" className="nav-link">المدونة</Link>
          <Link to="/about" className="nav-link">من نحن</Link>
        </div>

        <button className="nav-button">ابدأ القراءه</button>
      </div>
    </nav>
  );
}

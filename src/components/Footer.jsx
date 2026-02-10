import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h4 className="footer-title">عدسة</h4>
          <p className="footer-description">دونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
          <div className="social-icons">
            <a href="#" className="social-icon">f</a>
            <a href="#" className="social-icon">t</a>
            <a href="#" className="social-icon">in</a>
            <a href="#" className="social-icon">ig</a>
          </div>
        </div>
        <div className="footer-column">
          <h4 className="footer-title">استكشف</h4>
          <ul className="footer-links">
            <li><a href="/سياسة-الخصوصية">سياسة الخصوصية</a></li>
            <li><a href="/الرئيسية">الرئيسية</a></li>
           <li><a href="/المدونة">المدونة</a></li>
            <li><a href="/من-نحن">من نحن</a></li>
            
          </ul>
        </div>
        <div className="footer-column">
          <h4 className="footer-title">ابقى على اطلاع</h4>
          <p className="footer-description">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <div className="newsletter">
            <input 
              type="email" 
              placeholder="بريدك الإلكتروني" 
              className="newsletter-input"
            />
            <button className="newsletter-btn">اشترك</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 عدسة. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}

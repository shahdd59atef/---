import '../styles/NewsletterCard.css';

export default function NewsletterCard() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('شكراً للاشتراك!');
  };

  return (
    <section className="newsletter-card-section">
      <div className="newsletter-card">
        <div className="mail-icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="8" fill="#FA9D1D"/>
            <path d="M10 15L20 22L30 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10 15C10 13.9 10.9 13 12 13H28C29.1 13 30 13.9 30 15V25C30 26.1 29.1 27 28 27H12C10.9 27 10 26.1 10 25V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
        <div className="newsletter-card-content">
          <h2 className="newsletter-title">
            الاشتراك في <span className="title-highlight">نشرتنا الإخبارية</span>
          </h2>

          <p className="newsletter-description">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-subscribe-btn">
              اشترك الآن
            </button>
          </form>
          <div className="newsletter-footer">
            <div className="benefits">
              <span className="benefit-item">بدون إزعاج</span>
              <span className="benefit-separator">•</span>
              <span className="benefit-item">إلغاء الاشتراك في أي وقت</span>
              <span className="benefit-separator">•</span>
              <span className="benefit-item">محترفون</span>
            </div>

            <div className="social-proof">
              <div className="avatars">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=30&h=30&fit=crop" alt="subscriber" className="avatar" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=30&h=30&fit=crop" alt="subscriber" className="avatar" />
                <img src="https://images.unsplash.com/photo-1507009596925-ceb92e1a683a?w=30&h=30&fit=crop" alt="subscriber" className="avatar" />
              </div>
              <span className="proof-text">اشترك +10,000 مصور</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

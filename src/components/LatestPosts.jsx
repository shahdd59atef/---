import '../styles/LatestPosts.css';
import blogData from '../data/data.json';

export default function LatestPosts() {
  const posts = blogData.posts
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section className="latest-section">
      <div className="latest-header">
        <div className="latest-title-container">
          <h2 className="latest-title">أحدث المقالات</h2>
          <p className="latest-subtitle">اكتشف آخر التحديثات والنصائح من مجتمعنا</p>
        </div>
        <a href="#" className="view-all-link">عرض جميع المقالات ←</a>
      </div>

      <div className="latest-grid">
        {posts.map(post => (
          <article key={post.id} className="latest-card">
            <div className="card-image-wrapper">
              <img src={post.image} alt={post.title} className="card-main-image" />
              <span className="card-category">{post.category}</span>
            </div>

            <div className="card-body">
              <div className="card-meta">
                <span className="card-date">{post.date}</span>
                <span className="card-separator">•</span>
                <span className="card-read-time">{post.readTime}</span>
              </div>

              <h3 className="card-title">{post.title}</h3>
              <p className="card-description">{post.description}</p>

              <div className="card-author">
                <img src={post.author?.avatar} alt={post.author?.name} className="author-avatar" />
                <span className="author-name">{post.author?.name}</span>
                <span className="read-arrow">→</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

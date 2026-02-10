import '../styles/FeaturedPosts.css';

export default function FeaturedPosts({ posts }) {
  const featuredPosts = posts.filter(post => post.featured);

  return (
    <section className="featured-section">
      <div className="featured-header">
        <h2 className="featured-title">مقالات مختارة</h2>
        <p className="featured-subtitle">محتوى منتقى لبدء رحلة تعلمك</p>
      </div>

      <div className="featured-grid">
        {featuredPosts.map(post => (
          <div key={post.id} className="featured-card">
            <div className="card-image-container">
              <img src={post.image} alt={post.title} className="card-image" />
              <span className="featured-badge">مميز ⭐</span>
            </div>

            <div className="card-content">
              <span className="category-badge">{post.category}</span>
              <h3 className="card-title">{post.title}</h3>
              <p className="card-description">{post.description}</p>

              <div className="card-footer">
                <div className="author-info">
                  <img src={post.author?.avatar} alt={post.author?.name} className="author-avatar" />
                  <span className="author-name">{post.author?.name}</span>
                </div>
                <button className="read-btn">اقرأ المقال ←</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

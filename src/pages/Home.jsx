import FeaturedPosts from '../components/FeaturedPosts';
import LatestPosts from '../components/LatestPosts';
import NewsletterCard from '../components/NewsletterCard';
import blogData from '../data/data.json';


export default function Home() {
  const stats = [
    { number: blogData.posts.length.toString(), label: 'مقالات' },
    { number: blogData.categories.length.toString(), label: 'تصنيفات' },
    { number: '1K+', label: 'قراء' },
    { number: '∞', label: 'إلهام' }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>
            اكتشف <span className="highlight">فن</span> التصوير الفوتوغرافي
          </h1>
          <p className="hero-description">
انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="buttons">
            <button className="btn btn-secondary">اعرف المزيد</button>
            <button className="btn btn-primary">استكشف المقالات</button>
          </div>
        </div>
      </section>
      <section className="stats">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      <FeaturedPosts posts={blogData.posts} />

      <LatestPosts posts={blogData.posts} />

      <NewsletterCard />
    </div>
  );
}

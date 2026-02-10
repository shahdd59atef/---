import '../styles/BlogCard.css';

const BlogCard = ({ blog }) => {
  return (
    <div className="blog-card">
      <img
        src={blog.image}
        alt={blog.title}
        className="blog-image"
      />
      <div className="blog-content">
        <h3 className="blog-title">{blog.title}</h3>
        <p className="blog-excerpt">{blog.excerpt}</p>
        <div className="blog-footer">
          <div className="author-info">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="author-avatar"
            />
            <div className="author-details">
              <p className="author-name">{blog.author.name}</p>
              <p className="author-role">{blog.author.role}</p>
            </div>
          </div>
          <button className="read-btn">←</button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;

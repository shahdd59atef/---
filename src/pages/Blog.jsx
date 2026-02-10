import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import BlogCard from '../components/BlogCard';
import Pagination from '../components/Pagination';
import blogData from '../data/data.json';
import '../styles/Blog.css';

const blogPosts = blogData.posts || [];
const allCategories = [
  { name: 'جميع المقالات', count: blogPosts.length, color: 'orange' },
  ...(blogData.categories || [])
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  const filteredBlogs = blogPosts.filter((blog) => {
    const matchesSearch = searchTerm === '' ||
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = filteredBlogs.slice(startIndex, startIndex + blogsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="blog-hero-content">
          <h1>استكشف مقالاتنا</h1>
          <p>اكتشف أحدث التقنيات والنصائح في عالم التصوير الفوتوغرافي مع خبرائنا</p>
          <SearchBar onSearch={setSearchTerm} />
        </div>
      </section>

      <section className="filter-section">
        <div className="filter-container">
          <CategoryFilter />
        </div>
      </section>

      <section className="blog-grid-section">
        <div className="blog-container">
          <div className="blog-count">
            {filteredBlogs.length} مقال تم العثور عليه
          </div>
          {filteredBlogs.length > 0 ? (
            <>
              <div className="blog-grid">
                {currentBlogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>
              {totalPages > 1 && (
                <Pagination
                  totalPages={totalPages}
                  currentPage={currentPage}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          ) : (
            <div className="no-results">
              <h3>لم يتم العثور على مقالات مطابقة</h3>
              <p>جرب تغيير الفئة أو تعديل بحثك</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

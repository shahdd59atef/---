import React from 'react';
import BlogCard from './BlogCard';

const BlogGrid = ({ filteredPosts, viewMode }) => {
  if (filteredPosts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-gray-500 text-lg mb-4 font-tajawal">
          لم يتم العثور على مقالات مطابقة
        </div>
        <p className="text-gray-600 font-tajawal">
          جرب تغيير الفئة أو تعديل بحثك
        </p>
      </div>
    );
  }

  return (
    <div className={`grid gap-6 ${
      viewMode === 'grid' 
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
        : 'grid-cols-1'
    }`}>
      {filteredPosts.map((post) => (
        <BlogCard key={post.id} blog={post} />
      ))}
    </div>
  );
};

export default BlogGrid;

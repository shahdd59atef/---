import React, { useState, useEffect, useMemo } from 'react';
import { Grid, Menu } from 'lucide-react';
import BlogHero from '../components/BlogHero';
import BlogGrid from '../components/BlogGrid';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import blogData from '../data/data.json';
import '../styles/Blog.css';

const mockBlogPosts = blogData.posts;
const mockCategories = blogData.categories;

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('جميع المقالات');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const filteredPosts = useMemo(() => {
    let filtered = mockBlogPosts;
    if (activeCategory !== 'جميع المقالات') {
      filtered = filtered.filter(post => post.category === activeCategory);
    }
    if (searchQuery.trim()) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-black">
      <BlogHero />
      <section className="px-6 py-8 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div className="flex-1 lg:flex-none">
              <CategoryFilter />
            </div>
            <div className="flex items-center gap-4">
              <SearchBar onSearch={setSearchQuery} />
              <div className="flex bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-orange-600 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-orange-600 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Menu size={18} />
                </button>
              </div>
            </div>
          </div>
          <div className="text-gray-400 text-sm mb-6 font-tajawal">
            {filteredPosts.length} مقال تم العثور عليه
          </div>
          <BlogGrid 
            filteredPosts={filteredPosts} 
            viewMode={viewMode} 
          />
        </div>
      </section>
    </div>
  );
};

export default BlogPage;

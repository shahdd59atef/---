import React, { useState } from 'react';
import './CategoryFilter.css';

const CategoryFilter = () => {
  const categories = ['All Articles', 'Technology', 'Design', 'Lifestyle', 'Travel'];
  const [activeCategory, setActiveCategory] = useState('All Articles');

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`category-button ${activeCategory === category ? 'active' : ''}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

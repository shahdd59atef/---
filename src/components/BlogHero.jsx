import React from 'react';

const BlogHero = () => {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-grid-pattern"></div>
      </div>
      <div className="relative z-10 px-6 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-white bg-clip-text text-transparent font-tajawal">
          استكشف مقالاتنا
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto font-tajawal">
          اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
        </p>
      </div>
    </section>
  );
};

export default BlogHero;

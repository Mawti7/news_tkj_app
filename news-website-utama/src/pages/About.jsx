import React from 'react'

const About = () => {
  return (
    <div>
      {/* Grid Berita */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-10">
          {filteredArticles.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full">
              Tidak ada berita ditemukan.
            </p>
          ) : (
            filteredArticles.map((news, index) => (
              <CardBerita
                key={news.id}
                news={news}
                index={index}
                getCategoryStyle={getCategoryStyle}
              />
            ))
          )}
        </div>
    </div>
  )
}

export default About 
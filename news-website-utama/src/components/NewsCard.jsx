import React from 'react';
import { Edit, Trash2 } from 'lucide-react';

const NewsCard = ({ news, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
      <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-2 flex-1">{news.title}</h3>
          <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${news.status === 'published'
            ? 'bg-green-100 text-green-800'
            : 'bg-orange-100 text-orange-800'
            }`}>
            {news.status}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{news.content}</p>
        <div className="text-sm text-gray-500 mb-4 space-y-1">
          <p><span className="font-medium">Kategori:</span> {news.category.name}</p>
          <p><span className="font-medium">Penulis:</span> {news.author}</p>
          <p><span className="font-medium">Tanggal:</span> {news.created_at}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 flex items-center justify-center"
          >
            <Edit size={14} className="mr-1" />
            Edit
          </button>
          <button
            onClick={onDelete}
            className="flex-1 bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 flex items-center justify-center"
          >
            <Trash2 size={14} className="mr-1" />
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
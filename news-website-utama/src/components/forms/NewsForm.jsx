import React, { useState, useEffect } from 'react';

const NewsForm = ({ currentUser, news, setNews, selectedNews, modalType, onClose }) => {
  const [formData, setFormData] = useState({
    judul: '',
    isi: '',
    kategori: '',
    status: 'draft',
    gambar: 'https://via.placeholder.com/400x200'
  });

  useEffect(() => {
    if (selectedNews) {
      setFormData(selectedNews);
    }
  }, [selectedNews]);

  const handleSubmit = () => {
    if (!formData.judul || !formData.isi || !formData.kategori) {
      alert('Judul, isi, dan kategori harus diisi!');
      return;
    }

    const newNews = {
      id: modalType === 'add' ? Date.now() : selectedNews.id,
      judul: formData.judul,
      isi: formData.isi,
      kategori: formData.kategori,
      status: formData.status,
      penulis: formData.penulis || currentUser.nama,
      tanggal: modalType === 'add' ? new Date().toISOString().split('T')[0] : selectedNews.tanggal,
      gambar: formData.gambar
    };
    
    if (modalType === 'add') {
      setNews([...news, newNews]);
    } else {
      setNews(news.map(n => n.id === selectedNews.id ? newNews : n));
    }
    onClose();
  };

  return (
    <div>
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Judul Berita
        </label>
        <input
          type="text"
          value={formData.judul}
          onChange={(e) => setFormData({...formData, judul: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Masukkan judul berita"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Isi Berita
        </label>
        <textarea
          value={formData.isi}
          onChange={(e) => setFormData({...formData, isi: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
          placeholder="Tulis isi berita di sini..."
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Kategori
        </label>
        <select
          value={formData.kategori}
          onChange={(e) => setFormData({...formData, kategori: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Pilih Kategori</option>
          <option value="Teknologi">Teknologi</option>
          <option value="Ekonomi">Ekonomi</option>
          <option value="Politik">Politik</option>
          <option value="Olahraga">Olahraga</option>
          <option value="Hiburan">Hiburan</option>
          <option value="Pendidikan">Pendidikan</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          URL Gambar
        </label>
        <input
          type="url"
          value={formData.gambar}
          onChange={(e) => setFormData({...formData, gambar: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://example.com/image.jpg"
        />
        <p className="text-xs text-gray-500 mt-1">
          Gunakan URL gambar atau biarkan default
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Status Publikasi
        </label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="draft">Draft (Belum dipublikasikan)</option>
          <option value="published">Published (Dipublikasikan)</option>
        </select>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Batal
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {modalType === 'add' ? 'Tambah Berita' : 'Update Berita'}
        </button>
      </div>
    </div>
  );
};

export default NewsForm;
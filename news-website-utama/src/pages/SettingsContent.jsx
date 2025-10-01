import React from 'react';

const SettingsContent = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Pengaturan</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">API Endpoints</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-600 pl-4">
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">GET /api/news</p>
            <p className="text-sm text-gray-600 mt-1">Mendapatkan semua berita yang dipublikasikan</p>
          </div>
          <div className="border-l-4 border-green-600 pl-4">
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">GET /api/news/:id</p>
            <p className="text-sm text-gray-600 mt-1">Mendapatkan detail berita berdasarkan ID</p>
          </div>
          <div className="border-l-4 border-purple-600 pl-4">
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">POST /api/news</p>
            <p className="text-sm text-gray-600 mt-1">Menambahkan berita baru (memerlukan autentikasi)</p>
          </div>
          <div className="border-l-4 border-orange-600 pl-4">
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">PUT /api/news/:id</p>
            <p className="text-sm text-gray-600 mt-1">Update berita berdasarkan ID</p>
          </div>
          <div className="border-l-4 border-red-600 pl-4">
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">DELETE /api/news/:id</p>
            <p className="text-sm text-gray-600 mt-1">Hapus berita berdasarkan ID</p>
          </div>
        </div>
        
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-3">Informasi Backend</h3>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700 mb-2"><strong>Framework:</strong> Laravel (PHP)</p>
            <p className="text-sm text-gray-700 mb-2"><strong>Database:</strong> MySQL / MariaDB</p>
            <p className="text-sm text-gray-700"><strong>Authentication:</strong> JWT / Laravel Sanctum</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsContent;
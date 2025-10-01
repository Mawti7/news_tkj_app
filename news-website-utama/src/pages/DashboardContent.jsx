import React from 'react';
import { Users, FileText, Eye, Edit } from 'lucide-react';
import StatsCard from '../components/StatsCard';

const DashboardContent = ({ currentUser, users, news }) => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Dashboard {currentUser.role === 'admin' ? 'Admin' : 'Reporter'}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Berita"
          value={news.length}
          icon={FileText}
          color="blue"
        />

        {currentUser.role === 'admin' && (
          <StatsCard
            title="Total Reporter"
            value={users.length}
            icon={Users}
            color="green"
          />
        )}

        <StatsCard
          title="Published"
          value={news.filter(n => n.status === 'published').length}
          icon={Eye}
          color="purple"
        />

        <StatsCard
          title="Draft"
          value={news.filter(n => n.status === 'draft').length}
          icon={Edit}
          color="orange"
        />
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">Berita Terbaru</h2>
        </div>
        <div className="p-6">
          {news.slice(0, 5).map(item => (
            <div key={item.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
              <div className="flex items-center">
                <img src={item.gambar} alt={item.judul} className="w-12 h-12 rounded object-cover mr-4" />
                <div>
                  <h3 className="font-medium text-gray-800">{item.judul}</h3>
                  <p className="text-sm text-gray-600">{item.penulis} • {item.tanggal}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === 'published'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-orange-100 text-orange-800'
                }`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
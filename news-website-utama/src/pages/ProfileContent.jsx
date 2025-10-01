import React from 'react';
import { Mail, UserCircle, FileText, CheckCircle, Edit } from 'lucide-react';

const ProfileContent = ({ currentUser, news }) => {
    const myNews = news.filter(n => n.penulis === currentUser.nama);
    const publishedNews = myNews.filter(n => n.status === 'published');
    const draftNews = myNews.filter(n => n.status === 'draft');

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Profil Saya</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex flex-col items-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mb-4">
                                {currentUser.nama.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 text-center">
                                {currentUser.nama}
                            </h2>
                            <p className="text-gray-600 text-center mb-2">{currentUser.email}</p>
                            <span className="inline-block px-4 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full capitalize">
                                {currentUser.role}
                            </span>
                        </div>

                        <div className="mt-6 pt-6 border-t space-y-4">
                            <div className="flex items-center text-gray-700">
                                <Mail size={18} className="mr-3 text-gray-400" />
                                <div className="flex-1">
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-sm font-medium">{currentUser.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center text-gray-700">
                                <UserCircle size={18} className="mr-3 text-gray-400" />
                                <div className="flex-1">
                                    <p className="text-xs text-gray-500">Role</p>
                                    <p className="text-sm font-medium capitalize">{currentUser.role}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Statistics */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h3 className="text-lg font-semibold mb-4">Statistik Berita</h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-blue-50 rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-blue-600 font-medium">Total Berita</p>
                                        <p className="text-3xl font-bold text-blue-700">{myNews.length}</p>
                                    </div>
                                    <FileText className="text-blue-600" size={32} />
                                </div>
                            </div>

                            <div className="bg-green-50 rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-green-600 font-medium">Published</p>
                                        <p className="text-3xl font-bold text-green-700">{publishedNews.length}</p>
                                    </div>
                                    <CheckCircle className="text-green-600" size={32} />
                                </div>
                            </div>

                            <div className="bg-orange-50 rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-orange-600 font-medium">Draft</p>
                                        <p className="text-3xl font-bold text-orange-700">{draftNews.length}</p>
                                    </div>
                                    <Edit className="text-orange-600" size={32} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Articles */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Berita Terbaru Saya</h3>

                        {myNews.length > 0 ? (
                            <div className="space-y-3">
                                {myNews.slice(0, 5).map((article) => (
                                    <div key={article.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-800 text-sm">{article.judul}</h4>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {article.kategori} • {article.tanggal}
                                            </p>
                                        </div>
                                        <span className={`ml-3 px-2 py-1 rounded-full text-xs font-medium ${article.status === 'published'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-orange-100 text-orange-800'
                                            }`}>
                                            {article.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-gray-500 py-8">
                                Belum ada berita. Mulai buat berita pertama Anda!
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileContent;
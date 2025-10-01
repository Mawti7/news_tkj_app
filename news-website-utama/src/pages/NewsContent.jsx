import React, { useState } from 'react';
import { Plus, Edit, Trash2, FileText } from 'lucide-react';
import Modal from '../components/Modal';
import NewsForm from '../components/forms/NewsForm';
import NewsCard from '../components/NewsCard';
import { useNews } from '../hooks/useNews';

const NewsContent = ({ currentUser, news, setNews }) => {
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('');
    const [selectedNews, setSelectedNews] = useState(null);
    const { news: fetchedNews } = useNews();


    const userNews = currentUser.role === 'reporter'
        ? news.filter(n => n.penulis === currentUser.nama)
        : news;

    const handleDelete = (newsId) => {
        if (window.confirm('Yakin ingin hapus berita ini?')) {
            setNews(news.filter(n => n.id !== newsId));
        }
    };

    return (
        <div className="p-6">
            {/* <span>{JSON.stringify(fetchedNews)}</span> */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">
                    {currentUser.role === 'admin' ? 'Kelola Berita' : 'Berita Saya'}
                </h1>
                <button
                    onClick={() => {
                        setModalType('add');
                        setSelectedNews(null);
                        setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
                >
                    <Plus size={20} className="mr-2" />
                    Tambah Berita
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {fetchedNews.map((item) => (
                    <NewsCard
                        key={item.id}
                        news={item}
                        onEdit={() => {
                            setSelectedNews(item);
                            setModalType('edit');
                            setShowModal(true);
                        }}
                        onDelete={() => handleDelete(item.id)}
                    />
                ))}
            </div>

            {fetchedNews.length === 0 && (
                <div className="text-center py-12">
                    <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">Belum ada berita. Klik "Tambah Berita" untuk membuat berita baru.</p>
                </div>
            )}

            {showModal && (
                <Modal
                    title={modalType === 'add' ? 'Tambah Berita' : 'Edit Berita'}
                    onClose={() => setShowModal(false)}
                >
                    <NewsForm
                        currentUser={currentUser}
                        news={news}
                        setNews={setNews}
                        selectedNews={selectedNews}
                        modalType={modalType}
                        onClose={() => setShowModal(false)}
                    />
                </Modal>
            )}
        </div>
    );
};

export default NewsContent;
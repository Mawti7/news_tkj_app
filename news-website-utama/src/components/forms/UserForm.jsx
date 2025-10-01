import React, { useState, useEffect } from 'react';

const UserForm = ({ users, setUsers, selectedUser, modalType, onClose }) => {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        kategori: '',
        gambar: '',
        status: 'draft'
    });

    useEffect(() => {
        if (selectedUser) {
            setFormData({
                nama: selectedUser.nama || '',
                email: selectedUser.email || '',
                kategori: selectedUser.kategori || '',
                gambar: selectedUser.gambar || '',
                status: selectedUser.status || 'draft'
            });
        } else {
            setFormData({
                nama: '',
                email: '',
                kategori: '',
                gambar: '',
                status: 'draft'
            });
        }
    }, [selectedUser]);

    const handleSubmit = () => {
        if (!formData.nama || !formData.email) {
            alert('Semua field harus diisi!');
            return;
        }

        const newUser = {
            id: modalType === 'add' ? Date.now() : selectedUser.id,
            nama: formData.nama,
            email: formData.email,
            role: 'reporter',
            created_at: modalType === 'add' ? new Date().toISOString().split('T')[0] : selectedUser.created_at
        };

        if (modalType === 'add') {
            setUsers([...users, newUser]);
        } else {
            setUsers(users.map(u => u.id === selectedUser.id ? newUser : u));
        }
        onClose();
    };

    return (
        <div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Kategori</label>
                <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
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
                <label className="block text-gray-700 text-sm font-bold mb-2">URL Gambar</label>
                <input
                    type="url"
                    value={formData.gambar}
                    onChange={(e) => setFormData({ ...formData, gambar: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/image.jpg"
                />
            </div>
            <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">Status Publikasi</label>
                <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="draft">Draft (Belum dipublikasikan)</option>
                    <option value="published">Published (Dipublikasikan)</option>
                </select>
            </div>
            <div className="flex justify-end gap-3">
                <button
                    onClick={onClose}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                    Batal
                </button>
                <button
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    {modalType === 'add' ? 'Tambah Berita' : 'Update Berita'}
                </button>
            </div>
        </div>
    );
};

export default UserForm;
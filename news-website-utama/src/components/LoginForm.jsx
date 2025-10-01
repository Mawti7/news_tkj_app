// src/components/LoginForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  // Data akun (bisa dipindah ke sampleData.js)
  const validAccounts = {
    'admin@newsapp.com': {
      password: 'admin123',
      role: 'admin',
      nama: 'Admin Utama'
    },
    'john@reporter.com': {
      password: 'john123',
      role: 'reporter',
      nama: 'John Doe'
    },
    'jane@reporter.com': {
      password: 'jane123',
      role: 'reporter',
      nama: 'Jane Smith'
    },
  };

  const handleLogin = () => {
    console.log('Login attempt:', email, password); // Debug

    // Validasi input kosong
    if (!email || !password) {
      alert('Email dan password harus diisi!');
      return;
    }

    // Cek apakah email terdaftar
    const account = validAccounts[email];

    if (!account) {
      alert('Email tidak terdaftar!');
      return;
    }

    // Cek password
    if (account.password !== password) {
      alert('Password salah!');
      return;
    }

    // Login berhasil
    console.log('Login success!', account); // Debug

    const userData = {
      nama: account.nama,
      email: email,
      role: account.role
    };

    // Set user di App.jsx
    onLogin(userData);

    // Redirect ke dashboard
    console.log('Navigating to dashboard...'); // Debug
    navigate('/dashboard');
  };

  const handleLoginAPI = async (e) => {
    e.preventDefault();
    try {
      const res = await login(email, password);
      if (res === "success") {
        navigate('/dashboard');
      } else {
        alert('Login gagal: ' + res);
      }
    } catch (err) {
      alert('Login gagal: ' + (err.message || 'Terjadi kesalahan'));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-600 text-white p-3 rounded-lg inline-block mb-4">
            <FileText size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">NewsApp Admin</h1>
          <p className="text-gray-600">Masuk ke dashboard</p>
        </div>

        <div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan email"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleLoginAPI();
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan password"
            />
          </div>

          <button
            onClick={handleLoginAPI}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
          >
            Masuk
          </button>
        </div>

        {/* Tombol kembali ke home */}
        <div className="mt-4 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Kembali ke Beranda
          </button>
        </div>

        {/* Info akun demo */}
        <div className="mt-6 text-center text-sm">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="font-semibold mb-3 text-gray-700">🔐 Akun Demo:</p>

            <div className="text-left space-y-3">
              <div className="bg-white p-3 rounded">
                <p className="font-medium text-blue-800 mb-1">👨‍💼 Admin:</p>
                <p className="text-gray-600 text-xs">Email: admin@newsapp.com</p>
                <p className="text-gray-600 text-xs">Password: password123</p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="font-medium text-blue-800 mb-1">👨‍💼 Reporter:</p>
                <p className="text-gray-600 text-xs">Email: reporter@gmail.com</p>
                <p className="text-gray-600 text-xs">Password: password</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
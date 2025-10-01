import React from 'react';

const Header = ({ currentUser }) => {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Selamat datang, {currentUser.nama}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Role: <span className="font-medium capitalize">{currentUser.role}</span>
            </span>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import DashboardContent from '../pages/DashboardContent';
import UsersContent from '../pages/UsersContent';
import NewsContent from '../pages/NewsContent';
import SettingsContent from '../pages/SettingsContent';
import ProfileContent from '../pages/ProfileContent';
import { sampleUsers, sampleNews } from '../data/sampleData';
import { useCategory } from '../hooks/useCategory';

const Dashboard = ({ currentUser, onLogout }) => {
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [users, setUsers] = useState(sampleUsers);
    const [news, setNews] = useState(sampleNews);
    const navigate = useNavigate();
    const {categories} = useCategory();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    const renderContent = () => {
        const props = { currentUser, users, setUsers, news, setNews };

        switch (currentPage) {
            case 'dashboard':
                return <DashboardContent {...props} />;
            case 'users':
                return currentUser.role === 'admin' ? <UsersContent {...props} /> : <DashboardContent {...props} />;
            case 'news':
                return <NewsContent {...props} />;
            case 'settings':
                return <SettingsContent />;
            case 'profile':
                return <ProfileContent currentUser={currentUser} news={news} />;
            default:
                return <DashboardContent {...props} />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar
                currentUser={currentUser}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                sidebarCollapsed={sidebarCollapsed}
                setSidebarCollapsed={setSidebarCollapsed}
                onLogout={handleLogout}
            />
            <div className="flex-1 overflow-auto">
                <Header currentUser={currentUser} />
                {renderContent()}
            </div>
        </div>
    );
};

export default Dashboard;

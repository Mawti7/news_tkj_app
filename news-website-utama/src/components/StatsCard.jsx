import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color }) => {
  const colors = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600'
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600">{title}</p>
          <p className={`text-3xl font-bold ${colors[color]}`}>{value}</p>
        </div>
        <Icon className={colors[color]} size={40} />
      </div>
    </div>
  );
};

export default StatsCard;
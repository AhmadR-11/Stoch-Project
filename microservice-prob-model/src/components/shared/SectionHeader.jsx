import React from 'react';

const SectionHeader = ({ title, icon: Icon, description }) => (
  <div className="mb-6 border-b border-gray-200 pb-4">
    <div className="flex items-center gap-2 mb-2">
      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
        <Icon size={24} />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    </div>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default SectionHeader;

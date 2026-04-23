import React from 'react';
import './StatusBadge.css';

const StatusBadge = ({ status }) => {
  // status can be 'draft', 'pending', 'paid'
  const normalizedStatus = status ? status.toLowerCase() : 'draft';
  
  return (
    <div className={`status-badge status-${normalizedStatus}`}>
      <span className="status-dot"></span>
      <span className="status-text">
        {normalizedStatus.charAt(0).toUpperCase() + normalizedStatus.slice(1)}
      </span>
    </div>
  );
};

export default StatusBadge;

import React from 'react';
import './Input.css';

const Input = ({ label, id, error, className = '', ...props }) => {
  return (
    <div className={`input-group ${error ? 'has-error' : ''} ${className}`}>
      <div className="input-header">
        <label htmlFor={id}>{label}</label>
        {error && <span className="error-text">{error}</span>}
      </div>
      <input id={id} className="input-field" {...props} />
    </div>
  );
};

export default Input;

import React, { useState, useRef, useEffect } from 'react';
import './Select.css';

const Select = ({ id, label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const selectedOption = options.find(opt => opt.value == value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (optionValue) => {
    onChange({
      target: {
        id: id,
        value: optionValue
      }
    });
    setIsOpen(false);
  };

  return (
    <div className="select-group" ref={selectRef}>
      <div className="select-header">
        <label>{label}</label>
      </div>
      <div 
        className={`select-field ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedOption.label}</span>
        <svg width="11" height="7" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1l4.228 4.228L9.456 1" stroke="#7C5DFA" strokeWidth="2" fill="none" fillRule="evenodd"/>
        </svg>
      </div>
      
      {isOpen && (
        <div className="select-dropdown">
          {options.map((opt) => (
            <div 
              key={opt.value} 
              className={`select-option ${opt.value == value ? 'selected' : ''}`}
              onClick={() => handleSelect(opt.value)}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;

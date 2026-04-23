import React, { useState } from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import InvoiceItem from './InvoiceItem';
import InvoiceForm from '../../components/InvoiceForm/InvoiceForm';
import './InvoiceList.css';

const InvoiceList = () => {
  const { invoices } = useInvoices();
  const [filter, setFilter] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredInvoices = invoices.filter(inv => {
    if (filter === 'all') return true;
    return inv.status === filter;
  });

  return (
    <div className="invoice-list-container">
      <header className="list-header">
        <div className="header-left">
          <h1>Invoices</h1>
          <p className="desktop-text">There are {filteredInvoices.length} total invoices.</p>
          <p className="mobile-text">{filteredInvoices.length} invoices</p>
        </div>
        <div className="header-right">
          <div className="filter-container">
            <button 
              className="filter-btn" 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              Filter <span className="desktop-text">by status</span>
              <svg width="11" height="7" xmlns="http://www.w3.org/2000/svg" className={`filter-arrow ${isFilterOpen ? 'open' : ''}`}>
                <path d="M1 1l4.228 4.228L9.456 1" stroke="#7C5DFA" strokeWidth="2" fill="none" fillRule="evenodd"/>
              </svg>
            </button>
            {isFilterOpen && (
              <div className="filter-dropdown">
                {['all', 'draft', 'pending', 'paid'].map(status => (
                  <label key={status} className="filter-option">
                    <input 
                      type="radio" 
                      name="statusFilter"
                      value={status}
                      checked={filter === status}
                      onChange={(e) => {
                        setFilter(e.target.value);
                        setIsFilterOpen(false);
                      }}
                    />
                    <span className="custom-checkbox"></span>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </label>
                ))}
              </div>
            )}
          </div>
          <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
            <div className="icon-plus">
              <svg width="11" height="11" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.313 10.023v-3.71h3.71v-2.58h-3.71V.023h-2.58v3.71H.023v2.58h3.71v3.71z" fill="#7C5DFA" fillRule="nonzero"/>
              </svg>
            </div>
            New <span className="desktop-text">Invoice</span>
          </button>
        </div>
      </header>
      
      {filteredInvoices.length === 0 ? (
        <div className="empty-state">
          <h2>There is nothing here</h2>
          <p>Create an invoice by clicking the New Invoice button and get started</p>
        </div>
      ) : (
        <div className="invoices">
          {filteredInvoices.map(invoice => (
            <InvoiceItem key={invoice.id} invoice={invoice} />
          ))}
        </div>
      )}
      <InvoiceForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
};

export default InvoiceList;

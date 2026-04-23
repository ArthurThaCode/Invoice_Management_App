import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import './InvoiceItem.css';

const InvoiceItem = ({ invoice }) => {
  const date = new Date(invoice.createdAt || invoice.invoiceDate || Date.now());
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  const total = invoice.total || invoice.items?.reduce((acc, item) => acc + (item.price * item.quantity), 0) || 0;

  return (
    <Link to={`/invoice/${invoice.id}`} className="invoice-item">
      <div className="invoice-id">
        <span className="hash">#</span>{invoice.id}
      </div>
      <div className="invoice-date">Due {formattedDate}</div>
      <div className="invoice-client">{invoice.clientName || 'Unknown Client'}</div>
      <div className="invoice-total">£ {total.toFixed(2)}</div>
      <div className="invoice-status">
        <StatusBadge status={invoice.status} />
      </div>
      <div className="invoice-arrow">
        <svg width="7" height="10" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1l4 4-4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" fillRule="evenodd"/>
        </svg>
      </div>
    </Link>
  );
};

export default InvoiceItem;

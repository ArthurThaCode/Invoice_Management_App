import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInvoices } from '../../context/InvoiceContext';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import InvoiceForm from '../../components/InvoiceForm/InvoiceForm';
import './InvoiceDetail.css';

const InvoiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { invoices, deleteInvoice, markAsPaid } = useInvoices();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  
  const invoice = invoices.find(inv => inv.id === id);
  
  if (!invoice) {
    return (
      <div className="invoice-detail-container">
        <button className="back-link" onClick={() => navigate('/')}>
          <svg width="7" height="10" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.342.886L2.114 5.114l4.228 4.228" stroke="#9277FF" strokeWidth="2" fill="none" fillRule="evenodd"/>
          </svg>
          Go back
        </button>
        <h2>Invoice not found</h2>
      </div>
    );
  }

  const handleDelete = () => {
    deleteInvoice(invoice.id);
    navigate('/');
  };

  const date = new Date(invoice.createdAt || invoice.invoiceDate || Date.now());
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
  
  const paymentDue = new Date(date);
  paymentDue.setDate(paymentDue.getDate() + (parseInt(invoice.paymentTerms) || 30));
  const formattedDueDate = paymentDue.toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric'
  });

  return (
    <div className="invoice-detail-container">
      <button className="back-link" onClick={() => navigate('/')}>
        <svg width="7" height="10" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.342.886L2.114 5.114l4.228 4.228" stroke="#9277FF" strokeWidth="2" fill="none" fillRule="evenodd"/>
        </svg>
        Go back
      </button>

      <header className="detail-header">
        <div className="status-section">
          <span>Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="action-section">
          <Button variant="edit" onClick={() => setIsEditFormOpen(true)}>Edit</Button>
          <Button variant="danger" onClick={() => setIsDeleteModalOpen(true)}>Delete</Button>
          {invoice.status !== 'paid' && (
            <Button variant="primary" onClick={() => markAsPaid(invoice.id)}>Mark as Paid</Button>
          )}
        </div>
      </header>

      <main className="detail-body">
        <div className="detail-top">
          <div className="detail-id-desc">
            <h3><span className="hash">#</span>{invoice.id}</h3>
            <p>{invoice.projectDescription}</p>
          </div>
          <div className="detail-address">
            <p>{invoice.streetAddress}</p>
            <p>{invoice.city}</p>
            <p>{invoice.postCode}</p>
            <p>{invoice.country}</p>
          </div>
        </div>

        <div className="detail-middle">
          <div className="detail-dates">
            <div>
              <p className="label">Invoice Date</p>
              <h4>{formattedDate}</h4>
            </div>
            <div>
              <p className="label">Payment Due</p>
              <h4>{formattedDueDate}</h4>
            </div>
          </div>
          <div className="detail-bill-to">
            <p className="label">Bill To</p>
            <h4>{invoice.clientName}</h4>
            {/* Optionally display client address here if separated in form */}
          </div>
          <div className="detail-sent-to">
            <p className="label">Sent to</p>
            <h4>{invoice.clientEmail}</h4>
          </div>
        </div>

        <div className="detail-items">
          <table className="items-table desktop-only">
            <thead>
              <tr>
                <th className="text-left">Item Name</th>
                <th className="text-center">QTY.</th>
                <th className="text-right">Price</th>
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items?.map((item) => (
                <tr key={item.id}>
                  <td className="text-left bold-text">{item.name}</td>
                  <td className="text-center text-secondary">{item.quantity}</td>
                  <td className="text-right text-secondary">£ {parseFloat(item.price).toFixed(2)}</td>
                  <td className="text-right bold-text">£ {(parseFloat(item.quantity) * parseFloat(item.price)).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="items-list-mobile mobile-only">
            {invoice.items?.map((item) => (
              <div key={item.id} className="mobile-item-row">
                <div className="mobile-item-left">
                  <span className="bold-text">{item.name}</span>
                  <span className="text-secondary">{item.quantity} x £ {parseFloat(item.price).toFixed(2)}</span>
                </div>
                <div className="mobile-item-right">
                  <span className="bold-text">£ {(parseFloat(item.quantity) * parseFloat(item.price)).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="items-total">
            <p className="total-label">Amount Due</p>
            <h2>£ {invoice.total?.toFixed(2) || '0.00'}</h2>
          </div>
        </div>
      </main>

      {/* Mobile Actions Bottom Bar */}
      <div className="action-section mobile-only-actions">
        <Button variant="edit" onClick={() => setIsEditFormOpen(true)}>Edit</Button>
        <Button variant="danger" onClick={() => setIsDeleteModalOpen(true)}>Delete</Button>
        {invoice.status !== 'paid' && (
          <Button variant="primary" onClick={() => markAsPaid(invoice.id)}>Mark as Paid</Button>
        )}
      </div>

      <Modal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <p>Are you sure you want to delete invoice #{invoice.id}? This action cannot be undone.</p>
        <div className="modal-actions">
          <Button variant="edit" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>

      <InvoiceForm 
        isOpen={isEditFormOpen} 
        onClose={() => setIsEditFormOpen(false)}
        invoiceToEdit={invoice}
      />
    </div>
  );
};

export default InvoiceDetail;

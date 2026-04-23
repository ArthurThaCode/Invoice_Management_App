import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInvoices } from '../../context/InvoiceContext';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Select from '../UI/Select';
import { v4 as uuidv4 } from 'uuid';
import './InvoiceForm.css';

const InvoiceForm = ({ isOpen, onClose, invoiceToEdit = null }) => {
  const { addInvoice, updateInvoice } = useInvoices();
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    streetAddress: '',
    city: '',
    postCode: '',
    country: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    paymentTerms: 30,
    projectDescription: '',
    items: []
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (invoiceToEdit) {
      setFormData(invoiceToEdit);
    }
  }, [invoiceToEdit, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.clientName) newErrors.clientName = "can't be empty";
    if (!formData.clientEmail) {
      newErrors.clientEmail = "can't be empty";
    } else if (!/\S+@\S+\.\S+/.test(formData.clientEmail)) {
      newErrors.clientEmail = "invalid email";
    }
    if (!formData.streetAddress) newErrors.streetAddress = "can't be empty";
    if (!formData.city) newErrors.city = "can't be empty";
    if (!formData.postCode) newErrors.postCode = "can't be empty";
    if (!formData.country) newErrors.country = "can't be empty";
    if (!formData.projectDescription) newErrors.projectDescription = "can't be empty";
    
    if (formData.items.length === 0) {
      newErrors.items = "An item must be added";
    } else {
      const itemsErrors = {};
      let hasItemError = false;
      formData.items.forEach((item, index) => {
        const itemError = {};
        if (!item.name) { itemError.name = "empty"; hasItemError = true; }
        if (!item.quantity || item.quantity <= 0) { itemError.quantity = "invalid"; hasItemError = true; }
        if (!item.price || item.price <= 0) { itemError.price = "invalid"; hasItemError = true; }
        if (Object.keys(itemError).length > 0) itemsErrors[index] = itemError;
      });
      if (hasItemError) {
        newErrors.itemsArray = itemsErrors;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e, status) => {
    e.preventDefault();
    
    if (status !== 'draft' && !validate()) {
      return;
    }

    const dataToSave = {
      ...formData,
      status: status,
      createdAt: formData.invoiceDate,
      total: formData.items.reduce((acc, item) => acc + (parseFloat(item.price) * parseFloat(item.quantity)), 0)
    };

    if (invoiceToEdit) {
      updateInvoice(invoiceToEdit.id, dataToSave);
    } else {
      addInvoice(dataToSave);
    }
    
    onClose();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: null });
    }
  };

  const handleItemChange = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: uuidv4(), name: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (id) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="invoice-form-overlay" onClick={onClose}>
      <div className="invoice-form-container" onClick={(e) => e.stopPropagation()}>
        <button className="back-btn mobile-only" onClick={onClose} type="button">
          <svg width="7" height="10" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.342.886L2.114 5.114l4.228 4.228" stroke="#9277FF" strokeWidth="2" fill="none" fillRule="evenodd"/>
          </svg>
          Go back
        </button>
        <h2>{invoiceToEdit ? `Edit #${invoiceToEdit.id}` : 'New Invoice'}</h2>
        
        <form className="invoice-form">
          <section>
            <h4>Bill From</h4>
            <Input 
              label="Street Address"
              id="senderAddress"
              // For simplicity, reusing streetAddress or mapping to sender object. 
              // The Figma has Bill From and Bill To. We'll simplify sender for this demo 
              // or add it to state. I'll just use dummy sender state for now to match UI.
              value="19 Union Terrace"
              onChange={() => {}}
            />
            <div className="form-row-3">
              <Input label="City" id="senderCity" value="London" onChange={() => {}} />
              <Input label="Post Code" id="senderPostCode" value="E1 3EZ" onChange={() => {}} />
              <Input label="Country" id="senderCountry" value="United Kingdom" onChange={() => {}} />
            </div>
          </section>

          <section>
            <h4>Bill To</h4>
            <Input 
              label="Client's Name"
              id="clientName"
              value={formData.clientName}
              onChange={handleChange}
              error={errors.clientName}
            />
            <Input 
              label="Client's Email"
              id="clientEmail"
              placeholder="e.g. email@example.com"
              value={formData.clientEmail}
              onChange={handleChange}
              error={errors.clientEmail}
            />
            <Input 
              label="Street Address"
              id="streetAddress"
              value={formData.streetAddress}
              onChange={handleChange}
              error={errors.streetAddress}
            />
            <div className="form-row-3">
              <Input 
                label="City"
                id="city"
                value={formData.city}
                onChange={handleChange}
                error={errors.city}
              />
              <Input 
                label="Post Code"
                id="postCode"
                value={formData.postCode}
                onChange={handleChange}
                error={errors.postCode}
              />
              <Input 
                label="Country"
                id="country"
                value={formData.country}
                onChange={handleChange}
                error={errors.country}
              />
            </div>
          </section>

          <section>
            <div className="form-row-2">
              <Input 
                type="date"
                label="Invoice Date"
                id="invoiceDate"
                value={formData.invoiceDate}
                onChange={handleChange}
                error={errors.invoiceDate}
              />
              <Select 
                id="paymentTerms"
                label="Payment Terms"
                value={formData.paymentTerms}
                onChange={handleChange}
                options={[
                  { value: 1, label: 'Net 1 Day' },
                  { value: 7, label: 'Net 7 Days' },
                  { value: 14, label: 'Net 14 Days' },
                  { value: 30, label: 'Net 30 Days' }
                ]}
              />
            </div>
            <Input 
              label="Project Description"
              id="projectDescription"
              placeholder="e.g. Graphic Design Service"
              value={formData.projectDescription}
              onChange={handleChange}
              error={errors.projectDescription}
            />
          </section>

          <section className="item-list-section">
            <h3>Item List</h3>
            {formData.items.length > 0 && (
              <div className="item-list-headers desktop-only">
                <div className="header-name">Item Name</div>
                <div className="header-qty">Qty.</div>
                <div className="header-price">Price</div>
                <div className="header-total">Total</div>
                <div className="header-action"></div>
              </div>
            )}
            
            <div className="items-container">
              {formData.items.map((item, index) => {
                const itemError = errors.itemsArray && errors.itemsArray[index];
                return (
                  <div key={item.id} className="item-row">
                    <div className="item-name">
                      <Input 
                        label={<span className="mobile-only">Item Name</span>}
                        id={`name-${item.id}`}
                        value={item.name}
                        onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                        error={itemError?.name}
                      />
                    </div>
                    <div className="item-qty">
                      <Input 
                        label={<span className="mobile-only">Qty.</span>}
                        type="number"
                        id={`qty-${item.id}`}
                        value={item.quantity}
                        onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                        error={itemError?.quantity}
                      />
                    </div>
                    <div className="item-price">
                      <Input 
                        label={<span className="mobile-only">Price</span>}
                        type="number"
                        id={`price-${item.id}`}
                        value={item.price}
                        onChange={(e) => handleItemChange(item.id, 'price', e.target.value)}
                        error={itemError?.price}
                      />
                    </div>
                    <div className="item-total">
                      <span className="mobile-only label-text">Total</span>
                      <div className="total-val">
                        {((parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0)).toFixed(2)}
                      </div>
                    </div>
                    <div className="item-action">
                      <button type="button" className="delete-item-btn" onClick={() => removeItem(item.id)}>
                        <svg width="13" height="16" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.583 3.556v10.666c0 .982-.795 1.778-1.778 1.778H2.694a1.777 1.777 0 01-1.777-1.778V3.556h10.666zM8.473 0l.888.889h3.111v1.778H.028V.889h3.11L4.029 0h4.444z" fill="#888EB0" fillRule="nonzero"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {errors.items && <p className="global-error">{errors.items}</p>}
            <Button variant="edit" className="btn-add-item" onClick={addItem} type="button">
              + Add New Item
            </Button>
          </section>

          {/* Form Actions */}
          <div className="form-actions">
            {invoiceToEdit ? (
              <>
                <Button variant="edit" onClick={onClose} type="button">Cancel</Button>
                <Button variant="primary" onClick={(e) => handleSubmit(e, 'pending')} type="button">Save Changes</Button>
              </>
            ) : (
              <>
                <Button variant="edit" onClick={onClose} type="button">Discard</Button>
                <div className="right-actions">
                  <Button variant="draft" onClick={(e) => handleSubmit(e, 'draft')} type="button">Save as Draft</Button>
                  <Button variant="primary" onClick={(e) => handleSubmit(e, 'pending')} type="button">Save & Send</Button>
                </div>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default InvoiceForm;

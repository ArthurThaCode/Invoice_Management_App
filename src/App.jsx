import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import InvoiceList from './pages/InvoiceList/InvoiceList.jsx';
import InvoiceDetail from './pages/InvoiceDetail/InvoiceDetail.jsx';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<InvoiceList />} />
          <Route path="/invoice/:id" element={<InvoiceDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

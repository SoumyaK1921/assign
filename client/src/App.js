import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CustomerListPage from "./Pages/CustomerListPage";
import CustomerDetailPage from "./Pages/CustomerDetailPage";
import CustomerFormPage from "./Pages/CustomerFormPage";

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Customer Manager
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Customers
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/add-customer">
                  Add Customer
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          {/* Customer list */}
          <Route path="/" element={<CustomerListPage />} />

          {/* Customer details with addresses */}
          <Route path="/customers/:id" element={<CustomerDetailPage />} />

          {/* Add customer */}
          <Route path="/add-customer" element={<CustomerFormPage />} />

          {/* Edit customer */}
          <Route path="/edit-customer/:id" element={<CustomerFormPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

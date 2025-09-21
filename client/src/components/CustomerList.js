import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function CustomerListPage() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/customers")
      .then((response) => {
        // response.data.data is our customers array from backend
        setCustomers(response.data.data || []);
      })
      .catch((error) => {
        console.error("There was an error fetching the customers!", error);
      });
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Customer List</h2>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length > 0 ? (
            customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>
                  {customer.first_name} {customer.last_name}
                </td>
                <td>{customer.phone_number}</td>
                <td>
                  {/* Link to CustomerDetailPage */}
                  <Link
                    to={`/customers/${customer.id}`}
                    className="btn btn-primary btn-sm me-2"
                  >
                    View Details
                  </Link>
                  {/* Link to edit page */}
                  <Link
                    to={`/customers/${customer.id}/edit`}
                    className="btn btn-warning btn-sm"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No customers found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Add new customer button */}
      <Link to="/customers/new" className="btn btn-success">
        Add New Customer
      </Link>
    </div>
  );
}

export default CustomerListPage;
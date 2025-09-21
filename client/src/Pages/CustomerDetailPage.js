// client/src/pages/CustomerDetailPage.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import AddressList from "../components/AddressList";

function CustomerDetailPage() {
  const { id } = useParams(); // customer id from route
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/customers/${id}`)
      .then((response) => {
        setCustomer(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching customer details:", error);
      });
  }, [id]);

  if (!customer) {
    return (
      <div className="container mt-4">
        <h3>Loading customer details...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card mb-4">
        <div className="card-header bg-dark text-white">
          <h3>
            {customer.first_name} {customer.last_name}
          </h3>
        </div>
        <div className="card-body">
          <p>
            <strong>Phone:</strong> {customer.phone_number}
          </p>
          <Link
            to={`/customers/${customer.id}/edit`}
            className="btn btn-warning btn-sm me-2"
          >
            Edit Customer
          </Link>
          <Link to="/" className="btn btn-secondary btn-sm">
            Back to List
          </Link>
        </div>
      </div>

      {/* Address List Section */}
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h4>Addresses</h4>
        </div>
        <div className="card-body">
          <AddressList customerId={customer.id} />
        </div>
      </div>
    </div>
  );
}

export default CustomerDetailPage;
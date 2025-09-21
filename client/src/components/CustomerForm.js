import React, { useState, useEffect } from "react";
import axios from "axios";

function CustomerForm({ customerId, onSave }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
  });

  // Load customer data if editing
  useEffect(() => {
    if (customerId) {
      axios
        .get(`http://localhost:5000/api/customers/${customerId}`)
        .then((res) => setFormData(res.data.data))
        .catch((err) => console.error("Error fetching customer:", err));
    }
  }, [customerId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (customerId) {
      // Update
      axios
        .put(`http://localhost:5000/api/customers/${customerId}`, formData)
        .then(() => {
          alert("Customer updated!");
          if (onSave) onSave();
        })
        .catch((err) => console.error("Error updating customer:", err));
    } else {
      // Create
      axios
        .post("http://localhost:5000/api/customers", formData)
        .then(() => {
          alert("Customer created!");
          setFormData({ first_name: "", last_name: "", phone_number: "" });
          if (onSave) onSave();
        })
        .catch((err) => console.error("Error creating customer:", err));
    }
  };

  return (
    <div className="container mt-4">
      <h2>{customerId ? "Edit Customer" : "Add New Customer"}</h2>
      <form className="mt-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">First Name</label>
          <input
            type="text"
            className="form-control"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            className="form-control"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="text"
            className="form-control"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {customerId ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
}

export default CustomerForm;
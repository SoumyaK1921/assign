import React, { useState, useEffect } from "react";
import axios from "axios";

function AddressForm({ customerId, onAddressAdded, editingAddress }) {
  const [formData, setFormData] = useState({
    address_details: "",
    city: "",
    state: "",
    pin_code: "",
  });

  useEffect(() => {
    if (editingAddress) {
      setFormData({
        address_details: editingAddress.address_details,
        city: editingAddress.city,
        state: editingAddress.state,
        pin_code: editingAddress.pin_code,
      });
    } else {
      setFormData({ address_details: "", city: "", state: "", pin_code: "" });
    }
  }, [editingAddress]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingAddress) {
      // Update address
      axios
        .put(`http://localhost:5000/api/addresses/${editingAddress.id}`, formData)
        .then(() => {
          onAddressAdded();
        })
        .catch((error) => {
          console.error("Error updating address:", error);
        });
    } else {
      // Add new address
      axios
        .post(`http://localhost:5000/api/customers/${customerId}/addresses`, formData)
        .then(() => {
          setFormData({ address_details: "", city: "", state: "", pin_code: "" });
          onAddressAdded();
        })
        .catch((error) => {
          console.error("Error adding address:", error);
        });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="mb-3">
        <label className="form-label">Address Details</label>
        <input
          type="text"
          name="address_details"
          value={formData.address_details}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">City</label>
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">State</label>
        <input
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Pin Code</label>
        <input
          type="text"
          name="pin_code"
          value={formData.pin_code}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>

      <button type="submit" className="btn btn-success">
        {editingAddress ? "Update Address" : "Add Address"}
      </button>
    </form>
  );
}

export default AddressForm;

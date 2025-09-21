// client/src/components/AddressList.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import AddressForm from "./AddressForm";

function AddressList({ customerId }) {
  const [addresses, setAddresses] = useState([]);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    fetchAddresses();
  }, [customerId]);

  const fetchAddresses = () => {
    axios
      .get(`http://localhost:5000/api/customers/${customerId}/addresses`)
      .then((response) => {
        setAddresses(response.data.data || []);
      })
      .catch((error) => {
        console.error("Error fetching addresses:", error);
      });
  };

  const handleDelete = (addressId) => {
    axios
      .delete(`http://localhost:5000/api/addresses/${addressId}`)
      .then(() => {
        fetchAddresses();
      })
      .catch((error) => {
        console.error("Error deleting address:", error);
      });
  };

  const handleEditClick = (address) => {
    setEditingAddress(address); // set the form in edit mode
  };

  const handleFormSubmit = () => {
    setEditingAddress(null); // reset form after submit
    fetchAddresses();
  };

  return (
    <div>
      <h5 className="mb-3">Saved Addresses</h5>
      {addresses.length > 0 ? (
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>Address</th>
              <th>City</th>
              <th>State</th>
              <th>Pin Code</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {addresses.map((addr) => (
              <tr key={addr.id}>
                <td>{addr.address_details}</td>
                <td>{addr.city}</td>
                <td>{addr.state}</td>
                <td>{addr.pin_code}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEditClick(addr)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(addr.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No addresses found.</p>
      )}

      <hr />
      <h5>{editingAddress ? "Edit Address" : "Add New Address"}</h5>
      <AddressForm
        customerId={customerId}
        onAddressAdded={handleFormSubmit}
        editingAddress={editingAddress}
      />
    </div>
  );
}

export default AddressList;
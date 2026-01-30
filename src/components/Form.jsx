import { useState } from "react";

export default function Form({ onAdd }) { 
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: ""
  });

  const [errors, setErrors] = useState({});

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    if (formData.name.trim().length < 4) newErrors.name = "Name length must be more than 4 chars";
    if (formData.price <= 0) newErrors.price = "Price must be > 0";
    if (formData.quantity <= 1) newErrors.quantity = "Quantity must be more than 1";

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors); 
        return; 
    }

    setErrors({}); 
    onAdd(formData); 
    setFormData({ name: "", price: "", quantity: "" });
  };

  return (
    <div className="card p-3 mb-4">
      <h3 className="text-center">Add Product</h3>
      <form onSubmit={submitHandler}>
        
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={changeHandler}
          />
          <div className="text-danger">{errors.name}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            value={formData.price}
            onChange={changeHandler}
          />
          <div className="text-danger">{errors.price}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Quantity</label>
          <input
            type="number"
            name="quantity"
            className="form-control"
            value={formData.quantity}
            onChange={changeHandler}
          />
          <div className="text-danger">{errors.quantity}</div>
        </div>

        <button className="btn btn-success w-100">Add Product</button>
      </form>
    </div>
  );
}
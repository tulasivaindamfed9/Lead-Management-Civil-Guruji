import { useState } from 'react';

function LeadForm({ onAddLead }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});

  // Regex patterns
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Clear error on change
  };

  // Validate and submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Phone must be 10 digits';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // alert('Lead added successfully!');
     alert('Adding lead...');

    onAddLead(formData);
    setFormData({ name: '', email: '', phone: '' });
    setErrors({});
  };

  return (
    <form className="lead-form card p-4 shadow-sm" onSubmit={handleSubmit}>
  <h4 className="mb-3  justify-content-center p-4" style={{backgroundColor:"#ecfc94"}}>Add New Lead</h4>

  {/* Name Field */}
  <div className="mb-3">
    <label className="form-label">Name</label>
    <input
      name="name"
      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
      value={formData.name}
      onChange={handleChange}
      placeholder="Enter full name"
    />
    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
  </div>

  {/* Email Field */}
  <div className="mb-3">
    <label className="form-label">Email</label>
    <input
      name="email"
      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
      value={formData.email}
      onChange={handleChange}
      placeholder="example@domain.com"
    />
    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
  </div>

  {/* Phone Field */}
  <div className="mb-3">
    <label className="form-label">Phone</label>
    <input
      name="phone"
      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
      value={formData.phone}
      onChange={handleChange}
      placeholder="10-digit number"
    />
    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
  </div>

  <button className="btn  w-100" style={{backgroundColor:"#ecfc94"}}>Add Lead</button>
</form>

  );
}

export default LeadForm;

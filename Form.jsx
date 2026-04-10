import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";


const Form = () => {

    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    contact: "",
    pan: "",
    aadhar: "",
    password: "",
  confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const validate = () => {
    let newErrors = {};

    
    if (!formData.username.trim()) {
      newErrors.username = "*Username is required";
    }

  
    if (!formData.email) {
      newErrors.email = "*Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "*Invalid email format";
    }

    
    if (!formData.contact) {
      newErrors.contact = "*Contact is required";
    } else if (!/^\d{10}$/.test(formData.contact)) {
      newErrors.contact = "*Must be 10 digits";
    }

    
    if (!formData.pan) {
      newErrors.pan = "*PAN is required";
    } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.pan)) {
      newErrors.pan = "*Invalid PAN format";
    }

    
    if (!formData.aadhar) {
      newErrors.aadhar = "*Aadhar is required";
    } else if (!/^\d{12}$/.test(formData.aadhar)) {
      newErrors.aadhar = "*Must be 12 digits";
    }

    if (!formData.password) {
  newErrors.password = "*Password is required";
} else if (
  !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(formData.password)
) {
  newErrors.password =
    "*Min 8 chars, include upper, lower, number & special char";
}

// Confirm Password
if (!formData.confirmPassword) {
  newErrors.confirmPassword = "*Confirm your password";
} else if (formData.confirmPassword !== formData.password) {
  newErrors.confirmPassword = "*Passwords do not match";
}

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
const handleSubmit = (e) => {
  e.preventDefault();
  if (validate()) {
    toast.success("Form submitted successfully!");

    setTimeout(() => {
      navigate("/dashboard");
    }, 6000);
  }
};

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="label_div">
          <p>Username:</p>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
          />
        </div>
        <span class="errors">{errors.username}</span>

        <div className="label_div">
          <p>Email:</p>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="abc@gmail.com"
          />
        </div>
        <span class="errors">{errors.email}</span>

        <div className="label_div">
          <p>Contact:</p>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="9876543210"
          />
        </div>
        <span class="errors">{errors.contact}</span>

    <div className="label_div">
  <p>Password:</p>
  <input
    type="password"
    name="password"
    value={formData.password}
    onChange={handleChange}
    placeholder="Enter password"
  />
</div>
<span className="errors">{errors.password}</span>

<div className="label_div">
  <p>Confirm Password:</p>
  <input
    type="password"
    name="confirmPassword"
    value={formData.confirmPassword}
    onChange={handleChange}
    placeholder="Confirm password"
  />
</div>
<span className="errors">{errors.confirmPassword}</span>
        <div className="label_div">
          <p>PAN Number:</p>
          <input
            type="text"
            name="pan"
            value={formData.pan}
            onChange={handleChange}
            placeholder="XXXXXXXXXX"
          />
        </div>
        <span class="errors">{errors.pan}</span>

        <div className="label_div">
          <p>AADHAR Number:</p>
          <input
            type="text"
            name="aadhar"
            value={formData.aadhar}
            onChange={handleChange}
            placeholder="XXXXXXXXXXXX"
          />
        </div>
        <span class="errors">{errors.aadhar}</span>

        <div className="label_div">
          <button type="submit" id="submit">Submit</button>
        </div>
      </form>
      <ToastContainer
        position="top-center"
        autoClose={6000}
        hideProgressBar={false}
      />
    </div>
  );
}

export default Form
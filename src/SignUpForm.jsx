
import React, { useState } from "react";
import "./SignUpForm.css";

function SignUpForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function validate(data) {
    const newErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (data.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    }

    if (data.confirmPassword !== data.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  }

  function handleInput(e) {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value
    };

    setFormData(updatedData);
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(validate(updatedData));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate(formData);

    setErrors(newErrors);
    setTouched({
      email: true,
      password: true,
      confirmPassword: true
    });

    if (Object.keys(newErrors).length > 0) {
      alert("Can't submit the form");
      return;
    }

    alert("Form submitted successfully");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleInput}
        className={
          touched.email
            ? errors.email ? "invalid" : "valid"
            : ""
        }
      />
      {touched.email && errors.email && (
        <small>{errors.email}</small>
      )}

      <label>Password:</label>
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleInput}
      />
      {touched.password && errors.password && (
        <small>{errors.password}</small>
      )}

      <label>Confirm Password:</label>
      <input
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleInput}
      />
      {touched.confirmPassword && errors.confirmPassword && (
        <small>{errors.confirmPassword}</small>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}

export default SignUpForm;

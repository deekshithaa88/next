'use client';

import { useState } from 'react';
import styles from '../../styles/auth.module.css';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    branch: '',
    year: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    const { confirmPassword, ...userData } = formData;
    localStorage.setItem('user', JSON.stringify(userData));
    alert('Signup successful!');
    router.push('/login');
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Create a New Account</h2>
      <form onSubmit={handleSignup} className={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          className={styles.input}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className={styles.input}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          className={styles.input}
          onChange={handleChange}
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          required
          className={styles.input}
          onChange={handleChange}
        />
        <input
          type="text"
          name="college"
          placeholder="College Name"
          required
          className={styles.input}
          onChange={handleChange}
        />
        <input
          type="text"
          name="branch"
          placeholder="Branch (e.g. CSE, ECE)"
          required
          className={styles.input}
          onChange={handleChange}
        />
        <select
          name="year"
          required
          className={styles.input}
          onChange={handleChange}
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        <button type="submit" className={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
}
